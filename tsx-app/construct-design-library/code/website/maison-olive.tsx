"use client";
// Construct Design · maison-olive. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=maison-olive

/**
 * MAISON OLIVE · website (an industry template: the whole page, scrolling in its own box)
 *
 * A one-page site for Maison Olive, a hair and beauty studio in Príncipe Real, Lisbon (cuts, colour and
 * balayage, treatments, brows and lashes, bridal), for a salon that wants clients to book online without a
 * phone call. Warm cream, olive and espresso, Jost set very light with Cormorant Garamond italics. In order:
 * a full-bleed close-up portrait where the wordmark "maison olive" tightens from wide tracking as the photo
 * settles from a zoom and a hairline draws under it; an olive studio section with two clip-revealed photos and
 * "Hair that looks like you, on your best day."; "at maison olive," with service chips and four counters (12
 * years, 5 stylists, 140 colours a week, a dark 4.9 rating cell); the booking section; a pinned collage where
 * eight scattered, tilted photos assemble into a captioned grid under a huge "our work"; the journal (four
 * story cards); the house ritual (three oils with prices on deep olive); the team (five monogram cards); a
 * marquee of reviews; "come by" with the address, hours and an interior photo; and a giant sand wordmark footer.
 *
 * The widget is the booking: 01 service (four category tabs, each with four services, their durations and
 * prices, added with a plus that turns to a tick), 02 stylist (first available or one of five monograms), 03
 * day (eight December days, Sunday and Monday closed), 04 time (eight slots, some taken per stylist), and a
 * dark "Your visit" summary whose time and total count to the new sum on every change. Confirm opens "You're
 * booked." with a reference. When the section scrolls in, a cursor books it by itself: Colour, Balayage,
 * Gloss and tone, Inês, Thursday 11, 11:00, Confirm. A real press stops the demo and the widget is yours.
 *
 * One file, React only. Typefaces from Google Fonts (loaded in the CSS): Jost, Cormorant Garamond.
 *
 *   <MaisonOlive />
 *   <MaisonOlive flow tour={false} accent="#a0705a" />
 *
 * Props
 *   accent    the page's accent colour                          "#8a8461"
 *   images    where its pictures live                           "/design/websites/maison-olive/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: every tab, service, stylist, day and time is a button (Tab and Enter or Space); the stylists, days
 * and times are radios that report their state, and taken slots and closed days are disabled. Reduced motion:
 * every reveal, count and headline is shown finished, the collage is shown assembled, the reviews stand
 * still, and nothing plays or scrolls by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type MaisonOliveProps = {
  accent?: string;
  images?: string;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
};

/* ================================================================ the motion kit
 * Everything moves off one requestAnimationFrame loop that runs only while the design is on screen and the tab is
 * visible. Positions are measured against the design's own scroller, in its own layout pixels, so the page plays
 * the same whether it is a 440px card scaled down in the library, the open view, or (flow) a real page.
 *
 *   data-r="up|fade|left|right|scale|clip|clip-x|clip-c|blur|pop"  reveal once when it enters (data-d delay ms,
 *        data-dur ms, data-dist px)          data-split="words|chars"  each word or letter rises from its own mask
 *   data-count="320"  counts up when revealed (data-dec, data-prefix, data-suffix)
 *   data-px="0.12"    parallax inside an overflow:hidden frame        data-zoom="1.18"  settles from a zoom
 *   data-marquee="60" px a second, children duplicated once         data-progress  sets --p and --pin (0 to 1)
 *   data-header       gets the "is-scrolled" class past 40px
 */
type Rect = { top: number; bottom: number; left: number; right: number; width: number; height: number };
type Env = {
  /** a box in the design's own pixels, its top measured from the top of what is on screen */
  rect: (el: Element) => Rect;
  sy: () => number;
  vh: () => number;
  vw: () => number;
  scrollTo: (y: number) => void;
  on: (type: string, fn: () => void) => void;
  mq: (query: string) => { matches: boolean };
  timeout: (fn: () => void, ms?: number) => number;
  interval: (fn: () => void, ms?: number) => number;
  img: string;
};
type KitApi = ReturnType<typeof makeKit>;
type Reveal = { el: HTMLElement; trig: Element; type: string; d: number; dur: number; dist: number; start: number | null; done: boolean };
type Counter = { el: HTMLElement; to: number; dec: number; pre: string; suf: string; dur: number; d: number; start: number | null; done: boolean };

