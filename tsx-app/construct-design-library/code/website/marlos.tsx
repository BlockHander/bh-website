"use client";
// Construct Design · marlos. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=marlos

/**
 * MARLO'S · website (an industry template: the whole page, scrolling in its own box)
 *
 * A neighbourhood bistro and wine bar in Mile End, Montréal, for a restaurant that lives on bookings and regulars.
 * The hero is a candlelit banquette under a drawn lockup: two diamonds and a coupe trace themselves in brass, the
 * script name wipes in, the four corners fade in (days, hours, the street), and a green dot says tonight's tables
 * open at 17:00. Then the room: a full-bleed dining room with MARLO'S set wide to the exact width of the page and a
 * row of five facts. Then two photo cards (food menu, drinks menu) under one line about the kitchen.
 *
 * The menu is a tabbed carte (dinner, wine, brunch) beside one photograph that changes with the highlighted line:
 * it walks itself line by line every 2.4 seconds and moves on to the next menu, and a visitor's hover or click takes
 * over. Then the widget, Reserve a table: party size, fourteen days, twelve times with full and last-table states, a
 * waitlist notice that offers the nearest open time, seating, occasion, name and phone, and a paper ticket that
 * prints out of a slot with a booking code. When it scrolls in, a cursor books a table by itself: two more guests,
 * this Friday, 20:00 (full), takes 20:30 instead, the banquette, types a name and a number, and holds the table.
 *
 * After that a pinned section scrolls five photographs sideways with a 01 / 05 count ("Seven nights, two
 * mornings."), ending on a red card that links back to the booking. A press marquee, private dining for eighteen on
 * oxblood, the hours beside a drawn map of Mile End with a pulsing pin, and a footer with the name fitted wide.
 *
 * One file, React only. Typefaces from Google Fonts (loaded in the CSS): Instrument Serif (headlines and copy),
 * Archivo (the wide wordmark, buttons), Barlow Condensed (caps labels), Pinyon Script (the logo).
 *
 *   <Marlos />
 *   <Marlos accent="#23503c" autoplay={false} />
 *   <Marlos flow tour={false} />
 *
 * Props
 *   accent    the page's accent colour                          "#8c1d18"
 *   images    where its pictures live                           "/design/websites/marlos/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: the menu tabs move with the arrow keys; days, times and seats are radio groups the arrows walk through; the
 * form validates in place and never leaves the page. autoplay={false} keeps the menu and the booking still until a
 * visitor uses them.
 * Reduced motion: every reveal, count and headline is shown finished, the lockup is drawn, the marquee stands still,
 * and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type MarlosProps = {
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
    if (el.classList.contains("ml-is-split")) return;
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
            word.className = "ml-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "ml-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "ml-kwi";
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
    el.classList.add("ml-is-split");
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
    for (const h of headers) h.classList.toggle("ml-is-scrolled", env.sy() > 40);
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

  const $ = (s?: any, r: any = frame) => r.querySelector(s);
  const $$ = (s?: any, r: any = frame) => [...r.querySelectorAll(s)];
  const { wait, tween, ease, now } = Kit;

  /* ---------- fitted wordmarks: the giant MARLO'S spans its container exactly ---------- */
  const fits = $$(".ml-fit");
  const fitAll = () => fits.forEach((el?: any) => {
    const box = el.parentElement;
    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "200px";
    const w = env.rect(el).width;
    if (w) el.style.fontSize = (200 * avail / w).toFixed(2) + "px";
  });
  fitAll();
  document.fonts && document.fonts.ready.then(fitAll);

  /* ---------- the photo track: how far the rail travels while the section is pinned ---------- */
  const track = $("#ml-track"), rail = $("#ml-track-rail"), trackN = $("#ml-track-n");
  const sizeTrack = () => track.style.setProperty("--shift", Math.max(0, rail.scrollWidth - env.vw()));
  sizeTrack();
  env.on("resize", () => { fitAll(); sizeTrack(); });
  addEventListener("load", () => { fitAll(); sizeTrack(); });
  let lastN = "";
  Kit.loop(() => {
    const r = env.rect(track);
    const pin = Kit.clamp(-r.top / Math.max(1, r.height - env.vh()));
    const n = "0" + Math.min(5, 1 + Math.floor(pin * 5));
    if (n !== lastN) { trackN.textContent = n; lastN = n; }
  });

  /* ---------- the map draws its streets when it arrives ---------- */
  Kit.onReveal($("#ml-map"), (m?: any) => m.classList.add("ml-on"));

  /* ---------- the menu ---------- */
  const MENU: any = {
    dinner: {
      kicker: "Dinner · every day from 5pm",
      items: [
        ["Albacore tataki", "herb crumb, amber dashi, nasturtium", "24", "dish", "50% 55%", 1, "Albacore tataki"],
        ["Steak frites", "hanger steak, sauce au poivre, watercress", "39", "room", "35% 80%", 1.25, "Steak frites, in the booths"],
        ["Half roast chicken", "morels, vin jaune, pommes purée", "34", "hero", "50% 88%", 1.15, "For two, at the banquette"],
        ["Pavlova", "crème fraîche, wild berries, hibiscus", "14", "dessert", "62% 45%", 1.1, "Pavlova"],
        ["Cheeses from Québec", "three from the cave, walnut bread", "18", "room", "80% 35%", 1.3, "Late, from the bar"],
      ],
    },
    wine: {
      kicker: "Wine · 300 bottles, 24 by the glass",
      items: [
        ["The Marlo’s martini", "gin, dry vermouth, lemon oil, cold coupe", "17", "coupe", "50% 40%", 1, "The Marlo’s martini"],
        ["Crémant du Jura", "brut nature, NV", "15 / 76", "hero", "30% 85%", 1.3, "By the glass, or the bottle"],
        ["Chenin blanc", "Saumur, 2021", "16 / 82", "hero", "72% 85%", 1.3, "Poured at the table"],
        ["Gamay", "Côte Roannaise, 2022", "14 / 68", "room", "82% 30%", 1.35, "From the zinc bar"],
        ["Nebbiolo", "Langhe, 2019", "19 / 96", "coupe", "50% 85%", 1.2, "Bottles up from the cellar"],
      ],
    },
    brunch: {
      kicker: "Brunch · Saturday & Sunday, 9 to 2",
      items: [
        ["Shakshuka", "two eggs, coriander, grilled bread", "19", "plates", "22% 72%", 1.35, "Shakshuka"],
        ["Thick toast", "cultured butter, wildflower honey", "9", "plates", "58% 42%", 1.5, "Thick toast"],
        ["Blood-orange juice", "pressed to order", "7", "plates", "88% 35%", 1.6, "Blood-orange juice"],
        ["Cappuccino", "beans from a Plateau roaster", "5", "plates", "32% 18%", 1.6, "Cappuccino"],
        ["Pavlova, for breakfast", "it is the weekend", "14", "dessert", "55% 45%", 1.25, "Pavlova, for breakfast"],
      ],
    },
  };
  const list = $("#ml-menu-list"), stack = $("#ml-mp-stack"), cap = $("#ml-mp-cap"), kicker = $("#ml-menu-kicker");
  const menuSec = $("#ml-menu");
  const tabs = $$(".ml-tab");
  // one image per item, stacked; the highlighted one fades in
  const imgs: any = {};
  for (const [key, m] of Object.entries(MENU) as [string, any][]) {
    imgs[key] = m.items.map(([name, , , file, pos, z]: any = {}) => {
      const im = document.createElement("img");
      im.src = `${IMG}${file}.webp`;
      im.alt = name;
      im.style.objectPosition = pos;
      im.style.transformOrigin = pos;
      im.style.setProperty("--z", z);
      im.style.transform = "";
      stack.appendChild(im);
      return im;
    });
  }
  const zStyle = document.createElement("style");
  zStyle.textContent = ".ml-mp-stack img{transform:scale(calc(var(--z,1)*1.07))}.ml-mp-stack img.ml-on{transform:scale(var(--z,1))}";
  frame.appendChild(zStyle);

  let tab = "dinner", idx = 0, manualUntil = 0, hovering = false;
  function renderTab(key?: any, animate?: any) {
    tab = key;
    const m = MENU[key];
    tabs.forEach((t?: any) => t.setAttribute("aria-selected", String(t.dataset.tab === key)));
    list.setAttribute("aria-labelledby", "ml-tab-" + key);
    kicker.innerHTML = `<span class="ml-dia" aria-hidden="true"></span> ${m.kicker}`;
    list.innerHTML = m.items.map(([name, desc, price]: any = {}, i?: any) => `
      <li class="ml-mi${animate ? " ml-enter" : ""}" style="animation-delay:${i * 70}ms">
        <button type="button" aria-pressed="false" data-i="${i}">
          <span class="ml-mi-row"><span class="ml-mi-name">${name}</span><span class="ml-mi-lead" aria-hidden="true"></span><span class="ml-mi-price">${price}</span></span>
          <span class="ml-mi-desc">${desc}</span>
        </button><span class="ml-mi-bar" aria-hidden="true"></span>
      </li>`).join("");
    highlight(0, true);
  }
  function highlight(i?: any, auto?: any) {
    idx = i;
    $$(".ml-mi", list).forEach((li?: any, k?: any) => {
      const on = k === i;
      li.classList.toggle("ml-on", on);
      li.classList.remove("ml-auto");
      li.querySelector("button").setAttribute("aria-pressed", String(on));
    });
    const li = $$(".ml-mi", list)[i];
    if (auto && li) { void li.offsetWidth; li.classList.add("ml-auto"); }
    Object.values(imgs).flat().forEach((im?: any) => im.classList.remove("ml-on"));
    imgs[tab][i].classList.add("ml-on");
    cap.textContent = MENU[tab].items[i][6];
  }
  list.addEventListener("click", (e?: any) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    manualUntil = now() + 9000;
    highlight(Number(b.dataset.i), false);
  });
  list.addEventListener("mouseover", (e?: any) => {
    const b = e.target.closest("button[data-i]");
    if (!b || Number(b.dataset.i) === idx) return;
    manualUntil = now() + 6000;
    highlight(Number(b.dataset.i), false);
  });
  list.addEventListener("mouseenter", () => (hovering = true));
  list.addEventListener("mouseleave", () => (hovering = false));
  list.addEventListener("focusin", (e?: any) => { const b = e.target.closest("button[data-i]"); if (b) { manualUntil = now() + 9000; highlight(Number(b.dataset.i), false); } });
  tabs.forEach((t?: any) => t.addEventListener("click", () => { manualUntil = now() + 9000; renderTab(t.dataset.tab, true); }));
  $("[role=tablist]").addEventListener("keydown", (e?: any) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const k = tabs.findIndex((t?: any) => t.dataset.tab === tab);
    const n = tabs[(k + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); n.click();
  });
  $$("[data-tab-link]").forEach((a?: any) => a.addEventListener("click", () => { manualUntil = now() + 9000; renderTab(a.dataset.tabLink, true); }));
  renderTab("dinner", false);
  // auto-highlight item by item, then move on to the next menu
  let started = false;
  Kit.onReveal(menuSec, () => { if (!autoplay) return; started = true; highlight(0, true); });
  Kit.every(2400, () => {
    if (!started || hovering || now() < manualUntil) return;
    if (idx + 1 < MENU[tab].items.length) highlight(idx + 1, true);
    else { const keys = Object.keys(MENU); renderTab(keys[(keys.indexOf(tab) + 1) % keys.length], true); const li = $(".ml-mi", list); if (li) { li.classList.add("ml-auto"); } }
  }, menuSec);

  /* ---------- reserve a table ---------- */
  const form = $("#ml-widget");
  const DAYS: any = [];
  const base = new Date();
  for (let i = 0; i < 14; i++) DAYS.push(new Date(base.getFullYear(), base.getMonth(), base.getDate() + i, 12));
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MOL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const SLOTS = Array.from({ length: 12 }, (_?: any, i?: any) => { const m = 17 * 60 + i * 30; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; });
  const S: any = { party: 2, day: null, slot: null, seat: null, waitlist: false };

  const partyN = $("#ml-party-n"), partyW = $("#ml-party-w"), minus = $("#ml-party-minus"), plus = $("#ml-party-plus");
  const daysEl = $("#ml-days"), slotsEl = $("#ml-slots"), notice = $("#ml-notice"), monthEl = $("#ml-w-month");
  const nameIn = $("#ml-g-name"), phoneIn = $("#ml-g-phone"), occ = $("#ml-occasion"), err = $("#ml-w-err"), hold = $("#ml-hold");

  const dayLabel = (d?: any) => `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`;
  function slotState(di?: any, si?: any) {
    const d = DAYS[di], dow = d.getDay();
    if (dow === 5 || dow === 6) { if (si === 5 || si === 6) return "full"; if (si === 7) return "open"; if (si === 4 || si === 8) return "last"; }
    const h = (d.getDate() * 7 + si * 13 + S.party * 5 + di) % 11;
    if (h === 0 || (h === 6 && S.party >= 5) || (di === 0 && si < 2)) return "full";
    if (h === 3) return "last";
    return "open";
  }

  function renderParty() {
    partyN.textContent = S.party;
    partyW.textContent = S.party === 1 ? "guest" : "guests";
    minus.disabled = S.party <= 1;
    plus.disabled = S.party >= 8;
  }
  function renderDays() {
    daysEl.innerHTML = DAYS.map((d?: any, i?: any) => {
      const wk = d.getDay() === 5 || d.getDay() === 6;
      return `<button type="button" class="ml-day${wk ? " ml-wk" : ""}" role="radio" aria-checked="${S.day === i}" aria-label="${WDL[d.getDay()]} ${d.getDate()} ${MOL[d.getMonth()]}" data-d="${i}"><small>${i === 0 ? "Today" : WD[d.getDay()]}</small><b>${d.getDate()}</b></button>`;
    }).join("");
    const a = DAYS[0], b = DAYS[13];
    monthEl.textContent = S.day !== null ? `${WDL[DAYS[S.day].getDay()]} ${DAYS[S.day].getDate()} ${MOL[DAYS[S.day].getMonth()]}`
      : a.getMonth() === b.getMonth() ? `${MOL[a.getMonth()]} ${a.getFullYear()}` : `${MOL[a.getMonth()]} – ${MOL[b.getMonth()]}`;
  }
  function renderSlots() {
    const di = S.day === null ? 0 : S.day;
    slotsEl.innerHTML = SLOTS.map((t?: any, i?: any) => {
      const st = slotState(di, i);
      const label = `${t}${st === "full" ? ", full, waitlist available" : st === "last" ? ", last tables" : ""}`;
      return `<button type="button" class="ml-slot ml-${st}" role="radio" aria-checked="${S.slot === i}" aria-label="${label}" data-s="${i}">${t}</button>`;
    }).join("");
    renderNotice();
  }
  function nearestOpen(di?: any, si?: any) {
    for (let k = 1; k < 12; k++) for (const j of [si + k, si - k]) if (j >= 0 && j < 12 && slotState(di, j) !== "full") return j;
    return null;
  }
  function renderNotice() {
    if (S.slot === null || S.day === null || slotState(S.day, S.slot) !== "full") { notice.hidden = true; S.waitlist = false; hold.textContent = "Hold my table"; return; }
    const alt = nearestOpen(S.day, S.slot);
    notice.hidden = false;
    if (S.waitlist) {
      notice.innerHTML = `<span><b>On the waitlist for ${SLOTS[S.slot]}.</b> We text you the moment a table opens.</span><span class="ml-n-btns">${alt !== null ? `<button type="button" class="ml-nbtn" data-alt="${alt}">Take ${SLOTS[alt]} instead</button>` : ""}</span>`;
    } else {
      notice.innerHTML = `<span><b>${SLOTS[S.slot]} is full</b> on ${dayLabel(DAYS[S.day])}. Join the waitlist?</span><span class="ml-n-btns"><button type="button" class="ml-nbtn" data-wait>Join waitlist</button>${alt !== null ? `<button type="button" class="ml-nbtn ml-solid" data-alt="${alt}">Take ${SLOTS[alt]}</button>` : ""}</span>`;
    }
    hold.textContent = S.waitlist ? "Join the waitlist" : "Hold my table";
  }

  minus.addEventListener("click", () => { if (S.party > 1) { S.party--; renderParty(); renderSlots(); } });
  plus.addEventListener("click", () => { if (S.party < 8) { S.party++; renderParty(); renderSlots(); } });
  daysEl.addEventListener("click", (e?: any) => {
    const b = e.target.closest(".ml-day"); if (!b) return;
    S.day = Number(b.dataset.d); S.waitlist = false; renderDays(); renderSlots(); err.textContent = "";
  });
  slotsEl.addEventListener("click", (e?: any) => {
    const b = e.target.closest(".ml-slot"); if (!b) return;
    if (S.day === null) { S.day = 0; renderDays(); }
    S.slot = Number(b.dataset.s); S.waitlist = false; renderSlots(); err.textContent = "";
  });
  notice.addEventListener("click", (e?: any) => {
    const alt = e.target.closest("[data-alt]"), wl = e.target.closest("[data-wait]");
    if (alt) { S.slot = Number(alt.dataset.alt); S.waitlist = false; renderSlots(); }
    if (wl) { S.waitlist = true; renderNotice(); }
  });
  $$(".ml-seat").forEach((b?: any) => b.addEventListener("click", () => {
    S.seat = b.dataset.seat;
    $$(".ml-seat").forEach((x?: any) => x.setAttribute("aria-checked", String(x === b)));
  }));
  // arrow keys inside radio groups
  for (const g of [daysEl, slotsEl, $(".ml-seats")]) g.addEventListener("keydown", (e?: any) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const bs = $$("button", g), k = bs.indexOf(document.activeElement); if (k < 0) return;
    e.preventDefault();
    const n = bs[(k + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : bs.length - 1)) % bs.length];
    n.focus();
  });
  [nameIn, phoneIn].forEach((i?: any) => i.addEventListener("input", () => i.classList.remove("ml-bad")));

  const ticket = $("#ml-ticket"), empty = $("#ml-ticket-empty");
  form.addEventListener("submit", (e?: any) => {
    e.preventDefault();
    const digits = phoneIn.value.replace(/\D/g, "");
    let msg = "";
    if (S.day === null) msg = "Pick a date for your table.";
    else if (S.slot === null) msg = "Pick a time.";
    else if (slotState(S.day, S.slot) === "full" && !S.waitlist) msg = `${SLOTS[S.slot]} is full: join the waitlist or take another time.`;
    else if (nameIn.value.trim().length < 2) { msg = "Add the name for the booking."; nameIn.classList.add("ml-bad"); }
    else if (digits.length < 10) { msg = "Add a phone number we can text (10 digits)."; phoneIn.classList.add("ml-bad"); }
    err.textContent = msg;
    if (msg) return;
    const d = DAYS[S.day], t = SLOTS[S.slot];
    const seat = S.seat || "Any";
    $("#ml-tk-state").textContent = S.waitlist ? "Waitlist" : "Table held";
    $("#ml-tk-party").textContent = S.party;
    $("#ml-tk-date").textContent = `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`;
    $("#ml-tk-time").textContent = t;
    $("#ml-tk-seat").textContent = seat;
    $("#ml-tk-name").textContent = nameIn.value.trim() + (occ.value ? ` · ${occ.value}` : "");
    $("#ml-tk-code").textContent = `ML-${String(d.getDate()).padStart(2, "0")}${String(d.getMonth() + 1).padStart(2, "0")}-${t.replace(":", "")}-${S.party}${seat[0]}`;
    $("#ml-tk-foot").textContent = S.waitlist ? `We text ${phoneIn.value.trim()} the moment a table opens at ${t}.` : `Held until fifteen minutes past ${t}. Reply C to the text to cancel.`;
    empty.hidden = true;
    ticket.hidden = false;
    ticket.classList.remove("ml-print"); void ticket.offsetWidth; ticket.classList.add("ml-print");
  });
  $("#ml-tk-again").addEventListener("click", () => {
    ticket.hidden = true; empty.hidden = false; nameIn.value = ""; phoneIn.value = ""; occ.value = "";
    S.slot = null; S.waitlist = false; renderSlots(); nameIn.focus();
  });

  renderParty(); renderDays(); renderSlots();

  /* ---------- the self-demo: plays once when the section arrives, stops if a visitor takes over ----------
     A frame-driven timeline (Kit.loop), so every step advances on the same clock as the rest of the page. */
  const grid = $("#ml-res-grid"), cursor = $("#ml-cursor");
  let running = false, cx = 0, cy = 0;
  const stop = (e?: any) => { if (e.isTrusted && running) { running = false; cursor.classList.remove("ml-on"); if (el) el.classList.remove("ml-pressed", "ml-typing"); } };
  form.addEventListener("pointerdown", stop, true);
  form.addEventListener("keydown", stop, true);
  const place = () => { cursor.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`; };
  const fri = DAYS.findIndex((d?: any, i?: any) => i > 0 && d.getDay() === 5);
  // each step: wait `pause` ms, glide to el() over `move` ms, then click it (or type `type` into it)
  const SEQ: any[] = [
    { pause: 200, move: 340, el: () => plus },
    { pause: 0, move: 180, el: () => plus },
    { pause: 0, move: 360, el: () => daysEl.querySelector(`[data-d="${fri}"]`), pre: (el?: any) => { daysEl.scrollLeft = Math.max(0, el.offsetLeft - daysEl.clientWidth / 2); } },
    { pause: 0, move: 340, el: () => slotsEl.querySelector('[data-s="6"]') },           // 20:00 is full
    { pause: 750, move: 340, el: () => notice.querySelector("[data-alt]") },             // take 20:30 instead
    { pause: 100, move: 320, el: () => $('.ml-seat[data-seat="Banquette"]') },
    { pause: 80, move: 300, el: () => nameIn, type: "Camille Roy" },
    { pause: 80, move: 280, el: () => phoneIn, type: "514 555 0199" },
    { pause: 100, move: 320, el: () => hold },
    { pause: 700, end: true },
  ];
  let i = 0, phase = "pause", t0 = 0, fx = 0, fy = 0, tx = 0, ty = 0, el: any = null, typed = 0;
  const click = (target?: any) => {
    cursor.classList.remove("ml-click"); void cursor.offsetWidth; cursor.classList.add("ml-click");
    target.classList.add("ml-pressed");
    if (target.matches("input")) { target.classList.add("ml-typing"); target.value = ""; }
    else target.click();
  };
  Kit.onReveal($("#ml-reserve"), () => {
    if (!autoplay) return;
    const g = env.rect(grid), f = env.rect(form);
    cx = f.right - g.left - 70; cy = f.top - g.top + 90; place();
    cursor.classList.add("ml-on");
    running = true; t0 = now();
  });
  Kit.loop((t?: any) => {
    if (!running) return;
    const s = SEQ[i];
    if (phase === "pause") {
      if (t - t0 < s.pause) return;
      if (s.end) { running = false; cursor.classList.remove("ml-on"); return; }
      el = s.el();
      if (!el) { i++; t0 = t; return; }
      if (s.pre) s.pre(el);
      const g = env.rect(grid), r = env.rect(el);
      fx = cx; fy = cy;
      tx = r.left - g.left + Math.min(r.width * 0.55, r.width - 10);
      ty = r.top - g.top + r.height * 0.6;
      phase = "move"; t0 = t;
    }
    if (phase === "move") {
      const p = ease.inOut(Kit.clamp((t - t0) / s.move));
      cx = fx + (tx - fx) * p; cy = fy + (ty - fy) * p; place();
      if (p < 1) return;
      click(el);
      phase = s.type ? "type" : "after"; t0 = t; typed = 0;
    }
    if (phase === "type") {
      const n = Math.min(s.type.length, Math.floor((t - t0) / 30));
      if (n !== typed) { typed = n; el.value = s.type.slice(0, n); el.dispatchEvent(new Event("input", { bubbles: true })); }
      if (n < s.type.length) return;
      phase = "after"; t0 = t;
    }
    if (phase === "after" && t - t0 >= 150) {
      el.classList.remove("ml-pressed", "ml-typing");
      i++; phase = "pause"; t0 = t;
    }
  });

}

/* ================================================================ the design */
export default function Marlos({
  accent = "#8c1d18",
  images = "/design/websites/marlos/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: MarlosProps) {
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
    frame.classList.add("ml-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#ml-top" ? 0 : from;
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
    <div ref={rootRef} className={`ml-root${flow ? " ml-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="ml-frame" style={{ "--red": accent } as CSSProperties}>
          <header className="ml-nav ml-ov" data-header="">
            <div className="ml-nav-in">
              <a className="ml-nav-logo" href="#ml-top" aria-label="Marlo’s, back to top">Marlo’s</a>
              <p className="ml-nav-where">Mile End · Montréal</p>
              <nav className="ml-nav-links" aria-label="Main">
                <a href="#ml-reserve">Reserve</a>
                {" "}
                <a href="#ml-menu">Menu</a>
                {" "}
                <a href="#ml-menu" data-tab-link="wine">Wine</a>
                {" "}
                <a href="#ml-private">Private dining</a>
                {" "}
                <a href="#ml-visit">Contact</a>
              </nav>
              <a className="ml-btn-line ml-nav-book" href="#ml-reserve">Book a table</a>
            </div>
          </header>
        <div ref={scrollRef} className="ml-scroll" data-design-scroll="">
            <main id="ml-main">
              {/* HERO */}
              <section className="ml-hero" id="ml-top" aria-label="Marlo’s" data-stop="0">
                <div className="ml-hero-media ml-no-overflow-check">
                  <img src={img("hero.webp")} alt="A round table set with wine glasses and amber tumblers in front of a caramel leather banquette" />
                </div>
                <div className="ml-hero-shade" aria-hidden="true" />
                <div className="ml-lockup">
                  <svg className="ml-lk-svg" viewBox="0 0 760 440" aria-hidden="true">
                    <path className="ml-lk-dia" pathLength="1" d="M380 6 L754 220 L380 434 L6 220 Z" />
                    <path className="ml-lk-dia ml-lk-dia2" pathLength="1" d="M380 22 L726 220 L380 418 L34 220 Z" />
                    <g className="ml-lk-coupe">
                      <path className="ml-lk-liquid" d="M318 166 L442 166 Q436 204 380 210 Q324 204 318 166 Z" />
                      <path className="ml-lk-glass" pathLength="1" d="M302 150 L458 150 Q452 214 386 220 L384 292 Q412 296 420 304 L340 304 Q348 296 376 292 L374 220 Q308 214 302 150 Z" />
                    </g>
                    <g className="ml-lk-dots">
                      <circle cx="380" cy="6" r="3" />
                      <circle cx="754" cy="220" r="3" />
                      <circle cx="380" cy="434" r="3" />
                      <circle cx="6" cy="220" r="3" />
                    </g>
                  </svg>
                  <p className="ml-lk-t ml-lk-top" data-r="fade" data-d="1050" data-dur="900">Marlo’s<br />Bistro · Bar à vin</p>
                  <p className="ml-lk-t ml-lk-left" data-r="fade" data-d="1150" data-dur="900">Monday<br />to Sunday</p>
                  <p className="ml-lk-t ml-lk-right" data-r="fade" data-d="1250" data-dur="900">7/7<br />5 to 11pm</p>
                  <p className="ml-lk-t ml-lk-bot" data-r="fade" data-d="1350" data-dur="900">Mile End<br />Montréal</p>
                  <h1 className="ml-lk-name" data-r="clip-x" data-d="650" data-dur="1300">Marlo’s</h1>
                </div>
                <div className="ml-hero-foot">
                  <p className="ml-hero-line">A neighbourhood bistro &amp; wine bar<br />on boulevard Saint-Laurent, since 2011.</p>
                  <p className="ml-hero-hours"><span className="ml-dot" aria-hidden="true" />{" "}Tonight · tables from 17:00 ·{" "}<a href="#ml-reserve">Reserve</a></p>
                </div>
              </section>
              {/* THE ROOM / WORDMARK */}
              <section className="ml-room" id="ml-about" aria-labelledby="ml-room-h" data-stop="0">
                <div className="ml-pic ml-room-media ml-no-overflow-check">
                  <img src={img("room.webp")} alt="The dining room at night: oxblood booths, brass tables with candles, pendant lights and the bar behind" data-zoom="1.16" />
                </div>
                <div className="ml-room-shade" aria-hidden="true" />
                <div className="ml-room-in">
                  <h2 className="ml-giant" id="ml-room-h">
                    <span className="ml-fit" data-split="chars" data-stagger="55" data-dur="1100">Marlo’s</span>
                  </h2>
                  <ul className="ml-facts">
                    <li data-r="up" data-d="200">Open 7 days<br />a week</li>
                    <li data-r="up" data-d="280">Dinner<br />5 to 11pm</li>
                    <li data-r="up" data-d="360">Brunch<br />Sat–Sun, 9 to 2</li>
                    <li data-r="up" data-d="440">300 wines<br />in the cellar</li>
                    <li data-r="up" data-d="520">Mile End<br />Montréal</li>
                  </ul>
                  <div className="ml-room-foot">
                    <p className="ml-room-lede" data-r="up" data-d="300">Brass tables, a long zinc bar, and booths worn soft by fifteen winters of regulars. Come for one glass; stay for the steak.</p>
                    <a className="ml-room-link" href="#ml-menu" data-r="fade" data-d="500">See tonight’s menu{" "}<span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </section>
              {/* FOOD / DRINKS CARDS */}
              <section className="ml-cards" aria-labelledby="ml-cards-h" data-stop="0">
                <h2 className="ml-sr" id="ml-cards-h">Food and drinks</h2>
                <p className="ml-cards-intro" data-split="words" data-stagger="35">The kitchen cooks the way Montréal eats: generous, seasonal, a little French, never in a hurry. The cellar keeps three hundred bottles and opens twenty-four by the glass.</p>
                <svg className="ml-mono" viewBox="0 0 60 60" aria-hidden="true" data-r="pop" data-d="300">
                  <path d="M30 2 L58 30 L30 58 L2 30 Z" />
                  <path d="M22 24 L38 24 Q37 33 30 34 Q23 33 22 24 Z M30 34 L30 44 M25 45 L35 45" />
                </svg>
                <div className="ml-card-row">
                  <article className="ml-card" data-r="up" data-d="0" data-dist="60">
                    <div className="ml-pic ml-card-media ml-no-overflow-check">
                      <img src={img("dish.webp")} alt="Seared albacore slices with herb crumb in an amber broth, in a white bowl on travertine" data-px="0.05" />
                    </div>
                    <h3 className="ml-card-h">Food menu</h3>
                    <p className="ml-card-note">Changes every Thursday</p>
                    <a className="ml-pill" href="#ml-menu" data-tab-link="dinner">View the menu</a>
                  </article>
                  <article className="ml-card" data-r="up" data-d="140" data-dist="60">
                    <div className="ml-pic ml-card-media ml-no-overflow-check">
                      <img src={img("coupe.webp")} alt="A fluted coupe with a pale martini on a worn wooden board in hard sunlight" data-px="0.05" />
                    </div>
                    <h3 className="ml-card-h">Drinks menu</h3>
                    <p className="ml-card-note">24 wines by the glass</p>
                    <a className="ml-pill" href="#ml-menu" data-tab-link="wine">View the menu</a>
                  </article>
                </div>
              </section>
              {/* THE MENU */}
              <section className="ml-menu" id="ml-menu" aria-labelledby="ml-menu-h" data-stop="0">
                <div className="ml-menu-head">
                  <h2 className="ml-menu-title" id="ml-menu-h" data-split="words">The menu</h2>
                  <div className="ml-tabs" role="tablist" aria-label="Menus" data-r="fade" data-d="200">
                    <button role="tab" className="ml-tab" id="ml-tab-dinner" aria-controls="ml-menu-list" aria-selected="true" data-tab="dinner">Dinner</button>
                    {" "}
                    <button role="tab" className="ml-tab" id="ml-tab-wine" aria-controls="ml-menu-list" aria-selected="false" data-tab="wine">Wine</button>
                    {" "}
                    <button role="tab" className="ml-tab" id="ml-tab-brunch" aria-controls="ml-menu-list" aria-selected="false" data-tab="brunch">Brunch</button>
                  </div>
                </div>
                <div className="ml-menu-grid">
                  <div className="ml-menu-col">
                    <p className="ml-menu-kicker" id="ml-menu-kicker"><span className="ml-dia" aria-hidden="true" />{" "}Dinner · every day from 5pm</p>
                    <ol className="ml-menu-list" id="ml-menu-list" role="tabpanel" aria-labelledby="ml-tab-dinner" />
                    <p className="ml-menu-note">The menu follows the market. Allergies or a preference? Tell your server; the kitchen will look after you.</p>
                  </div>
                  <figure className="ml-menu-photo ml-no-overflow-check" data-r="clip" data-dur="1200">
                    <div className="ml-mp-stack" id="ml-mp-stack" />
                    <figcaption className="ml-mp-cap" id="ml-mp-cap">Albacore tataki</figcaption>
                  </figure>
                </div>
              </section>
              {/* RESERVE: THE WIDGET */}
              <section className="ml-reserve" id="ml-reserve" aria-labelledby="ml-res-h" data-stop="0">
                <div className="ml-res-grid" id="ml-res-grid">
                  <div className="ml-res-head">
                    <p className="ml-kicker"><span className="ml-dia" aria-hidden="true" />{" "}Reservations</p>
                    <h2 className="ml-res-title" id="ml-res-h" data-split="words">Reserve{" "}<em>a table</em></h2>
                    <p className="ml-res-copy" data-r="up" data-d="200">Tables for one to eight, fourteen days ahead. We hold every table fifteen minutes. Nine or more? The back room is yours.</p>
                  </div>
                  <form className="ml-widget" id="ml-widget" noValidate data-r="up" data-d="100" aria-label="Reserve a table">
                    <div className="ml-w-row ml-w-party">
                      <span className="ml-w-lab" id="ml-lab-party">Party</span>
                      <div className="ml-stepper" role="group" aria-labelledby="ml-lab-party">
                        <button type="button" className="ml-step" id="ml-party-minus" aria-label="One guest fewer">−</button>
                        {" "}
                        <output className="ml-party-n" id="ml-party-n" aria-live="polite">2</output>
                        {" "}
                        <span className="ml-party-w" id="ml-party-w">guests</span>
                        {" "}
                        <button type="button" className="ml-step" id="ml-party-plus" aria-label="One guest more">+</button>
                      </div>
                    </div>
                    <div className="ml-w-row">
                      <div className="ml-w-labrow">
                        <span className="ml-w-lab" id="ml-lab-date">Date</span>
                        <span className="ml-w-month" id="ml-w-month" />
                      </div>
                      <div className="ml-days ml-no-overflow-check" id="ml-days" role="radiogroup" aria-labelledby="ml-lab-date" />
                    </div>
                    <div className="ml-w-row">
                      <div className="ml-w-labrow">
                        <span className="ml-w-lab" id="ml-lab-time">Time</span>
                        <span className="ml-w-legend"><i className="ml-lg ml-lg-open" />Open{" "}<i className="ml-lg ml-lg-full" />Full</span>
                      </div>
                      <div className="ml-slots" id="ml-slots" role="radiogroup" aria-labelledby="ml-lab-time" />
                      <div className="ml-notice" id="ml-notice" aria-live="polite" hidden />
                    </div>
                    <div className="ml-w-row">
                      <span className="ml-w-lab" id="ml-lab-seat">Seating</span>
                      <div className="ml-seats" role="radiogroup" aria-labelledby="ml-lab-seat">
                        <button type="button" className="ml-seat" role="radio" aria-checked="false" data-seat="Banquette">Banquette</button>
                        {" "}
                        <button type="button" className="ml-seat" role="radio" aria-checked="false" data-seat="Bar">Bar</button>
                        {" "}
                        <button type="button" className="ml-seat" role="radio" aria-checked="false" data-seat="Window">Window</button>
                      </div>
                    </div>
                    <div className="ml-w-fields">
                      <label className="ml-fld">
                        <span className="ml-w-lab">Occasion</span>
                        {" "}
                        <select id="ml-occasion" name="occasion">
                          <option value="">Just dinner</option>
                          <option>Birthday</option>
                          <option>Anniversary</option>
                          <option>Date night</option>
                          <option>Business</option>
                          <option>Celebration</option>
                        </select>
                      </label>
                      {" "}
                      <label className="ml-fld">
                        <span className="ml-w-lab">Name</span>
                        <input id="ml-g-name" name="name" autoComplete="name" placeholder="First and last name" />
                      </label>
                      {" "}
                      <label className="ml-fld">
                        <span className="ml-w-lab">Phone</span>
                        <input id="ml-g-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="514 555 0000" />
                      </label>
                    </div>
                    <p className="ml-w-err" id="ml-w-err" aria-live="assertive" />
                    <button type="submit" className="ml-hold" id="ml-hold">Hold my table</button>
                  </form>
                  <div className="ml-res-ticket" aria-live="polite">
                    <div className="ml-slot-bar" aria-hidden="true" />
                    <div className="ml-ticket-wrap" id="ml-ticket-wrap">
                      <p className="ml-ticket-empty" id="ml-ticket-empty">Your table ticket prints here.</p>
                      <div className="ml-ticket" id="ml-ticket" hidden>
                        <div className="ml-tk-top">
                          <span className="ml-tk-logo">Marlo’s</span>
                          {" "}
                          <span className="ml-tk-state" id="ml-tk-state">Table held</span>
                        </div>
                        <dl className="ml-tk-rows">
                          <div>
                            <dt>Guests</dt>
                            <dd id="ml-tk-party">4</dd>
                          </div>
                          <div>
                            <dt>Date</dt>
                            <dd id="ml-tk-date">Fri 4 Dec</dd>
                          </div>
                          <div>
                            <dt>Time</dt>
                            <dd id="ml-tk-time">20:30</dd>
                          </div>
                          <div>
                            <dt>Seat</dt>
                            <dd id="ml-tk-seat">Banquette</dd>
                          </div>
                        </dl>
                        <p className="ml-tk-name" id="ml-tk-name">Camille Roy</p>
                        <div className="ml-tk-code">
                          <span className="ml-tk-bars" aria-hidden="true" />
                          <span id="ml-tk-code">ML-0412-2030-4B</span>
                        </div>
                        <p className="ml-tk-foot" id="ml-tk-foot">Held fifteen minutes past your time. Reply C to the text to cancel.</p>
                        <button type="button" className="ml-tk-again" id="ml-tk-again">Book another table</button>
                      </div>
                    </div>
                    <ul className="ml-res-notes">
                      <li>
                        <b>Walk-ins</b>
                        <span>The bar’s twelve stools are never booked.</span>
                      </li>
                      <li>
                        <b>Groups</b>
                        <span>Nine or more: call{" "}<a href="tel:+15145550148">(514) 555-0148</a>.</span>
                      </li>
                      <li>
                        <b>Changes</b>
                        <span>Free to change or cancel until 4pm the day of.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="ml-cursor" id="ml-cursor" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 2 L4 20 L9 15.5 L12.5 22 L15.5 20.6 L12.2 14.2 L19 14 Z" />
                    </svg>
                  </div>
                </div>
              </section>
              {/* HORIZONTAL TRACK */}
              <section className="ml-track" id="ml-track" data-progress="" aria-labelledby="ml-track-h" data-stop="0">
                <div className="ml-track-pin">
                  <div className="ml-track-head">
                    <h2 className="ml-track-title" id="ml-track-h" data-split="words">Seven nights,{" "}<em>two mornings.</em></h2>
                    <p className="ml-track-count" aria-hidden="true"><span id="ml-track-n">01</span>{" "}/ 05</p>
                  </div>
                  <div className="ml-track-rail ml-no-overflow-check" id="ml-track-rail">
                    <figure className="ml-tf ml-tf-wide">
                      <span className="ml-tf-lab"><i className="ml-dia" />{" "}Brunch · Sat &amp; Sun, 9 to 2</span>
                      <div className="ml-tf-img">
                        <img src={img("plates.webp")} alt="Brunch from above: shakshuka in a skillet, buttered toast, cappuccino and blood-orange juice on marble" />
                      </div>
                    </figure>
                    <figure className="ml-tf ml-tf-tall">
                      <span className="ml-tf-lab"><i className="ml-dia" />{" "}The Marlo’s martini</span>
                      <div className="ml-tf-img">
                        <img src={img("coupe.webp")} alt="A pale martini in a fluted coupe" style={{ objectPosition: "50% 45%" }} />
                      </div>
                    </figure>
                    <figure className="ml-tf ml-tf-mid">
                      <span className="ml-tf-lab"><i className="ml-dia" />{" "}Pavlova, wild berries</span>
                      <div className="ml-tf-img">
                        <img src={img("dessert.webp")} alt="Meringue, cream and red berries in a stoneware bowl with a long spoon" style={{ objectPosition: "62% 40%" }} />
                      </div>
                    </figure>
                    <figure className="ml-tf ml-tf-sq">
                      <span className="ml-tf-lab"><i className="ml-dia" />{" "}Albacore, amber dashi</span>
                      <div className="ml-tf-img">
                        <img src={img("dish.webp")} alt="Seared albacore with herb crumb" style={{ objectPosition: "45% 55%" }} />
                      </div>
                    </figure>
                    <figure className="ml-tf ml-tf-wide">
                      <span className="ml-tf-lab"><i className="ml-dia" />{" "}The room, 8:40pm</span>
                      <div className="ml-tf-img">
                        <img src={img("room.webp")} alt="Candlelit brass tables and oxblood booths" style={{ objectPosition: "40% 60%" }} />
                      </div>
                    </figure>
                    <a className="ml-tf-end" href="#ml-reserve">
                      <span>Your table<br />is waiting.</span>
                      <span className="ml-tf-arrow" aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </section>
              {/* PRESS */}
              <section className="ml-press" aria-label="What the press says" data-stop="0">
                <div className="ml-press-rail" data-marquee="55">
                  <p className="ml-q">“The steak frites alone is worth the walk up Saint-Laurent.”{" "}<span>The Montréal Table</span></p>
                  <p className="ml-q">“A wine list you could read like a novel.”{" "}<span>Cellar &amp; Coast</span></p>
                  <p className="ml-q">“The neighbourhood bistro every neighbourhood deserves.”{" "}<span>Plateau Weekly</span></p>
                  <p className="ml-q">“Order the pavlova. Order two.”{" "}<span>Le Guide du Mile End</span></p>
                </div>
              </section>
              {/* PRIVATE DINING */}
              <section className="ml-private" id="ml-private" aria-labelledby="ml-pd-h" data-stop="0">
                <div className="ml-pd-text">
                  <p className="ml-kicker ml-kicker-cream"><span className="ml-dia" aria-hidden="true" />{" "}The back room</p>
                  <h2 className="ml-pd-title" id="ml-pd-h" data-split="words">Private dining{" "}<em>for eighteen.</em></h2>
                  <ul className="ml-pd-facts">
                    <li data-r="up" data-d="150"><b>18</b>{" "}seated · 26 standing</li>
                    <li data-r="up" data-d="230"><b>$85</b>{" "}set menus, per guest</li>
                    <li data-r="up" data-d="310"><b>1</b>{" "}sommelier, all evening</li>
                  </ul>
                  <p className="ml-pd-copy" data-r="up" data-d="380">Its own door on rue Waverly, a long oak table, and a menu we write with you. Birthdays, rehearsal dinners, the end of a very good quarter.</p>
                  <div className="ml-pd-cta" data-r="up" data-d="450">
                    <a className="ml-btn-cream" href="mailto:events@marlos.ca">Enquire about the room</a>
                    <a className="ml-pd-phone" href="tel:+15145550148">(514) 555-0148</a>
                  </div>
                </div>
                <div className="ml-pic ml-pd-media ml-no-overflow-check" data-r="clip" data-dur="1300">
                  <img src={img("hero.webp")} alt="A caramel banquette with glasses set for a group" />
                </div>
              </section>
              {/* HOURS & MAP */}
              <section className="ml-visit" id="ml-visit" aria-labelledby="ml-visit-h" data-stop="0">
                <div className="ml-v-text">
                  <h2 className="ml-v-title" id="ml-visit-h" data-split="words">Find us{" "}<em>in{" "}<span className="ml-nw">Mile End.</span></em></h2>
                  <dl className="ml-hours">
                    <div data-r="up" data-d="100">
                      <dt>Dinner</dt>
                      <dd>Every day</dd>
                      <dd className="ml-h-t">17:00 – 23:00</dd>
                    </div>
                    <div data-r="up" data-d="170">
                      <dt>Bar</dt>
                      <dd>Thursday to Saturday</dd>
                      <dd className="ml-h-t">until 01:00</dd>
                    </div>
                    <div data-r="up" data-d="240">
                      <dt>Brunch</dt>
                      <dd>Saturday &amp; Sunday</dd>
                      <dd className="ml-h-t">09:00 – 14:00</dd>
                    </div>
                    <div data-r="up" data-d="310">
                      <dt>Kitchen</dt>
                      <dd>Last orders</dd>
                      <dd className="ml-h-t">22:30</dd>
                    </div>
                  </dl>
                  <address className="ml-addr" data-r="up" data-d="380">
                    <span>5180 boulevard Saint-Laurent<br />Montréal QC H2T 1R8</span>
                    {" "}
                    <span>
                      <a href="tel:+15145550148">(514) 555-0148</a>
                      <br />
                      <a href="mailto:table@marlos.ca">table@marlos.ca</a>
                    </span>
                  </address>
                </div>
                <figure className="ml-map ml-no-overflow-check" id="ml-map" data-r="scale" data-dur="1200">
                  <svg viewBox="0 0 640 520" role="img" aria-labelledby="ml-map-t">
                    <rect className="ml-m-bg" width="640" height="520" />
                    <g transform="rotate(-34 320 260)">
                      <rect className="ml-m-park" x="345" y="160" width="130" height="80" rx="6" />
                      <g className="ml-m-minor">
                        <path d="M-300 60 H940" />
                        <path d="M-300 210 H940" />
                        <path d="M-300 360 H940" />
                        <path d="M-300 520 H940" />
                        <path d="M220 -300 V820" />
                        <path d="M420 -300 V820" />
                        <path d="M520 -300 V820" />
                        <path d="M20 -300 V820" />
                      </g>
                      <g className="ml-m-major">
                        <path pathLength="1" d="M-300 260 H940" />
                        <path pathLength="1" d="M-300 430 H940" />
                        <path pathLength="1" d="M-300 140 H940" />
                        <path pathLength="1" d="M320 -300 V820" />
                        <path pathLength="1" d="M120 -300 V820" />
                      </g>
                      <path className="ml-m-rail" pathLength="1" d="M-300 -10 H940" />
                      <text className="ml-m-lab" x="372" y="249">Rue Saint-Viateur</text>
                      <text className="ml-m-lab" x="380" y="419">Avenue Fairmount</text>
                      <text className="ml-m-lab" x="150" y="129">Rue Bernard</text>
                      <text className="ml-m-lab ml-m-sm" transform="translate(333 274) rotate(90)">Boul. Saint-Laurent</text>
                      <text className="ml-m-lab ml-m-sm" transform="translate(133 152) rotate(90)">Avenue du Parc</text>
                      <text className="ml-m-lab ml-m-sm ml-m-pl" x="360" y="206">Parc du Mile End</text>
                      <text className="ml-m-lab ml-m-sm" x="250" y="2">CP rail line</text>
                    </g>
                    <g className="ml-m-pin" transform="translate(320 260)">
                      <circle className="ml-m-pulse" r="18" />
                      <path className="ml-m-drop" d="M0 0 C-14 -16 -18 -24 -18 -32 A18 18 0 1 1 18 -32 C18 -24 14 -16 0 0 Z" />
                      <circle className="ml-m-eye" cy="-32" r="6" />
                    </g>
                    <g className="ml-m-tag" transform="translate(172 206)">
                      <rect width="118" height="34" rx="17" />
                      <text x="59" y="23">Marlo’s</text>
                    </g>
                  </svg>
                </figure>
              </section>
            </main>
            <footer className="ml-foot" data-stop="0">
              <div className="ml-f-cols">
                <div data-r="up">
                  <p className="ml-f-h">Follow</p>
                  <p>
                    <a href="#ml-top">Instagram</a>
                    <br />
                    <a href="#ml-top">Newsletter</a>
                  </p>
                </div>
                <div data-r="up" data-d="80">
                  <p className="ml-f-h">Contact</p>
                  <p>
                    <a href="tel:+15145550148">(514) 555-0148</a>
                    <br />
                    <a href="mailto:table@marlos.ca">table@marlos.ca</a>
                  </p>
                </div>
                <div data-r="up" data-d="160">
                  <p className="ml-f-h">Address</p>
                  <p>5180 boul. Saint-Laurent<br />Montréal QC H2T 1R8</p>
                </div>
                <div data-r="up" data-d="240">
                  <p className="ml-f-h">Tous les jours</p>
                  <p>Dinner 17:00 – 23:00<br />Brunch Sat–Sun 09:00 – 14:00</p>
                </div>
              </div>
              <p className="ml-f-mark" aria-hidden="true">
                <span className="ml-fit" data-split="chars" data-stagger="60" data-dur="1200">Marlo’s</span>
              </p>
              <p className="ml-f-legal">© 2026 Marlo’s, bistro &amp; bar à vin · Mile End, Montréal</p>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300..900;1,300..900&family=Pinyon+Script:wght@400&family=Barlow+Condensed:wght@400;500;600;700&family=Instrument+Serif:ital,wght@0,400;1,400&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.ml-root *, .ml-root *::before, .ml-root *::after { box-sizing: border-box; }
.ml-root > .ml-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.ml-root .ml-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.ml-root img, .ml-root video, .ml-root svg { display: block; max-width: 100%; }
.ml-root img { object-fit: cover; }
.ml-root button, .ml-root input, .ml-root select, .ml-root textarea { font: inherit; color: inherit; }
.ml-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.ml-root a { color: inherit; text-decoration: none; }
.ml-root h1, .ml-root h2, .ml-root h3, .ml-root h4, .ml-root p, .ml-root figure, .ml-root ul, .ml-root ol { margin: 0; padding: 0; }
.ml-root ul, .ml-root ol { list-style: none; }
.ml-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.ml-root .ml-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ml-root .ml-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ml-root .ml-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.ml-root .ml-pic { position: relative; overflow: hidden; }
.ml-root .ml-pic > img { width: 100%; height: 100%; }
.ml-root .ml-pic > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .ml-root [data-marquee] { transform: none !important; }
}

/* Marlo's: bistro & bar à vin, Mile End */
.ml-root > .ml-frame {
  --tobacco: #24160f;
  --walnut: #3a2418;
  --caramel: #b8772f;
  --brass: #c9a45c;
  --cream: #f3ead8;
  --paper: #f8f2e6;
  --red: #8c1d18;
  --ink: #1b1410;
  --serif: "Instrument Serif", Georgia, serif;
  --script: "Pinyon Script", cursive;
  --caps: "Barlow Condensed", "Arial Narrow", sans-serif;
  --wide: "Archivo", "Arial Black", sans-serif;
  --pad: clamp(20px, 4.4cqi, 64px);
  --expo: cubic-bezier(0.16, 1, 0.3, 1);
}

.ml-root .ml-scroll { background: var(--paper); color: var(--ink); font-family: var(--serif); font-size: 19px; line-height: 1.45; }
/* the nav sits above the scroller, outside the body: give it the body's type (its own rules set its colour) */
.ml-root .ml-ov { font-family: var(--serif); font-size: 19px; line-height: 1.45; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
.ml-root em { font-style: italic; }
.ml-root .ml-nw { white-space: nowrap; }
.ml-root .ml-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.ml-root .ml-skip { position: absolute; left: 12px; top: -60px; z-index: 50; background: var(--red); color: var(--cream); padding: 10px 16px; font-family: var(--caps); letter-spacing: .1em; text-transform: uppercase; }
.ml-root .ml-skip:focus { top: 12px; }
.ml-root .ml-dia { display: inline-block; width: 8px; height: 8px; background: currentColor; transform: rotate(45deg); vertical-align: 0.15em; margin-right: 8px; }
.ml-root .ml-kicker { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .22em; text-transform: uppercase; color: var(--brass); }
.ml-root .ml-kicker-cream { color: var(--cream); }

/* ---------- nav ---------- */
.ml-root .ml-nav { position: absolute; inset: 0 0 auto 0; z-index: 30; padding: 22px var(--pad) 0; color: var(--cream); animation: ml-navIn 1.1s var(--expo) .35s both; }
@keyframes ml-navIn { from { opacity: 0; transform: translateY(-16px); } }
.ml-root .ml-nav-in { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; height: 52px; padding: 0 6px; border-radius: 4px; transition: background .5s var(--expo), color .5s var(--expo), padding .5s var(--expo), box-shadow .5s; }
.ml-root .ml-nav.ml-is-scrolled { padding-top: 12px; color: var(--ink); }
.ml-root .ml-nav.ml-is-scrolled .ml-nav-in { background: var(--cream); padding: 0 10px 0 22px; box-shadow: 0 10px 30px -18px rgba(27, 20, 16, .6); }
.ml-root .ml-nav-logo { font-family: var(--script); font-size: 30px; line-height: 1; justify-self: start; opacity: 0; transform: translateY(6px); transition: opacity .5s, transform .5s var(--expo); position: absolute; }
.ml-root .ml-nav.ml-is-scrolled .ml-nav-logo { opacity: 1; transform: none; position: static; }
.ml-root .ml-nav-where { justify-self: start; font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; transition: opacity .4s; }
.ml-root .ml-nav.ml-is-scrolled .ml-nav-where { display: none; }
.ml-root .ml-nav-links { display: flex; gap: clamp(18px, 2.6cqi, 40px); font-family: "Archivo", sans-serif; font-size: 16px; font-weight: 500; }
.ml-root .ml-nav-links a { opacity: .86; transition: opacity .3s; }
.ml-root .ml-nav-links a:hover { opacity: 1; }
.ml-root .ml-btn-line { justify-self: end; border: 1.5px solid currentColor; padding: 11px 18px 10px; font-family: "Archivo", sans-serif; font-weight: 700; font-size: 14px; letter-spacing: .06em; text-transform: uppercase; transition: background .3s, color .3s, border-color .3s; }
.ml-root .ml-btn-line:hover { background: var(--cream); color: var(--ink); border-color: var(--cream); }
.ml-root .ml-nav.ml-is-scrolled .ml-btn-line { background: var(--red); border-color: var(--red); color: var(--cream); padding: 9px 16px 8px; }

/* ---------- hero ---------- */
.ml-root .ml-hero { position: relative; height: max(640px, calc(var(--design-h, 100svh) * 1)); min-height: 560px; overflow: hidden; color: var(--cream); background: var(--tobacco); }
.ml-root .ml-hero-media { position: absolute; inset: 0; overflow: hidden; }
.ml-root .ml-hero-media img { width: 100%; height: 100%; object-position: 50% 70%; animation: ml-settle 2.2s var(--expo) both; }
@keyframes ml-settle { from { transform: scale(1.16); } to { transform: scale(1); } }
/* the photo comes up out of the dark: a black veil fades (opacity only) while the picture settles */
.ml-root .ml-hero-media::after { content: ""; position: absolute; inset: 0; background: #000; opacity: 0; animation: ml-unveil 2.2s var(--expo) both; pointer-events: none; }
@keyframes ml-unveil { from { opacity: .45; } }
.ml-root .ml-hero-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(27, 20, 16, .62) 0%, rgba(27, 20, 16, .38) 42%, rgba(27, 20, 16, 0) 62%, rgba(27, 20, 16, .55) 100%); }

.ml-root .ml-lockup { position: absolute; left: 50%; top: max(110px, calc(var(--design-h, 100svh) * 0.13)); width: clamp(330px, 50cqi, 740px); aspect-ratio: 760 / 440; transform: translateX(-50%); container-type: inline-size; }
.ml-root .ml-lk-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ml-root .ml-lk-dia { fill: none; stroke: var(--cream); stroke-width: 1.4; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ml-draw 1.3s cubic-bezier(.65, 0, .35, 1) .15s forwards; vector-effect: non-scaling-stroke; }
.ml-root .ml-lk-dia2 { stroke: var(--brass); stroke-width: 1; opacity: .7; animation-delay: .35s; }
@keyframes ml-draw { to { stroke-dashoffset: 0; } }
.ml-root .ml-lk-glass { fill: none; stroke: var(--brass); stroke-width: 1.6; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ml-draw 1.1s cubic-bezier(.65, 0, .35, 1) .55s forwards; vector-effect: non-scaling-stroke; }
.ml-root .ml-lk-liquid { fill: var(--brass); opacity: 0; animation: ml-liquid 1s ease .9s forwards; }
@keyframes ml-liquid { to { opacity: .55; } }
.ml-root .ml-lk-dots circle { fill: var(--brass); opacity: 0; animation: ml-liquid .6s ease 1.3s forwards; }
.ml-root .ml-lk-t { position: absolute; font-family: var(--caps); font-weight: 600; font-size: max(12px, 1.95cqw); line-height: 1.35; letter-spacing: .26em; text-transform: uppercase; text-align: center; transform: translate(-50%, -50%); white-space: nowrap; }
.ml-root .ml-lk-top { left: 50%; top: 17%; }
.ml-root .ml-lk-left { left: 15%; top: 50%; }
.ml-root .ml-lk-right { left: 85%; top: 50%; }
.ml-root .ml-lk-bot { left: 50%; top: 83%; }
.ml-root .ml-lk-name { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); font-family: var(--script); font-weight: 400; font-size: 16.5cqw; line-height: 1; padding: .12em .35em .2em; white-space: nowrap; color: var(--cream); text-shadow: 0 2px 18px rgba(27, 20, 16, .45); }

