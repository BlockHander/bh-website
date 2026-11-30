"use client";
// Construct Design · saltbox. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=saltbox

/**
 * SALTBOX · website (a hero and four sections)
 *
 * A landing page for saltbox, surf and coastal camping gear for rent, picked up from a numbered box at the
 * beach, in sea green and sand. It loads two Google Fonts: Funnel Display (the main character, 600 to 800)
 * and Spline Sans Mono (every small word). The hero is a full photograph of a surfer on a bluff above a calm
 * sea, with the headline "Your board is waiting on the sand." set large over it; each letter settles in with
 * a small tilt, and the middle word swaps every few seconds (board, wetsuit, lantern, blanket) while the
 * line glides to its new centre.
 *
 * Then: how it works in two lines and a paragraph; three gear tiles with photos and a price per day, which
 * light up in turn as if someone were pointing at them; a booking strip (pick-up day, return day, beach,
 * number of kits) that adds up the total and holds the box for 15 minutes when you press Reserve; and a
 * closing photograph, "See you on the sand.", with the brand set giant below the footer. A frosted pill nav
 * floats at the bottom: its active pill glides on a spring to the section you are in, turns solid once you
 * leave the photo and hides at the very end.
 *
 * With tour on, the page scrolls itself from section to section and back to the top inside its own frame,
 * and stops when you scroll. The nav pills glide the page to their section.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The photos are your own image URLs.
 *
 *   <Saltbox />
 *   <Saltbox flow tour={false} accent="#c2532f" onReserve={(b) => book(b.pickup, b.back, b.beach, b.kits)} />
 *
 * Props
 *   brand       the name over the photo, in the footer and set giant  "saltbox"
 *   lead        the first word of the headline                        "Your"
 *   words       the words that swap in the headline                   ["board", "wetsuit", "lantern", "blanket"]
 *   verb        the word after the swapping word                      "is"
 *   lineTwo     the headline's second line                            "waiting on the sand."
 *   tagline     the small line under the headline                     "Surf and camp gear for rent, picked up at ..."
 *   introTitle  the "how it works" title, two lines                   ["Surf and camp gear,", "rented by the day"]
 *   intro       the "how it works" paragraph                          "Book by 20:00 and we pack it overnight. ..."
 *   gear        the gear tiles, each { name, line, price, img, alt }  three tiles (wetsuit, lantern, fins)
 *   beaches     the pick-up beaches in the booking strip              ["Praia Lontra", "Ponta Areia", "Baía Funda"]
 *   kitPrice    the price of one kit for one day, in euros            19
 *   closing     the closing headline                                  "See you on the sand."
 *   photo       the hero and closing photograph                       "/design/websites/saltbox/coast.webp"
 *   accent      the accent colour (pills, buttons, totals)            "#1d6f66"
 *   interval    ms between headline word swaps (at least 1400)        2600
 *   autoplay    the headline swaps and the gear                       true
 *               tiles take turns by themselves
 *   tour        the page scrolls itself through                       true
 *               its sections inside its frame
 *   flow        the page flows in your document                       false
 *               instead of its own scroll box
 *   sound       a soft tick on clicks (only after a first click)      true
 *   onReserve   called on Reserve with { pickup,                      none
 *               back, beach, kits, total }
 *
 * Keys: the nav is one tab stop; Left and Right move between its pills, Home and End jump to the ends. The
 * booking strip uses plain buttons and a select. Reduced motion: no letter entrance, no word swaps, no
 * autoplay and no tour; the page shows still.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type GearItem = { name: string; line: string; price: number; img: string; alt: string };
type Booking = { pickup: string; back: string; beach: string; kits: number; total: number };

export type SaltboxProps = {
  brand?: string;
  lead?: string;
  words?: string[];
  verb?: string;
  lineTwo?: string;
  tagline?: string;
  introTitle?: [string, string];
  intro?: string;
  gear?: GearItem[];
  beaches?: string[];
  kitPrice?: number;
  closing?: string;
  photo?: string;
  accent?: string;
  interval?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onReserve?: (b: Booking) => void;
};

const GEAR: GearItem[] = [
  { name: "Wetsuit and wax comb", line: "4/3 mm, XS to XL, rinsed every night", price: 12, img: "/design/websites/saltbox/gear-1.webp", alt: "A black wetsuit folded in three beside a wooden wax comb" },
  { name: "Lantern and blanket", line: "12 h of light, wool, 140 × 200 cm", price: 8, img: "/design/websites/saltbox/gear-2.webp", alt: "A sea-green camp lantern beside a rolled striped wool blanket with a leather strap" },
  { name: "Fins and steel bottle", line: "Bodyboard fins, 750 ml, filled cold", price: 6, img: "/design/websites/saltbox/gear-3.webp", alt: "A pair of coral swim fins beside a steel water bottle" },
];
const NAV: [string, string][] = [
  ["Home", "hero"],
  ["How it works", "how"],
  ["Gear", "gear"],
  ["Book", "book"],
  ["Find us", "end"],
];
const DAY = 86400000;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
const ROT = [-7, 5, -3, 8, -5, 3, -8, 6, -2, 7, -6, 4];

/** A line of letters that can settle one by one. Words stay unbroken; spaces stay real. */
function Letters({ text, from = 0 }: { text: string; from?: number }) {
  let i = from;
  return (
    <>
      {text.split(" ").map((w, wi, all) => (
        <span key={wi} className="sbx-word">
          {Array.from(w).map((ch, ci) => {
            const n = i++;
            return (
              <span key={ci} className="sbx-ch" style={vars({ "--i": n, "--r": `${ROT[n % ROT.length]}deg` })}>
                {ch}
              </span>
            );
          })}
          {wi < all.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export default function Saltbox({
  brand = "saltbox",
  lead = "Your",
  words = ["board", "wetsuit", "lantern", "blanket"],
  verb = "is",
  lineTwo = "waiting on the sand.",
  tagline = "Surf and camp gear for rent, picked up at the beach",
  introTitle = ["Surf and camp gear,", "rented by the day"],
  intro = "Book by 20:00 and we pack it overnight. From 07:00 it waits in a numbered box above the beach, opened with the code we text you. Leave it in the box when you go.",
  gear = GEAR,
  beaches = ["Praia Lontra", "Ponta Areia", "Baía Funda"],
  kitPrice = 19,
  closing = "See you on the sand.",
  photo = "/design/websites/saltbox/coast.webp",
  accent = "#1d6f66",
  interval = 2600,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onReserve,
}: SaltboxProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const preRef = useRef<HTMLSpanElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const postRef = useRef<HTMLSpanElement>(null);
  const flipRef = useRef<number[] | null>(null);
  const glideRef = useRef<(id: string) => void>(() => {});
  const audioRef = useRef<AudioContext | null>(null);
  const live = useRef({ sound, autoplay, interval, onReserve });
  live.current = { sound, autoplay, interval, onReserve };

  const [armed, setArmed] = useState(false);
  const [wi, setWi] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [active, setActive] = useState(0);
  const [onPhoto, setOnPhoto] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [hot, setHot] = useState(-1);
  const [pick, setPick] = useState(0);
  const [nights, setNights] = useState(2);
  const [beach, setBeach] = useState(0);
  const [kits, setKits] = useState(2);
  const [held, setHeld] = useState(false);
  const [base] = useState(() => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    return d.getTime() + DAY;
  });
  const gearHover = useRef(false);
  const gearSeen = useRef(false);
  const lastGear = useRef(-1e9);

  const tick = (f = 1400) => {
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
      /* no sound, no problem */
    }
  };
  useEffect(() => () => void audioRef.current?.close(), []);

  /* arm the entrance before the first paint: letters settle from the first frame, never flash */
  useIso(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    const sc = flow ? null : scRef.current;
    if (root) {
      const box = sc ? sc.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
      for (const el of Array.from(root.querySelectorAll<HTMLElement>(".sbx-rv"))) {
        const r = el.getBoundingClientRect();
        if (r.top < box.bottom && r.bottom > box.top) el.classList.add("sbx-in");
      }
    }
    setArmed(true);
  }, [flow]);

  /* reveals and the section the nav points at, read from the box that scrolls */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scroller = flow ? null : scRef.current;
    const rv = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) {
            e.target.classList.add("sbx-in");
            rv.unobserve(e.target);
          }
      },
      { root: scroller, threshold: 0.15 },
    );
    root.querySelectorAll(".sbx-rv").forEach((el) => rv.observe(el));
    const ids = NAV.map((n) => n[1]);
    const sec = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const i = ids.indexOf((e.target as HTMLElement).dataset.nav ?? "");
          if (i >= 0) setActive(i);
          if ((e.target as HTMLElement).dataset.nav === "gear") gearSeen.current = true;
        }
      },
      { root: scroller, rootMargin: "-46% 0px -46% 0px" },
    );
    root.querySelectorAll("[data-nav]").forEach((el) => sec.observe(el));
    const gearEl = root.querySelector(".sbx-gear");
    const gv = new IntersectionObserver(([e]) => (gearSeen.current = e.isIntersecting), { root: scroller, threshold: 0.25 });
    if (gearEl) gv.observe(gearEl);
    const hero = heroRef.current;
    const ho = new IntersectionObserver(([e]) => setOnPhoto(e.intersectionRatio > 0.12), { root: scroller, threshold: [0, 0.08, 0.12, 0.16, 0.3] });
    if (hero) ho.observe(hero);
    const giant = root.querySelector(".sbx-giant");
    const eo = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting), { root: scroller, threshold: 0.2 });
    if (giant) eo.observe(giant);
    return () => {
      eo.disconnect();
      rv.disconnect();
      sec.disconnect();
      gv.disconnect();
      ho.disconnect();
    };
  }, [flow]);

  /* the word that swaps: measured just before, so the line can glide to its new centre */
  useEffect(() => {
    if (!autoplay || words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const hero = heroRef.current;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (hero) io.observe(hero);
    const id = window.setInterval(
      () => {
        if (!visible || document.hidden) return;
        const els = [preRef.current, slotRef.current, postRef.current];
        flipRef.current = els.map((el) => el?.getBoundingClientRect().left ?? 0);
        setSwapped(true);
        setWi((n) => n + 1);
      },
      Math.max(1400, interval),
    );
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [autoplay, interval, words.length]);
  useIso(() => {
    const old = flipRef.current;
    if (!old) return;
    flipRef.current = null;
    [preRef.current, slotRef.current, postRef.current].forEach((el, k) => {
      if (!el) return;
      const dx = old[k] - el.getBoundingClientRect().left;
      if (Math.abs(dx) < 0.5) return;
      el.style.transition = "none";
      el.style.transform = `translateX(${dx}px)`;
      void el.offsetWidth;
      el.style.transition = "";
      el.style.transform = "";
    });
  }, [wi]);

  /* the active pill: its two edges are registered custom properties with their own springs */
  const placePill = (i: number, key: "g" | "h") => {
    const tr = trackRef.current;
    const b = btnRefs.current[i];
    if (!tr || !b) return;
    const l = b.offsetLeft;
    const r = l + b.offsetWidth;
    if (key === "g") {
      const prev = parseFloat(tr.style.getPropertyValue("--sbx-gl") || "0");
      tr.dataset.dir = l >= prev ? "r" : "l";
    }
    tr.style.setProperty(`--sbx-${key}l`, `${l}px`);
    tr.style.setProperty(`--sbx-${key}r`, `${r}px`);
  };
  useIso(() => placePill(active, "g"), [active]);
  useEffect(() => {
    const tr = trackRef.current;
    if (!tr) return;
    const again = () => {
      tr.classList.add("sbx-snap");
      placePill(active, "g");
      requestAnimationFrame(() => tr.classList.remove("sbx-snap"));
    };
    const ro = new ResizeObserver(again);
    ro.observe(tr);
    document.fonts?.ready.then(again).catch(() => {});
    return () => ro.disconnect();
  }, [active]);
  const hoverAt = (i: number) => {
    const tr = trackRef.current;
    if (!tr) return;
    if (!tr.classList.contains("sbx-hov")) {
      tr.classList.add("sbx-snap");
      placePill(i, "h");
      requestAnimationFrame(() => tr.classList.remove("sbx-snap"));
      tr.classList.add("sbx-hov");
    } else placePill(i, "h");
    tr.classList.toggle("sbx-hov-on", i === active);
  };
  const hoverOut = () => trackRef.current?.classList.remove("sbx-hov", "sbx-hov-on");

  /* the tour, and the glide a nav pill asks for: one mover, rAF only while it moves */
  useEffect(() => {
    const root = rootRef.current;
    const sc = scRef.current;
    if (flow || !root || !sc) {
      glideRef.current = (id) => {
        const el = root?.querySelector(`[data-nav="${id}"]`);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
      };
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = (el: Element) => el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
    const stops = () => {
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      const out = [0];
      for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"))) {
        const y = clamp(Math.round(top(el) - Number(el.dataset.stop || 0) * sc.clientHeight), 0, max);
        if (y - out[out.length - 1] > sc.clientHeight * 0.4) out.push(y);
      }
      if (max - out[out.length - 1] > sc.clientHeight * 0.25) out.push(max);
      else out[out.length - 1] = max;
      return out;
    };
    let raf = 0;
    let timer = 0;
    let visible = true;
    let from = 0;
    let to = 0;
    let dur = 0;
    let t0 = 0;
    let moving = false;
    let pausedUntil = 0;
    const auto = tour && !reduce;
    const rest = (y: number, list: number[]) => {
      const i = list.indexOf(y);
      return i <= 0 ? 6400 : i === list.length - 1 ? 3600 : 4400;
    };
    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      if (!auto) return;
      timer = window.setTimeout(next, ms);
    };
    const frame = (t: number) => {
      raf = 0;
      const p = clamp((t - t0) / dur);
      sc.scrollTop = from + (to - from) * ease(p);
      if (p < 1) raf = requestAnimationFrame(frame);
      else {
        moving = false;
        schedule(Math.max(rest(to, stops()), pausedUntil - performance.now()));
      }
    };
    const move = (y: number, d?: number) => {
      from = sc.scrollTop;
      to = y;
      dur = reduce ? 1 : (d ?? clamp(900 + Math.abs(to - from) * 0.4, 1100, 1600));
      t0 = performance.now();
      moving = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    function next() {
      if (!visible || document.hidden) return schedule(1200);
      const now = performance.now();
      if (now < pausedUntil) return schedule(pausedUntil - now);
      const list = stops();
      const at = scRef.current?.scrollTop ?? 0;
      const y = list.find((v) => v > at + 8);
      move(y ?? 0, y === undefined ? 1700 : undefined);
    }
    const pause = () => {
      pausedUntil = performance.now() + 8000;
      if (moving && !navMove) {
        cancelAnimationFrame(raf);
        raf = 0;
        moving = false;
      }
      schedule(8000);
    };
    let navMove = false;
    glideRef.current = (id) => {
      const el = root.querySelector(`[data-nav="${id}"]`);
      if (!el) return;
      navMove = true;
      move(clamp(top(el), 0, sc.scrollHeight - sc.clientHeight));
      window.setTimeout(() => (navMove = false), 50);
      pausedUntil = performance.now() + 9000;
    };
    const evs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evs.forEach((e) => root.addEventListener(e, pause, { passive: true }));
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root);
    schedule(6400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      io.disconnect();
      evs.forEach((e) => root.removeEventListener(e, pause));
    };
  }, [tour, flow]);

  /* the gear tiles take turns, as if someone were pointing at them */
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || !gearSeen.current || gearHover.current || performance.now() - lastGear.current < 6000) return;
      setHot((h) => (h + 1) % Math.max(1, gear.length));
    }, 2200);
    return () => window.clearInterval(id);
  }, [autoplay, gear.length]);

  useEffect(() => {
    if (!held) return;
    const id = window.setTimeout(() => setHeld(false), 3200);
    return () => window.clearTimeout(id);
  }, [held]);

  const go = (i: number) => {
    setActive(i);
    tick(1300 + i * 90);
    glideRef.current(NAV[i][1]);
  };
  const navKey = (e: RKeyboardEvent) => {
    const n = NAV.length;
    let i = -1;
    if (e.key === "ArrowRight") i = (active + 1) % n;
    else if (e.key === "ArrowLeft") i = (active - 1 + n) % n;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    if (i < 0) return;
    e.preventDefault();
    go(i);
    btnRefs.current[i]?.focus();
  };

  const fmt = (d: number) => new Date(base + d * DAY).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const total = kits * nights * kitPrice;
  const box = ((beach * 17 + kits * 5 + pick * 3) % 40) + 1;
  const beachName = beaches[beach % Math.max(1, beaches.length)] ?? "";
  const reserve = () => {
    tick(1700);
    setHeld(true);
    live.current.onReserve?.({ pickup: fmt(pick), back: fmt(pick + nights), beach: beachName, kits, total });
  };

  const n = Math.max(1, words.length);
  const cur = ((wi % n) + n) % n;
  const prev = (cur - 1 + n) % n;
  const leadLen = lead.length;
  const tail = `${verb}`;

  return (
    <div
      ref={rootRef}
      className={`sbx-root${flow ? " sbx-flow" : ""}${armed ? " sbx-armed" : ""}${swapped ? " sbx-swapped" : ""}`}
      style={vars({ "--sbx-acc": accent })}
    >
      <style>{CSS}</style>
      <div ref={scRef} className="sbx-scroll" data-design-scroll="">
        <section ref={heroRef} className="sbx-hero" data-nav="hero" aria-label={`${brand}: ${tagline}`}>
          <div className="sbx-frame">
            <img className="sbx-photo" src={photo} alt="A surfer with an upright board on a bluff above a calm sea, a sand path through the succulents" width={2000} height={1125} fetchPriority="high" decoding="async" draggable={false} />
            <span className="sbx-haze" aria-hidden="true" />
          </div>
          <p className="sbx-mark">{brand}</p>
          <h1 className="sbx-h">
            <span className="sbx-sr">{`${lead} ${words[cur] ?? ""} ${verb} ${lineTwo}`}</span>
            <span className="sbx-line" aria-hidden="true">
              <span ref={preRef} className="sbx-flip">
                <Letters text={lead} />{" "}
              </span>
              <span ref={slotRef} className="sbx-slot sbx-flip">
                {words.map((w, i) => (
                  <span key={i} className={`sbx-w ${i === cur ? "sbx-on" : i === prev && swapped ? "sbx-out" : "sbx-wait"}`}>
                    {Array.from(w).map((ch, j) => (
                      <span key={j} className="sbx-ch" style={vars({ "--i": leadLen + j, "--j": j, "--r": `${ROT[(leadLen + j) % ROT.length]}deg` })}>
                        {ch}
                      </span>
                    ))}
                  </span>
                ))}
              </span>
              <span ref={postRef} className="sbx-flip">
                {" "}
                <Letters text={tail} from={leadLen + 7} />
              </span>
            </span>
            <span className="sbx-line" aria-hidden="true">
              <Letters text={lineTwo} from={leadLen + 10} />
            </span>
          </h1>
          <p className="sbx-tag">{tagline}</p>
        </section>

        <section className="sbx-how" data-nav="how" data-stop="0" aria-label="How it works">
          <h2 className="sbx-h2 sbx-rv">
            <span>{introTitle[0]}</span>
            <span>{introTitle[1]}</span>
          </h2>
          <p className="sbx-p sbx-rv">{intro}</p>
          <button type="button" className="sbx-link sbx-rv" onClick={() => go(3)}>
            How pickup works
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 9 9 3M4.2 3H9v4.8" />
            </svg>
          </button>
        </section>

        <section className="sbx-gear" data-nav="gear" data-stop="0.08" aria-label="Gear for rent">
          <div className="sbx-gh sbx-rv">
            <h2 className="sbx-h3">Gear for rent</h2>
            <button type="button" className="sbx-all" onClick={() => tick(1500)}>
              See all
            </button>
          </div>
          <ul
            className="sbx-grid"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") gearHover.current = true;
            }}
            onPointerLeave={() => {
              gearHover.current = false;
              lastGear.current = performance.now() - 3000;
            }}
          >
            {gear.map((g, i) => (
              <li key={g.name} className="sbx-tile sbx-rv" style={vars({ "--k": i })}>
                <div className={hot === i ? "sbx-hot" : undefined}>
                <button
                  type="button"
                  className="sbx-tb"
                  aria-label={`${g.name}, €${g.price} a day`}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    lastGear.current = performance.now();
                    setHot(i);
                  }}
                  onFocus={() => {
                    lastGear.current = performance.now();
                    setHot(i);
                  }}
                  onClick={() => {
                    lastGear.current = performance.now();
                    setHot(i);
                    tick(1250 + i * 120);
                  }}
                >
                  <span className="sbx-img">
                    <img src={g.img} alt={g.alt} width={1000} height={1333} loading="lazy" decoding="async" draggable={false} />
                  </span>
                  <span className="sbx-price" aria-hidden="true">
                    <b>€{g.price}</b> / day
                  </span>
                </button>
                <div className="sbx-cap">
                  <b>{g.name}</b>
                  <span>{g.line}</span>
                </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="sbx-book" data-nav="book" data-stop="0" aria-label="Book a box">
          <div className="sbx-bh sbx-rv">
            <h2 className="sbx-h3">Book the box</h2>
            <p>Pay at the box. Cancel free until 20:00 the night before.</p>
          </div>
          <div className="sbx-strip sbx-rv" role="group" aria-label="Your booking">
            <div className="sbx-f">
              <span className="sbx-fl">Pick up</span>
              <div className="sbx-fv">
                <button type="button" aria-label="A day earlier" disabled={pick === 0} onClick={() => (setPick((p) => Math.max(0, p - 1)), tick(1100))}>
                  <Chev left />
                </button>
                <output>{fmt(pick)}</output>
                <button type="button" aria-label="A day later" onClick={() => (setPick((p) => Math.min(60, p + 1)), tick(1300))}>
                  <Chev />
                </button>
              </div>
            </div>
            <div className="sbx-f">
              <span className="sbx-fl">Return</span>
              <div className="sbx-fv">
                <button type="button" aria-label="One day fewer" disabled={nights <= 1} onClick={() => (setNights((d) => Math.max(1, d - 1)), tick(1100))}>
                  <Chev left />
                </button>
                <output>{fmt(pick + nights)}</output>
                <button type="button" aria-label="One day more" disabled={nights >= 14} onClick={() => (setNights((d) => Math.min(14, d + 1)), tick(1300))}>
                  <Chev />
                </button>
              </div>
            </div>
            <label className="sbx-f sbx-fs">
              <span className="sbx-fl">Pickup beach</span>
              <select
                value={beach}
                onChange={(e) => {
                  setBeach(Number(e.target.value));
                  tick(1400);
                }}
              >
                {beaches.map((b, i) => (
                  <option key={b} value={i}>
                    {b}
                  </option>
                ))}
              </select>
              <Chev down />
            </label>
            <div className="sbx-f">
              <span className="sbx-fl">Surf kits</span>
              <div className="sbx-fv sbx-step">
                <button type="button" aria-label="One kit fewer" disabled={kits <= 1} onClick={() => (setKits((k) => Math.max(1, k - 1)), tick(1100))}>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6h7" />
                  </svg>
                </button>
                <output aria-live="polite">{kits}</output>
                <button type="button" aria-label="One kit more" disabled={kits >= 8} onClick={() => (setKits((k) => Math.min(8, k + 1)), tick(1300))}>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6h7M6 2.5v7" />
                  </svg>
                </button>
              </div>
            </div>
            <button type="button" className={`sbx-go${held ? " sbx-held" : ""}`} onClick={reserve}>
              <span className="sbx-gs">
                <span className={held ? "sbx-out" : "sbx-on"}>
                  Reserve {kits} {kits === 1 ? "kit" : "kits"}
                </span>
                <span className={held ? "sbx-on" : "sbx-wait"}>Held for 15 min</span>
              </span>
            </button>
          </div>
          <p className="sbx-sum sbx-rv" aria-live="polite">
            <span>
              {kits} {kits === 1 ? "kit" : "kits"} × {nights} {nights === 1 ? "day" : "days"} × €{kitPrice} = <b>€{total}</b>
            </span>
            <span>
              Box {box}, {beachName}, ready at 07:00
            </span>
            <span>A kit is a board, a wetsuit and a wax comb</span>
          </p>
        </section>

        <section className="sbx-end" data-nav="end" data-stop="0" aria-label="Find us">
          <div className="sbx-frame sbx-frame2">
            <img className="sbx-photo2" src={photo} alt="" width={2000} height={1125} loading="lazy" decoding="async" draggable={false} />
            <div className="sbx-endc">
              <h2 className="sbx-h2 sbx-rv">{closing}</h2>
              <button type="button" className="sbx-all sbx-big sbx-rv" onClick={() => go(3)}>
                Reserve a box
              </button>
            </div>
          </div>
          <footer className="sbx-foot sbx-rv">
            <span>© 2026 {brand}</span>
            <span>Boxes 1 to 40, above Praia Lontra</span>
            <span>Open 07:00 to 21:00, every day</span>
            <span>hola@saltbox.pt</span>
          </footer>
          <p className="sbx-giant sbx-rv" aria-hidden="true">
            <Letters text={brand} />
          </p>
        </section>
      </div>

      <nav className={`sbx-nav${onPhoto ? "" : " sbx-solid"}${atEnd ? " sbx-gone" : ""}`} aria-label="Sections">
        <div ref={trackRef} className="sbx-track" onKeyDown={navKey} onPointerLeave={hoverOut}>
          <span className="sbx-ghost" aria-hidden="true">
            <span>
              <i />
            </span>
          </span>
          <span className="sbx-pill" aria-hidden="true">
            <span>
              <i />
            </span>
          </span>
          {NAV.map(([label], i) => (
            <button
              key={label}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              className={i === active ? "sbx-cur" : undefined}
              aria-current={i === active ? "true" : undefined}
              tabIndex={i === active ? 0 : -1}
              onPointerEnter={(e) => e.pointerType === "mouse" && hoverAt(i)}
              onClick={() => go(i)}
            >
              <span className="sbx-t">{label}</span>
              <span className="sbx-ta" aria-hidden="true">
                {label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function Chev({ left, down }: { left?: boolean; down?: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={down ? "sbx-dn" : undefined}>
      <path d={down ? "M3 4.5 6 7.5l3-3" : left ? "M7.5 3 4.5 6l3 3" : "M4.5 3l3 3-3 3"} />
    </svg>
  );
}

const SPRING = "linear(0,0.061,0.202,0.372,0.54,0.689,0.809,0.899,0.963,1.003,1.026,1.036,1.038,1.035,1.029,1.023,1.016,1.011,1.006,1.003,1.001,1)";
const BOUNCE = "linear(0,0.052,0.18,0.347,0.526,0.694,0.839,0.954,1.038,1.091,1.119,1.126,1.119,1.103,1.081,1.059,1.038,1.019,1.005,0.995,0.988,0.985,0.984,0.985,0.987,0.99,0.993,0.995,0.998,0.999,1)";

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Funnel+Display:wght@500..800&family=Spline+Sans+Mono:wght@400..600&display=swap");
@property --sbx-gl{syntax:"<length>";inherits:true;initial-value:0px}
@property --sbx-gr{syntax:"<length>";inherits:true;initial-value:0px}
@property --sbx-hl{syntax:"<length>";inherits:true;initial-value:0px}
@property --sbx-hr{syntax:"<length>";inherits:true;initial-value:0px}
.sbx-root{--paper:#f3efe7;--sand:#e9e1d2;--ink:#14262a;--ink2:#5a6462;--rule:rgba(20,38,42,.1);--sbx-acc:#1d6f66;
  --soft:color-mix(in oklab,var(--sbx-acc) 52%,#e3f1ec);--spring:${SPRING};--bounce:${BOUNCE};
  --disp:"Funnel Display",ui-sans-serif,system-ui,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --mono:"Spline Sans Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;
  container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);
  background:var(--paper);color:var(--ink);font-family:var(--disp);font-size:16px;line-height:1.3;color-scheme:light;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.sbx-root *,.sbx-root ::before,.sbx-root ::after{box-sizing:border-box}
.sbx-root :where(h1,h2,p,ul,li,figure){margin:0;padding:0;list-style:none}
.sbx-root :where(h1,h2){font-size:inherit;font-weight:inherit}
.sbx-root :where(button,select){font:inherit;color:inherit;letter-spacing:inherit;background:none;border:0;border-radius:0;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.sbx-root :where(img,svg){display:block;max-width:none}
.sbx-root :where(button,select):focus-visible{outline:2px solid var(--sbx-acc);outline-offset:3px}
.sbx-root svg path{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.sbx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sbx-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.sbx-scroll::-webkit-scrollbar{display:none}
.sbx-flow{height:auto;overflow:visible}
.sbx-flow .sbx-scroll{position:static;overflow:visible}

/* ---------------- the hero: one photo in an inset frame, the words in its sky */
.sbx-hero{position:relative;height:var(--design-h,100svh);min-height:560px;padding:.9cqi}
.sbx-flow .sbx-hero{height:100svh}
.sbx-frame{position:relative;height:100%;border-radius:1.6cqi;overflow:hidden;background:#cfd3cc;isolation:isolate}
.sbx-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%;transform-origin:54% 62%;user-select:none}
.sbx-armed .sbx-photo{animation:sbx-push 16s cubic-bezier(.4,0,.6,1) infinite alternate}
@keyframes sbx-push{from{transform:scale(1.002)}to{transform:scale(1.075)}}
.sbx-haze{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(243,239,231,.34) 0%,rgba(243,239,231,0) 38%),linear-gradient(0deg,rgba(14,28,24,.22) 0%,rgba(14,28,24,0) 24%)}
.sbx-mark{position:absolute;left:0;right:0;top:2.5cqi;text-align:center;font-weight:700;font-size:1.9cqi;letter-spacing:-.045em;line-height:1;color:var(--ink)}
.sbx-h{position:absolute;left:0;right:0;top:18.5%;display:flex;flex-direction:column;align-items:center;text-align:center;
  font-weight:700;font-size:6.2cqi;line-height:1.02;letter-spacing:-.04em;color:var(--ink);pointer-events:none}
.sbx-line{display:block;white-space:nowrap}
.sbx-word{display:inline-block;white-space:pre}
.sbx-ch{display:inline-block}
.sbx-flip{display:inline-block;white-space:pre;will-change:transform;transition:transform .8s var(--spring)}
.sbx-armed .sbx-hero .sbx-ch,.sbx-armed .sbx-giant.sbx-in .sbx-ch{animation:sbx-settle 1s var(--bounce) both;animation-delay:calc(140ms + var(--i)*34ms)}
@keyframes sbx-settle{from{opacity:0;transform:translateY(-.42em) rotate(var(--r))}38%{opacity:1}to{opacity:1;transform:none}}
.sbx-slot{position:relative;clip-path:inset(-.06em -60% -.24em -60%)}
.sbx-w{display:inline-block;white-space:pre}
.sbx-w .sbx-ch{transition:transform .78s var(--spring),opacity .3s ease;transition-delay:calc(var(--j)*26ms)}
.sbx-w.sbx-wait,.sbx-w.sbx-out{position:absolute;left:0;top:0}
.sbx-w.sbx-wait .sbx-ch{opacity:0;transform:translateY(1.08em);transition:none}
.sbx-w.sbx-out .sbx-ch{opacity:0;transform:translateY(-1.08em);transition-duration:.6s,.42s;transition-delay:calc(var(--j)*14ms)}
.sbx-swapped .sbx-slot .sbx-ch,.sbx-w:not(.sbx-on) .sbx-ch{animation:none !important}
.sbx-tag{position:absolute;left:0;right:0;top:calc(18.5% + 14.6cqi);text-align:center;font-family:var(--mono);font-size:.86cqi;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--ink);opacity:.78}
.sbx-armed .sbx-tag{animation:sbx-fade .9s .9s ease both}
@keyframes sbx-fade{from{opacity:0;transform:translateY(.5cqi)}}

/* ---------------- the pill nav: on the photo first, then it follows you down */
.sbx-nav{position:absolute;left:50%;bottom:3cqi;z-index:5;translate:-50% 0}
.sbx-flow .sbx-nav{position:fixed;bottom:max(18px,3cqi)}
.sbx-nav{transition:opacity .45s ease,transform .6s var(--spring)}
.sbx-nav.sbx-gone{opacity:0;transform:translateY(160%);pointer-events:none}
.sbx-track{--sbx-gl:0px;--sbx-gr:0px;--sbx-hl:0px;--sbx-hr:0px;position:relative;display:flex;padding:.26cqi;border-radius:99px;isolation:isolate;
  transition:--sbx-gl .5s var(--spring),--sbx-gr .5s var(--spring),--sbx-hl .32s var(--spring),--sbx-hr .32s var(--spring)}
.sbx-track[data-dir=r]{transition:--sbx-gl .66s var(--spring),--sbx-gr .4s var(--spring),--sbx-hl .32s var(--spring),--sbx-hr .32s var(--spring)}
.sbx-track[data-dir=l]{transition:--sbx-gl .4s var(--spring),--sbx-gr .66s var(--spring),--sbx-hl .32s var(--spring),--sbx-hr .32s var(--spring)}
.sbx-track.sbx-snap{transition:none}
.sbx-track::before,.sbx-track::after{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-2;transition:opacity .5s ease}
.sbx-track::before{background:rgba(32,44,40,.3);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}
.sbx-track::after{background:var(--ink);box-shadow:0 .8cqi 2cqi -1cqi rgba(20,38,42,.5);opacity:0}
.sbx-solid .sbx-track::before{opacity:0}
.sbx-solid .sbx-track::after{opacity:1}
/* a pill from two edges: a right-anchored rounded clip around a left-anchored rounded fill, both only translated */
.sbx-pill,.sbx-ghost{position:absolute;top:.26cqi;bottom:.26cqi;left:0;z-index:-1;pointer-events:none}
.sbx-pill>span,.sbx-ghost>span{position:absolute;top:0;bottom:0;left:0;width:1000px;border-radius:99px;overflow:hidden;transform:translateX(calc(var(--sbx-gr) - 1000px))}
.sbx-pill i,.sbx-ghost i{position:absolute;top:0;bottom:0;left:0;width:1000px;border-radius:99px;background:var(--soft);transform:translateX(calc(var(--sbx-gl) - var(--sbx-gr) + 1000px))}
.sbx-ghost>span{transform:translateX(calc(var(--sbx-hr) - 1000px))}
.sbx-ghost i{background:#fff;transform:translateX(calc(var(--sbx-hl) - var(--sbx-hr) + 1000px))}
.sbx-ghost{opacity:0;transition:opacity .25s ease}
.sbx-hov .sbx-ghost{opacity:.2}
.sbx-hov-on .sbx-ghost{opacity:0}
.sbx-track button{position:relative;display:grid;height:2.35cqi;padding:0 1.25cqi;border-radius:99px;font-family:var(--mono);font-size:.8cqi;font-weight:500;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap}
.sbx-track button>span{grid-area:1/1;align-self:center;transition:opacity .3s ease}
.sbx-t{color:#fff}
.sbx-ta{color:#0f2421;opacity:0}
.sbx-track .sbx-cur .sbx-t{opacity:0}
.sbx-track .sbx-cur .sbx-ta{opacity:1}

/* ---------------- how it works: one statement in a lot of room */
.sbx-how{display:flex;flex-direction:column;align-items:center;text-align:center;padding:16.5cqi 0 15cqi}
.sbx-h2{font-weight:700;font-size:3.75cqi;line-height:1.02;letter-spacing:-.035em}
.sbx-h2 span{display:block}
.sbx-p{margin-top:2.3cqi !important;max-width:36cqi;font-family:var(--mono);font-size:.98cqi;line-height:1.6;color:var(--ink);text-wrap:pretty}
.sbx-link{margin-top:2.6cqi;display:inline-flex;align-items:center;gap:.4cqi;font-family:var(--mono);font-size:.84cqi;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--sbx-acc);padding:.4cqi 0}
.sbx-link svg{width:.84cqi;height:.84cqi;transition:transform .35s var(--spring)}
.sbx-link:hover svg{transform:translate(.15cqi,-.15cqi)}

/* reveals: visible by default, armed only after mount */
.sbx-rv{transition:opacity .9s ease,transform 1s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--k,0)*90ms)}
.sbx-armed .sbx-rv:not(.sbx-in){opacity:0;transform:translateY(2.2cqi)}
.sbx-armed .sbx-giant.sbx-rv:not(.sbx-in){opacity:1;transform:none}
.sbx-armed .sbx-giant:not(.sbx-in) .sbx-ch{opacity:0}

/* ---------------- gear: a big left title, an accent pill, three tiles that lean in */
.sbx-gear{padding:0 2.8cqi 10cqi}
.sbx-gh{display:flex;align-items:center;justify-content:space-between;margin-bottom:2.2cqi}
.sbx-h3{font-weight:700;font-size:4.3cqi;line-height:1;letter-spacing:-.04em}
.sbx-all{height:2.5cqi;padding:0 2.1cqi;border-radius:99px;background:var(--sbx-acc);color:#fff;font-family:var(--mono);font-size:.8cqi;font-weight:600;letter-spacing:.09em;text-transform:uppercase;transition:transform .3s var(--spring)}
.sbx-all:hover{transform:scale(1.04)}
.sbx-all:active{transform:scale(.97)}
.sbx-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:1.1cqi}
.sbx-tile{min-width:0}
.sbx-tb{position:relative;display:block;width:100%;height:34cqi;cursor:pointer;transform-origin:50% 90%;transition:transform .7s var(--spring)}
.sbx-img{position:absolute;inset:0;border-radius:1.1cqi;overflow:hidden;background:#ece6dc}
.sbx-img img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.2,.8,.2,1)}
.sbx-tile:nth-child(1) .sbx-img img{object-position:50% 68%}
.sbx-tile:nth-child(2) .sbx-img img{object-position:44% 60%}
.sbx-tile:nth-child(3) .sbx-img img{object-position:50% 56%}
.sbx-price{position:absolute;left:1cqi;top:1cqi;height:2.3cqi;display:inline-flex;align-items:center;gap:.35cqi;padding:0 1cqi;border-radius:99px;background:var(--paper);color:var(--ink);
  font-family:var(--mono);font-size:.84cqi;letter-spacing:.02em;opacity:0;transform:translateY(-.6cqi) scale(.92);transform-origin:0 50%;transition:opacity .25s ease,transform .5s var(--spring)}
.sbx-price b{font-family:var(--disp);font-weight:700;font-size:1.25cqi;letter-spacing:-.02em}
.sbx-hot .sbx-tb{transform:rotate(-1.6deg) translateY(-.6cqi)}
.sbx-tile:nth-child(2n) .sbx-hot .sbx-tb{transform:rotate(1.6deg) translateY(-.6cqi)}
.sbx-hot .sbx-img img{transform:scale(1.045)}
.sbx-hot .sbx-price{opacity:1;transform:none}
.sbx-cap{display:flex;flex-direction:column;gap:.25cqi;padding:1.2cqi .2cqi 0}
.sbx-cap b{font-weight:600;font-size:1.32cqi;letter-spacing:-.02em;line-height:1.15}
.sbx-cap span{font-family:var(--mono);font-size:.84cqi;color:var(--ink2)}

/* ---------------- booking: one strip on sand */
.sbx-book{background:var(--sand);padding:9cqi 2.8cqi 9.5cqi;border-radius:2.4cqi 2.4cqi 0 0}
.sbx-bh{display:flex;align-items:flex-end;justify-content:space-between;gap:4cqi;margin-bottom:3cqi}
.sbx-bh p{max-width:25cqi;font-family:var(--mono);font-size:.92cqi;line-height:1.55;color:var(--ink2);text-align:right}
.sbx-strip{display:grid;grid-template-columns:1fr 1fr 1.05fr .85fr auto;align-items:center;min-height:6.4cqi;padding:.55cqi .55cqi .55cqi 2.2cqi;border-radius:99px;background:var(--paper);box-shadow:0 1.6cqi 3cqi -2.2cqi rgba(60,46,20,.35)}
.sbx-f{position:relative;display:flex;flex-direction:column;gap:.3cqi;padding:0 1.6cqi;min-width:0}
.sbx-f+.sbx-f{border-left:1px solid var(--rule)}
.sbx-f:first-child{padding-left:0}
.sbx-fl{font-family:var(--mono);font-size:.74cqi;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}
.sbx-fv{display:flex;align-items:center;gap:.4cqi}
.sbx-fv output,.sbx-f select{font-weight:600;font-size:1.45cqi;letter-spacing:-.02em;line-height:1.1;white-space:nowrap;font-variant-numeric:tabular-nums}
.sbx-fv output{min-width:0;flex:0 1 auto}
.sbx-fv button{flex:none;width:1.9cqi;height:1.9cqi;border-radius:50%;display:grid;place-items:center;color:var(--ink);transition:background-color .2s,transform .2s var(--spring)}
.sbx-fv button:hover{background:rgba(20,38,42,.07)}
.sbx-fv button:active{transform:scale(.9)}
.sbx-fv button:disabled{opacity:.25;cursor:default;background:none}
.sbx-fv svg{width:.95cqi;height:.95cqi}
.sbx-fv button:first-child{order:0}
.sbx-step output{min-width:1.6cqi;text-align:center}
.sbx-fs select{width:100%;padding-right:1.6cqi;text-overflow:ellipsis;overflow:hidden}
.sbx-fs .sbx-dn{position:absolute;right:1.6cqi;bottom:.35cqi;width:.95cqi;height:.95cqi;pointer-events:none}
.sbx-go{height:5.3cqi;padding:0 2.6cqi;border-radius:99px;background:var(--sbx-acc);color:#fff;font-weight:600;font-size:1.25cqi;letter-spacing:-.01em;transition:transform .35s var(--spring)}
.sbx-go:hover{transform:scale(1.03)}
.sbx-go:active{transform:scale(.97)}
.sbx-gs{display:inline-grid;overflow:hidden;padding:.1em 0}
.sbx-gs>span{grid-area:1/1;white-space:nowrap;transition:transform .6s var(--spring),opacity .3s ease}
.sbx-gs>.sbx-wait{transform:translateY(110%);opacity:0}
.sbx-gs>.sbx-out{transform:translateY(-110%);opacity:0}
.sbx-sum{display:flex;gap:0;justify-content:center;margin-top:2.2cqi !important;font-family:var(--mono);font-size:.88cqi;color:var(--ink2);font-variant-numeric:tabular-nums}
.sbx-sum b{color:var(--ink);font-weight:600}
.sbx-sum span+span::before{content:"";display:inline-block;width:.35cqi;height:.35cqi;border-radius:50%;background:var(--sbx-acc);margin:0 1.4cqi;vertical-align:.18cqi}

/* ---------------- the closing scene: the same coast, closer, and the name set huge */
.sbx-end{background:var(--paper);padding:.9cqi .9cqi 0;overflow:hidden}
.sbx-frame2{height:40cqi}
.sbx-photo2{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:54% 58%;transform:scale(1.55);transform-origin:54% 60%}
.sbx-endc{position:absolute;left:0;right:0;top:4.6cqi;display:flex;flex-direction:column;align-items:center;gap:2.2cqi;text-align:center}
.sbx-endc .sbx-h2{font-size:4.6cqi}
.sbx-big{height:3.4cqi;padding:0 2.4cqi;font-size:.88cqi}
.sbx-foot{display:flex;justify-content:space-between;padding:2.2cqi 1.9cqi 0;font-family:var(--mono);font-size:.84cqi;color:var(--ink2)}
.sbx-giant{text-align:center;font-weight:800;font-size:27.5cqi;line-height:.76;letter-spacing:-.06em;margin:1.4cqi 0 -3.2cqi !important;color:var(--ink);white-space:nowrap}

/* ---------------- the phone: recomposed, not shrunk */
@container (max-width:640px){
  .sbx-hero{padding:8px}
  .sbx-frame{border-radius:18px}
  .sbx-photo{object-position:54% 60%}
  .sbx-mark{top:22px;font-size:22px}
  .sbx-h{top:15%;font-size:9.9cqi;line-height:1.04}
  .sbx-tag{top:calc(15% + 24cqi);font-size:10.5px;padding:0 12%;line-height:1.5}
  .sbx-nav{bottom:20px;max-width:calc(100% - 24px)}
  .sbx-track{padding:3px}
  .sbx-pill,.sbx-ghost{top:3px;bottom:3px}
  .sbx-track button{height:34px;padding:0 9px;font-size:9.5px;letter-spacing:.05em}
  .sbx-how{padding:96px 24px 88px}
  .sbx-h2{font-size:9cqi}
  .sbx-p{max-width:none;font-size:13px;margin-top:20px !important}
  .sbx-link{font-size:12px;margin-top:22px}
  .sbx-link svg{width:12px;height:12px}
  .sbx-gear{padding:0 16px 80px}
  .sbx-gh{margin-bottom:20px}
  .sbx-h3{font-size:10cqi}
  .sbx-all{height:34px;padding:0 16px;font-size:11px}
  .sbx-grid{grid-template-columns:1fr 1fr;gap:10px}
  .sbx-tile:first-child{grid-column:1/-1}
  .sbx-tb{height:62cqi}
  .sbx-tile:first-child .sbx-tb{height:72cqi}
  .sbx-img{border-radius:14px}
  .sbx-price{left:10px;top:10px;height:28px;padding:0 10px;font-size:11px}
  .sbx-price b{font-size:15px}
  .sbx-cap{padding-top:10px;gap:2px}
  .sbx-cap b{font-size:15px}
  .sbx-cap span{font-size:11px}
  .sbx-book{padding:64px 16px 72px;border-radius:24px 24px 0 0}
  .sbx-bh{flex-direction:column;align-items:flex-start;gap:12px;margin-bottom:24px}
  .sbx-bh p{text-align:left;max-width:none;font-size:12px}
  .sbx-strip{grid-template-columns:1fr 1fr;border-radius:24px;padding:16px;gap:16px 0}
  .sbx-f{padding:0 12px}
  .sbx-f:nth-child(odd){padding-left:0;border-left:0}
  .sbx-fl{font-size:10px}
  .sbx-fv output,.sbx-f select{font-size:17px}
  .sbx-fv button{width:30px;height:30px}
  .sbx-fv svg,.sbx-fs .sbx-dn{width:13px;height:13px}
  .sbx-fs .sbx-dn{right:12px;bottom:4px}
  .sbx-go{grid-column:1/-1;height:52px;font-size:16px}
  .sbx-sum{flex-direction:column;gap:6px;align-items:center;text-align:center;font-size:11.5px;margin-top:18px !important}
  .sbx-sum span+span::before{display:none}
  .sbx-end{padding:8px 8px 0}
  .sbx-frame2{height:150cqi}
  .sbx-photo2{transform:scale(1.25)}
  .sbx-endc{top:56px;gap:20px}
  .sbx-endc .sbx-h2{font-size:9cqi}
  .sbx-big{height:40px;font-size:11px}
  .sbx-foot{flex-direction:column;align-items:center;gap:6px;font-size:11px;padding-top:24px}
  .sbx-giant{margin-top:20px !important;margin-bottom:-12px !important}
}
@media (prefers-reduced-motion:reduce){
  .sbx-root *,.sbx-root *::before,.sbx-root *::after{animation:none !important;transition:none !important}
}
`;