const ease = {
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  expo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
  quint: (t: number) => 1 - Math.pow(1 - t, 5),
};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function makeKit(frame: HTMLElement, sc: HTMLElement | null, still: boolean) {
  const t0 = performance.now();
  const now = () => performance.now() - t0;
  let dead = false;
  const timers = new Set<number>();
  const offs: (() => void)[] = [];

  // The design's own coordinates: the scroller's box is the viewport; a scaled card is divided back to layout pixels.
  const view = () => {
    if (!sc) return { top: 0, left: 0, s: 1, h: window.innerHeight, w: window.innerWidth };
    const r = sc.getBoundingClientRect();
    const s = sc.clientHeight ? r.height / sc.clientHeight || 1 : 1;
    return { top: r.top, left: r.left, s, h: sc.clientHeight, w: sc.clientWidth };
  };
  const rect = (el: Element): Rect => {
    const v = view();
    const r = el.getBoundingClientRect();
    const top = (r.top - v.top) / v.s;
    const left = (r.left - v.left) / v.s;
    return { top, left, width: r.width / v.s, height: r.height / v.s, bottom: top + r.height / v.s, right: left + r.width / v.s };
  };
  const env: Env = {
    rect,
    sy: () => (sc ? sc.scrollTop : window.scrollY),
    vh: () => view().h,
    vw: () => view().w,
    scrollTo: (y: number) => (sc ? (sc.scrollTop = y) : window.scrollTo(0, y)),
    on: (type: string, fn: () => void) => {
      if (type === "resize") {
        const ro = new ResizeObserver(() => fn());
        ro.observe(frame);
        offs.push(() => ro.disconnect());
      } else {
        const target: EventTarget = type === "scroll" && sc ? sc : window;
        target.addEventListener(type, fn, { passive: true });
        offs.push(() => target.removeEventListener(type, fn));
      }
    },
    // A width query asks about the design's box, not the window (it may be a card 440px wide on a wide screen).
    mq: (query: string) => {
      const w = /max-width:\s*(\d+)px/.exec(query);
      if (w) return { matches: view().w <= Number(w[1]) };
      const n = /min-width:\s*(\d+)px/.exec(query);
      if (n) return { matches: view().w >= Number(n[1]) };
      return window.matchMedia(query);
    },
    timeout: (fn: () => void, ms?: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!dead) fn();
      }, ms);
      timers.add(id);
      return id;
    },
    interval: (fn: () => void, ms?: number) => {
      const id = window.setInterval(() => !dead && fn(), ms);
      timers.add(id);
      return id;
    },
    img: "",
  };
  const visible = (el: Element) => {
    const r = rect(el);
    return r.bottom > 0 && r.top < env.vh() && r.width > 0;
  };
  const entered = (el: Element) => {
    const r = rect(el);
    return r.top < env.vh() * 0.88 && r.bottom > 0;
  };
  const all = <T extends Element = HTMLElement>(sel: string) => Array.from(frame.querySelectorAll<T & Element>(sel)) as unknown as T[];

  // ---- split headlines: every word (or letter) rises out of its own mask
  const split = (el: HTMLElement) => {
    if (el.classList.contains("mo-is-split")) return;
    const mode = el.dataset.split || "words";
    const stagger = Number(el.dataset.stagger || (mode === "chars" ? 28 : 70));
    const base = Number(el.dataset.d || 0);
    const parts: HTMLElement[] = [];
    const walk = (node: Node) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const tok of (child.textContent ?? "").split(/(\s+)/)) {
            if (!tok) continue;
            if (/^\s+$/.test(tok)) {
              frag.appendChild(document.createTextNode(" "));
              continue;
            }
            const word = document.createElement("span");
            word.className = "mo-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "mo-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "mo-kwi";
              inner.textContent = u;
              outer.appendChild(inner);
              parts.push(inner);
            }
            frag.appendChild(word);
          }
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && (child as Element).tagName !== "BR") walk(child);
      }
    };
    walk(el);
    parts.forEach((p, i) => {
      p.dataset.r = "rise";
      p.dataset.d = String(base + i * stagger);
      if (el.dataset.dur) p.dataset.dur = el.dataset.dur;
      trigger.set(p, el);
    });
    el.classList.add("mo-is-split");
  };
  const trigger = new WeakMap<Element, Element>();
  all("[data-split]").forEach(split);

  // ---- reveals
  const items: Reveal[] = all("[data-r]").map((el) => ({
    el,
    trig: trigger.get(el) ?? el,
    type: el.dataset.r ?? "up",
    d: Number(el.dataset.d || 0),
    dur: Number(el.dataset.dur || (el.dataset.r === "rise" ? 1000 : 1100)),
    dist: Number(el.dataset.dist || 42),
    start: null,
    done: false,
  }));
  const apply = (it: Reveal, p: number) => {
    const s = it.el.style;
    const e = it.type === "pop" ? ease.back(p) : it.type === "rise" ? ease.quint(p) : ease.expo(p);
    switch (it.type) {
      case "rise": s.transform = `translate3d(0, ${(1 - e) * 112}%, 0) rotate(${(1 - e) * 3}deg)`; break;
      case "up": s.opacity = String(clamp(p * 1.6)); s.transform = `translate3d(0, ${(1 - e) * it.dist}px, 0)`; break;
      case "left": s.opacity = String(clamp(p * 1.6)); s.transform = `translate3d(${(1 - e) * -it.dist}px, 0, 0)`; break;
      case "right": s.opacity = String(clamp(p * 1.6)); s.transform = `translate3d(${(1 - e) * it.dist}px, 0, 0)`; break;
      case "fade": s.opacity = String(ease.out(p)); break;
      case "blur": s.opacity = String(clamp(p * 1.4)); s.transform = `scale(${1.04 - 0.04 * e})`; break;
      case "scale": s.opacity = String(clamp(p * 2)); s.transform = `scale(${0.9 + 0.1 * e})`; break;
      case "pop": s.opacity = String(clamp(p * 2.5)); s.transform = `scale(${0.6 + 0.4 * e})`; break;
      case "clip": s.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`; break;
      case "clip-x": s.clipPath = `inset(0 ${(1 - e) * 100}% 0 0)`; break;
      case "clip-c": s.clipPath = `inset(${(1 - e) * 50}% ${(1 - e) * 50}% round ${(1 - e) * 40}px)`; break;
    }
    if (p >= 1) {
      s.willChange = "auto";
      if (it.type === "rise") s.transform = "";
      if (it.type.startsWith("clip")) s.clipPath = "";
    }
  };
  items.forEach((it) => apply(it, still ? 1 : 0));
  if (still) items.forEach((it) => (it.done = true));

  // ---- counters
  const counters: Counter[] = all("[data-count]").map((el) => ({
    el,
    to: Number(el.dataset.count),
    dec: Number(el.dataset.dec || 0),
    pre: el.dataset.prefix || "",
    suf: el.dataset.suffix || "",
    dur: Number(el.dataset.dur || 1800),
    d: Number(el.dataset.d || 0),
    start: null,
    done: still,
  }));
  const fmt = (c: Counter, v: number) => c.pre + v.toLocaleString("en-US", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec }) + c.suf;
  counters.forEach((c) => (c.el.textContent = fmt(c, still ? c.to : 0)));

  // ---- marquees, parallax, zooms, progress, headers
  const marquees = all("[data-marquee]").map((el) => {
    if (!el.dataset.cloned) {
      Array.from(el.children).forEach((k) => {
        const c = k.cloneNode(true) as HTMLElement;
        c.setAttribute("aria-hidden", "true");
        el.appendChild(c);
      });
      el.dataset.cloned = "1";
    }
    el.style.display = el.style.display || "flex";
    el.style.width = "max-content";
    return { el, speed: Number(el.dataset.marquee), half: 0 };
  });
  const parallax = all("[data-px]").map((el) => ({ el, f: Number(el.dataset.px) }));
  const zooms = all("[data-zoom]").map((el) => ({ el, z: Number(el.dataset.zoom) }));
  const progress = all("[data-progress]");
  const headers = all("[data-header]");

  const revealHooks: { el: Element; fn: (el: Element) => void }[] = [];
  const loops: ((t: number, dt: number) => void)[] = [];
  let last = now();
  let raf = 0;
  let onScreen = true;
  const frameFn = () => {
    raf = 0;
    if (dead) return;
    const t = now();
    const dt = t - last;
    last = t;
    const H = env.vh();
    for (const it of items) {
      if (it.done) continue;
      if (it.start === null) {
        if (entered(it.trig)) it.start = t + it.d;
        else continue;
      }
      const p = clamp((t - it.start) / it.dur);
      apply(it, p);
      if (p >= 1) it.done = true;
    }
    for (const c of counters) {
      if (c.done) continue;
      if (c.start === null) {
        if (entered(c.el)) c.start = t + c.d;
        else continue;
      }
      const p = clamp((t - c.start) / c.dur);
      c.el.textContent = fmt(c, Math.round(ease.expo(p) * c.to * 10 ** c.dec) / 10 ** c.dec);
      if (p >= 1) c.done = true;
    }
    if (!still) {
      for (const m of marquees) {
        if (!m.half) m.half = m.el.scrollWidth / 2;
        const x = ((t / 1000) * Math.abs(m.speed)) % (m.half || 1);
        m.el.style.transform = `translate3d(${m.speed > 0 ? -x : x - m.half}px,0,0)`;
      }
      for (const p of parallax) {
        if (!p.el.parentElement) continue;
        const r = rect(p.el.parentElement);
        if (r.bottom < -200 || r.top > H + 200) continue;
        p.el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - H / 2) * p.f).toFixed(2)}px, 0)`;
      }
      for (const z of zooms) {
        if (!z.el.parentElement) continue;
        const r = rect(z.el.parentElement);
        if (r.bottom < 0 || r.top > H) continue;
        const k = clamp((H - r.top) / (H + r.height));
        z.el.style.transform = `scale(${(z.z - (z.z - 1) * ease.out(clamp(k * 1.6))).toFixed(4)})`;
      }
    }
    for (const el of progress) {
      const r = rect(el);
      el.style.setProperty("--p", clamp((H - r.top) / (H + r.height)).toFixed(4));
      el.style.setProperty("--pin", clamp(-r.top / Math.max(1, r.height - H)).toFixed(4));
    }
    for (const h of headers) h.classList.toggle("mo-is-scrolled", env.sy() > 40);
    for (let i = revealHooks.length - 1; i >= 0; i--) {
      const hk = revealHooks[i];
      if (entered(hk.el)) {
        revealHooks.splice(i, 1);
        try {
          hk.fn(hk.el);
        } catch (e) {
          console.error(e);
        }
      }
    }
    for (const fn of loops) {
      try {
        fn(t, dt);
      } catch (e) {
        console.error(e);
      }
    }
    if (onScreen && !document.hidden) raf = requestAnimationFrame(frameFn);
  };
  const wake = () => {
    if (!raf && !dead && onScreen && !document.hidden) raf = requestAnimationFrame(frameFn);
  };
  // Nothing runs off screen or in a hidden tab.
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    wake();
  });
  io.observe(frame);
  document.addEventListener("visibilitychange", wake);
  offs.push(() => {
    io.disconnect();
    document.removeEventListener("visibilitychange", wake);
  });
  wake();

  const tween = (ms: number, fn: (p: number) => void, e: (t: number) => number = ease.out) =>
    new Promise<void>((res) => {
      const s = now();
      const step = () => {
        if (dead) return;
        const p = clamp((now() - s) / ms);
        fn(e(p));
        if (p < 1) requestAnimationFrame(step);
        else res();
      };
      requestAnimationFrame(step);
    });
  const wait = (ms: number) =>
    new Promise<void>((res) => {
      const s = now();
      const step = () => {
        if (dead) return;
        if (now() - s >= ms) res();
        else requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

  return {
    env,
    now,
    ease,
    clamp,
    tween,
    wait,
    visible,
    onReveal: (el: Element | null, fn: (el: Element) => void) => {
      if (el) revealHooks.push({ el, fn });
    },
    loop: (fn: (t: number, dt: number) => void) => {
      loops.push(fn);
    },
    every: (ms: number, fn: (i: number) => void, el?: Element | null) => {
      let next = now() + ms;
      let i = 0;
      loops.push((t) => {
        if (t >= next) {
          next = t + ms;
          if (!el || visible(el)) fn(i++);
        }
      });
    },
    typeInto: async (input: HTMLInputElement | HTMLTextAreaElement, text: string, cps = 18) => {
      input.value = "";
      for (const ch of text) {
        if (dead) return;
        input.value += ch;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        await wait(1000 / cps);
      }
    },
    destroy: () => {
      dead = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
      offs.forEach((f) => f());
    },
  };
}

/* ================================================================ the page's own behaviour */
// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
function run(Kit: KitApi, frame: HTMLElement, env: Env, autoplay: boolean): void {
  const IMG = env.img;

  const $ = (s?: any, el: any = frame) => el.querySelector(s);
  const $$ = (s?: any, el: any = frame) => [...el.querySelectorAll(s)];

  // start the CSS hero intro on the first frame, together with the kit's split headline
  requestAnimationFrame(() => frame.classList.add("mo-go"));

  // ---------------------------------------------------------------- collage: ease the pinned progress into --k
  const work = $(".mo-work");
  // reduced motion: the collage is shown assembled and never moves
  const still = env.mq("(prefers-reduced-motion: reduce)").matches;
  if (work && still) work.style.setProperty("--k", "1");
  if (work && !still) {
    let k = 0;
    Kit.loop((t?: any, dt?: any) => {
      // assemble from the moment the scene is half way up the screen until 85% through its pin, then hold the grid
      const r = env.rect(work), H = env.vh();
      const from = H * 0.55, to = -(r.height - H) * 0.85;
      const target = Kit.ease.inOut(Kit.clamp((from - r.top) / (from - to)));
      k += (target - k) * Math.min(1, dt / 90);
      if (Math.abs(target - k) < 0.0005) k = target;
      work.style.setProperty("--k", k.toFixed(4));
    });
  }

  // ---------------------------------------------------------------- booking section height (for its sticky hold)
  const book = $(".mo-book");
  const setBh = () => book && frame.style.setProperty("--bh", `${book.offsetHeight}px`);
  setBh();
  env.on("resize", setBh);

  // ---------------------------------------------------------------- booking widget
  const bk = $("#mo-bk");
  if (!bk) return;

  const SERVICES: any = {
    "Cut & style": [
      { id: "cut", name: "Signature cut & finish", min: 60, eur: 55 },
      { id: "reshape", name: "Long-hair reshape", min: 75, eur: 65 },
      { id: "blow", name: "Blow-dry & soft waves", min: 45, eur: 35 },
      { id: "bridal", name: "Bridal hair trial", min: 90, eur: 95 },
    ],
    Colour: [
      { id: "balayage", name: "Balayage", min: 180, eur: 165 },
      { id: "gloss", name: "Gloss & tone", min: 45, eur: 45 },
      { id: "roots", name: "Root colour", min: 75, eur: 70 },
      { id: "highlights", name: "Full highlights", min: 150, eur: 140 },
    ],
    Treatments: [
      { id: "ritual", name: "Olive oil ritual", min: 45, eur: 48 },
      { id: "bond", name: "Bond repair", min: 30, eur: 38 },
      { id: "scalp", name: "Scalp reset", min: 40, eur: 42 },
      { id: "keratin", name: "Keratin smoothing", min: 150, eur: 180 },
    ],
    "Brows & lashes": [
      { id: "brow", name: "Brow shape & tint", min: 30, eur: 25 },
      { id: "lam", name: "Brow lamination", min: 45, eur: 45 },
      { id: "lash", name: "Lash lift & tint", min: 50, eur: 55 },
      { id: "brides", name: "Bridal brows & lashes", min: 75, eur: 85 },
    ],
  };
  const PEOPLE: any[] = [
    { id: "any", name: "First available", short: "Any", cls: "mo-mono--any" },
    { id: "ines", name: "Inês", ini: "IC", cls: "mo-mono--olive" },
    { id: "clara", name: "Clara", ini: "CM", cls: "mo-mono--esp" },
    { id: "joana", name: "Joana", ini: "JR", cls: "mo-mono--sand" },
    { id: "mathilde", name: "Mathilde", ini: "MR", cls: "mo-mono--deep" },
    { id: "tiago", name: "Tiago", ini: "TL", cls: "mo-mono--khaki" },
  ];
  const DAYS: any[] = [
    { id: "tue9", wd: "Tue", d: 9, long: "Tuesday 9 December" },
    { id: "wed10", wd: "Wed", d: 10, long: "Wednesday 10 December" },
    { id: "thu11", wd: "Thu", d: 11, long: "Thursday 11 December" },
    { id: "fri12", wd: "Fri", d: 12, long: "Friday 12 December" },
    { id: "sat13", wd: "Sat", d: 13, long: "Saturday 13 December" },
    { id: "sun14", wd: "Sun", d: 14, closed: true },
    { id: "mon15", wd: "Mon", d: 15, closed: true },
    { id: "tue16", wd: "Tue", d: 16, long: "Tuesday 16 December" },
  ];
  const TIMES = ["09:30", "10:00", "11:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
  const ALL: any[] = Object.values(SERVICES).flat();

  const state: any = { tab: "Cut & style", picked: [], who: "any", day: null, time: null };
  const shown: any = { min: 0, eur: 0 };

  const tabsEl = $(".mo-bk__tabs", bk), listEl = $(".mo-bk__list", bk), peopleEl = $(".mo-bk__people", bk);
  const daysEl = $(".mo-bk__days", bk), timesEl = $(".mo-bk__times", bk), chosenEl = $(".mo-bk__chosen", bk);
  const confirmBtn = $(".mo-bk__confirm", bk), doneEl = $(".mo-bk__done", bk), sumIn = $(".mo-bk__sumin", bk);
  const f = (name?: any) => $(`[data-f="${name}"]`, bk);
  const icon = (id?: any) => `<svg aria-hidden="true"><use href="#mo-i-${id}"/></svg>`;
  const dur = (m?: any) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`);
  const durLong = (m?: any) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

  // a deterministic "booked" pattern so each stylist and day has a few taken slots
  const busy = (who?: any, day?: any, time?: any) => {
    if (who === "any") return false;
    const s = `${who}${day}${time}`;
    let h = 7;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 997;
    if (who === "ines" && day === "thu11" && time === "11:00") return false;
    return h % 4 === 0;
  };

  // ---- build
  for (const name of Object.keys(SERVICES)) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mo-bk__tab";
    b.setAttribute("role", "tab");
    b.textContent = name;
    b.dataset.tab = name;
    b.addEventListener("click", () => { state.tab = name; renderTabs(); renderList(); });
    tabsEl.appendChild(b);
  }
  for (const p of PEOPLE) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mo-bk__who";
    b.setAttribute("role", "radio");
    b.dataset.who = p.id;
    b.innerHTML = `<span class="mo-mono ${p.cls}" aria-hidden="true">${p.id === "any" ? icon("spark") : p.ini}</span><span>${p.short || p.name}</span>`;
    b.setAttribute("aria-label", p.name);
    b.addEventListener("click", () => { state.who = p.id; if (state.time && busy(state.who, state.day, state.time)) state.time = null; renderPeople(); renderTimes(); renderSummary(); });
    peopleEl.appendChild(b);
  }
  for (const d of DAYS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mo-bk__day";
    b.setAttribute("role", "radio");
    b.dataset.day = d.id;
    b.disabled = !!d.closed;
    b.innerHTML = `${d.wd}<b>${d.d}</b>`;
    b.setAttribute("aria-label", d.closed ? `${d.wd} ${d.d}, closed` : d.long);
    b.addEventListener("click", () => { state.day = d.id; if (state.time && busy(state.who, state.day, state.time)) state.time = null; renderDays(); renderTimes(); renderSummary(); });
    daysEl.appendChild(b);
  }
  for (const t of TIMES) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mo-bk__time";
    b.setAttribute("role", "radio");
    b.dataset.time = t;
    b.textContent = t;
    b.addEventListener("click", () => { state.time = t; renderTimes(); renderSummary(); });
    timesEl.appendChild(b);
  }

  // ---- render
  function renderTabs() {
    $$(".mo-bk__tab", tabsEl).forEach((b?: any) => b.setAttribute("aria-selected", String(b.dataset.tab === state.tab)));
  }
  function renderList() {
    listEl.innerHTML = "";
    for (const s of SERVICES[state.tab]) {
      const on = state.picked.includes(s.id);
      const li = document.createElement("li");
      li.innerHTML = `<span class="mo-bk__name">${s.name}<small>${durLong(s.min)}</small></span><span class="mo-bk__price">€${s.eur}</span>
        <button type="button" class="mo-bk__add" data-svc="${s.id}" aria-pressed="${on}" aria-label="${on ? "Remove" : "Add"} ${s.name}">${icon(on ? "check" : "plus")}</button>`;
      $(".mo-bk__add", li).addEventListener("click", () => toggle(s.id));
      listEl.appendChild(li);
    }
  }
  function toggle(id?: any) {
    const i = state.picked.indexOf(id);
    if (i >= 0) state.picked.splice(i, 1); else state.picked.push(id);
    const btn = $(`.mo-bk__add[data-svc="${id}"]`, listEl);
    if (btn) {
      const on = state.picked.includes(id);
      const s = ALL.find((x?: any) => x.id === id);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", `${on ? "Remove" : "Add"} ${s.name}`);
      btn.innerHTML = icon(on ? "check" : "plus");
    }
    renderSummary();
  }
  function renderPeople() {
    $$(".mo-bk__who", peopleEl).forEach((b?: any) => b.setAttribute("aria-checked", String(b.dataset.who === state.who)));
  }
  function renderDays() {
    $$(".mo-bk__day", daysEl).forEach((b?: any) => b.setAttribute("aria-checked", String(b.dataset.day === state.day)));
  }
  function renderTimes() {
    $$(".mo-bk__time", timesEl).forEach((b?: any) => {
      const taken = state.day ? busy(state.who, state.day, b.dataset.time) : false;
      b.disabled = taken;
      b.setAttribute("aria-label", `${b.dataset.time}${taken ? ", taken" : ""}`);
      b.setAttribute("aria-checked", String(b.dataset.time === state.time));
    });
  }
  let numTween = 0;
  function renderSummary() {
    const items = state.picked.map((id?: any) => ALL.find((s?: any) => s.id === id));
    chosenEl.innerHTML = items.length
      ? items.map((s?: any) => `<li><span>${s.name}</span><span>€${s.eur}</span></li>`).join("")
      : `<li class="mo-bk__empty">Nothing added yet</li>`;
    const person = PEOPLE.find((p?: any) => p.id === state.who);
    f("who").textContent = person.name;
    const day = DAYS.find((d?: any) => d.id === state.day);
    f("when").textContent = day ? `${day.wd} ${day.d} Dec${state.time ? ` · ${state.time}` : ""}` : "Choose a day and time";
    const min = items.reduce((a?: any, s?: any) => a + s.min, 0), eur = items.reduce((a?: any, s?: any) => a + s.eur, 0);
    const from: any = { ...shown }, id = ++numTween;
    Kit.tween(700, (p?: any) => {
      if (id !== numTween) return;
      shown.min = Math.round(from.min + (min - from.min) * p);
      shown.eur = Math.round(from.eur + (eur - from.eur) * p);
      f("time").textContent = dur(shown.min);
      f("price").textContent = `€${shown.eur}`;
    }, Kit.ease.expo);
    confirmBtn.disabled = !(items.length && state.day && state.time);
  }
  function confirm() {
    if (confirmBtn.disabled) return;
    const items = state.picked.map((id?: any) => ALL.find((s?: any) => s.id === id));
    const day = DAYS.find((d?: any) => d.id === state.day);
    const person = PEOPLE.find((p?: any) => p.id === state.who);
    const min = items.reduce((a?: any, s?: any) => a + s.min, 0), eur = items.reduce((a?: any, s?: any) => a + s.eur, 0);
    const names = items.map((s?: any) => s.name).join(" + ");
    f("done").textContent = `${day.long} at ${state.time}, ${state.who === "any" ? "with the first stylist free" : `with ${person.name}`}. ${names} · ${durLong(min)} · €${eur}.`;
    f("ref").textContent = `MO-${(2600 + day.d * 7 + parseInt(state.time, 10) * 3 + items.length).toString()}`;
    doneEl.hidden = false;
    sumIn.setAttribute("aria-hidden", "true");
    if (!demoOn) $(".mo-bk__again", bk).focus({ preventScroll: true });
  }
  function reset() {
    Object.assign(state, { tab: "Cut & style", picked: [], who: "any", day: null, time: null });
    doneEl.hidden = true;
    sumIn.removeAttribute("aria-hidden");
    renderAll();
  }
  confirmBtn.addEventListener("click", confirm);
  $(".mo-bk__again", bk).addEventListener("click", reset);
  function renderAll() { renderTabs(); renderList(); renderPeople(); renderDays(); renderTimes(); renderSummary(); }
  renderAll();

  // ---- self-demo: a cursor walks through one booking when the widget comes into view
  const cursor = $(".mo-bk__cursor", bk);
  let demoOn = false, cancelled = false;
  bk.addEventListener("pointerdown", (e?: any) => { if (e.isTrusted && demoOn) { cancelled = true; cursor.classList.remove("mo-is-on"); } }, true);
  const pos: any = { x: 0, y: 0 };
  const place = () => { cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`; };
  const centre = (el?: any) => {
    const a = env.rect(bk), r = env.rect(el);
    return { x: r.left - a.left + r.width / 2, y: r.top - a.top + r.height / 2 };
  };
  async function moveTo(el?: any, ms: any = 420) {
    const to = centre(el), from: any = { ...pos };
    await Kit.tween(ms, (p?: any) => { pos.x = from.x + (to.x - from.x) * p; pos.y = from.y + (to.y - from.y) * p; place(); }, Kit.ease.inOut);
  }
  async function tap(getEl?: any, ms?: any) {
    if (cancelled) return false;
    const el = getEl();
    await moveTo(el, ms);
    if (cancelled) return false;
    cursor.classList.remove("mo-is-click"); void cursor.offsetWidth; cursor.classList.add("mo-is-click");
    el.classList.add("mo-is-press");
    await Kit.wait(80);
    el.classList.remove("mo-is-press");
    el.click();
    await Kit.wait(120);
    return !cancelled;
  }
  async function demo() {
    demoOn = true;
    const start = $(".mo-bk__tab", tabsEl);
    const c = centre(start);
    pos.x = c.x - 60; pos.y = c.y + 90; place();
    cursor.classList.add("mo-is-on");
    await Kit.wait(60);
    const steps = [
      () => $('.mo-bk__tab[data-tab="Colour"]', tabsEl),
      () => $('.mo-bk__add[data-svc="balayage"]', listEl),
      () => $('.mo-bk__add[data-svc="gloss"]', listEl),
      () => $('.mo-bk__who[data-who="ines"]', peopleEl),
      () => $('.mo-bk__day[data-day="thu11"]', daysEl),
      () => $('.mo-bk__time[data-time="11:00"]', timesEl),
      () => confirmBtn,
    ];
    for (const [i, s] of steps.entries()) if (!(await tap(s, i === 0 ? 260 : 290))) break;
    await Kit.wait(500);
    cursor.classList.remove("mo-is-on");
    demoOn = false;
  }
  // start a touch before the kit's reveal line so the confirmation lands while the section holds on screen
  let started = false;
  // autoplay off (or reduced motion): the widget waits for a real visitor
  Kit.loop(() => {
    if (started || !autoplay) return;
    const r = env.rect(bk);
    if (r.top < env.vh() * 0.97 && r.bottom > 0) { started = true; demo(); }
  });

}

/* ================================================================ the design */
export default function MaisonOlive({
  accent = "#8a8461",
  images = "/design/websites/maison-olive/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: MaisonOliveProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const live = useRef({ sound });
  live.current = { sound };
  const img = (n: string) => images.replace(/\/?$/, "/") + n;

  // The page: its motion kit and its script, against this design's frame (a fresh frame each time, see key below).
  useEffect(() => {
    const frame = frameRef.current;
    const sc = flow ? null : scrollRef.current;
    if (!frame) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kit = makeKit(frame, sc, still);
    kit.env.img = images.replace(/\/?$/, "/");
    frame.classList.add("mo-kit");
    try {
      run(kit, frame, kit.env, autoplay && !still);
    } catch (e) {
      console.error(e);
    }
    let audio: AudioContext | null = null;
    const blip = (freq = 1300) => {
      if (!live.current.sound) return;
      try {
        if (document.documentElement.dataset.cdMute === "1") return;
        const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
        if (ua && !ua.hasBeenActive) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const ctx = audio ?? (audio = new AC());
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
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound, no problem */
      }
    };
    // In-page links move this design's scroller, never the window; every press ticks.
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      if (e.isTrusted && el.closest("button, a, [role=radio], [role=tab], [role=option], label, summary")) blip();
      const a = el.closest<HTMLAnchorElement>("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href") ?? "#";
      e.preventDefault();
      const to = href.length > 1 ? frame.querySelector<HTMLElement>(href) : null;
      const from = kit.env.sy();
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#mo-top" ? 0 : from;
      if (Math.abs(y - from) > 2) void kit.tween(900, (p) => kit.env.scrollTo(from + (y - from) * p), kit.ease.inOut);
    };
    // A form never leaves the page.
    const onSubmit = (e: Event) => e.preventDefault();
    frame.addEventListener("click", onClick);
    frame.addEventListener("submit", onSubmit);
    return () => {
      kit.destroy();
      frame.removeEventListener("click", onClick);
      frame.removeEventListener("submit", onSubmit);
      void audio?.close();
    };
  }, [flow, images, autoplay]);

  // The tour: rest on the hero, glide to each [data-stop], rest, and from the end back to the top.
  useEffect(() => {
    const root = rootRef.current;
    const sc = scrollRef.current;
    if (!tour || flow || !root || !sc || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stops: number[] = [0];
    const measure = () => {
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      const box = sc.getBoundingClientRect();
      const s = sc.clientHeight ? box.height / sc.clientHeight || 1 : 1;
      const list = [0];
      sc.querySelectorAll<HTMLElement>("[data-stop]").forEach((el) => {
        const y = Math.round(clamp((el.getBoundingClientRect().top - box.top) / s + sc.scrollTop - Number(el.dataset.stop || 0) * sc.clientHeight, 0, max));
        if (y - list[list.length - 1] > sc.clientHeight * 0.3) list.push(y);
      });
      if (max - list[list.length - 1] > sc.clientHeight * 0.25) list.push(max);
      stops = list;
    };
    let timer = 0;
    let vis = false;
    let dead = false;
    let holdUntil = 0;
    let raf = 0;
    const rest = () => {
      const i = stops.findIndex((s) => Math.abs(s - sc.scrollTop) < 12);
      return i === 0 ? 6200 : i === stops.length - 1 ? 3800 : 4400;
    };
    const schedule = (wait?: number) => {
      window.clearTimeout(timer);
      if (dead || !vis) return;
      timer = window.setTimeout(go, wait ?? Math.max(rest(), holdUntil - performance.now()));
    };
    const go = () => {
      if (dead || !vis) return;
      if (document.hidden || performance.now() < holdUntil) return schedule(900);
      measure();
      const from = sc.scrollTop;
      const next = stops.find((s) => s > from + 8);
      const to = next ?? 0;
      const dur = next === undefined ? 1700 : clamp(900 + Math.abs(to - from) * 0.45, 1100, 1600);
      const t0 = performance.now();
      const step = (now: number) => {
        if (dead) return;
        const k = clamp((now - t0) / dur);
        sc.scrollTop = from + (to - from) * ease.inOut(k);
        if (k < 1) raf = requestAnimationFrame(step);
        else {
          raf = 0;
          schedule();
        }
      };
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      holdUntil = performance.now() + 8000;
      cancelAnimationFrame(raf);
      raf = 0;
      schedule(8000);
    };
    const evs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evs.forEach((e) => root.addEventListener(e, stop, { passive: true }));
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis) schedule();
      else window.clearTimeout(timer);
    });
    io.observe(root);
    const onVis = () => !document.hidden && schedule(1200);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      evs.forEach((e) => root.removeEventListener(e, stop));
    };
  }, [tour, flow]);

  return (
    <div ref={rootRef} className={`mo-root${flow ? " mo-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="mo-frame" style={{ "--olive": accent, ...(accent.toLowerCase() === "#8a8461" ? {} : { "--deep": `color-mix(in srgb, ${accent} 62%, #1f1a16)` }) } as CSSProperties}>
          <header className="mo-nav mo-ov" data-header="">
            <div className="mo-nav__in">
              <a className="mo-nav__logo" href="#mo-top" aria-label="Maison Olive, home">maison olive</a>
              <nav aria-label="Main">
                <ul className="mo-nav__links">
                  <li>
                    <a href="#mo-studio">Studio</a>
                  </li>
                  <li>
                    <a href="#mo-book">Services</a>
                  </li>
                  <li>
                    <a href="#mo-work">Our work</a>
                  </li>
                  <li>
                    <a href="#mo-team">Team</a>
                  </li>
                  <li>
                    <a href="#mo-visit">Visit</a>
                  </li>
                </ul>
              </nav>
              <a className="mo-nav__cta" href="#mo-book">Book</a>
            </div>
          </header>
        <div ref={scrollRef} className="mo-scroll" data-design-scroll="">
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
              <symbol id="mo-i-arrow" viewBox="0 0 24 24">
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </symbol>
              <symbol id="mo-i-star" viewBox="0 0 24 24">
                <path d="M12 2.8l2.75 5.9 6.45.75-4.8 4.4 1.3 6.35L12 17l-5.7 3.2 1.3-6.35-4.8-4.4 6.45-.75z" fill="currentColor" />
              </symbol>
              <symbol id="mo-i-plus" viewBox="0 0 24 24">
                <path d="M12 6v12M6 12h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </symbol>
              <symbol id="mo-i-check" viewBox="0 0 24 24">
                <path d="M5.5 12.5l4.2 4.2 8.8-9.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </symbol>
              <symbol id="mo-i-spark" viewBox="0 0 24 24">
                <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </symbol>
            </svg>
            <main id="mo-top">
              {/* HERO */}
              <section className="mo-hero" aria-labelledby="mo-hero-title" data-stop="0">
                <div className="mo-hero__media mo-pic">
                  <div className="mo-hero__zoom">
                    <img src={img("hero.webp")} alt="Close-up of a freckled face with honey-blonde hair, a fingertip resting at the lower lip and a fine gold nose ring" fetchPriority="high" />
                  </div>
                </div>
                <div className="mo-hero__shade" aria-hidden="true" />
                <div className="mo-hero__body mo-wrap">
                  <h1 id="mo-hero-title" className="mo-hero__mark" data-split="chars" data-d="180" data-stagger="46" data-dur="1150">maison{" "}<br className="mo-m-br" />olive</h1>
                  <div className="mo-hero__rule">
                    <span className="mo-hero__line" aria-hidden="true" />
                    <p className="mo-hero__tag">Hair · Colour · Beauty · Príncipe Real, Lisboa</p>
                  </div>
                </div>
                <div className="mo-hero__foot mo-wrap">
                  <p className="mo-hero__lede">A sunlit studio on Rua da Escola Politécnica. Colour that grows out beautifully, cuts that fall into place on their own.</p>
                  <div className="mo-hero__actions">
                    <a className="mo-pill mo-pill--cream" href="#mo-book">Book an appointment{" "}<svg className="mo-ico" aria-hidden="true"><use href="#mo-i-arrow" /></svg></a>
                    {" "}
                    <a className="mo-hero__phone" href="tel:+351213468902">+351 213 468 902</a>
                  </div>
                </div>
              </section>
              {/* OLIVE: STUDIO */}
              <section className="mo-studio" id="mo-studio" aria-labelledby="mo-studio-title" data-stop="0">
                <div className="mo-studio__grid mo-wrap">
                  <figure className="mo-studio__a">
                    <div className="mo-pic mo-studio__frame-a" data-r="clip" data-d="100">
                      <img src={img("braid.webp")} alt="A long, loose blonde braid falling over sun-kissed shoulders" data-px="0.08" loading="lazy" />
                    </div>
                    <figcaption className="mo-label" data-r="fade" data-d="400">Where a good cut meets{" "}<br />a long summer</figcaption>
                  </figure>
                  <div className="mo-studio__b">
                    <div className="mo-pic mo-studio__frame-b" data-r="clip" data-d="250">
                      <img src={img("stylist.webp")} alt="A stylist in a cream linen shirt cutting long wavy hair in front of an arched mirror" data-px="-0.07" loading="lazy" />
                    </div>
                    <h2 id="mo-studio-title" className="mo-studio__title" data-split="words" data-stagger="60">Hair that looks like{" "}<em className="mo-it">you,</em>{" "}on your best day.</h2>
                    <p className="mo-studio__copy" data-r="up" data-d="250">We cut for the way your hair moves, colour for the light you live in, and send you home with less to do in the morning. No upsells, no rushed chairs, just five people who are very good at hair.</p>
                    <a className="mo-link" href="#mo-book" data-r="up" data-d="350">See services and prices{" "}<svg className="mo-ico" aria-hidden="true"><use href="#mo-i-arrow" /></svg></a>
                  </div>
                </div>
              </section>
              {/* STATS */}
              <section className="mo-stats" aria-labelledby="mo-stats-title" data-stop="0">
                <div className="mo-stats__grid mo-wrap">
                  <div className="mo-stats__intro">
                    <h2 id="mo-stats-title" className="mo-stats__title" data-split="words"><span className="mo-stats__at">at</span>{" "}maison olive,</h2>
                    <p className="mo-stats__copy" data-r="up" data-d="200">We believe good hair is a quiet thing. It should look like it grew that way, feel like yours, and still be right six weeks later.</p>
                    <ul className="mo-stats__list" data-r="up" data-d="320">
                      <li>Cuts &amp; styling</li>
                      <li>Colour &amp; balayage</li>
                      <li>Treatments</li>
                      <li>Brows &amp; lashes</li>
                      <li>Bridal</li>
                    </ul>
                  </div>
                  <div className="mo-cells">
                    <div className="mo-cell" data-r="fade" data-d="0">
                      <p>years on the same corner of Príncipe Real.</p>
                      <span className="mo-cell__n" data-count="12">12</span>
                    </div>
                    <div className="mo-cell" data-r="fade" data-d="120">
                      <p>stylists, each with a speciality of their own.</p>
                      <span className="mo-cell__n" data-count="5">5</span>
                    </div>
                    <div className="mo-cell" data-r="fade" data-d="240">
                      <p>colours mixed by hand every single week.</p>
                      <span className="mo-cell__n" data-count="140">140</span>
                    </div>
                    <div className="mo-cell mo-cell--dark" data-r="fade" data-d="360">
                      <p className="mo-cell__stars" aria-label="Rated 4.9 out of 5">
                        <svg aria-hidden="true">
                          <use href="#mo-i-star" />
                        </svg>
                        <svg aria-hidden="true">
                          <use href="#mo-i-star" />
                        </svg>
                        <svg aria-hidden="true">
                          <use href="#mo-i-star" />
                        </svg>
                        <svg aria-hidden="true">
                          <use href="#mo-i-star" />
                        </svg>
                        <svg aria-hidden="true">
                          <use href="#mo-i-star" />
                        </svg>
                      </p>
                      <span className="mo-cell__n" data-count="4.9" data-dec="1">4.9</span>
                      <p>from 1,284 reviews. People come back, and they bring their sisters.</p>
                      <a className="mo-link mo-link--light" href="#mo-reviews">Read reviews{" "}<svg className="mo-ico" aria-hidden="true"><use href="#mo-i-arrow" /></svg></a>
                    </div>
                  </div>
                </div>
              </section>
              {/* WIDGET */}
              <div className="mo-book-pin">
                <section className="mo-book" id="mo-book" aria-labelledby="mo-book-title" data-stop="0">
                  <div className="mo-wrap">
                    <div className="mo-book__head">
                      <h2 id="mo-book-title" className="mo-h-big" data-split="words">book your{" "}<em className="mo-it">visit</em></h2>
                      <p data-r="up" data-d="200">Pick what you'd like, who you'd like and when. We hold the chair for you, no card needed; you pay in the studio.</p>
                    </div>
                    <div className="mo-bk" id="mo-bk" data-r="up" data-d="100" data-dist="30">
                      <div className="mo-bk__col mo-bk__svc">
                        <p className="mo-bk__step"><span>01</span>{" "}Service</p>
                        <div className="mo-bk__tabs" role="tablist" aria-label="Service type" />
                        <ul className="mo-bk__list" aria-live="polite" />
                      </div>
                      <div className="mo-bk__col mo-bk__when">
                        <p className="mo-bk__step"><span>02</span>{" "}Stylist</p>
                        <div className="mo-bk__people" role="radiogroup" aria-label="Stylist" />
                        <p className="mo-bk__step"><span>03</span>{" "}Day{" "}<em className="mo-bk__month">December</em></p>
                        <div className="mo-bk__days" role="radiogroup" aria-label="Day" />
                        <p className="mo-bk__step"><span>04</span>{" "}Time</p>
                        <div className="mo-bk__times" role="radiogroup" aria-label="Time" />
                      </div>
                      <aside className="mo-bk__sum" aria-label="Your visit">
                        <div className="mo-bk__sumin">
                          <p className="mo-bk__sumtitle">Your visit</p>
                          <ul className="mo-bk__chosen">
                            <li className="mo-bk__empty">Nothing added yet</li>
                          </ul>
                          <dl className="mo-bk__meta">
                            <div>
                              <dt>Stylist</dt>
                              <dd data-f="who">First available</dd>
                            </div>
                            <div>
                              <dt>When</dt>
                              <dd data-f="when">Choose a day and time</dd>
                            </div>
                          </dl>
                          <div className="mo-bk__totals">
                            <div>
                              <span className="mo-bk__tl">Time</span>
                              <span className="mo-bk__tv" data-f="time">0m</span>
                            </div>
                            <div>
                              <span className="mo-bk__tl">Total</span>
                              <span className="mo-bk__tv" data-f="price">€0</span>
                            </div>
                          </div>
                          <button className="mo-bk__confirm" type="button" disabled>Confirm booking</button>
                          <p className="mo-bk__hint">Free to cancel up to 24 hours before.</p>
                        </div>
                        <div className="mo-bk__done" hidden>
                          <span className="mo-bk__tick" aria-hidden="true">
                            <svg>
                              <use href="#mo-i-check" />
                            </svg>
                          </span>
                          <p className="mo-bk__donetitle">You're booked.</p>
                          <p className="mo-bk__donetext" data-f="done" />
                          <p className="mo-bk__ref">Reference{" "}<strong data-f="ref">MO-2611</strong></p>
                          <button className="mo-bk__again" type="button">Book another visit</button>
                        </div>
                      </aside>
                      <span className="mo-bk__cursor" aria-hidden="true" />
                    </div>
                  </div>
                </section>
                <div className="mo-book-pin__space" aria-hidden="true" />
              </div>
              {/* COLLAGE SCROLL SCENE */}
              <section className="mo-work" id="mo-work" aria-labelledby="mo-work-title" data-progress="" data-stop="-0.2">
                <div className="mo-work__stage mo-no-overflow-check">
                  <div className="mo-work__tiles">
                    <figure className="mo-tile" style={{ "--x": "-34cqi", "--y": "calc(var(--design-h, 100svh) * -0.06)", "--r": "-9deg", "--s": ".82", "--z": "6" } as CSSProperties}>
                      <img src={img("hero.webp")} alt="Freckles and a nose ring, close up" style={{ objectPosition: "40% 46%", "--o": "40% 46%", "--zoom": "1.25" } as CSSProperties} loading="lazy" />
                      <figcaption>Bare-skin brows · Clara</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "-6cqi", "--y": "calc(var(--design-h, 100svh) * 0.14)", "--r": "6deg", "--s": "1.06", "--z": "5" } as CSSProperties}>
                      <img src={img("braid.webp")} alt="A sun-bleached blonde braid" style={{ objectPosition: "62% 36%", "--o": "62% 36%", "--zoom": "1.15" } as CSSProperties} loading="lazy" />
                      <figcaption>Lived-in blonde · Inês</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "8cqi", "--y": "calc(var(--design-h, 100svh) * -0.1)", "--r": "-4deg", "--s": ".9", "--z": "2" } as CSSProperties}>
                      <img src={img("interior.webp")} alt="Olive velvet chairs and round brass mirrors" style={{ objectPosition: "62% 64%", "--o": "62% 64%", "--zoom": "1.05" } as CSSProperties} loading="lazy" />
                      <figcaption>The studio, 10 am</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "30cqi", "--y": "calc(var(--design-h, 100svh) * 0.08)", "--r": "10deg", "--s": ".78", "--z": "4" } as CSSProperties}>
                      <img src={img("products.webp")} alt="Amber dropper bottles on travertine" style={{ objectPosition: "46% 44%", "--o": "46% 44%", "--zoom": "1.25" } as CSSProperties} loading="lazy" />
                      <figcaption>Óleo N° 1 · house oil</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "-26cqi", "--y": "calc(var(--design-h, 100svh) * -0.2)", "--r": "7deg", "--s": ".86", "--z": "4" } as CSSProperties}>
                      <img src={img("stylist.webp")} alt="Scissors cutting long wavy hair" style={{ objectPosition: "62% 52%", "--o": "62% 52%", "--zoom": "2.1" } as CSSProperties} loading="lazy" />
                      <figcaption>Long layers · Joana</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "4cqi", "--y": "calc(var(--design-h, 100svh) * -0.34)", "--r": "-8deg", "--s": "1", "--z": "1" } as CSSProperties}>
                      <img src={img("interior.webp")} alt="A round brass mirror and wall light in the studio" style={{ objectPosition: "40% 34%", "--o": "40% 34%", "--zoom": "2.1" } as CSSProperties} loading="lazy" />
                      <figcaption>Golden hour, chair two</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "20cqi", "--y": "calc(var(--design-h, 100svh) * -0.28)", "--r": "5deg", "--s": ".8", "--z": "3" } as CSSProperties}>
                      <img src={img("stylist.webp")} alt="An arched mirror and pampas grass" style={{ objectPosition: "44% 24%", "--o": "44% 24%", "--zoom": "2" } as CSSProperties} loading="lazy" />
                      <figcaption>Bridal trial · Mathilde</figcaption>
                    </figure>
                    <figure className="mo-tile" style={{ "--x": "34cqi", "--y": "calc(var(--design-h, 100svh) * -0.14)", "--r": "-11deg", "--s": ".92", "--z": "2" } as CSSProperties}>
                      <img src={img("braid.webp")} alt="Sun-kissed shoulders and loose ends" style={{ objectPosition: "14% 92%", "--o": "14% 92%", "--zoom": "1.9" } as CSSProperties} loading="lazy" />
                      <figcaption>Soft ends · Tiago</figcaption>
                    </figure>
                  </div>
                  <div className="mo-work__foot">
                    <h2 id="mo-work-title" className="mo-work__title">our work</h2>
                    <p className="mo-work__note">Eight heads of hair from one week in the studio.{" "}<br />No filters, no extensions, natural light from the window.</p>
                  </div>
                </div>
              </section>
              {/* STORIES */}
              <section className="mo-stories" aria-labelledby="mo-stories-title" data-stop="0">
                <div className="mo-wrap">
                  <div className="mo-sec-head">
                    <h2 id="mo-stories-title" className="mo-h-big" data-split="words">the{" "}<em className="mo-it">journal</em></h2>
                    <p data-r="up" data-d="200">Notes from the chair: what we're mixing, what we're cutting and why we stopped using silicone.</p>
                  </div>
                  <div className="mo-cards mo-no-overflow-check">
                    <article className="mo-card mo-card--photo" data-r="up" data-d="0">
                      <div className="mo-pic mo-card__bg">
                        <img src={img("braid.webp")} alt="" data-px="0.05" loading="lazy" style={{ objectPosition: "50% 30%" }} />
                      </div>
                      <div className="mo-card__in mo-card__in--end">
                        <p className="mo-card__k">N° 01 · Colour</p>
                        <h3 className="mo-card__h">The lived-in blonde</h3>
                        <p className="mo-card__d">Why Inês paints in July light and never lifts past what your skin can carry.</p>
                        <span className="mo-card__pill">Read · 4 min</span>
                      </div>
                    </article>
                    <article className="mo-card mo-card--olive" data-r="up" data-d="120">
                      <div className="mo-card__in">
                        <p className="mo-card__k">N° 02 · Brows</p>
                        <h3 className="mo-card__h">Brows, but softer</h3>
                      </div>
                      <div className="mo-pic mo-card__inset">
                        <img src={img("hero.webp")} alt="" data-px="0.04" loading="lazy" style={{ objectPosition: "30% 0%" }} />
                      </div>
                      <div className="mo-card__in mo-card__in--tight">
                        <p className="mo-card__d">Clara on lamination that still looks like hair, not felt.</p>
                        <span className="mo-card__pill">Read · 3 min</span>
                      </div>
                    </article>
                    <article className="mo-card mo-card--photo mo-card--center" data-r="up" data-d="240">
                      <div className="mo-pic mo-card__bg">
                        <img src={img("stylist.webp")} alt="" data-px="0.05" loading="lazy" style={{ objectPosition: "40% 40%" }} />
                      </div>
                      <div className="mo-card__in mo-card__in--end">
                        <p className="mo-card__k">N° 03 · Bridal</p>
                        <h3 className="mo-card__h">Bridal mornings</h3>
                        <p className="mo-card__d">Coffee at seven, veil at ten. How Mathilde runs the hours before the aisle.</p>
                        <span className="mo-card__pill">Read · 5 min</span>
                      </div>
                    </article>
                    <article className="mo-card mo-card--sand" data-r="up" data-d="360">
                      <div className="mo-card__in">
                        <p className="mo-card__k">N° 04 · Treatments</p>
                        <h3 className="mo-card__h">Oil, not silicone</h3>
                        <p className="mo-card__d">Shine that washes out is not shine. What we use instead.</p>
                      </div>
                      <div className="mo-pic mo-card__foot">
                        <img src={img("products.webp")} alt="" data-px="0.04" loading="lazy" style={{ objectPosition: "50% 45%" }} />
                      </div>
                    </article>
                  </div>
                </div>
              </section>
              {/* PRODUCTS */}
              <section className="mo-ritual" aria-labelledby="mo-ritual-title" data-stop="0">
                <div className="mo-ritual__grid mo-wrap">
                  <div className="mo-pic mo-ritual__img" data-r="clip-c">
                    <img src={img("products.webp")} alt="Three amber dropper bottles and a wooden comb on travertine against an olive backdrop" data-zoom="1.16" loading="lazy" />
                  </div>
                  <div className="mo-ritual__text">
                    <p className="mo-label" data-r="fade">The house ritual</p>
                    <h2 id="mo-ritual-title" className="mo-ritual__title" data-split="words">Three oils.{" "}<em className="mo-it">No silicone.</em>{" "}Nothing you can't pronounce.</h2>
                    <ul className="mo-ritual__list">
                      <li data-r="up" data-d="100">
                        <span className="mo-ritual__n">N° 1</span>
                        <span className="mo-ritual__name">Olive &amp; rosemary scalp oil<small>Pressed in Alentejo · 30 ml</small></span>
                        <span className="mo-ritual__p">€28</span>
                      </li>
                      <li data-r="up" data-d="200">
                        <span className="mo-ritual__n">N° 2</span>
                        <span className="mo-ritual__name">Camellia ends serum<small>For colour-treated lengths · 30 ml</small></span>
                        <span className="mo-ritual__p">€32</span>
                      </li>
                      <li data-r="up" data-d="300">
                        <span className="mo-ritual__n">N° 3</span>
                        <span className="mo-ritual__name">Gloss drops<small>Two drops on damp hair · 30 ml</small></span>
                        <span className="mo-ritual__p">€24</span>
                      </li>
                    </ul>
                    <p className="mo-ritual__note" data-r="fade" data-d="400">Every treatment ends with them. Ask for a sample at your visit.</p>
                  </div>
                </div>
              </section>
              {/* TEAM */}
              <section className="mo-team" id="mo-team" aria-labelledby="mo-team-title" data-stop="0">
                <div className="mo-wrap">
                  <div className="mo-sec-head">
                    <h2 id="mo-team-title" className="mo-h-big" data-split="words">five pairs of{" "}<em className="mo-it">hands</em></h2>
                    <p data-r="up" data-d="200">Everyone here has a speciality, and every first visit starts with fifteen minutes of talking before anyone picks up scissors.</p>
                  </div>
                  <ul className="mo-people">
                    <li className="mo-person" data-r="up" data-d="0">
                      <span className="mo-mono mo-mono--olive" aria-hidden="true">IC</span>
                      <h3>Inês Carvalho</h3>
                      <p className="mo-person__role">Colour director</p>
                      <p className="mo-person__sp">Balayage, lived-in blonde, gloss</p>
                    </li>
                    <li className="mo-person" data-r="up" data-d="90">
                      <span className="mo-mono mo-mono--esp" aria-hidden="true">CM</span>
                      <h3>Clara Moreau</h3>
                      <p className="mo-person__role">Founder · brows &amp; lashes</p>
                      <p className="mo-person__sp">Lamination, tint, French cuts</p>
                    </li>
                    <li className="mo-person" data-r="up" data-d="180">
                      <span className="mo-mono mo-mono--sand" aria-hidden="true">JR</span>
                      <h3>Joana Reis</h3>
                      <p className="mo-person__role">Senior stylist</p>
                      <p className="mo-person__sp">Curls, long layers, curtain fringes</p>
                    </li>
                    <li className="mo-person" data-r="up" data-d="270">
                      <span className="mo-mono mo-mono--deep" aria-hidden="true">MR</span>
                      <h3>Mathilde Roux</h3>
                      <p className="mo-person__role">Bridal &amp; styling</p>
                      <p className="mo-person__sp">Up-dos, veils, on-location mornings</p>
                    </li>
                    <li className="mo-person" data-r="up" data-d="360">
                      <span className="mo-mono mo-mono--khaki" aria-hidden="true">TL</span>
                      <h3>Tiago Lopes</h3>
                      <p className="mo-person__role">Stylist</p>
                      <p className="mo-person__sp">Short cuts, texture, scalp care</p>
                    </li>
                  </ul>
                </div>
                <div className="mo-reviews" id="mo-reviews">
                  <div className="mo-wrap mo-reviews__head">
                    <h2 id="mo-reviews-title" className="mo-reviews__title" data-r="up"><span className="mo-reviews__score">4.9</span>{" "}out of five, from 1,284 reviews</h2>
                    <p className="mo-cell__stars mo-cell__stars--dark" aria-hidden="true" data-r="fade" data-d="200">
                      <svg>
                        <use href="#mo-i-star" />
                      </svg>
                      <svg>
                        <use href="#mo-i-star" />
                      </svg>
                      <svg>
                        <use href="#mo-i-star" />
                      </svg>
                      <svg>
                        <use href="#mo-i-star" />
                      </svg>
                      <svg>
                        <use href="#mo-i-star" />
                      </svg>
                    </p>
                  </div>
                  <div className="mo-reviews__track" data-marquee="38">
                    <blockquote className="mo-quote">
                      <p>“The first balayage I've had that still looked good in month three.”</p>
                      <footer>Sofia M. · Balayage with Inês</footer>
                    </blockquote>
                    <blockquote className="mo-quote">
                      <p>“Clara fixed brows I'd been over-plucking since 2009. I could cry.”</p>
                      <footer>Rita A. · Brow lamination</footer>
                    </blockquote>
                    <blockquote className="mo-quote">
                      <p>“Calm, beautiful room, and Joana actually listened about my curls.”</p>
                      <footer>Leonor P. · Curly cut</footer>
                    </blockquote>
                    <blockquote className="mo-quote">
                      <p>“Mathilde did six of us before the wedding and we were early.”</p>
                      <footer>Camille D. · Bridal party</footer>
                    </blockquote>
                  </div>
                </div>
              </section>
              {/* VISIT */}
              <section className="mo-visit" id="mo-visit" aria-labelledby="mo-visit-title" data-stop="0">
                <div className="mo-visit__grid mo-wrap">
                  <div className="mo-visit__text">
                    <h2 id="mo-visit-title" className="mo-h-big" data-split="words">come{" "}<em className="mo-it">by</em></h2>
                    <address className="mo-visit__addr" data-r="up" data-d="150">Rua da Escola Politécnica 58<br />1250-102 Lisboa, Portugal</address>
                    <p className="mo-visit__how" data-r="up" data-d="220">Two minutes from the Príncipe Real garden. Metro Rato, or tram 24 to the door.</p>
                    <dl className="mo-hours" data-r="up" data-d="300">
                      <div>
                        <dt>Tuesday – Friday</dt>
                        <dd>10:00 – 20:00</dd>
                      </div>
                      <div>
                        <dt>Saturday</dt>
                        <dd>09:00 – 18:00</dd>
                      </div>
                      <div>
                        <dt>Sunday &amp; Monday</dt>
                        <dd>Closed</dd>
                      </div>
                    </dl>
                    <div className="mo-visit__actions" data-r="up" data-d="380">
                      <a className="mo-pill mo-pill--esp" href="#mo-book">Book an appointment{" "}<svg className="mo-ico" aria-hidden="true"><use href="#mo-i-arrow" /></svg></a>
                      {" "}
                      <a className="mo-visit__phone" href="tel:+351213468902">+351 213 468 902</a>
                    </div>
                  </div>
                  <div className="mo-pic mo-visit__img" data-r="clip" data-d="100">
                    <img src={img("interior.webp")} alt="The studio: a travertine counter, olive velvet chairs, round brass mirrors and linen curtains" data-zoom="1.14" loading="lazy" />
                  </div>
                </div>
              </section>
            </main>
            <footer className="mo-foot" data-stop="0">
              <div className="mo-wrap">
                <p className="mo-foot__mark" data-split="chars" data-stagger="30">maison olive</p>
                <div className="mo-foot__row">
                  <p>Hair &amp; beauty studio, Príncipe Real, Lisboa. Since 2013.</p>
                  <ul className="mo-foot__links">
                    <li>
                      <a href="#mo-book">Book</a>
                    </li>
                    <li>
                      <a href="#mo-work">Our work</a>
                    </li>
                    <li>
                      <a href="#mo-team">Team</a>
                    </li>
                    <li>
                      <a href="mailto:ola@maisonolive.pt">ola@maisonolive.pt</a>
                    </li>
                    <li>
                      <a href="#mo-top">Instagram</a>
                    </li>
                  </ul>
                  <p>© 2026 Maison Olive</p>
                </div>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,300..700;1,300..700&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.mo-root *, .mo-root *::before, .mo-root *::after { box-sizing: border-box; }