.ml-root .ml-hero-foot { position: absolute; left: var(--pad); right: var(--pad); bottom: clamp(24px, calc(var(--design-h, 100svh) * 0.045), 44px); display: flex; justify-content: space-between; align-items: end; gap: 24px; }
.ml-root .ml-hero-line { animation: ml-heroUp 1.2s var(--expo) 1.15s both; font-size: clamp(20px, 1.9cqi, 27px); font-style: italic; max-width: 30em; line-height: 1.25; }
.ml-root .ml-hero-hours { animation: ml-heroUp 1.2s var(--expo) 1.4s both; font-family: var(--caps); font-weight: 600; font-size: 15px; letter-spacing: .18em; text-transform: uppercase; white-space: nowrap; }
.ml-root .ml-hero-hours a { border-bottom: 1px solid var(--brass); color: var(--brass); }
.ml-root .ml-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #7fd18c; margin-right: 6px; position: relative; }
.ml-root .ml-dot::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: rgba(127, 209, 140, .6); animation: ml-ping 2s ease-out infinite; }
@keyframes ml-ping { 0% { transform: scale(1); opacity: 1; } 70% { transform: scale(3.25); opacity: 0; } 100% { transform: scale(1); opacity: 0; } }

@keyframes ml-heroUp { from { opacity: 0; transform: translateY(26px); } }