.mo-root > .mo-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.mo-root .mo-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.mo-root img, .mo-root video, .mo-root svg { display: block; max-width: 100%; }
.mo-root img { object-fit: cover; }
.mo-root button, .mo-root input, .mo-root select, .mo-root textarea { font: inherit; color: inherit; }
.mo-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.mo-root a { color: inherit; text-decoration: none; }
.mo-root h1, .mo-root h2, .mo-root h3, .mo-root h4, .mo-root p, .mo-root figure, .mo-root ul, .mo-root ol { margin: 0; padding: 0; }
.mo-root ul, .mo-root ol { list-style: none; }
.mo-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.mo-root .mo-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.mo-root .mo-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.mo-root .mo-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.mo-root .mo-pic { position: relative; overflow: hidden; }
.mo-root .mo-pic > img { width: 100%; height: 100%; }
.mo-root .mo-pic > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .mo-root [data-marquee] { transform: none !important; }
}

/* Maison Olive: hair & beauty studio, Príncipe Real */
.mo-root > .mo-frame {
  --olive: #8a8461;
  --deep: #5b5a3d;
  --khaki: #a49c74;
  --cream: #f1ebe0;
  --bone: #e8dfd0;
  --esp: #2a2420;
  --sand: #d6c2a3;
  --ink: #1f1a16;
  --muted: #5e544b;
  --gut: clamp(20px, 4.4cqi, 64px);
  --sans: "Jost", system-ui, sans-serif;
  --serif: "Cormorant Garamond", Georgia, serif;
  --ease: cubic-bezier(.16, 1, .3, 1);
}