/* ---------- room / wordmark ---------- */
.ml-root .ml-room { position: relative; height: max(640px, min(calc(var(--design-h, 100svh) * 1), 790px)); color: var(--cream); background: var(--tobacco); overflow: hidden; }
.ml-root .ml-room-media { position: absolute; inset: 0; }
.ml-root .ml-room-media img { object-position: 50% 60%; }
.ml-root .ml-room-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(27, 20, 16, .7) 0%, rgba(27, 20, 16, .25) 46%, rgba(27, 20, 16, .15) 62%, rgba(27, 20, 16, .78) 100%); }
.ml-root .ml-room-in { position: relative; height: 100%; padding: clamp(84px, calc(var(--design-h, 100svh) * 0.11), 104px) var(--pad) clamp(28px, calc(var(--design-h, 100svh) * 0.05), 48px); display: flex; flex-direction: column; }
.ml-root .ml-giant { font-family: var(--wide); font-stretch: 125%; font-weight: 900; text-transform: uppercase; line-height: .78; letter-spacing: -.01em; color: var(--cream); white-space: nowrap; margin-left: -.04em; }
.ml-root .ml-fit { display: inline-block; font-size: 17cqi; }
.ml-root .ml-facts { display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; margin-top: clamp(18px, calc(var(--design-h, 100svh) * 0.03), 30px); padding-top: 14px; border-top: 1px solid rgba(243, 234, 216, .35); font-family: var(--caps); font-weight: 600; font-size: 15px; line-height: 1.3; letter-spacing: .16em; text-transform: uppercase; }
.ml-root .ml-facts li:nth-child(3) { text-align: center; }
.ml-root .ml-facts li:nth-child(4) { text-align: center; }
.ml-root .ml-facts li:last-child { text-align: right; }
.ml-root .ml-facts li:nth-child(2) { text-align: center; }
.ml-root .ml-room-foot { margin-top: auto; display: flex; justify-content: space-between; align-items: end; gap: 32px; }
.ml-root .ml-room-lede { max-width: 22em; font-size: clamp(22px, 2.1cqi, 30px); line-height: 1.2; }
.ml-root .ml-room-link { font-family: var(--caps); font-weight: 600; font-size: 15px; letter-spacing: .2em; text-transform: uppercase; border-bottom: 1px solid currentColor; padding-bottom: 4px; white-space: nowrap; }