.mo-root .mo-scroll { font-family: var(--sans); font-size: 17px; line-height: 1.55; color: var(--esp); background: var(--cream); font-weight: 400; }
/* the nav sits above the scroller (it was fixed to the window), so it takes the page's type itself */
.mo-root .mo-ov { font-family: var(--sans); font-size: 17px; line-height: 1.55; font-weight: 400; }
.mo-root .mo-wrap { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 var(--gut); }
.mo-root .mo-it { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -0.01em; font-size: 1.08em; }
.mo-root .mo-label { font-size: 12.5px; letter-spacing: .16em; text-transform: uppercase; font-weight: 500; }
.mo-root .mo-ico { width: 18px; height: 18px; flex: none; }
.mo-root .mo-m-br { display: none; }
.mo-root .mo-skip { position: absolute; left: 12px; top: -60px; z-index: 100; background: var(--esp); color: var(--cream); padding: 10px 16px; border-radius: 99px; }
.mo-root .mo-skip:focus { top: 12px; }

.mo-root .mo-pill { display: inline-flex; align-items: center; gap: 12px; padding: 16px 26px; border-radius: 99px; font-weight: 500; font-size: 16px; letter-spacing: .01em; transition: background .4s var(--ease), color .4s var(--ease), gap .4s var(--ease); }
.mo-root .mo-pill:hover { gap: 18px; }
.mo-root .mo-pill--cream { background: var(--cream); color: var(--esp); }
.mo-root .mo-pill--cream:hover { background: #fff; }
.mo-root .mo-pill--esp { background: var(--esp); color: var(--cream); }
.mo-root .mo-pill--esp:hover { background: var(--deep); }
.mo-root .mo-link { display: inline-flex; align-items: center; gap: 10px; font-weight: 500; border-bottom: 1px solid currentColor; padding-bottom: 4px; transition: gap .4s var(--ease); }
.mo-root .mo-link:hover { gap: 16px; }

.mo-root .mo-h-big { font-weight: 300; font-size: clamp(52px, 6.1cqi, 90px); line-height: .92; letter-spacing: -.045em; }
.mo-root .mo-sec-head { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; align-items: end; margin-bottom: clamp(32px, 3.4cqi, 48px); }
.mo-root .mo-sec-head p { max-width: 430px; justify-self: end; color: var(--muted); }

/* ---------------- nav ---------------- */
.mo-root .mo-nav { position: absolute; inset: 0 0 auto 0; z-index: 50; color: var(--cream); transition: background .6s var(--ease), color .6s var(--ease), box-shadow .6s var(--ease); }
@keyframes mo-navIn { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: none; } }
.mo-root .mo-nav__in { max-width: 1440px; margin: 0 auto; padding: 0 var(--gut); height: 68px; display: flex; align-items: center; gap: 32px; }
.mo-root .mo-nav__logo { font-size: 24px; font-weight: 400; letter-spacing: -.04em; margin-right: auto; }
.mo-root .mo-nav__links { display: flex; gap: 30px; font-size: 14px; letter-spacing: .08em; text-transform: uppercase; font-weight: 500; }
.mo-root .mo-nav__links a { position: relative; }
.mo-root .mo-nav__links a::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform .5s var(--ease); }
.mo-root .mo-nav__links a:hover::after { transform: scaleX(1); }
.mo-root .mo-nav__cta { border: 1px solid currentColor; border-radius: 99px; padding: 8px 20px; font-size: 14px; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; transition: background .4s, color .4s; }
.mo-root .mo-nav.mo-is-scrolled { background: rgba(241, 235, 224, .92); color: var(--esp); box-shadow: 0 1px 0 rgba(42, 36, 32, .1); backdrop-filter: blur(10px); }
.mo-root .mo-nav.mo-is-scrolled .mo-nav__cta { background: var(--esp); color: var(--cream); border-color: var(--esp); }

/* ---------------- hero ---------------- */
.mo-root .mo-hero { position: relative; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; max-height: 1100px; color: var(--cream); display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; background: #6b5443; }
.mo-root .mo-hero__media { position: absolute; inset: 0; }
.mo-root .mo-hero__zoom { width: 100%; height: 100%; }
.mo-root .mo-hero__zoom img { width: 100%; height: 100%; object-position: 50% 42%; }
@keyframes mo-heroZoom { from { transform: scale(1.32); filter: brightness(.7) saturate(.85); } to { transform: scale(1); filter: none; } }
.mo-root .mo-hero__shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(42, 36, 32, .42) 0%, rgba(42, 36, 32, .12) 34%, rgba(42, 36, 32, .2) 62%, rgba(42, 36, 32, .66) 100%); }
.mo-root .mo-hero__body { position: relative; margin-bottom: auto; margin-top: clamp(120px, calc(var(--design-h, 100svh) * 0.21), 220px); }
.mo-root .mo-hero__mark { font-weight: 400; font-size: clamp(62px, 15cqi, 236px); line-height: .9; letter-spacing: -.045em; text-align: center; white-space: nowrap; text-shadow: 0 2px 40px rgba(42, 36, 32, .18); }
@keyframes mo-track { from { letter-spacing: .1em; } to { letter-spacing: -.045em; } }
.mo-root .mo-hero__rule { display: flex; align-items: center; gap: 24px; margin-top: clamp(14px, 2cqi, 26px); padding: 0 1.5cqi; }
.mo-root .mo-hero__line { flex: 1; height: 1px; background: var(--cream); transform-origin: left; }
@keyframes mo-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.mo-root .mo-hero__tag { font-size: 13.5px; letter-spacing: .2em; text-transform: uppercase; font-weight: 500; white-space: nowrap; }
/* hero intro: the keyframes start on the first animation frame (html.go), so they share the motion clock */
.mo-root > .mo-frame:not(.mo-go) .mo-nav, .mo-root > .mo-frame:not(.mo-go) .mo-hero__tag, .mo-root > .mo-frame:not(.mo-go) .mo-hero__lede, .mo-root > .mo-frame:not(.mo-go) .mo-hero__actions { opacity: 0; }
.mo-root > .mo-frame:not(.mo-go) .mo-hero__line { transform: scaleX(0); }
.mo-root > .mo-frame:not(.mo-go) .mo-hero__zoom { transform: scale(1.32); filter: brightness(.7); }
.mo-root .mo-go .mo-nav { animation: mo-navIn 1s var(--ease) .55s both; }
.mo-root .mo-go .mo-hero__zoom { animation: mo-heroZoom 2.2s cubic-bezier(.19, 1, .22, 1) both; }
.mo-root .mo-go .mo-hero__mark { animation: mo-track 1.9s cubic-bezier(.19, 1, .22, 1) .1s both; }
.mo-root .mo-go .mo-hero__line { animation: mo-draw 1.3s cubic-bezier(.19, 1, .22, 1) .75s both; }
.mo-root .mo-go .mo-hero__tag { animation: mo-fadeIn 1.2s var(--ease) .95s both; }
.mo-root .mo-go .mo-hero__lede { animation: mo-upIn 1.2s var(--ease) 1.05s both; }
.mo-root .mo-go .mo-hero__actions { animation: mo-upIn 1.2s var(--ease) 1.18s both; }
@media (prefers-reduced-motion: reduce) { .mo-root .mo-go .mo-nav, .mo-root .mo-go .mo-hero__zoom, .mo-root .mo-go .mo-hero__mark, .mo-root .mo-go .mo-hero__line, .mo-root .mo-go .mo-hero__tag, .mo-root .mo-go .mo-hero__lede, .mo-root .mo-go .mo-hero__actions { animation: none; } }
@keyframes mo-fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes mo-upIn { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
.mo-root .mo-hero__foot { position: relative; display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; padding-bottom: clamp(28px, calc(var(--design-h, 100svh) * 0.05), 52px); }
.mo-root .mo-hero__lede { max-width: 440px; font-size: 18px; line-height: 1.5; }
.mo-root .mo-hero__actions { display: flex; align-items: center; gap: 26px; }
.mo-root .mo-hero__phone { font-size: 16px; font-weight: 500; border-bottom: 1px solid rgba(241, 235, 224, .6); padding-bottom: 2px; }

/* ---------------- studio (olive) ---------------- */
.mo-root .mo-studio { background: var(--olive); color: var(--ink); padding: clamp(64px, 5.4cqi, 78px) 0; }
.mo-root .mo-studio__grid { display: grid; grid-template-columns: 4.3fr .9fr 7fr; align-items: start; }
.mo-root .mo-studio__a { grid-column: 1; margin-top: clamp(40px, 5cqi, 70px); }
.mo-root .mo-studio__frame-a { aspect-ratio: 4 / 5; border-radius: 2px; }
.mo-root .mo-studio__a .mo-label { margin-top: 16px; color: var(--ink); }
.mo-root .mo-studio__b { grid-column: 3; }
.mo-root .mo-studio__frame-b { aspect-ratio: 16 / 8.2; border-radius: 2px; }
.mo-root .mo-studio__frame-b img { object-position: 50% 42%; }
.mo-root .mo-studio__title { font-weight: 300; font-size: clamp(38px, 4.1cqi, 62px); line-height: 1.02; letter-spacing: -.035em; color: var(--cream); margin-top: clamp(26px, 2.4cqi, 36px); max-width: 13em; }
.mo-root .mo-studio__title .mo-it { font-size: 1.12em; }
.mo-root .mo-studio__copy { margin-top: 18px; max-width: 640px; font-size: 18px; color: var(--ink); }
.mo-root .mo-studio__b .mo-link { margin-top: 20px; color: var(--ink); }

/* ---------------- stats ---------------- */
.mo-root .mo-stats { padding: clamp(64px, 5.6cqi, 80px) 0; }
.mo-root .mo-stats__grid { display: grid; grid-template-columns: 1fr 1.12fr; gap: clamp(32px, 5cqi, 80px); align-items: center; }
.mo-root .mo-stats__title { white-space: nowrap; font-weight: 300; font-size: clamp(46px, 5.6cqi, 84px); line-height: .95; letter-spacing: -.045em; }
.mo-root .mo-stats__at { display: block; margin-bottom: .35em; font-size: max(13px, .17em); letter-spacing: .14em; text-transform: uppercase; font-weight: 500; vertical-align: .9em; margin-right: .3em; }
.mo-root .mo-stats__copy { margin-top: 28px; font-size: 19px; max-width: 440px; }
.mo-root .mo-stats__list { margin-top: 34px; display: flex; flex-wrap: wrap; gap: 10px; max-width: 480px; }
.mo-root .mo-stats__list li { border: 1px solid rgba(42, 36, 32, .28); border-radius: 99px; padding: 7px 16px; font-size: 15px; }
.mo-root .mo-cells { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid rgba(42, 36, 32, .25); }
.mo-root .mo-cell { min-height: clamp(180px, 14.6cqi, 214px); padding: 24px 24px 22px 0; display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; border-bottom: 1px solid rgba(42, 36, 32, .25); }
.mo-root .mo-cell:nth-child(odd) { border-right: 1px solid rgba(42, 36, 32, .25); }
.mo-root .mo-cell:nth-child(even) { padding-left: 24px; }
.mo-root .mo-cell p { font-size: 16px; line-height: 1.4; max-width: 15em; }
.mo-root .mo-cell__n { font-weight: 400; font-size: clamp(60px, 5.8cqi, 88px); line-height: .82; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.mo-root .mo-cell--dark { background: var(--esp); color: var(--cream); flex-direction: column; align-items: flex-start; justify-content: space-between; padding: 26px 28px !important; border-bottom-color: var(--esp); }
.mo-root .mo-cell--dark .mo-cell__n { color: var(--sand); }
.mo-root .mo-cell--dark p { color: rgba(241, 235, 224, .86); }
.mo-root .mo-cell__stars { display: flex; gap: 4px; color: var(--sand); }
.mo-root .mo-cell__stars svg { width: 16px; height: 16px; }
.mo-root .mo-link--light { color: var(--cream); font-size: 15px; }

/* ---------------- booking widget ---------------- */
/* the booking section holds on screen for a beat so its self-demo can land */
.mo-root .mo-book-pin { background: var(--bone); }
.mo-root .mo-book-pin__space { height: 300px; }
.mo-root .mo-book { position: sticky; z-index: 1; top: min(0px, calc(calc(var(--design-h, 100svh) * 1) - var(--bh, 800px))); background: var(--bone); padding: clamp(72px, 6.2cqi, 90px) 0; }
.mo-root .mo-book__head { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; align-items: end; margin-bottom: clamp(32px, 3.6cqi, 52px); }
.mo-root .mo-book__head p { max-width: 420px; justify-self: end; color: var(--muted); font-size: 18px; }
.mo-root .mo-bk { position: relative; display: grid; grid-template-columns: 1.2fr 1.05fr .86fr; background: var(--cream); border-radius: 22px; box-shadow: 0 30px 60px -30px rgba(42, 36, 32, .25), 0 0 0 1px rgba(42, 36, 32, .07); overflow: hidden; }
.mo-root .mo-bk__col { padding: 30px 30px 32px; }
.mo-root .mo-bk__svc { border-right: 1px solid rgba(42, 36, 32, .1); }
.mo-root .mo-bk__step { display: flex; align-items: baseline; gap: 10px; font-size: 12.5px; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; color: var(--esp); margin-bottom: 14px; }
.mo-root .mo-bk__step span { font-family: var(--serif); font-style: italic; font-size: 18px; letter-spacing: 0; color: var(--olive); font-weight: 500; }
.mo-root .mo-bk__month { margin-left: auto; font-style: normal; font-weight: 500; color: var(--muted); letter-spacing: .1em; }
.mo-root .mo-bk__tabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 5px; background: var(--bone); border-radius: 99px; margin-bottom: 14px; }
.mo-root .mo-bk__tab { flex: 1 1 auto; padding: 9px 12px; border-radius: 99px; font-size: 14.5px; font-weight: 500; color: var(--muted); white-space: nowrap; transition: background .5s var(--ease), color .5s var(--ease), box-shadow .5s; }
.mo-root .mo-bk__tab[aria-selected="true"] { background: var(--esp); color: var(--cream); box-shadow: 0 6px 14px -8px rgba(42, 36, 32, .6); }
.mo-root .mo-bk__tab:hover:not([aria-selected="true"]) { color: var(--esp); }
.mo-root .mo-bk__list li { display: flex; align-items: center; gap: 14px; padding: 13px 0; border-bottom: 1px solid rgba(42, 36, 32, .1); animation: mo-rowIn .7s var(--ease) both; }
.mo-root .mo-bk__list li:nth-child(2) { animation-delay: .05s; } .mo-root .mo-bk__list li:nth-child(3) { animation-delay: .1s; } .mo-root .mo-bk__list li:nth-child(4) { animation-delay: .15s; } .mo-root .mo-bk__list li:nth-child(5) { animation-delay: .2s; }
@keyframes mo-rowIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.mo-root .mo-bk__name { flex: 1; font-size: 17px; line-height: 1.25; }
.mo-root .mo-bk__name small { display: block; font-size: 14px; color: var(--muted); margin-top: 2px; }
.mo-root .mo-bk__price { font-size: 17px; font-weight: 500; font-variant-numeric: tabular-nums; }
.mo-root .mo-bk__add { width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(42, 36, 32, .35); display: grid; place-items: center; flex: none; transition: background .45s var(--ease), border-color .45s, color .45s, transform .45s var(--ease); }
.mo-root .mo-bk__add svg { width: 18px; height: 18px; }
.mo-root .mo-bk__add:hover { border-color: var(--esp); }
.mo-root .mo-bk__add[aria-pressed="true"] { background: var(--olive); border-color: var(--olive); color: var(--cream); transform: rotate(360deg); }
.mo-root .mo-bk__when { border-right: 1px solid rgba(42, 36, 32, .1); display: flex; flex-direction: column; }
.mo-root .mo-bk__when .mo-bk__step:not(:first-child) { margin-top: 22px; }
.mo-root .mo-bk__people { display: flex; justify-content: space-between; gap: 4px; }
.mo-root .mo-bk__who { display: flex; flex-direction: column; align-items: center; gap: 7px; font-size: 13px; color: var(--muted); min-width: 0; }
.mo-root .mo-bk__who .mo-mono { width: 50px; height: 50px; font-size: 19px; transition: box-shadow .45s var(--ease), transform .45s var(--ease); }
.mo-root .mo-bk__who[aria-checked="true"] { color: var(--esp); font-weight: 600; }
.mo-root .mo-bk__who[aria-checked="true"] .mo-mono { box-shadow: 0 0 0 3px var(--cream), 0 0 0 5px var(--esp); transform: scale(1.05); }
.mo-root .mo-mono--any { background: var(--bone); color: var(--esp); }
.mo-root .mo-mono--any svg { width: 22px; height: 22px; }
.mo-root .mo-bk__days { display: grid; grid-template-columns: repeat(8, 1fr); gap: 5px; }
.mo-root .mo-bk__day { display: flex; flex-direction: column; align-items: center; padding: 8px 0 9px; border-radius: 12px; border: 1px solid rgba(42, 36, 32, .14); font-size: 12.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); transition: background .45s var(--ease), color .45s, border-color .45s; }
.mo-root .mo-bk__day b { font-size: 19px; font-weight: 500; letter-spacing: 0; color: var(--esp); line-height: 1.2; transition: color .45s; }
.mo-root .mo-bk__day:disabled { opacity: .38; cursor: not-allowed; text-decoration: line-through; }
.mo-root .mo-bk__day[aria-checked="true"] { background: var(--esp); border-color: var(--esp); color: var(--sand); }
.mo-root .mo-bk__day[aria-checked="true"] b { color: var(--cream); }
.mo-root .mo-bk__times { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.mo-root .mo-bk__time { padding: 9px 0; border-radius: 99px; border: 1px solid rgba(42, 36, 32, .18); font-size: 15px; font-variant-numeric: tabular-nums; transition: background .45s var(--ease), color .45s, border-color .45s; }
.mo-root .mo-bk__time:disabled { opacity: .35; cursor: not-allowed; text-decoration: line-through; }
.mo-root .mo-bk__time[aria-checked="true"] { background: var(--olive); border-color: var(--olive); color: var(--cream); }
.mo-root .mo-bk__time:hover:not(:disabled), .mo-root .mo-bk__day:hover:not(:disabled) { border-color: var(--esp); }
.mo-root .mo-bk__sum { position: relative; background: var(--esp); color: var(--cream); padding: 30px 30px 28px; display: flex; flex-direction: column; }
.mo-root .mo-bk__sumin { display: flex; flex-direction: column; flex: 1; }
.mo-root .mo-bk__sumtitle { font-family: var(--serif); font-style: italic; font-size: 34px; line-height: 1; margin-bottom: 18px; }
.mo-root .mo-bk__chosen { min-height: 92px; }
.mo-root .mo-bk__chosen li { display: flex; justify-content: space-between; gap: 12px; padding: 7px 0; border-bottom: 1px solid rgba(241, 235, 224, .14); font-size: 16px; animation: mo-rowIn .6s var(--ease) both; }
.mo-root .mo-bk__chosen li span:last-child { color: var(--sand); font-variant-numeric: tabular-nums; }
.mo-root .mo-bk__chosen .mo-bk__empty { color: rgba(241, 235, 224, .6); border: 0; }
.mo-root .mo-bk__meta { margin-top: 14px; display: grid; gap: 8px; }
.mo-root .mo-bk__meta div { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
.mo-root .mo-bk__meta dt { color: rgba(241, 235, 224, .66); }
.mo-root .mo-bk__meta dd { margin: 0; text-align: right; }
.mo-root .mo-bk__totals { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(241, 235, 224, .2); }
.mo-root .mo-bk__tl { display: block; font-size: 12.5px; letter-spacing: .16em; text-transform: uppercase; color: rgba(241, 235, 224, .66); font-weight: 500; }
.mo-root .mo-bk__tv { display: block; font-size: 38px; font-weight: 300; letter-spacing: -.03em; line-height: 1.15; font-variant-numeric: tabular-nums; }
.mo-root .mo-bk__totals div:last-child .mo-bk__tv { color: var(--sand); }
.mo-root .mo-bk__confirm { margin-top: 18px; width: 100%; padding: 15px; border-radius: 99px; background: var(--sand); color: var(--esp); font-weight: 600; font-size: 16px; letter-spacing: .02em; transition: background .45s var(--ease), opacity .45s, transform .3s var(--ease); }
.mo-root .mo-bk__confirm:hover:not(:disabled) { background: var(--cream); }
.mo-root .mo-bk__confirm:disabled { opacity: .4; cursor: not-allowed; }
.mo-root .mo-bk__confirm.mo-is-press, .mo-root .mo-bk__add.mo-is-press, .mo-root .mo-bk__tab.mo-is-press, .mo-root .mo-bk__day.mo-is-press, .mo-root .mo-bk__time.mo-is-press, .mo-root .mo-bk__who.mo-is-press { transform: scale(.94); }
.mo-root .mo-bk__hint { margin-top: 10px; font-size: 13px; color: rgba(241, 235, 224, .6); text-align: center; }
.mo-root .mo-bk__done { position: absolute; inset: 0; background: var(--deep); color: var(--cream); padding: 34px 30px; display: flex; flex-direction: column; justify-content: center; animation: mo-doneIn .75s var(--ease) both; }
.mo-root .mo-bk__done[hidden] { display: none; }
@keyframes mo-doneIn { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
.mo-root .mo-bk__tick { width: 64px; height: 64px; border-radius: 50%; background: var(--sand); color: var(--esp); display: grid; place-items: center; animation: mo-pop .8s var(--ease) .35s both; }
.mo-root .mo-bk__tick svg { width: 30px; height: 30px; stroke-dasharray: 30; animation: mo-dash .7s var(--ease) .6s both; }
@keyframes mo-pop { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes mo-dash { from { stroke-dashoffset: 30; } to { stroke-dashoffset: 0; } }
.mo-root .mo-bk__donetitle { font-family: var(--serif); font-style: italic; font-size: 46px; line-height: 1; margin-top: 22px; animation: mo-rowIn .8s var(--ease) .45s both; }
.mo-root .mo-bk__donetext { margin-top: 14px; font-size: 17px; line-height: 1.5; animation: mo-rowIn .8s var(--ease) .55s both; }
.mo-root .mo-bk__ref { margin-top: 14px; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: rgba(241, 235, 224, .75); animation: mo-rowIn .8s var(--ease) .65s both; }
.mo-root .mo-bk__ref strong { color: var(--sand); font-weight: 600; }
.mo-root .mo-bk__again { margin-top: 26px; align-self: flex-start; border: 1px solid rgba(241, 235, 224, .6); border-radius: 99px; padding: 11px 20px; font-size: 15px; font-weight: 500; animation: mo-rowIn .8s var(--ease) .75s both; transition: background .4s, color .4s; }
.mo-root .mo-bk__again:hover { background: var(--cream); color: var(--esp); }
.mo-root .mo-bk__cursor { position: absolute; left: 0; top: 0; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 50%; background: rgba(42, 36, 32, .82); box-shadow: 0 0 0 6px rgba(241, 235, 224, .55), 0 8px 18px rgba(42, 36, 32, .3); pointer-events: none; opacity: 0; z-index: 5; transition: opacity .4s; }
.mo-root .mo-bk__cursor.mo-is-on { opacity: 1; }
.mo-root .mo-bk__cursor.mo-is-click { animation: mo-click .45s var(--ease); }
/* the press squeezes with the scale property, so it never fights the inline transform that places the cursor */
@keyframes mo-click { 0% { scale: 1; } 40% { scale: .7; } 100% { scale: 1; } }

/* monograms */
.mo-root .mo-mono { display: grid; place-items: center; border-radius: 50%; font-family: var(--serif); font-style: italic; font-weight: 500; letter-spacing: .02em; flex: none; }
.mo-root .mo-mono--olive { background: var(--olive); color: var(--cream); }
.mo-root .mo-mono--esp { background: var(--esp); color: var(--sand); }
.mo-root .mo-mono--sand { background: var(--sand); color: var(--esp); }
.mo-root .mo-mono--deep { background: var(--deep); color: var(--cream); }
.mo-root .mo-mono--khaki { background: var(--khaki); color: var(--ink); }

/* ---------------- collage scene ---------------- */
.mo-root .mo-work { position: relative; height: calc(var(--design-h, 100svh) * 1.22); --k: 0; }
.mo-root .mo-work__stage { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); overflow: hidden; background: linear-gradient(180deg, var(--olive) 0, var(--olive) 46%, var(--cream) 46%); display: flex; flex-direction: column; padding: 86px var(--gut) 0; }
.mo-root .mo-work__tiles { position: relative; width: 100%; max-width: 1312px; margin: 0 auto; flex: none; height: calc(calc(var(--design-h, 100svh) * 1) - 86px - clamp(150px, calc(var(--design-h, 100svh) * 0.27), 260px)); display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: 1fr 1fr; gap: 14px; }
.mo-root .mo-tile { position: relative; overflow: hidden; border-radius: 3px; box-shadow: 0 18px 40px -18px rgba(42, 36, 32, calc(.5 - var(--k) * .4)); z-index: var(--z);
  transform: translate3d(calc((1 - var(--k)) * var(--x)), calc((1 - var(--k)) * var(--y)), 0) rotate(calc((1 - var(--k)) * var(--r))) scale(calc(var(--s) + (1 - var(--s)) * var(--k))); }
.mo-root .mo-tile img { width: 100%; height: 100%; transform: scale(var(--zoom, 1)); transform-origin: var(--o, 50% 50%); }
.mo-root .mo-tile figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 30px 14px 11px; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; font-weight: 500; color: var(--cream); background: linear-gradient(180deg, transparent, rgba(42, 36, 32, .72)); opacity: calc((var(--k) - .82) * 6); }
.mo-root .mo-work__foot { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 32px; max-width: 1312px; width: 100%; margin: 0 auto; }
.mo-root .mo-work__title { font-weight: 400; font-size: clamp(76px, min(14.5cqi, calc(var(--design-h, 100svh) * 0.23)), 230px); line-height: .9; letter-spacing: calc(.06em - var(--k) * .11em); color: var(--esp); white-space: nowrap; transform: translateY(calc((1 - var(--k)) * 22%)); }
.mo-root .mo-work__note { max-width: 330px; font-size: 16px; color: var(--muted); text-align: right; opacity: calc(var(--k) * 1.6 - .4); }

/* ---------------- stories ---------------- */
.mo-root .mo-stories { padding: clamp(60px, 5.4cqi, 78px) 0 clamp(64px, 5.6cqi, 80px); }
.mo-root .mo-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.mo-root .mo-card { position: relative; border-radius: 16px; overflow: hidden; aspect-ratio: 3 / 3.85; display: flex; flex-direction: column; color: var(--cream); background: var(--esp); }
.mo-root .mo-card__bg { position: absolute; inset: 0; }
.mo-root .mo-card__bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(42, 36, 32, .05) 30%, rgba(42, 36, 32, .82) 100%); }
.mo-root .mo-card__in { position: relative; padding: 24px 22px; display: flex; flex-direction: column; gap: 10px; }
.mo-root .mo-card__in--end { margin-top: auto; }
.mo-root .mo-card__in--tight { padding-top: 14px; margin-top: auto; }
.mo-root .mo-card__k { font-size: 12px; letter-spacing: .16em; text-transform: uppercase; font-weight: 500; opacity: .9; }
.mo-root .mo-card__h { font-family: var(--serif); font-weight: 500; font-size: clamp(30px, 2.6cqi, 38px); line-height: 1.02; letter-spacing: -.01em; }
.mo-root .mo-card__d { font-size: 15.5px; line-height: 1.45; opacity: .92; }
.mo-root .mo-card__pill { margin-top: 6px; align-self: stretch; text-align: center; border: 1px solid currentColor; border-radius: 99px; padding: 7px; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; opacity: .85; }
.mo-root .mo-card--olive { background: #6f5640; }
.mo-root .mo-card--olive .mo-card__h { font-size: clamp(32px, 2.8cqi, 42px); }
.mo-root .mo-card__inset { margin: 0 22px; flex: 1; border-radius: 4px; min-height: 120px; }
.mo-root .mo-card__inset img { object-position: 30% 0%; }
.mo-root .mo-card--center .mo-card__in--end { text-align: left; }
.mo-root .mo-card--sand { background: var(--sand); color: var(--esp); }
.mo-root .mo-card--sand .mo-card__k { color: var(--deep); }
.mo-root .mo-card__foot { flex: 1; margin-top: 4px; }

/* ---------------- ritual ---------------- */
.mo-root .mo-ritual { background: var(--deep); color: var(--cream); padding: clamp(72px, 6.2cqi, 90px) 0; }
.mo-root .mo-ritual__grid { display: grid; grid-template-columns: .6fr 1fr; gap: clamp(36px, 6cqi, 100px); align-items: center; }
.mo-root .mo-ritual__img { aspect-ratio: 1 / 1; border-radius: 4px; }
.mo-root .mo-ritual__text .mo-label { color: var(--sand); }
.mo-root .mo-ritual__title { font-weight: 300; font-size: clamp(40px, 4.4cqi, 66px); line-height: 1.02; letter-spacing: -.035em; margin-top: 18px; }
.mo-root .mo-ritual__title .mo-it { color: var(--sand); font-size: 1.1em; }
.mo-root .mo-ritual__list { margin-top: 30px; border-top: 1px solid rgba(241, 235, 224, .22); }
.mo-root .mo-ritual__list li { display: flex; align-items: baseline; gap: 22px; padding: 15px 0; border-bottom: 1px solid rgba(241, 235, 224, .22); }
.mo-root .mo-ritual__n { font-family: var(--serif); font-style: italic; font-size: 22px; color: var(--sand); width: 46px; flex: none; }
.mo-root .mo-ritual__name { flex: 1; font-size: 19px; }
.mo-root .mo-ritual__name small { display: block; font-size: 14.5px; color: rgba(241, 235, 224, .72); margin-top: 2px; }
.mo-root .mo-ritual__p { font-size: 20px; font-weight: 500; }
.mo-root .mo-ritual__note { margin-top: 24px; color: rgba(241, 235, 224, .82); font-size: 16px; }

/* ---------------- team ---------------- */
.mo-root .mo-team { padding: clamp(64px, 5.6cqi, 80px) 0; overflow: hidden; }
.mo-root .mo-people { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }
.mo-root .mo-person { background: var(--bone); border-radius: 16px; padding: 22px 22px 22px; display: flex; flex-direction: column; transition: background .5s var(--ease), transform .5s var(--ease); }
.mo-root .mo-person:hover { background: var(--sand); transform: translateY(-4px); }
.mo-root .mo-person .mo-mono { width: 72px; height: 72px; font-size: 28px; margin-bottom: 22px; }
.mo-root .mo-person h3 { font-size: 21px; font-weight: 500; letter-spacing: -.01em; line-height: 1.2; }
.mo-root .mo-person__role { font-family: var(--serif); font-style: italic; font-size: 19px; color: var(--deep); margin-top: 2px; }
.mo-root .mo-person__sp { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(42, 36, 32, .16); font-size: 15px; line-height: 1.45; color: var(--muted); }

/* ---------------- reviews ---------------- */
.mo-root .mo-reviews { padding-top: clamp(48px, 4.6cqi, 64px); overflow: hidden; }
.mo-root .mo-reviews__head { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 28px; }
.mo-root .mo-reviews__title { font-weight: 300; font-size: clamp(26px, 2.6cqi, 38px); letter-spacing: -.02em; line-height: 1.1; }
.mo-root .mo-reviews__score { font-weight: 400; color: var(--deep); }
.mo-root .mo-cell__stars--dark { color: var(--deep); }
.mo-root .mo-cell__stars--dark svg { width: 22px; height: 22px; }
.mo-root .mo-reviews__track { gap: 18px; padding-left: 18px; }
.mo-root .mo-quote { flex: none; width: clamp(300px, 32cqi, 460px); margin: 0 18px 0 0; background: var(--bone); border-radius: 16px; padding: 22px 26px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
.mo-root .mo-quote p { font-family: var(--serif); font-style: italic; font-size: clamp(24px, 2cqi, 28px); line-height: 1.2; color: var(--esp); }
.mo-root .mo-quote footer { font-size: 13px; letter-spacing: .12em; text-transform: uppercase; font-weight: 500; color: var(--muted); }

/* ---------------- visit ---------------- */
.mo-root .mo-visit { background: var(--sand); padding: clamp(72px, 6.2cqi, 90px) 0; }
.mo-root .mo-visit__grid { display: grid; grid-template-columns: 1fr 1.35fr; gap: clamp(36px, 6cqi, 96px); align-items: center; }
.mo-root .mo-visit__addr { font-style: normal; font-size: 24px; line-height: 1.35; margin-top: 24px; letter-spacing: -.01em; }
.mo-root .mo-visit__how { margin-top: 12px; color: #4c433b; max-width: 400px; }
.mo-root .mo-hours { margin-top: 28px; border-top: 1px solid rgba(42, 36, 32, .25); max-width: 440px; }
.mo-root .mo-hours div { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid rgba(42, 36, 32, .25); font-size: 17px; }
.mo-root .mo-hours dd { margin: 0; font-weight: 500; font-variant-numeric: tabular-nums; }
.mo-root .mo-visit__actions { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; margin-top: 32px; }
.mo-root .mo-visit__phone { font-weight: 500; border-bottom: 1px solid currentColor; padding-bottom: 2px; }
.mo-root .mo-visit__img { aspect-ratio: 16 / 11.5; border-radius: 4px; }

/* ---------------- footer ---------------- */
.mo-root .mo-foot { background: var(--esp); color: var(--cream); padding: clamp(32px, 3cqi, 44px) 0 26px; overflow: hidden; }
.mo-root .mo-foot__mark { font-weight: 400; font-size: clamp(72px, 19.4cqi, 290px); line-height: .9; letter-spacing: -.055em; color: var(--sand); white-space: nowrap; margin-left: -.04em; }
.mo-root .mo-foot__row { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; margin-top: 26px; padding-top: 22px; border-top: 1px solid rgba(241, 235, 224, .2); font-size: 15px; color: rgba(241, 235, 224, .78); }
.mo-root .mo-foot__links { display: flex; gap: 26px; flex-wrap: wrap; }
.mo-root .mo-foot__links a:hover { color: var(--cream); }

/* ---------------- responsive ---------------- */
@container (max-width: 1100px) {
  .mo-root .mo-nav__links { display: none; }
  .mo-root .mo-bk { grid-template-columns: 1fr 1fr; }
  .mo-root .mo-bk__sum { grid-column: 1 / -1; }
  .mo-root .mo-bk__when { border-right: 0; }
  .mo-root .mo-cards { grid-template-columns: repeat(2, 1fr); }
  .mo-root .mo-card { aspect-ratio: 3 / 3.6; }
  .mo-root .mo-people { grid-template-columns: repeat(3, 1fr); }
}
@container (max-width: 760px) {
  .mo-root .mo-scroll { font-size: 16px; }
  .mo-root .mo-m-br { display: inline; }
  .mo-root .mo-studio__a .mo-label br { display: none; }
  .mo-root .mo-hero__mark { font-size: 27cqi; line-height: .86; text-align: left; white-space: normal; }
  .mo-root .mo-hero__body { margin-top: calc(var(--design-h, 100svh) * 0.18); }
  .mo-root .mo-hero__rule { padding: 0; margin-top: 22px; flex-direction: column; align-items: stretch; gap: 14px; }
  .mo-root .mo-hero__line { flex: none; }
  .mo-root .mo-hero__tag { font-size: 12px; letter-spacing: .14em; white-space: normal; }
  .mo-root .mo-hero__actions { flex-wrap: wrap; gap: 14px 22px; }
  .mo-root .mo-pill { white-space: nowrap; }
  .mo-root .mo-hero__foot { flex-direction: column; align-items: flex-start; gap: 22px; }
  .mo-root .mo-hero__lede { font-size: 17px; }
  .mo-root .mo-sec-head, .mo-root .mo-book__head { grid-template-columns: 1fr; gap: 18px; }
  .mo-root .mo-sec-head p, .mo-root .mo-book__head p { justify-self: start; }
  .mo-root .mo-studio__grid { grid-template-columns: 1fr 1fr; gap: 14px; }
  .mo-root .mo-studio__a { grid-column: 1; margin-top: 70px; }
  .mo-root .mo-studio__b { display: contents; }
  .mo-root .mo-studio__frame-b { grid-column: 2; grid-row: 1; aspect-ratio: 3 / 4.4; }
  .mo-root .mo-studio__title, .mo-root .mo-studio__copy, .mo-root .mo-studio__b .mo-link { grid-column: 1 / -1; }
  .mo-root .mo-studio__title { margin-top: 26px; }
  .mo-root .mo-studio__copy { margin-top: 4px; }
  .mo-root .mo-studio__b .mo-link { justify-self: start; margin-top: 6px; }
  .mo-root .mo-stats__grid { grid-template-columns: 1fr; }
  .mo-root .mo-cells { margin-top: 10px; }
  .mo-root .mo-cell { flex-direction: column; align-items: flex-start; justify-content: space-between; min-height: 200px; padding: 18px 14px 18px 0; }
  .mo-root .mo-cell:nth-child(even) { padding-left: 14px; }
  .mo-root .mo-cell p { font-size: 15px; }
  .mo-root .mo-cell__n { font-size: 60px; }
  .mo-root .mo-cell--dark { padding: 18px !important; }
  .mo-root .mo-bk { grid-template-columns: 1fr; border-radius: 18px; }
  .mo-root .mo-bk__col { padding: 22px 18px 24px; }
  .mo-root .mo-bk__svc { border-right: 0; border-bottom: 1px solid rgba(42, 36, 32, .1); }
  .mo-root .mo-bk__tabs { display: grid; grid-template-columns: 1fr 1fr; border-radius: 22px; }
  .mo-root .mo-bk__tab { font-size: 14.5px; padding: 9px 8px; }
  .mo-root .mo-bk__who .mo-mono { width: 44px; height: 44px; font-size: 17px; }
  .mo-root .mo-bk__who { font-size: 12px; }
  .mo-root .mo-bk__days { grid-template-columns: repeat(4, 1fr); }
  .mo-root .mo-bk__sum { padding: 24px 18px; }
  .mo-root .mo-work { height: calc(var(--design-h, 100svh) * 1.7); }
  .mo-root .mo-work__stage { padding-top: 78px; background: linear-gradient(180deg, var(--olive) 0, var(--olive) 40%, var(--cream) 40%); }
  .mo-root .mo-work__tiles { grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(4, 1fr); gap: 8px; height: calc(calc(var(--design-h, 100svh) * 1) - 78px - 190px); }
  .mo-root .mo-tile figcaption { font-size: 12px; padding: 22px 8px 7px; letter-spacing: .06em; }
  .mo-root .mo-work__foot { flex-direction: column; align-items: flex-start; justify-content: center; gap: 8px; }
  .mo-root .mo-work__title { font-size: 25cqi; }
  .mo-root .mo-work__note { text-align: left; font-size: 15px; }
  .mo-root .mo-cards { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 12px; margin: 0 calc(var(--gut) * -1); padding: 0 var(--gut) 6px; scrollbar-width: none; }
  .mo-root .mo-cards::-webkit-scrollbar { display: none; }
  .mo-root .mo-card { flex: none; width: 78cqi; aspect-ratio: 3 / 4.3; scroll-snap-align: center; }
  .mo-root .mo-ritual__grid, .mo-root .mo-visit__grid { grid-template-columns: 1fr; }
  .mo-root .mo-people { grid-template-columns: 1fr 1fr; gap: 10px; }
  .mo-root .mo-person { padding: 20px 16px; }
  .mo-root .mo-person:last-child { grid-column: 1 / -1; }
  .mo-root .mo-person .mo-mono { width: 60px; height: 60px; font-size: 23px; margin-bottom: 18px; }
  .mo-root .mo-person h3 { font-size: 18px; }
  .mo-root .mo-person__role { font-size: 17px; }
  .mo-root .mo-person__sp { font-size: 14.5px; }
  .mo-root .mo-reviews__head { flex-direction: column; align-items: flex-start; }
  .mo-root .mo-quote { width: 80cqi; }
  .mo-root .mo-foot__mark { font-size: 19.5cqi; }
  .mo-root .mo-foot__row { flex-direction: column; align-items: flex-start; }
}

.mo-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.mo-root>.mo-frame{position:absolute;inset:0;overflow:hidden}
.mo-root>.mo-frame>.mo-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.mo-root>.mo-frame>.mo-scroll::-webkit-scrollbar{display:none}
.mo-root.mo-flow{height:auto;overflow:visible}
.mo-root.mo-flow>.mo-frame{position:relative;inset:auto;overflow:visible}
.mo-root.mo-flow>.mo-frame>.mo-scroll{position:static;overflow:visible}
.mo-root.mo-flow .mo-ov{position:fixed}`;