/* ---------- cards ---------- */
.ml-root .ml-cards { padding: clamp(72px, 8cqi, 110px) var(--pad) clamp(64px, 7cqi, 96px); text-align: center; background: var(--paper); }
.ml-root .ml-cards-intro { max-width: 30em; margin: 0 auto; font-size: clamp(24px, 2.5cqi, 36px); line-height: 1.2; color: var(--walnut); }
.ml-root .ml-mono { width: 46px; height: 46px; margin: 28px auto 40px; fill: none; stroke: var(--red); stroke-width: 1.6; }
.ml-root .ml-card-row { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(14px, 1.8cqi, 26px); max-width: 1320px; margin: 0 auto; }
.ml-root .ml-card { position: relative; border-radius: 16px; overflow: hidden; background: var(--ink); color: var(--cream); height: clamp(400px, 31cqi, 450px); }
.ml-root .ml-card-media { position: absolute; inset: 0; }
.ml-root .ml-card-media img { object-position: 50% 55%; }
.ml-root .ml-pic.ml-card-media > img[data-px] { height: 126%; margin-top: -13%; }
.ml-root .ml-card:nth-child(2) .ml-card-media img { object-position: 50% 62%; }
.ml-root .ml-card::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(27, 20, 16, .62) 0%, rgba(27, 20, 16, 0) 30%, rgba(27, 20, 16, 0) 70%, rgba(27, 20, 16, .55) 100%); pointer-events: none; }
.ml-root .ml-card-h { position: absolute; z-index: 2; top: 30px; left: 0; right: 0; font-family: var(--caps); font-weight: 600; font-size: 20px; letter-spacing: .28em; text-transform: uppercase; }
.ml-root .ml-card-note { position: absolute; z-index: 2; top: 60px; left: 0; right: 0; font-style: italic; font-size: 18px; opacity: .85; }
.ml-root .ml-pill { position: absolute; z-index: 2; left: 50%; bottom: 28px; transform: translateX(-50%); background: var(--ink); color: var(--cream); border-radius: 99px; padding: 12px 24px 11px; font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; white-space: nowrap; transition: background .3s, color .3s; }
.ml-root .ml-pill:hover { background: var(--cream); color: var(--ink); }

/* ---------- menu ---------- */
.ml-root .ml-menu { background: var(--cream); padding: clamp(64px, 7cqi, 96px) var(--pad); }
.ml-root .ml-menu-head { display: flex; justify-content: space-between; align-items: end; gap: 24px; flex-wrap: wrap; max-width: 1320px; margin: 0 auto 36px; border-bottom: 1px solid rgba(27, 20, 16, .2); padding-bottom: 22px; }
.ml-root .ml-menu-title { font-size: clamp(64px, 9cqi, 132px); line-height: .86; font-weight: 400; letter-spacing: -.02em; }
.ml-root .ml-tabs { display: flex; gap: 8px; }
.ml-root .ml-tab { border: 1.5px solid var(--red); color: var(--red); padding: 10px 22px 9px; font-family: var(--caps); font-weight: 600; font-size: 15px; letter-spacing: .18em; text-transform: uppercase; transition: background .35s, color .35s; }
.ml-root .ml-tab[aria-selected="true"] { background: var(--red); color: var(--cream); }
.ml-root .ml-tab:hover { background: color-mix(in srgb, var(--red) 10%, transparent); }
.ml-root .ml-tab[aria-selected="true"]:hover { background: var(--red); }
.ml-root .ml-menu-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(28px, 5cqi, 80px); max-width: 1320px; margin: 0 auto; align-items: start; }
.ml-root .ml-menu-kicker { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .22em; text-transform: uppercase; color: var(--red); margin-bottom: 14px; }
.ml-root .ml-menu-list { min-height: 410px; }
.ml-root .ml-mi { position: relative; }
.ml-root .ml-mi button { position: relative; display: block; width: 100%; text-align: left; padding: 10px 14px 10px 26px; margin-left: -26px; border-radius: 6px; transition: background .5s var(--expo); }
.ml-root .ml-mi button::before { content: ""; position: absolute; left: 9px; top: 22px; width: 8px; height: 8px; background: var(--red); transform: rotate(45deg) scale(0); transition: transform .5s var(--expo); }
.ml-root .ml-mi-row { display: flex; align-items: baseline; gap: 10px; font-size: clamp(22px, 1.9cqi, 28px); line-height: 1.1; }
.ml-root .ml-mi-name { transition: color .4s; }
.ml-root .ml-mi-lead { flex: 1; border-bottom: 2px dotted rgba(27, 20, 16, .35); transform: translateY(-5px); min-width: 20px; }
.ml-root .ml-mi-price { font-variant-numeric: lining-nums; white-space: nowrap; }
.ml-root .ml-mi-desc { display: block; font-style: italic; font-size: 17px; color: rgba(58, 36, 24, .82); margin-top: 3px; }
.ml-root .ml-mi-bar { position: absolute; left: 0; right: 14px; bottom: 2px; height: 2px; background: var(--red); transform: scaleX(0); transform-origin: left; opacity: 0; }
.ml-root .ml-mi.ml-on button { background: color-mix(in srgb, var(--red) 7%, transparent); }
.ml-root .ml-mi.ml-on button::before { transform: rotate(45deg) scale(1); }
.ml-root .ml-mi.ml-on .ml-mi-name { color: var(--red); }
.ml-root .ml-mi.ml-on.ml-auto .ml-mi-bar { opacity: .5; animation: ml-bar 2.4s linear forwards; }
@keyframes ml-bar { to { transform: scaleX(1); } }
.ml-root .ml-mi.ml-enter { animation: ml-miIn .8s var(--expo) both; }
@keyframes ml-miIn { from { opacity: 0; transform: translateY(14px); } }
.ml-root .ml-menu-note { margin-top: 22px; font-size: 17px; font-style: italic; color: rgba(58, 36, 24, .8); max-width: 34em; }
.ml-root .ml-menu-photo { position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 4 / 4.3; background: var(--tobacco); position: sticky; top: 90px; }
.ml-root .ml-mp-stack img { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transform: scale(1.07); transition: opacity 1s var(--expo), transform 1.6s var(--expo); }
.ml-root .ml-mp-stack img.ml-on { opacity: 1; transform: scale(1); }
.ml-root .ml-mp-cap { position: absolute; left: 18px; bottom: 18px; background: var(--red); color: var(--cream); padding: 8px 14px 7px; font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .16em; text-transform: uppercase; border-radius: 3px; }

/* ---------- reserve ---------- */
.ml-root .ml-reserve { background: var(--walnut); color: var(--cream); padding: clamp(64px, 7cqi, 100px) var(--pad); }
.ml-root .ml-res-grid { position: relative; display: grid; grid-template-columns: 1fr minmax(0, 640px); grid-template-rows: auto 1fr; grid-template-areas: "head form" "ticket form"; gap: 0 clamp(32px, 6cqi, 96px); max-width: 1320px; margin: 0 auto; align-items: start; }
.ml-root .ml-res-head { grid-area: head; }
.ml-root .ml-res-title { font-size: clamp(60px, 7.4cqi, 112px); line-height: .9; font-weight: 400; letter-spacing: -.02em; margin: 14px 0 22px; }
.ml-root .ml-res-title em { color: var(--brass); }
.ml-root .ml-res-copy { font-size: 20px; max-width: 23em; color: rgba(243, 234, 216, .86); }

.ml-root .ml-widget { grid-area: form; background: var(--paper); color: var(--ink); border-radius: 18px; padding: clamp(20px, 2.4cqi, 32px); box-shadow: 0 40px 80px -40px rgba(0, 0, 0, .6); }
.ml-root .ml-w-row { padding: 14px 0; border-bottom: 1px solid rgba(27, 20, 16, .12); }
.ml-root .ml-w-row:first-child { padding-top: 0; }
.ml-root .ml-w-party { display: flex; justify-content: space-between; align-items: center; }
.ml-root .ml-w-lab { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; color: var(--walnut); }
.ml-root .ml-w-labrow { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
.ml-root .ml-w-month { font-style: italic; font-size: 17px; color: var(--walnut); }
.ml-root .ml-w-legend { font-family: var(--caps); font-size: 14px; letter-spacing: .1em; text-transform: uppercase; color: var(--walnut); display: flex; align-items: center; gap: 6px; }
.ml-root .ml-lg { display: inline-block; width: 12px; height: 12px; border-radius: 3px; border: 1.5px solid var(--ink); margin-left: 8px; }
.ml-root .ml-lg-full { border-style: dashed; border-color: rgba(27, 20, 16, .45); background: repeating-linear-gradient(135deg, transparent 0 3px, rgba(27, 20, 16, .18) 3px 4px); }
.ml-root .ml-stepper { display: flex; align-items: center; gap: 12px; }
.ml-root .ml-step { width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid var(--ink); font-family: "Archivo", sans-serif; font-size: 20px; line-height: 1; display: grid; place-items: center; transition: background .25s, color .25s, transform .2s; }
.ml-root .ml-step:hover, .ml-root .ml-step.ml-pressed { background: var(--ink); color: var(--paper); }
.ml-root .ml-step:disabled { opacity: .3; cursor: default; background: none; color: var(--ink); }
.ml-root .ml-party-n { font-family: var(--wide); font-stretch: 125%; font-weight: 800; font-size: 30px; min-width: 1.3em; text-align: center; line-height: 1; }
.ml-root .ml-party-w { font-style: italic; font-size: 18px; min-width: 3.4em; }

.ml-root .ml-days { display: grid; grid-template-columns: repeat(14, minmax(38px, 1fr)); gap: 5px; overflow-x: auto; scrollbar-width: none; }
.ml-root .ml-days::-webkit-scrollbar { display: none; }
.ml-root .ml-day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 0 6px; border-radius: 8px; border: 1.5px solid rgba(27, 20, 16, .16); transition: background .3s, color .3s, border-color .3s; }
.ml-root .ml-day small { font-family: var(--caps); font-weight: 600; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; }
.ml-root .ml-day b { font-family: "Archivo", sans-serif; font-weight: 700; font-size: 17px; line-height: 1.1; }
.ml-root .ml-day.ml-wk small { color: var(--red); }
.ml-root .ml-day:hover { border-color: var(--ink); }
.ml-root .ml-day[aria-checked="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.ml-root .ml-day[aria-checked="true"] small { color: var(--brass); }

.ml-root .ml-slots { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.ml-root .ml-slot { position: relative; padding: 10px 0 9px; border-radius: 8px; border: 1.5px solid rgba(27, 20, 16, .5); font-family: "Archivo", sans-serif; font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; transition: background .3s, color .3s, border-color .3s; }
.ml-root .ml-slot:hover { background: rgba(27, 20, 16, .07); }
.ml-root .ml-slot.ml-full { border-style: dashed; border-color: rgba(27, 20, 16, .35); color: rgba(27, 20, 16, .5); background: repeating-linear-gradient(135deg, transparent 0 5px, rgba(27, 20, 16, .07) 5px 6px); }
.ml-root .ml-slot.ml-full::after { content: "full"; position: absolute; left: 0; right: 0; bottom: -1px; font-family: var(--caps); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; line-height: 1; opacity: 0; }
.ml-root .ml-slot[aria-checked="true"] { background: var(--red); border-color: var(--red); border-style: solid; color: var(--cream); }
.ml-root .ml-slot.ml-full[aria-checked="true"] { background: var(--paper); color: var(--red); border: 1.5px dashed var(--red); }
.ml-root .ml-slot.ml-last::before { content: ""; position: absolute; top: 5px; right: 5px; width: 6px; height: 6px; border-radius: 50%; background: var(--caramel); }
.ml-root .ml-notice { margin-top: 10px; padding: 11px 14px; border-radius: 8px; background: color-mix(in srgb, var(--red) 8%, transparent); border-left: 3px solid var(--red); display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; font-size: 17px; animation: ml-miIn .6s var(--expo) both; }
.ml-root .ml-notice[hidden] { display: none; }
.ml-root .ml-notice b { font-weight: 400; color: var(--red); }
.ml-root .ml-notice .ml-n-btns { display: flex; gap: 8px; margin-left: auto; }
.ml-root .ml-nbtn { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .14em; text-transform: uppercase; padding: 7px 12px 6px; border-radius: 4px; border: 1.5px solid var(--red); color: var(--red); transition: background .25s, color .25s; }
.ml-root .ml-nbtn:hover, .ml-root .ml-nbtn.ml-pressed { background: var(--red); color: var(--cream); }
.ml-root .ml-nbtn.ml-solid { background: var(--red); color: var(--cream); }
.ml-root .ml-seats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
.ml-root .ml-seat { padding: 11px 0 10px; border-radius: 8px; border: 1.5px solid rgba(27, 20, 16, .5); font-style: italic; font-size: 19px; line-height: 1; transition: background .3s, color .3s; }
.ml-root .ml-seat[aria-checked="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.ml-root .ml-w-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding-top: 14px; }
.ml-root .ml-fld { display: flex; flex-direction: column; gap: 6px; }
.ml-root .ml-fld:first-child { grid-column: 1 / -1; }
.ml-root .ml-fld input, .ml-root .ml-fld select { height: 46px; border: 1.5px solid rgba(27, 20, 16, .4); border-radius: 8px; padding: 0 14px; background: #fffaf0; font-family: var(--serif); font-size: 19px; color: var(--ink); transition: border-color .3s, box-shadow .3s; }
.ml-root .ml-fld select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, var(--ink) 50%), linear-gradient(135deg, var(--ink) 50%, transparent 50%); background-position: calc(100% - 20px) 20px, calc(100% - 15px) 20px; background-size: 5px 5px; background-repeat: no-repeat; }
.ml-root .ml-fld input:focus, .ml-root .ml-fld select:focus, .ml-root .ml-fld input.ml-typing { outline: none; border-color: var(--red); box-shadow: 0 0 0 3px color-mix(in srgb, var(--red) 15%, transparent); }
.ml-root .ml-fld input.ml-bad { border-color: var(--red); }
.ml-root .ml-w-err { min-height: 1.4em; font-size: 16px; color: var(--red); margin: 8px 0 2px; }
.ml-root .ml-hold { width: 100%; height: 56px; border-radius: 10px; background: var(--red); color: var(--cream); font-family: var(--wide); font-stretch: 125%; font-weight: 800; font-size: 16px; letter-spacing: .08em; text-transform: uppercase; transition: background .3s, transform .2s; }
.ml-root .ml-hold:hover { background: #a3241e; }
.ml-root .ml-hold.ml-pressed { transform: scale(.98); background: color-mix(in srgb, var(--red) 80%, #000); }

.ml-root .ml-res-ticket { grid-area: ticket; margin-top: 40px; max-width: 440px; }
.ml-root .ml-res-notes { margin-top: 26px; border-top: 1px solid rgba(243, 234, 216, .22); }
.ml-root .ml-res-notes li { display: grid; grid-template-columns: 6.5em 1fr; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid rgba(243, 234, 216, .22); font-size: 18px; color: rgba(243, 234, 216, .88); }
.ml-root .ml-res-notes b { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; color: var(--brass); }
.ml-root .ml-res-notes a { border-bottom: 1px solid rgba(243, 234, 216, .4); }
.ml-root .ml-slot-bar { height: 10px; border-radius: 6px; background: var(--ink); box-shadow: inset 0 2px 3px rgba(0, 0, 0, .7), 0 1px 0 rgba(201, 164, 92, .35); position: relative; z-index: 2; }
.ml-root .ml-ticket-wrap { position: relative; margin: -4px 18px 0; overflow: hidden; padding-bottom: 20px; }
.ml-root .ml-ticket-empty { min-height: 290px; display: grid; place-items: center; border: 1.5px dashed rgba(243, 234, 216, .3); border-top: 0; border-radius: 0 0 10px 10px; padding: 26px 20px; font-style: italic; color: rgba(243, 234, 216, .6); text-align: center; }
.ml-root .ml-ticket { --perf: radial-gradient(circle at 8px 0, transparent 6px, #000 6.5px); position: relative; background: var(--cream); color: var(--ink); padding: 22px 24px 20px; -webkit-mask: var(--perf) 0 100% / 16px 100% repeat-x; mask: var(--perf) -8px 100% / 16px 100% repeat-x; filter: drop-shadow(0 18px 24px rgba(0, 0, 0, .35)); }
.ml-root .ml-ticket.ml-print { animation: ml-print 1.4s cubic-bezier(.3, .7, .2, 1) both; }
@keyframes ml-print { from { transform: translateY(-104%); } }
.ml-root .ml-tk-top { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px dashed rgba(27, 20, 16, .35); padding-bottom: 10px; }
.ml-root .ml-tk-logo { font-family: var(--script); font-size: 38px; line-height: 1; }
.ml-root .ml-tk-state { font-family: var(--wide); font-stretch: 125%; font-weight: 900; font-size: 15px; letter-spacing: .08em; text-transform: uppercase; color: var(--cream); background: var(--red); padding: 6px 10px 5px; }
.ml-root .ml-tk-rows { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; gap: 8px; margin: 14px 0 6px; }
.ml-root .ml-tk-rows dt { font-family: var(--caps); font-weight: 600; font-size: 12px; letter-spacing: .18em; text-transform: uppercase; color: var(--walnut); }
.ml-root .ml-tk-rows dd { margin: 0; font-size: 24px; line-height: 1.1; }
.ml-root .ml-tk-name { font-style: italic; font-size: 20px; color: var(--walnut); }
.ml-root .ml-tk-code { display: flex; align-items: center; gap: 12px; margin: 12px 0 8px; padding: 10px 0; border-top: 1.5px dashed rgba(27, 20, 16, .35); border-bottom: 1.5px dashed rgba(27, 20, 16, .35); font-family: var(--caps); font-weight: 700; font-size: 22px; letter-spacing: .14em; }
.ml-root .ml-tk-bars { width: 92px; height: 30px; background: repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 8px, var(--ink) 8px 11px, transparent 11px 12px); flex: none; }
.ml-root .ml-tk-foot { font-size: 16px; line-height: 1.35; color: var(--walnut); }
.ml-root .ml-tk-again { margin-top: 10px; font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .16em; text-transform: uppercase; color: var(--red); border-bottom: 1px solid currentColor; }

.ml-root .ml-cursor { position: absolute; left: 0; top: 0; width: 26px; height: 26px; z-index: 10; pointer-events: none; opacity: 0; transition: opacity .4s; }
.ml-root .ml-cursor svg { width: 100%; height: 100%; fill: var(--ink); stroke: var(--paper); stroke-width: 1.4; stroke-linejoin: round; filter: drop-shadow(0 3px 4px rgba(0, 0, 0, .35)); }
.ml-root .ml-cursor.ml-on { opacity: 1; }
.ml-root .ml-cursor::after { content: ""; position: absolute; left: -12px; top: -12px; width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--red); opacity: 0; transform: scale(.3); }
.ml-root .ml-cursor.ml-click::after { animation: ml-clk .5s var(--expo); }
@keyframes ml-clk { 0% { opacity: .9; transform: scale(.3); } 100% { opacity: 0; transform: scale(1.4); } }

/* ---------- track ---------- */
.ml-root .ml-track { position: relative; height: calc(var(--design-h, 100svh) * 1.6); background: var(--paper); }
.ml-root .ml-track-pin { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: clamp(22px, calc(var(--design-h, 100svh) * 0.04), 40px); }
.ml-root .ml-track-head { display: flex; justify-content: space-between; align-items: end; padding: 0 var(--pad); gap: 20px; }
.ml-root .ml-track-title { font-size: clamp(46px, 5.8cqi, 88px); line-height: .92; font-weight: 400; letter-spacing: -.02em; }
.ml-root .ml-track-title em { color: var(--red); }
.ml-root .ml-track-count { font-family: var(--wide); font-stretch: 125%; font-weight: 800; font-size: 20px; letter-spacing: .04em; color: var(--red); white-space: nowrap; }
.ml-root .ml-track-rail { display: flex; align-items: flex-end; gap: clamp(14px, 1.8cqi, 26px); padding: 0 var(--pad); width: max-content; transform: translate3d(calc(var(--pin, 0) * var(--shift, 0) * -1px), 0, 0); will-change: transform; }
.ml-root .ml-tf { flex: none; display: flex; flex-direction: column; gap: 10px; }
.ml-root .ml-tf-lab { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .16em; text-transform: uppercase; color: var(--red); }
.ml-root .ml-tf-lab .ml-dia { width: 6px; height: 6px; margin-right: 6px; }
.ml-root .ml-tf-img { overflow: hidden; border-radius: 4px; height: var(--h); width: var(--w); }
.ml-root .ml-tf-img img { width: 100%; height: 100%; }
.ml-root .ml-tf-wide { --h: min(calc(var(--design-h, 100svh) * 0.52), 430px); --w: calc(var(--h) * 1.42); }
.ml-root .ml-tf-tall { --h: min(calc(var(--design-h, 100svh) * 0.56), 470px); --w: calc(var(--h) * .74); }
.ml-root .ml-tf-mid { --h: min(calc(var(--design-h, 100svh) * 0.42), 350px); --w: calc(var(--h) * 1.22); }
.ml-root .ml-tf-sq { --h: min(calc(var(--design-h, 100svh) * 0.48), 400px); --w: var(--h); }
.ml-root .ml-tf-end { flex: none; align-self: stretch; display: flex; flex-direction: column; justify-content: space-between; width: min(calc(var(--design-h, 100svh) * 0.4), 340px); background: var(--red); color: var(--cream); border-radius: 4px; padding: 26px; font-size: clamp(30px, 3cqi, 42px); line-height: 1; margin-top: 28px; }
.ml-root .ml-tf-arrow { font-family: "Archivo", sans-serif; font-size: 46px; align-self: end; }

/* ---------- press ---------- */
.ml-root .ml-press { background: var(--ink); color: var(--cream); padding: 34px 0; overflow: hidden; }
.ml-root .ml-press-rail { gap: 0; }
.ml-root .ml-q { flex: none; padding: 0 30px; font-size: clamp(26px, 2.6cqi, 38px); font-style: italic; white-space: nowrap; display: flex; align-items: center; gap: 18px; }
.ml-root .ml-q span { font-family: var(--caps); font-style: normal; font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; color: var(--brass); }
.ml-root .ml-q::after { content: ""; width: 9px; height: 9px; background: var(--red); transform: rotate(45deg); margin-left: 40px; }

/* ---------- private dining ---------- */
.ml-root .ml-private { background: var(--red); color: var(--cream); display: grid; grid-template-columns: 1fr 1fr; align-items: stretch; }
.ml-root .ml-pd-text { padding: clamp(60px, 5.6cqi, 80px) var(--pad); }
.ml-root .ml-pd-title { font-size: clamp(54px, 5.8cqi, 88px); line-height: .9; font-weight: 400; letter-spacing: -.02em; margin: 14px 0 26px; }
.ml-root .ml-pd-facts { display: grid; gap: 0; border-top: 1px solid rgba(243, 234, 216, .35); max-width: 520px; }
.ml-root .ml-pd-facts li { font-family: var(--caps); font-weight: 600; font-size: 17px; letter-spacing: .14em; text-transform: uppercase; padding: 11px 0; border-bottom: 1px solid rgba(243, 234, 216, .35); display: flex; align-items: baseline; gap: 14px; }
.ml-root .ml-pd-facts b { font-family: var(--wide); font-stretch: 125%; font-weight: 800; font-size: 26px; letter-spacing: 0; min-width: 2.7em; color: var(--brass); }
.ml-root .ml-pd-copy { font-size: 20px; max-width: 26em; margin: 24px 0 28px; color: rgba(243, 234, 216, .92); }
.ml-root .ml-pd-cta { display: flex; align-items: center; flex-wrap: wrap; gap: 14px 26px; }
.ml-root .ml-btn-cream { background: var(--cream); color: var(--red); padding: 15px 24px 14px; font-family: var(--wide); font-stretch: 125%; font-weight: 800; font-size: 14px; letter-spacing: .06em; text-transform: uppercase; transition: background .3s; }
.ml-root .ml-btn-cream:hover { background: var(--paper); }
.ml-root .ml-pd-phone { font-family: var(--caps); font-weight: 600; font-size: 18px; letter-spacing: .14em; border-bottom: 1px solid currentColor; }
.ml-root .ml-pd-media { min-height: 480px; }
.ml-root .ml-pd-media img { position: absolute; inset: 0; object-position: 45% 100%; transform: scale(1.55); transform-origin: 45% 92%; }

/* ---------- visit ---------- */
.ml-root .ml-visit { background: var(--paper); padding: clamp(60px, 6cqi, 84px) var(--pad); display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(32px, 6cqi, 90px); align-items: center; max-width: 1448px; margin: 0 auto; }
.ml-root .ml-v-title { font-size: clamp(54px, 6cqi, 92px); line-height: .9; font-weight: 400; letter-spacing: -.02em; margin-bottom: 30px; }
.ml-root .ml-v-title em { color: var(--red); }
.ml-root .ml-hours div { display: grid; grid-template-columns: 7em 1fr auto; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid rgba(27, 20, 16, .16); }
.ml-root .ml-hours div:first-child { border-top: 1px solid rgba(27, 20, 16, .16); }
.ml-root .ml-hours dt { font-family: var(--caps); font-weight: 600; font-size: 15px; letter-spacing: .2em; text-transform: uppercase; color: var(--red); }
.ml-root .ml-hours dd { margin: 0; font-size: 20px; }
.ml-root .ml-hours .ml-h-t { font-family: "Archivo", sans-serif; font-weight: 600; font-size: 17px; font-variant-numeric: tabular-nums; }
.ml-root .ml-addr { font-style: normal; display: flex; flex-wrap: wrap; gap: 14px 48px; margin-top: 26px; font-size: 20px; line-height: 1.35; }
.ml-root .ml-addr a { border-bottom: 1px solid rgba(27, 20, 16, .35); }
.ml-root .ml-map { border-radius: 16px; overflow: hidden; background: var(--cream); aspect-ratio: 640 / 520; box-shadow: 0 30px 60px -40px rgba(27, 20, 16, .5); }
.ml-root .ml-map svg { width: 100%; height: 100%; }
.ml-root .ml-m-bg { fill: var(--cream); }
.ml-root .ml-m-park { fill: #d9d2b4; }
.ml-root .ml-m-minor path { stroke: rgba(58, 36, 24, .2); stroke-width: 7; fill: none; }
.ml-root .ml-m-major path { stroke: #fffaf0; stroke-width: 15; fill: none; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.8s cubic-bezier(.65, 0, .35, 1); }
.ml-root .ml-m-major path:nth-child(2) { transition-delay: .15s; } .ml-root .ml-m-major path:nth-child(3) { transition-delay: .3s; } .ml-root .ml-m-major path:nth-child(4) { transition-delay: .45s; }
.ml-root .ml-m-rail { stroke: var(--walnut); stroke-width: 3; stroke-dasharray: 1; stroke-dashoffset: 1; fill: none; transition: stroke-dashoffset 2s ease .4s; }
.ml-root .ml-map.ml-on .ml-m-major path, .ml-root .ml-map.ml-on .ml-m-rail { stroke-dashoffset: 0; }
.ml-root .ml-m-major { filter: drop-shadow(0 0 0.6px rgba(58, 36, 24, .55)); }
.ml-root .ml-m-lab { font-family: var(--caps); font-weight: 600; font-size: 15px; letter-spacing: .12em; text-transform: uppercase; fill: var(--walnut); }
.ml-root .ml-m-sm { font-size: 13px; }
.ml-root .ml-m-pl { fill: #6b6542; }
.ml-root .ml-m-pin { opacity: 0; transition: opacity .6s 1.2s; }
.ml-root .ml-map.ml-on .ml-m-pin, .ml-root .ml-map.ml-on .ml-m-tag { opacity: 1; }
.ml-root .ml-m-drop { fill: var(--red); }
.ml-root .ml-m-eye { fill: var(--cream); }
.ml-root .ml-m-pulse { fill: color-mix(in srgb, var(--red) 25%, transparent); transform-origin: 0 0; animation: ml-pulse 2.2s ease-out infinite; }
@keyframes ml-pulse { from { transform: scale(.4); opacity: 1; } to { transform: scale(2.6); opacity: 0; } }
.ml-root .ml-m-tag { opacity: 0; transition: opacity .6s 1.5s; }
.ml-root .ml-m-tag rect { fill: var(--ink); }
.ml-root .ml-m-tag text { fill: var(--cream); font-family: var(--script); font-size: 22px; text-anchor: middle; }

/* ---------- footer ---------- */
.ml-root .ml-foot { background: var(--ink); color: var(--cream); padding: 70px var(--pad) 26px; overflow: hidden; }
.ml-root .ml-f-cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; font-size: 18px; line-height: 1.45; }
.ml-root .ml-f-cols div:last-child { text-align: right; }
.ml-root .ml-f-h { font-family: var(--caps); font-weight: 600; font-size: 14px; letter-spacing: .2em; text-transform: uppercase; color: var(--brass); margin-bottom: 10px; }
.ml-root .ml-f-cols a { border-bottom: 1px solid rgba(243, 234, 216, .3); }
.ml-root .ml-f-mark { font-family: var(--wide); font-stretch: 125%; font-weight: 900; text-transform: uppercase; line-height: .8; color: rgba(243, 234, 216, .08); white-space: nowrap; margin: clamp(50px, 6cqi, 84px) 0 18px -.04em; }
.ml-root .ml-f-legal { font-family: var(--caps); font-size: 14px; letter-spacing: .16em; text-transform: uppercase; color: rgba(243, 234, 216, .6); }

/* ---------- responsive ---------- */
@container (max-width: 1100px) {
  .ml-root .ml-nav-links { display: none; }
  .ml-root .ml-nav-in { grid-template-columns: 1fr auto; }
}
@container (max-width: 900px) {
  .ml-root .ml-menu-grid { grid-template-columns: 1fr; }
  .ml-root .ml-menu-photo { position: relative; top: 0; aspect-ratio: 4 / 3; order: -1; }
  .ml-root .ml-res-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; grid-template-areas: "head" "form" "ticket"; }
  .ml-root .ml-res-ticket { margin-top: 30px; max-width: none; }
  .ml-root .ml-res-head { margin-bottom: 30px; }
  .ml-root .ml-private { grid-template-columns: 1fr; }
  .ml-root .ml-pd-media { min-height: 340px; }
  .ml-root .ml-visit { grid-template-columns: 1fr; }
  .ml-root .ml-facts { grid-template-columns: repeat(3, 1fr); row-gap: 14px; }
  .ml-root .ml-facts li:nth-child(n) { text-align: left; }
}
@container (max-width: 640px) {
  .ml-root .ml-scroll { font-size: 18px; }
  .ml-root .ml-nav { padding-top: 14px; }
  .ml-root .ml-nav-where { font-size: 12px; letter-spacing: .16em; }
  .ml-root .ml-btn-line { padding: 9px 12px 8px; font-size: 12px; }
  .ml-root .ml-lockup { top: 120px; width: min(92cqi, 380px); }
  .ml-root .ml-lk-left, .ml-root .ml-lk-right { display: none; }
  .ml-root .ml-lk-top { top: 18%; font-size: 11px; }
  .ml-root .ml-lk-bot { top: 82%; font-size: 11px; }
  .ml-root .ml-lk-name { font-size: 24cqw; }
  .ml-root .ml-hero-foot { flex-direction: column; align-items: start; gap: 14px; }
  .ml-root .ml-hero-hours { font-size: 13px; }
  .ml-root .ml-facts { grid-template-columns: 1fr 1fr; font-size: 13px; }
  .ml-root .ml-facts li:last-child { grid-column: 1 / -1; }
  .ml-root .ml-room-foot { flex-direction: column; align-items: start; gap: 18px; }
  .ml-root .ml-card-row { grid-template-columns: 1fr; }
  .ml-root .ml-card { height: 440px; }
  .ml-root .ml-mono { margin: 26px auto 36px; }
  .ml-root .ml-tabs { width: 100%; }
  .ml-root .ml-tab { flex: 1; padding: 10px 0 9px; }
  .ml-root .ml-mi button { padding: 10px 6px 10px 22px; margin-left: -12px; }
  .ml-root .ml-menu-list { min-height: 0; }
  .ml-root .ml-days { grid-template-columns: repeat(14, 46px); }
  .ml-root .ml-slots { grid-template-columns: repeat(4, 1fr); }
  .ml-root .ml-w-fields { grid-template-columns: 1fr; }
  .ml-root .ml-notice .ml-n-btns { margin-left: 0; }
  .ml-root .ml-track { height: calc(var(--design-h, 100svh) * 2.2); }
  .ml-root .ml-tf-wide { --h: calc(var(--design-h, 100svh) * 0.4); } .ml-root .ml-tf-tall { --h: calc(var(--design-h, 100svh) * 0.46); } .ml-root .ml-tf-mid { --h: calc(var(--design-h, 100svh) * 0.36); } .ml-root .ml-tf-sq { --h: calc(var(--design-h, 100svh) * 0.38); }
  .ml-root .ml-room { height: 660px; }
  .ml-root .ml-res-notes li { grid-template-columns: 1fr; gap: 2px; }
  .ml-root .ml-tf-end { width: 220px; }
  .ml-root .ml-q { font-size: 24px; }
  .ml-root .ml-f-cols { grid-template-columns: 1fr 1fr; }
  .ml-root .ml-f-cols div:last-child { text-align: left; }
  .ml-root .ml-hours div { grid-template-columns: 5.2em 1fr auto; }
  .ml-root .ml-hours dd { font-size: 17px; }
  .ml-root .ml-tk-rows dd { font-size: 20px; }
  .ml-root .ml-tk-code { font-size: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ml-root *, .ml-root *::before, .ml-root *::after { animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}

.ml-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.ml-root>.ml-frame{position:absolute;inset:0;overflow:hidden}
.ml-root>.ml-frame>.ml-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.ml-root>.ml-frame>.ml-scroll::-webkit-scrollbar{display:none}
.ml-root.ml-flow{height:auto;overflow:visible}
.ml-root.ml-flow>.ml-frame{position:relative;inset:auto;overflow:visible}
.ml-root.ml-flow>.ml-frame>.ml-scroll{position:static;overflow:visible}
.ml-root.ml-flow .ml-ov{position:fixed}`;
