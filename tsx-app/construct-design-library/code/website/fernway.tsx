"use client";
// Construct Design · fernway. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=fernway

/**
 * FERNWAY · website (an industry template: the whole page, scrolling in its own box)
 *
 * A homepage for Fernway Plumbing & Heating, a family-run Denver plumber, built for the homeowner with a problem
 * right now: a leak, a blocked drain, a cold shower. Calm and gridded on bone white with ink type, one signal-blue
 * accent for "booked, covered, on the way" and a red kept for emergencies only. A fixed nav (Book, Services, How it
 * works, Service area, Reviews, the phone number and a red-dot "24/7 emergency" pill) frosts over once you scroll.
 *
 * In order: the hero, a dark kitchen photo settling from a slow zoom with "Plumbing, done right.", a live "2 plumbers
 * available now" chip, the two buttons and the Google rating; a band of four counted stats (4.8 rating, 41 min
 * door-knock, 14,041+ homes, 2-year guarantee); a centred about paragraph with three trust lines; the booking
 * widget; three service rows with photos and "from" prices; "Fixed right the first time." with a pill photo set
 * into the line; a dark pinned scene where a pipe fills across five steps (Book, Confirm, Arrive, Fix, Guarantee)
 * as you scroll; a service-area map of twenty neighbourhoods with a zip check; a reviews marquee; and a footer led
 * by a red emergency panel with the number, then a giant faded wordmark.
 *
 * The widget is the page: pick the problem from six tiles and an upfront price range counts up beside the time on
 * site and the earliest arrival; type a zip and it answers in place ("Covered · Congress Park"); pick a two-hour
 * window and the button reads "Book leak repair · $149 to $420". Booking draws the plumber's route on a dark street
 * map and a van drives it while the minutes count down to "Arrived". Emergency turns the whole widget red. Its
 * self-demo, when the section scrolls in, moves a cursor that picks Leak, types 80206, takes the earliest window
 * and books, so the live route plays; the map walks a tooltip from zone to zone. A real press stops the demo.
 *
 * One file, React only. One Google Font, loaded in the CSS: Manrope (300 to 800), for everything.
 *
 *   <Fernway />
 *   <Fernway flow tour={false} accent="#0f8a7a" />
 *
 * Props
 *   accent    the page's accent colour                          "#1f5bff"
 *   images    where its pictures live                           "/design/websites/fernway/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: every tile, window, field and button is a real control; the zip fields are forms that submit on Enter.
 * Reduced motion: every reveal, count and headline is shown finished, the widget shows a finished quote (a leak,
 * a covered zip, the earliest window), loops and pulses stop, and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type FernwayProps = {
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
    if (el.classList.contains("fw-is-split")) return;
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
            word.className = "fw-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "fw-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "fw-kwi";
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
    el.classList.add("fw-is-split");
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
    for (const h of headers) h.classList.toggle("fw-is-scrolled", env.sy() > 40);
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
  // Reduced motion: every timed change lands on its last frame at once, and nothing plays by itself.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (s?: any, r: any = frame) => r.querySelector(s);
  const $$ = (s?: any, r: any = frame) => [...r.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag?: any, attrs: any = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const money = (n?: any) => "$" + Math.round(n).toLocaleString("en-US");
  // Synchronous timers + tweens driven by Kit.loop, so every step runs inside a frame callback (the film recorder's
  // virtual clock advances many frames per call, and promise continuations would only resume between calls).
  const jobs: any = [];
  Kit.loop((t?: any) => {
    for (const j of jobs.slice()) {
      if (j.dead) continue;
      if (j.ms === undefined) { if (t >= j.at) { j.dead = true; j.fn(); } continue; }
      const p = Kit.clamp((t - j.at) / j.ms);
      j.fn(j.ease(p));
      if (p >= 1) { j.dead = true; if (j.done) j.done(); }
    }
    for (let i = jobs.length - 1; i >= 0; i--) if (jobs[i].dead) jobs.splice(i, 1);
  });
  const after = (ms?: any, fn?: any) => { const j: any = { at: Kit.now() + (still ? 0 : ms), fn }; jobs.push(j); return j; };
  const anim = (ms?: any, fn?: any, ease: any = Kit.ease.out, done?: any) => {
    if (still) { fn(1); const j: any = { at: Kit.now(), fn: () => done && done() }; jobs.push(j); return j; }
    const j: any = { at: Kit.now(), ms, fn, ease, done }; jobs.push(j); fn(0); return j;
  };
  const kill = (j?: any) => { if (j) j.dead = true; };
  // ---------- hero intro (on Kit's clock: the image settles from a slow zoom, the rating line follows) ------------
  {
    const img = $(".fw-hero-media img"), rating = $(".fw-rating");
    anim(2600, (e?: any) => { img.style.transform = `scale(${(1.16 - 0.16 * e).toFixed(4)})`; img.style.filter = e >= 1 ? "none" : `brightness(${(0.55 + 0.45 * e).toFixed(3)})`; }, Kit.ease.quint);
    after(1300, () => anim(1000, (e?: any) => { rating.style.opacity = e.toFixed(3); rating.style.transform = `translateY(${(10 * (1 - e)).toFixed(2)}px)`; }, Kit.ease.expo));
  }

  const CHECK = '<span class="fw-ok-ic" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.5 6.3l2.2 2.2 4.8-5"/></svg></span>';

  // ---------- neighbourhoods (shared by the widget's zip field and the map) -------------------------------------
  // 5 × 4 grid, north at the top. core = inside the city, ~35 min; metro = ~55 min.
  const ZONES = [
    ["Arvada", ["80002", "80003", "80004", "80005"], 0], ["Berkeley", ["80212"], 1], ["Highland", ["80211"], 1], ["Globeville", ["80216"], 0], ["Commerce City", ["80022"], 0],
    ["Wheat Ridge", ["80033"], 0], ["Edgewater", ["80214"], 0], ["LoDo", ["80202"], 1], ["Five Points", ["80205"], 1], ["Park Hill", ["80207"], 1],
    ["Lakewood", ["80226", "80215", "80232"], 0], ["Lincoln Park", ["80204"], 1], ["Capitol Hill", ["80203", "80218"], 1], ["Congress Park", ["80206"], 1], ["Aurora", ["80010", "80011", "80012"], 0],
    ["Englewood", ["80110", "80113"], 0], ["Platt Park", ["80210"], 1], ["Wash Park", ["80209"], 1], ["Hilltop", ["80220", "80230"], 1], ["Glendale", ["80246", "80224"], 0],
  ].map(([name, zips, core]: any = {}, i?: any): any => ({ name, zips, core: !!core, i, mins: core ? 35 : 55 }));
  const findZip = (z?: any) => ZONES.find((zn?: any) => zn.zips.includes(z));

  // ---------- booking widget -------------------------------------------------------------------------------------
  const P: any = {
    leak: { name: "Leak repair", lo: 149, hi: 420, time: "45–90 min", eta: "Today, 2–4 pm" },
    drain: { name: "Drain clearing", lo: 129, hi: 310, time: "30–60 min", eta: "Today, 2–4 pm" },
    heat: { name: "Hot water repair", lo: 189, hi: 560, time: "1–2 hours", eta: "Today, 2–4 pm" },
    toilet: { name: "Toilet repair", lo: 119, hi: 290, time: "30–75 min", eta: "Today, 4–6 pm" },
    install: { name: "Install visit", lo: 340, hi: 1900, time: "2–5 hours", eta: "Tomorrow, 8–10 am" },
    sos: { name: "Emergency", lo: 249, hi: 680, time: "Until it’s safe", eta: "~41 min" },
  };
  const WINS: any = {
    std: [["Today, 2–4 pm", "Earliest"], ["Today, 4–6 pm", "2 slots left"], ["Tomorrow, 8–10 am", "Open"], ["Tomorrow, 10–12", "Open"]],
    late: [["Today, 4–6 pm", "Earliest"], ["Tomorrow, 8–10 am", "Open"], ["Tomorrow, 10–12", "Open"], ["Tomorrow, 2–4 pm", "Open"]],
    install: [["Tomorrow, 8–10 am", "Earliest"], ["Tomorrow, 1–3 pm", "Open"], ["Thursday, 8–10 am", "Open"], ["Friday, 8–10 am", "Open"]],
    sos: [["Right now", "Plumber in ~41 min"], ["Within 2 hours", "If it can wait"]],
  };

  const bk = $("#fw-bk");
  const form = $(".fw-bk-form", bk);
  const tiles = $$(".fw-tile", bk);
  const zip = $("#fw-zip");
  const zipMsg = $("#fw-zip-msg");
  const wins = $("#fw-wins");
  const go = $("#fw-bk-go");
  const note = $("#fw-bk-note");
  const qPrice = $("#fw-q-price"), qTime = $("#fw-q-time"), qEta = $("#fw-q-eta");
  const S: any = { k: null, zone: null, win: null, booked: false, priceLo: 0, priceHi: 0 };

  [qPrice, qTime, qEta].forEach((e?: any) => e.classList.add("fw-is-empty"));

  function renderWins() {
    const set = !S.k ? WINS.std : S.k === "sos" ? WINS.sos : S.k === "install" ? WINS.install : S.k === "toilet" ? WINS.late : WINS.std;
    wins.innerHTML = "";
    set.forEach(([t, tag]: any = {}, i?: any) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "fw-win"; b.setAttribute("aria-pressed", "false"); b.dataset.i = i;
      b.innerHTML = `<span>${t}</span>${tag ? `<small>${tag}</small>` : ""}`;
      b.addEventListener("click", () => pickWin(i, b));
      wins.appendChild(b);
    });
    S.win = null;
  }

  function pickWin(i?: any, b?: any) {
    S.win = $("span", b).textContent;
    $$(".fw-win", wins).forEach((w?: any) => w.setAttribute("aria-pressed", String(w === b)));
    S.booked = false;
    update();
  }

  let priceJob: any = null;
  function pickProblem(k?: any) {
    const prevSos = S.k === "sos";
    S.k = k; S.booked = false;
    tiles.forEach((t?: any) => t.setAttribute("aria-pressed", String(t.dataset.k === k)));
    bk.classList.toggle("fw-is-sos", k === "sos");
    const p = P[k];
    [qPrice, qTime, qEta].forEach((e?: any) => e.classList.remove("fw-is-empty"));
    qTime.textContent = p.time;
    qEta.textContent = p.eta;
    if (k === "sos" || prevSos || !$(".fw-win", wins) || true) renderWins();
    const fromLo = S.priceLo, fromHi = S.priceHi;
    S.priceLo = p.lo; S.priceHi = p.hi;
    update();
    kill(priceJob);
    priceJob = anim(700, (e?: any) => { qPrice.textContent = `${money(fromLo + (p.lo - fromLo) * e)}–${money(fromHi + (p.hi - fromHi) * e)}`; }, Kit.ease.expo);
  }
  tiles.forEach((t?: any) => t.addEventListener("click", () => pickProblem(t.dataset.k)));

  let zipJob: any = null;
  function checkZip() {
    const v = zip.value.replace(/\D/g, "").slice(0, 5);
    if (v !== zip.value) zip.value = v;
    kill(zipJob);
    S.zone = null; S.booked = false;
    zip.classList.remove("fw-is-ok", "fw-is-bad");
    zipMsg.className = "fw-zip-msg";
    if (v.length < 5) {
      zipMsg.textContent = v.length ? `${5 - v.length} more digit${v.length === 4 ? "" : "s"}…` : "We cover 20 neighbourhoods across the metro.";
      update();
      return;
    }
    zipMsg.innerHTML = '<span class="fw-spin" aria-hidden="true"></span>Checking coverage…';
    update();
    zipJob = after(550, () => zipResult(v));
  }
  function zipResult(v?: any) {
    const zn = findZip(v);
    if (zn) {
      S.zone = zn;
      zip.classList.add("fw-is-ok");
      zipMsg.className = "fw-zip-msg fw-ok";
      zipMsg.innerHTML = `${CHECK}Covered · ${zn.name}`;
    } else {
      zip.classList.add("fw-is-bad");
      zipMsg.className = "fw-zip-msg fw-bad";
      zipMsg.textContent = "Outside our usual area. Call us, we may still help.";
    }
    update();
  }
  zip.addEventListener("input", checkZip);

  function update() {
    go.classList.remove("fw-is-done");
    if (S.booked) return;
    let label: any, ok = false;
    if (!S.k) label = "Pick a problem to see your price";
    else if (!S.zone) label = "Add a zip code we cover";
    else if (!S.win) label = "Pick an arrival window";
    else { ok = true; label = S.k === "sos" ? "Send a plumber now" : `Book ${P[S.k].name.toLowerCase()} · ${money(P[S.k].lo)}–${money(P[S.k].hi)}`; }
    go.disabled = !ok;
    go.textContent = label;
    note.textContent = S.k === "sos" ? "Turn off the main stopcock if you can. We’re on our way." : "No payment now. Free cancellation up to 1 hour before.";
  }

  go.addEventListener("click", () => {
    if (go.disabled) return;
    S.booked = true;
    const ref = "FW-" + (20817 + (S.k ? Object.keys(P).indexOf(S.k) * 37 : 0));
    go.classList.add("fw-is-done");
    go.textContent = `Booked · ${ref} · ${S.win}`;
    note.textContent = `Confirmation texted. ${S.zone.name}, ${S.zone.zips[0]}.`;
    playTracker();
  });

  // ---------- tracker --------------------------------------------------------------------------------------------
  const track = $("#fw-track");
  const route = $("#fw-tr-route");
  const van = $("#fw-tr-van");
  const pill = $("#fw-tr-pill");
  const status = $("#fw-tr-status");
  const etaEl = $("#fw-tr-eta");
  const blocks = $("#fw-tr-blocks");
  {
    const xs = [0, 108, 246, 362, 460], ys = [0, 112, 238, 360];
    for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) {
      const x0 = xs[c] + 9, x1 = xs[c + 1] - 9, y0 = ys[r] + 9, y1 = ys[r + 1] - 9;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      [[x0, y0, mx - 4, my - 4], [mx + 4, y0, x1, my - 4], [x0, my + 4, mx - 4, y1], [mx + 4, my + 4, x1, y1]].forEach(([a, b, c2, d]: any = {}) => {
        if (c2 - a > 6 && d - b > 6) blocks.appendChild(svgEl("rect", { class: "fw-tr-blk", x: a, y: b, width: c2 - a, height: d - b, rx: 3 }));
      });
    }
  }
  const LEN = route.getTotalLength();
  route.style.strokeDasharray = `${LEN} ${LEN}`;
  route.style.strokeDashoffset = String(LEN);
  let trJob: any = null;
  function playTracker() {
    kill(trJob);
    const sos = S.k === "sos";
    const start = 14;
    track.dataset.state = "live";
    pill.textContent = sos ? "Emergency · on the way" : "Arrival day · live";
    status.textContent = `Marco is ${start} min away`;
    etaEl.textContent = String(start);
    van.setAttribute("transform", "translate(30 312)");
    // Reduced motion: the route is drawn and the van waits at its start; nothing drives itself.
    if (still) { route.style.strokeDashoffset = "0"; return; }
    let last = start;
    trJob = anim(900, (e?: any) => { route.style.strokeDashoffset = String(LEN * (1 - e)); }, Kit.ease.inOut, () => {
      trJob = anim(8500, (e?: any) => {
        const pt = route.getPointAtLength(LEN * e);
        van.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        const m = Math.max(1, Math.ceil(start * (1 - e)));
        if (m !== last) { last = m; etaEl.textContent = String(m); status.textContent = m === 1 ? "Marco is a minute away" : `Marco is ${m} min away`; }
      }, (t?: any) => t, () => {
        track.dataset.state = "done";
        pill.textContent = "Arrived";
        etaEl.textContent = "0";
        status.textContent = "Marco is at your door. Shoe covers on, price first.";
      });
    });
  }

  // ---------- self-demo ------------------------------------------------------------------------------------------
  const cursor = $("#fw-cursor");
  let aborted = false;
  bk.addEventListener("pointerdown", (e?: any) => { if (e.isTrusted) aborted = true; }, true);
  bk.addEventListener("keydown", (e?: any) => { if (e.isTrusted) aborted = true; }, true);
  const cur: any = { x: 0, y: 0 };
  const place = () => { cursor.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`; };
  const target = (el?: any, fx: any = 0.5, fy: any = 0.55) => {
    const f = env.rect(form), r = env.rect(el);
    return { x: r.left - f.left + r.width * fx, y: r.top - f.top + r.height * fy };
  };
  const moveTo = (el?: any, ms?: any, fx?: any, fy?: any) => (next?: any) => {
    const a: any = { ...cur }, b = target(el, fx, fy);
    anim(ms, (e?: any) => { cur.x = a.x + (b.x - a.x) * e; cur.y = a.y + (b.y - a.y) * e; place(); }, Kit.ease.inOut, next);
  };
  function press(el?: any) {
    cursor.classList.remove("fw-is-click"); void cursor.offsetWidth; cursor.classList.add("fw-is-click");
    el.classList.add("fw-is-press");
    after(150, () => el.classList.remove("fw-is-press"));
  }
  const pause = (ms?: any) => (next?: any) => after(ms, next);
  const typeSync = (input?: any, text?: any, ms?: any) => (next?: any) => {
    input.value = "";
    let i = 0;
    const key = () => {
      if (aborted) return next();
      input.value += text[i++];
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (i < text.length) after(ms, key); else next();
    };
    after(ms, key);
  };
  function run(steps?: any) {
    let i = 0;
    const next = () => { if (aborted || i >= steps.length) return end(); steps[i++](next); };
    next();
  }
  function demo() {
    const f = env.rect(form);
    cur.x = f.width * 0.82; cur.y = f.height * 0.7; place();
    cursor.classList.add("fw-is-on");
    const leak = tiles[0];
    run([
      pause(100),
      moveTo(leak, 480, 0.3),
      (n?: any) => { press(leak); pickProblem("leak"); after(400, n); },
      moveTo(zip, 420, 0.3),
      (n?: any) => { press(zip); zip.classList.add("fw-is-demo-focus"); after(100, n); },
      typeSync(zip, "80206", 75),
      (n?: any) => { zip.classList.remove("fw-is-demo-focus"); after(640, n); },
      (n?: any) => moveTo($(".fw-win", wins), 400, 0.4)(n),
      (n?: any) => { const w = $(".fw-win", wins); press(w); w.click(); after(280, n); },
      moveTo(go, 400, 0.35),
      (n?: any) => { press(go); go.click(); after(700, n); },
    ]);
  }
  function end() { cursor.classList.remove("fw-is-on"); zip.classList.remove("fw-is-demo-focus"); }
  renderWins();
  update();
  // The self-demo plays once when the widget scrolls in, only with autoplay on; a real press stops it.
  if (autoplay) Kit.onReveal(bk, () => after(120, demo));
  // Reduced motion shows the widget finished instead: a leak, a covered zip, the earliest window, the price.
  if (still) { pickProblem("leak"); zip.value = "80206"; zipResult("80206"); pickWin(0, $(".fw-win", wins)); }

  // ---------- service-area map -----------------------------------------------------------------------------------
  const map = $("#fw-map");
  const zonesG = $("#fw-zones"), labelsG = $("#fw-zone-labels");
  const tip = $("#fw-map-tip");
  {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const C = 5, R = 4, X0 = 6, Y0 = 6, W = 628, H = 488;
    const pts: any = [];
    for (let r = 0; r <= R; r++) {
      pts.push([]);
      for (let c = 0; c <= C; c++) {
        let x = X0 + (W * c) / C, y = Y0 + (H * r) / R;
        if (c > 0 && c < C) x += (rnd() - 0.5) * 46;
        if (r > 0 && r < R) y += (rnd() - 0.5) * 40;
        pts[r].push([x, y]);
      }
    }
    const clip = svgEl("clipPath", { id: "fw-metro" });
    clip.appendChild(svgEl("path", { d: "M70 64C150 18 300 30 420 14S596 34 624 120 632 300 606 398 470 494 330 488 118 496 46 420 4 170 70 64Z" }));
    map.insertBefore(svgEl("defs"), map.firstChild).appendChild(clip);
    zonesG.setAttribute("clip-path", "url(#fw-metro)");
    ZONES.forEach((z?: any) => {
      const r = Math.floor(z.i / C), c = z.i % C;
      const q = [pts[r][c], pts[r][c + 1], pts[r + 1][c + 1], pts[r + 1][c]];
      const poly = svgEl("polygon", { class: "fw-zone" + (z.core ? " fw-core" : ""), points: q.map((p?: any) => p.join(",")).join(" ") });
      zonesG.appendChild(poly);
      let cx = q.reduce((s?: any, p?: any) => s + p[0], 0) / 4, cy = q.reduce((s?: any, p?: any) => s + p[1], 0) / 4 + 5;
      if (c === 0) cx += 14; if (c === C - 1) cx -= 14; if (r === 0) cy += 14; if (r === R - 1) cy -= 14;
      const t = svgEl("text", { class: "fw-zl", x: cx.toFixed(1), y: cy.toFixed(1) });
      t.textContent = z.name;
      labelsG.appendChild(t);
      z.poly = poly; z.label = t; z.cx = cx; z.cy = cy;
    });
    const yard = ZONES[8];
    $(".fw-m-yard", map).setAttribute("transform", `translate(${(yard.cx - 34).toFixed(1)} ${(yard.cy - 34).toFixed(1)})`);
  }
  let mapUser = false, hot: any = null;
  function setHot(z?: any, text?: any) {
    if (hot) { hot.poly.classList.remove("fw-is-hot"); hot.label.classList.remove("fw-is-hot"); }
    hot = z;
    if (!z) { tip.classList.remove("fw-is-on"); return; }
    z.poly.classList.add("fw-is-hot"); z.label.classList.add("fw-is-hot");
    tip.innerHTML = text;
    const box = env.rect(map), host = env.rect(map.parentElement);
    const k = box.width / 640;
    const x = box.left - host.left + z.cx * k, y = box.top - host.top + z.cy * k;
    const half = tip.offsetWidth / 2 || 90;
    tip.style.left = Kit.clamp(x, half + 8, host.width - half - 8).toFixed(1) + "px";
    tip.style.top = (y - 26 * k - 8).toFixed(1) + "px";
    tip.classList.add("fw-is-on");
  }
  Kit.onReveal(map, () => {
    const yard = ZONES[8];
    const order = [...ZONES].sort((a?: any, b?: any) => Math.hypot(a.cx - yard.cx, a.cy - yard.cy) - Math.hypot(b.cx - yard.cx, b.cy - yard.cy));
    order.forEach((z?: any, i?: any) => after(150 + i * 50, () => z.poly.classList.add("fw-is-lit")));
    const tour = [13, 2, 17, 12, 9, 16, 7, 11];
    let n = 0;
    const show = () => {
      if (mapUser) return;
      const z = ZONES[tour[n++ % tour.length]];
      const vanMin = 6 + ((z.i * 7) % 17);
      setHot(z, `${z.name}<small>Nearest van ${vanMin} min away</small>`);
    };
    // With autoplay on, a tooltip walks the map every 1.7 s until the visitor checks a zip.
    if (autoplay) after(150 + order.length * 50 + 200, () => { show(); Kit.every(1700, show, map); });
  });
  $("#fw-zipcheck").addEventListener("submit", (e?: any) => {
    e.preventDefault();
    const inp = $("#fw-zip2"), msg = $("#fw-zc-msg");
    const v = inp.value.replace(/\D/g, "");
    inp.value = v.slice(0, 5);
    mapUser = true;
    if (v.length !== 5) { msg.className = "fw-zc-msg fw-bad"; msg.textContent = "Enter a 5-digit zip code."; setHot(null); return; }
    const z = findZip(v);
    if (!z) { msg.className = "fw-zc-msg fw-bad"; msg.textContent = `${v} is outside our usual area. Call (720) 555-0142, we may still help.`; setHot(null); return; }
    msg.className = "fw-zc-msg fw-ok";
    msg.innerHTML = `${CHECK}${z.name} is covered. Typical arrival ${z.mins} min, no call-out fee.`;
    setHot(z, `${z.name}<small>${z.core ? "Core area" : "Metro area"} · ~${z.mins} min</small>`);
  });

  // ---------- pinned scene: how a visit works --------------------------------------------------------------------
  const STEPS = [
    ["Book", "Online in two minutes or by phone, any hour. Pick the problem and see an upfront price range straight away."],
    ["Confirm", "Within five minutes you get a text with your two-hour window, your plumber’s name and the price range in writing."],
    ["Arrive", "Your plumber texts when he’s fifteen minutes out, parks off your driveway and puts shoe covers on at the door."],
    ["Fix", "He shows you what he found and agrees the exact price before any work starts. Most jobs finish in one visit."],
    ["Guarantee", "Every repair and install carries a two-year workmanship guarantee. We call a week later to check it’s still right."],
  ];
  const visit = $("#fw-how");
  const fill = $("#fw-pipe-fill");
  const nodes = $$(".fw-node", visit);
  const vnNow = $("#fw-visit-now"), vnNum = $("#fw-vn-num"), vnTitle = $("#fw-vn-title"), vnText = $("#fw-vn-text");
  let curStep = 0, swapJob: any = null;
  Kit.loop(() => {
    const pin = parseFloat(visit.style.getPropertyValue("--pin")) || 0;
    const f = Kit.clamp((pin - 0.06) / 0.82);
    fill.style.transform = `scaleX(${f.toFixed(4)})`;
    let s = 0;
    nodes.forEach((n?: any, i?: any) => { const on = f >= i / 4 - 0.002; n.classList.toggle("fw-is-on", on); if (on) s = i; });
    nodes.forEach((n?: any, i?: any) => n.classList.toggle("fw-is-cur", i === s));
    if (s !== curStep) {
      curStep = s;
      vnNow.classList.add("fw-is-swap");
      kill(swapJob);
      swapJob = after(260, () => {
        vnNum.textContent = String(s + 1).padStart(2, "0");
        vnTitle.textContent = STEPS[s][0];
        vnText.textContent = STEPS[s][1];
        vnNow.classList.remove("fw-is-swap");
      });
    }
  });

}

/* ================================================================ the design */
export default function Fernway({
  accent = "#1f5bff",
  images = "/design/websites/fernway/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: FernwayProps) {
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
    frame.classList.add("fw-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#fw-top" ? 0 : from;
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
    <div ref={rootRef} className={`fw-root${flow ? " fw-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="fw-frame" style={{ "--blue": accent } as CSSProperties}>
          <header className="fw-nav fw-ov" data-header="">
            <div className="fw-nav-in" data-r="fade" data-d="700" data-dur="900">
              <a className="fw-logo" href="#fw-top" aria-label="Fernway Plumbing and Heating, home">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M16 3.5c0 0-8.5 9.2-8.5 15.2a8.5 8.5 0 0 0 17 0C24.5 12.7 16 3.5 16 3.5z" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M16 27V14.5M16 19.5l-3.6-3M16 23l4-3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {" "}
                <span>Fernway</span>
              </a>
              <nav className="fw-nav-links" aria-label="Primary">
                <a href="#fw-book">Book</a>
                {" "}
                <a href="#fw-services">Services</a>
                {" "}
                <a href="#fw-how">How it works</a>
                {" "}
                <a href="#fw-area">Service area</a>
                {" "}
                <a href="#fw-reviews">Reviews</a>
              </nav>
              <div className="fw-nav-r">
                <a className="fw-nav-phone" href="tel:+17205550142">(720) 555-0142</a>
                {" "}
                <a className="fw-btn fw-btn-sm fw-btn-nav" href="#fw-emergency"><span className="fw-rdot" aria-hidden="true" />24/7 emergency</a>
              </div>
            </div>
          </header>
        <div ref={scrollRef} className="fw-scroll" data-design-scroll="">
            <main id="fw-main">
              {/* HERO */}
              <section className="fw-hero" id="fw-top" aria-labelledby="fw-hero-h" data-stop="0">
                <div className="fw-hero-media">
                  <img src={img("hero.webp")} alt="A Fernway plumber in navy overalls fitting a curved chrome tap in a dark kitchen" width="2400" height="1350" />
                </div>
                <div className="fw-hero-shade" aria-hidden="true" />
                <div className="fw-wrap fw-hero-in">
                  <div className="fw-hero-main">
                    <p className="fw-eyebrow" data-r="fade" data-d="250" data-dur="1000">Plumbing &amp; heating · Denver, Colorado</p>
                    <h1 className="fw-hero-h" id="fw-hero-h" data-split="words" data-d="320" data-stagger="110" data-dur="1150">
                      <span className="fw-l">Plumbing,</span>
                      {" "}
                      <span className="fw-l">done right.</span>
                    </h1>
                  </div>
                  <div className="fw-hero-side">
                    <p className="fw-live" data-r="up" data-d="1150" data-dist="18">
                      <span className="fw-pulse" aria-hidden="true" />
                      <span><b>2 plumbers</b>{" "}available now</span>
                    </p>
                    <p className="fw-hero-p" data-r="up" data-d="850" data-dist="24">Licensed plumbers for leaks, drains, water heaters and new bathrooms across the Denver metro. You see the price before anyone picks up a wrench.</p>
                    <div className="fw-hero-btns" data-r="up" data-d="980" data-dist="24">
                      <a className="fw-btn fw-btn-white" href="#fw-book">Book a plumber</a>
                      {" "}
                      <a className="fw-btn fw-btn-glass" href="#fw-emergency"><span className="fw-rdot" aria-hidden="true" />24/7 emergency</a>
                    </div>
                  </div>
                  <div className="fw-rating">
                    <span className="fw-gl" aria-hidden="true">G</span>
                    {" "}
                    <span className="fw-stars" aria-hidden="true">★★★★★</span>
                    {" "}
                    <span><b>4.9</b>{" "}from 1,248 Google reviews</span>
                  </div>
                </div>
              </section>
              {/* STATS */}
              <section className="fw-stats fw-g" aria-label="Fernway in numbers" data-stop="0">
                <div className="fw-wrap">
                  <ul className="fw-stat-row">
                    <li className="fw-stat" data-r="up" data-d="0">
                      <p className="fw-lbl">[ Rating ]</p>
                      <p className="fw-stat-n">
                        <span data-count="4.9" data-dec="1">4.9</span>
                        <small>/5</small>
                      </p>
                      <p className="fw-stat-t">Google rating across 1,248 reviews</p>
                    </li>
                    <li className="fw-stat" data-r="up" data-d="90">
                      <p className="fw-lbl">[ Emergencies ]</p>
                      <p className="fw-stat-n">
                        <span data-count="41">41</span>
                        <small>min</small>
                      </p>
                      <p className="fw-stat-t">Average door-knock time, day or night</p>
                    </li>
                    <li className="fw-stat" data-r="up" data-d="180">
                      <p className="fw-lbl">[ Since 2009 ]</p>
                      <p className="fw-stat-n">
                        <span data-count="14200" data-suffix="+">14,200+</span>
                      </p>
                      <p className="fw-stat-t">Denver homes fixed, fitted or rescued</p>
                    </li>
                    <li className="fw-stat" data-r="up" data-d="270">
                      <p className="fw-lbl">[ Guarantee ]</p>
                      <p className="fw-stat-n">
                        <span data-count="2">2</span>
                        <small>years</small>
                      </p>
                      <p className="fw-stat-t">On every repair and install we do</p>
                    </li>
                  </ul>
                </div>
              </section>
              {/* ABOUT */}
              <section className="fw-about fw-g" aria-labelledby="fw-about-h" data-stop="0">
                <div className="fw-rule" aria-hidden="true" />
                <div className="fw-wrap fw-about-in">
                  <p className="fw-lbl" data-r="fade">[ About Fernway ]</p>
                  <h2 className="fw-about-p" id="fw-about-h" data-split="words" data-stagger="22" data-dur="1000">Fernway is a family-run crew of licensed plumbers who have kept Denver’s water running since 2009.{" "}<span className="fw-mute">We quote before we start, wear shoe covers in your home and leave it cleaner than we found it.</span></h2>
                  <ul className="fw-trust">
                    <li data-r="up" data-d="200">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
                        <path d="M8.8 12.2l2.2 2.2 4.4-4.6" />
                      </svg>
                      <span>Licensed &amp; insured<small>Denver Master Plumber MP-48211</small></span>
                    </li>
                    <li data-r="up" data-d="300">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="4" y="3.5" width="16" height="17" rx="2" />
                        <path d="M8 8h8M8 12h8M8 16h5" />
                      </svg>
                      <span>Upfront, flat pricing<small>Agreed in writing before work starts</small></span>
                    </li>
                    <li data-r="up" data-d="400">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="8.5" />
                        <path d="M12 7.5V12l3 2" />
                      </svg>
                      <span>Open 24 hours, 7 days<small>Same rates on nights and weekends</small></span>
                    </li>
                  </ul>
                </div>
              </section>
              {/* BOOKING WIDGET */}
              <section className="fw-book fw-g" id="fw-book" aria-labelledby="fw-book-h" data-stop="0">
                <div className="fw-rule" aria-hidden="true" />
                <div className="fw-wrap">
                  <div className="fw-sec-head">
                    <div>
                      <p className="fw-lbl" data-r="fade">[ Book a plumber ]</p>
                      <h2 className="fw-h2" id="fw-book-h" data-split="words" data-stagger="50">Tell us what’s wrong.{" "}<span className="fw-mute">See the price first.</span></h2>
                    </div>
                    <p className="fw-sec-aside" data-r="up" data-d="200">Price ranges come from 14,200 real Denver jobs. Your plumber confirms the exact price on site, before any work starts.</p>
                  </div>
                  <div className="fw-bk" id="fw-bk" data-r="up" data-dist="60">
                    <div className="fw-bk-form">
                      <fieldset className="fw-bk-step">
                        <legend className="fw-bk-legend"><span className="fw-n">01</span>What’s going on?</legend>
                        <div className="fw-tiles" id="fw-tiles">
                          <button type="button" className="fw-tile" data-k="leak" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <path d="M16 4s-8 8.6-8 14a8 8 0 0 0 16 0c0-5.4-8-14-8-14z" />
                              <path d="M12.5 19.5a3.6 3.6 0 0 0 3.5 3.4" />
                            </svg>
                            {" "}
                            <span>Leak</span>
                          </button>
                          {" "}
                          <button type="button" className="fw-tile" data-k="drain" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <circle cx="16" cy="16" r="11" />
                              <path d="M10 12.5h12M8.6 16h14.8M10 19.5h12" />
                            </svg>
                            {" "}
                            <span>Clogged drain</span>
                          </button>
                          {" "}
                          <button type="button" className="fw-tile" data-k="heat" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <path d="M13.5 18.4V7a2.5 2.5 0 0 1 5 0v11.4a5 5 0 1 1-5 0z" />
                              <path d="M16 21.5v-3" />
                              <path d="M24 8l3 3M27 8l-3 3" />
                            </svg>
                            {" "}
                            <span>No hot water</span>
                          </button>
                          {" "}
                          <button type="button" className="fw-tile" data-k="toilet" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <path d="M9 4h9v9H9z" />
                              <path d="M6 13h20c0 5-3.6 8.4-8 8.9V27h-6v-5.1C8.6 21.2 6 18 6 13z" />
                            </svg>
                            {" "}
                            <span>Toilet</span>
                          </button>
                          {" "}
                          <button type="button" className="fw-tile" data-k="install" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <path d="M5 26h22" />
                              <path d="M9 26V15h14v11" />
                              <path d="M16 15V8.5a3 3 0 0 1 3-3h3.5" />
                              <path d="M22.5 5.5v4" />
                            </svg>
                            {" "}
                            <span>New install</span>
                          </button>
                          {" "}
                          <button type="button" className="fw-tile fw-tile-sos" data-k="sos" aria-pressed="false">
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                              <path d="M16 5l12 21H4L16 5z" />
                              <path d="M16 13v6M16 22.4v.2" />
                            </svg>
                            {" "}
                            <span>Emergency</span>
                          </button>
                        </div>
                      </fieldset>
                      <div className="fw-quote" id="fw-quote" aria-live="polite">
                        <div className="fw-q">
                          <p className="fw-q-k">Upfront price</p>
                          <p className="fw-q-v" id="fw-q-price">–</p>
                        </div>
                        <div className="fw-q">
                          <p className="fw-q-k">Time on site</p>
                          <p className="fw-q-v" id="fw-q-time">–</p>
                        </div>
                        <div className="fw-q">
                          <p className="fw-q-k">Earliest arrival</p>
                          <p className="fw-q-v" id="fw-q-eta">–</p>
                        </div>
                      </div>
                      <div className="fw-bk-row">
                        <div className="fw-bk-step">
                          <label className="fw-bk-legend" htmlFor="fw-zip"><span className="fw-n">02</span>Your zip code</label>
                          <div className="fw-zipbox">
                            <input id="fw-zip" name="zip" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="e.g. 80206" aria-describedby="fw-zip-msg" />
                            <p className="fw-zip-msg" id="fw-zip-msg" aria-live="polite">We cover 20 neighbourhoods across the metro.</p>
                          </div>
                        </div>
                        <fieldset className="fw-bk-step">
                          <legend className="fw-bk-legend"><span className="fw-n">03</span>Arrival window</legend>
                          <div className="fw-wins" id="fw-wins" />
                        </fieldset>
                      </div>
                      <div className="fw-bk-foot">
                        <button type="button" className="fw-btn fw-btn-ink fw-bk-go" id="fw-bk-go" disabled>Pick a problem to see your price</button>
                        <p className="fw-bk-note" id="fw-bk-note">No payment now. Free cancellation up to 1 hour before.</p>
                      </div>
                      <div className="fw-cursor" id="fw-cursor" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 3l14 8.2-6.2 1.4L10 19z" />
                        </svg>
                      </div>
                    </div>
                    <aside className="fw-track" id="fw-track" aria-label="Live arrival tracker" data-state="idle">
                      <div className="fw-tr-top">
                        <p className="fw-tr-lbl">Live arrival</p>
                        <p className="fw-tr-pill" id="fw-tr-pill">Waiting for a booking</p>
                      </div>
                      <div className="fw-tr-map fw-no-overflow-check">
                        <svg id="fw-tr-svg" viewBox="0 0 460 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Street map showing the plumber's van driving to your home">
                          <g id="fw-tr-blocks" />
                          <path className="fw-tr-street" d="M0 112H460M0 238H460M108 0V360M246 0V360M362 0V360" />
                          <path className="fw-tr-ave" d="M0 340L460 60" />
                          <text className="fw-tr-name" x="22" y="104">E Colfax Ave</text>
                          <text className="fw-tr-name" x="22" y="230">E 6th Ave</text>
                          <text className="fw-tr-name" x="254" y="350">York St</text>
                          <path className="fw-tr-route-bg" d="M30 312H108V238H246V112H362V72" />
                          <path className="fw-tr-route" id="fw-tr-route" d="M30 312H108V238H246V112H362V72" />
                          <g className="fw-tr-home" transform="translate(362 64)">
                            <circle r="18" />
                            <path d="M-7 1l7-6.5 7 6.5M-5 -0.5V7h10V-0.5" />
                          </g>
                          <g className="fw-tr-van" id="fw-tr-van" transform="translate(30 312)">
                            <circle className="fw-tr-van-ring" r="16" />
                            <circle className="fw-tr-van-dot" r="8" />
                          </g>
                        </svg>
                      </div>
                      <div className="fw-tr-bot">
                        <p className="fw-tr-status" id="fw-tr-status">Book a window to see your plumber’s live route.</p>
                        <div className="fw-tr-tech">
                          <span className="fw-tr-av" aria-hidden="true">MR</span>
                          <p>
                            <b>Marco Ruiz</b>
                            <span>Licensed plumber · 11 years at Fernway</span>
                          </p>
                          <p className="fw-tr-eta">
                            <b id="fw-tr-eta">--</b>
                            <span>min</span>
                          </p>
                        </div>
                      </div>
                    </aside>
                  </div>
                </div>
              </section>
              {/* SERVICES */}
              <section className="fw-services fw-g" id="fw-services" aria-labelledby="fw-svc-h" data-stop="0">
                <div className="fw-rule" aria-hidden="true" />
                <div className="fw-wrap">
                  <div className="fw-sec-head">
                    <div>
                      <p className="fw-lbl" data-r="fade">[ Services ]</p>
                      <h2 className="fw-h2" id="fw-svc-h" data-split="words" data-stagger="50">Everything that runs on water,{" "}<span className="fw-mute">handled.</span></h2>
                    </div>
                    <p className="fw-sec-aside" data-r="up" data-d="200">One crew for the whole house, from a dripping tap at midnight to a new primary bathroom.</p>
                  </div>
                </div>
                <article className="fw-svc">
                  <div className="fw-wrap fw-svc-in">
                    <div className="fw-svc-ph fw-imgframe" data-r="clip" data-dur="1200">
                      <img src={img("sink.webp")} alt="Orange-gloved hands tightening a chrome P-trap under a sink with an orange wrench" data-px="0.08" style={{ objectPosition: "50% 45%" }} />
                      <ul className="fw-chips">
                        <li data-r="up" data-d="500" data-dist="14">Fixture &amp; pipe repairs</li>
                        <li data-r="up" data-d="620" data-dist="14">Same-day drain clearing</li>
                      </ul>
                    </div>
                    <div className="fw-svc-tx">
                      <p className="fw-svc-n" data-r="fade">01 · Repairs</p>
                      <h3 data-r="up">Leaks, drains &amp; repairs</h3>
                      <p className="fw-svc-p" data-r="up" data-d="100">Dripping taps, slow drains, running toilets, knocking pipes. Most are fixed in one visit with parts from the van.</p>
                      <ul className="fw-prices" data-r="up" data-d="180">
                        <li>
                          <span>Dripping tap</span>
                          <b>from $129</b>
                        </li>
                        <li>
                          <span>Drain clear, camera checked</span>
                          <b>from $149</b>
                        </li>
                      </ul>
                      <a className="fw-link" href="#fw-book" data-r="fade" data-d="260">Book a repair{" "}<span aria-hidden="true">→</span></a>
                    </div>
                  </div>
                </article>
                <article className="fw-svc fw-svc-rev">
                  <div className="fw-wrap fw-svc-in">
                    <div className="fw-svc-ph fw-imgframe" data-r="clip" data-dur="1200">
                      <img src={img("heater.webp")} alt="A Fernway plumber testing a water heater's thermostat with a multimeter" data-px="0.08" style={{ objectPosition: "50% 30%" }} />
                      <ul className="fw-chips">
                        <li data-r="up" data-d="500" data-dist="14">Hot water restored today</li>
                        <li data-r="up" data-d="620" data-dist="14">Tank &amp; tankless installs</li>
                      </ul>
                    </div>
                    <div className="fw-svc-tx">
                      <p className="fw-svc-n" data-r="fade">02 · Hot water</p>
                      <h3 data-r="up">Water heaters &amp; boilers</h3>
                      <p className="fw-svc-p" data-r="up" data-d="100">Cold shower this morning? We diagnose tank, tankless and boiler faults first visit and carry the parts to fix them today.</p>
                      <ul className="fw-prices" data-r="up" data-d="180">
                        <li>
                          <span>Diagnosis &amp; repair</span>
                          <b>from $189</b>
                        </li>
                        <li>
                          <span>New 50-gal tank, installed</span>
                          <b>from $1,890</b>
                        </li>
                      </ul>
                      <a className="fw-link" href="#fw-book" data-r="fade" data-d="260">Get hot water back{" "}<span aria-hidden="true">→</span></a>
                    </div>
                  </div>
                </article>
                <article className="fw-svc">
                  <div className="fw-wrap fw-svc-in">
                    <div className="fw-svc-ph fw-imgframe" data-r="clip" data-dur="1200">
                      <img src={img("bath.webp")} alt="A bright new bathroom with a freestanding tub under a black-framed window" data-px="0.08" style={{ objectPosition: "40% 50%" }} />
                      <ul className="fw-chips">
                        <li data-r="up" data-d="500" data-dist="14">Fixed quote, fixed dates</li>
                        <li data-r="up" data-d="620" data-dist="14">Permits handled for you</li>
                      </ul>
                    </div>
                    <div className="fw-svc-tx">
                      <p className="fw-svc-n" data-r="fade">03 · Installs</p>
                      <h3 data-r="up">Bathrooms &amp; kitchens</h3>
                      <p className="fw-svc-p" data-r="up" data-d="100">Freestanding tubs, walk-in showers, sinks and taps. We plan it with you, pull the permit and tidy up every evening.</p>
                      <ul className="fw-prices" data-r="up" data-d="180">
                        <li>
                          <span>New tap or kitchen sink</span>
                          <b>from $340</b>
                        </li>
                        <li>
                          <span>Full bathroom remodel</span>
                          <b>from $9,800</b>
                        </li>
                      </ul>
                      <a className="fw-link" href="#fw-book" data-r="fade" data-d="260">Plan an install{" "}<span aria-hidden="true">→</span></a>
                    </div>
                  </div>
                </article>
              </section>
              {/* INLINE-PHOTO HEADLINE */}
              <section className="fw-promise fw-g" aria-labelledby="fw-promise-h" data-stop="0">
                <div className="fw-rule" aria-hidden="true" />
                <div className="fw-wrap fw-promise-in">
                  <h2 className="fw-promise-h" id="fw-promise-h">
                    <span className="fw-pl" data-split="words" data-stagger="90">Fixed right</span>
                    {" "}
                    <span className="fw-pill" data-r="clip-c" data-d="350" data-dur="1200">
                      <img src={img("owner.webp")} alt="A Fernway plumber showing a smiling homeowner her new kitchen tap" />
                    </span>
                    {" "}
                    <br />
                    {" "}
                    <span className="fw-pl" data-split="words" data-d="200" data-stagger="90">the first time.</span>
                  </h2>
                  <p className="fw-promise-p" data-r="up" data-d="500">If the same problem comes back within two years, so do we, at no charge.</p>
                </div>
              </section>
              {/* PINNED: HOW A VISIT WORKS */}
              <section className="fw-visit" id="fw-how" data-progress="" aria-labelledby="fw-visit-h" data-stop="0">
                <div className="fw-visit-stick">
                  <div className="fw-wrap fw-visit-in">
                    <div className="fw-visit-head">
                      <p className="fw-lbl fw-lbl-d">[ How a visit works ]</p>
                      <h2 className="fw-visit-h" id="fw-visit-h">From “it’s leaking” to fixed,{" "}<span className="fw-mute-d">in five calm steps.</span></h2>
                    </div>
                    <div className="fw-visit-now" id="fw-visit-now" aria-live="polite">
                      <p className="fw-vn-num" id="fw-vn-num">01</p>
                      <div className="fw-vn-body">
                        <h3 className="fw-vn-title" id="fw-vn-title">Book</h3>
                        <p className="fw-vn-text" id="fw-vn-text">Online in two minutes or by phone, any hour. Tell us what’s wrong and see an upfront price range straight away.</p>
                      </div>
                    </div>
                    <ol className="fw-pipe" id="fw-pipe">
                      <li className="fw-pipe-track" aria-hidden="true">
                        <span className="fw-pipe-fill" id="fw-pipe-fill" />
                      </li>
                      <li className="fw-node">
                        <span className="fw-dot">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <b>Book</b>
                        <small>2 minutes</small>
                      </li>
                      <li className="fw-node">
                        <span className="fw-dot">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <b>Confirm</b>
                        <small>Text in 5 min</small>
                      </li>
                      <li className="fw-node">
                        <span className="fw-dot">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <b>Arrive</b>
                        <small>2-hour window</small>
                      </li>
                      <li className="fw-node">
                        <span className="fw-dot">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <b>Fix</b>
                        <small>Price agreed first</small>
                      </li>
                      <li className="fw-node">
                        <span className="fw-dot">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <b>Guarantee</b>
                        <small>2 years</small>
                      </li>
                    </ol>
                  </div>
                </div>
              </section>
              {/* SERVICE AREA */}
              <section className="fw-area fw-g" id="fw-area" aria-labelledby="fw-area-h" data-stop="0">
                <div className="fw-wrap fw-area-in">
                  <div className="fw-area-tx">
                    <p className="fw-lbl" data-r="fade">[ Service area ]</p>
                    <h2 className="fw-h2" id="fw-area-h" data-split="words" data-stagger="50">Twenty neighbourhoods,{" "}<span className="fw-mute">no call-out fee.</span></h2>
                    <p className="fw-area-p" data-r="up" data-d="150">Eight vans work the metro from our yard on Walnut Street, so somebody is always close. Check your zip.</p>
                    <form className="fw-zipcheck" id="fw-zipcheck" data-r="up" data-d="250" noValidate>
                      <label htmlFor="fw-zip2">Zip code</label>
                      <div className="fw-zc-row">
                        <input id="fw-zip2" type="text" inputMode="numeric" maxLength={5} autoComplete="postal-code" placeholder="80206" aria-describedby="fw-zc-msg" />
                        {" "}
                        <button className="fw-btn fw-btn-ink" type="submit">Check coverage</button>
                      </div>
                      <p className="fw-zc-msg" id="fw-zc-msg" aria-live="polite">Try 80206, 80211 or 80210.</p>
                    </form>
                  </div>
                  <div className="fw-area-map" data-r="fade" data-dur="900">
                    <svg id="fw-map" viewBox="0 0 640 500" role="img" aria-label="Map of the twenty Denver neighbourhoods Fernway covers">
                      <g id="fw-zones" />
                      <path className="fw-m-river" d="M20 470C120 430 170 380 230 330S330 260 380 220 500 120 620 40" />
                      <path className="fw-m-hwy" d="M300 0C296 120 318 200 312 300S290 420 300 500" />
                      <g id="fw-zone-labels" />
                      <g className="fw-m-yard" transform="translate(386 168)">
                        <circle r="12" />
                        <circle r="4.5" className="fw-m-yard-c" />
                      </g>
                    </svg>
                    <div className="fw-map-key">
                      <span><i className="fw-k-core" />Core · arrival ~35 min</span>
                      <span><i className="fw-k-out" />Metro · arrival ~55 min</span>
                      <span><i className="fw-k-yard" />Fernway yard</span>
                    </div>
                    <p className="fw-map-tip" id="fw-map-tip" aria-hidden="true" />
                  </div>
                </div>
              </section>
              {/* REVIEWS */}
              <section className="fw-reviews fw-g" id="fw-reviews" aria-labelledby="fw-rev-h" data-stop="0">
                <div className="fw-rule" aria-hidden="true" />
                <div className="fw-wrap fw-rev-head">
                  <div>
                    <p className="fw-lbl" data-r="fade">[ Reviews ]</p>
                    <h2 className="fw-h2" id="fw-rev-h" data-split="words" data-stagger="50">4.9 out of 5,{" "}<span className="fw-mute">from 1,248 neighbours.</span></h2>
                  </div>
                  <p className="fw-rev-score" data-r="up" data-d="200"><span className="fw-stars" aria-hidden="true">★★★★★</span>Verified Google reviews</p>
                </div>
                <div className="fw-marq">
                  <ul className="fw-marq-row" data-marquee="38">
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“Water was coming through the kitchen ceiling at 11pm. Marco was here in 35 minutes, found the joint and had it fixed before midnight.”</p>
                      <p className="fw-rc-who"><b>Dana K.</b>{" "}Congress Park · Leak</p>
                    </li>
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“The price on the website was the price on the invoice. That has never happened to me with a plumber before.”</p>
                      <p className="fw-rc-who"><b>Luis M.</b>{" "}Highland · Water heater</p>
                    </li>
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“They redid our whole bathroom in nine days, cleaned up every evening and the tub is perfectly level. Calm, tidy people.”</p>
                      <p className="fw-rc-who"><b>Priya &amp; Tom S.</b>{" "}Wash Park · Install</p>
                    </li>
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“Texted me when they were fifteen minutes out, wore shoe covers, showed me the camera footage of the drain. Ten out of ten.”</p>
                      <p className="fw-rc-who"><b>Grace O.</b>{" "}Capitol Hill · Drain</p>
                    </li>
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“No hot water on a Sunday in January. Back to hot showers by 2pm, same rate as a weekday. Booking them again.”</p>
                      <p className="fw-rc-who"><b>Ben W.</b>{" "}Park Hill · No hot water</p>
                    </li>
                    <li className="fw-rc">
                      <p className="fw-rc-s" aria-label="5 stars">★★★★★</p>
                      <p className="fw-rc-q">“Explained the two options, what each would cost and which one he’d pick for his own house. Honest advice is rare.”</p>
                      <p className="fw-rc-who"><b>Carmen R.</b>{" "}Platt Park · Toilet</p>
                    </li>
                  </ul>
                </div>
              </section>
            </main>
            <footer className="fw-foot" id="fw-emergency" data-stop="0">
              <div className="fw-wrap">
                <div className="fw-sos" data-r="up" data-dist="50">
                  <div className="fw-sos-rings fw-no-overflow-check" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="fw-sos-tx">
                    <p className="fw-sos-tag"><span className="fw-rdot" aria-hidden="true" />Emergency line · 24/7</p>
                    <h2 className="fw-sos-h">Water where it shouldn’t be?</h2>
                    <p className="fw-sos-p">Shut off the main valve if you can, then call. A plumber reaches most Denver doors in under an hour, nights and holidays at the same upfront rates.</p>
                  </div>
                  <div className="fw-sos-cta">
                    <a className="fw-sos-phone" href="tel:+17205550142">(720) 555-0142</a>
                    {" "}
                    <a className="fw-btn fw-btn-red" href="tel:+17205550142">Call the emergency line</a>
                  </div>
                </div>
                <div className="fw-foot-cols">
                  <div>
                    <a className="fw-logo fw-logo-foot" href="#fw-top" aria-label="Fernway, back to top">
                      <svg viewBox="0 0 32 32" aria-hidden="true">
                        <path d="M16 3.5c0 0-8.5 9.2-8.5 15.2a8.5 8.5 0 0 0 17 0C24.5 12.7 16 3.5 16 3.5z" fill="none" stroke="currentColor" strokeWidth="2.2" />
                        <path d="M16 27V14.5M16 19.5l-3.6-3M16 23l4-3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      {" "}
                      <span>Fernway</span>
                    </a>
                    <p className="fw-foot-p">Plumbing &amp; heating for Denver homes since 2009.</p>
                  </div>
                  <div>
                    <h3>Visit</h3>
                    <p>3381 Walnut Street<br />Denver, CO 80205</p>
                  </div>
                  <div>
                    <h3>Talk</h3>
                    <p>
                      <a href="tel:+17205550142">(720) 555-0142</a>
                      <br />
                      <a href="mailto:hello@fernwayplumbing.com">hello@fernwayplumbing.com</a>
                    </p>
                  </div>
                  <div>
                    <h3>Licensed</h3>
                    <p>Denver Master Plumber MP-48211<br />Insured to $2M · Est. 2009</p>
                  </div>
                </div>
                <p className="fw-foot-word" aria-hidden="true">Fernway</p>
                <p className="fw-foot-legal">© 2026 Fernway Plumbing &amp; Heating LLC · Prices shown are typical ranges and are confirmed on site before work begins.</p>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@300..800&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.fw-root *, .fw-root *::before, .fw-root *::after { box-sizing: border-box; }
.fw-root > .fw-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.fw-root .fw-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.fw-root img, .fw-root video, .fw-root svg { display: block; max-width: 100%; }
.fw-root img { object-fit: cover; }
.fw-root button, .fw-root input, .fw-root select, .fw-root textarea { font: inherit; color: inherit; }
.fw-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.fw-root a { color: inherit; text-decoration: none; }
.fw-root h1, .fw-root h2, .fw-root h3, .fw-root h4, .fw-root p, .fw-root figure, .fw-root ul, .fw-root ol { margin: 0; padding: 0; }
.fw-root ul, .fw-root ol { list-style: none; }
.fw-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.fw-root .fw-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.fw-root .fw-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.fw-root .fw-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.fw-root .fw-imgframe { position: relative; overflow: hidden; }
.fw-root .fw-imgframe > img { width: 100%; height: 100%; }
.fw-root .fw-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .fw-root [data-marquee] { transform: none !important; }
  .fw-root *, .fw-root *::before, .fw-root *::after { animation: none !important; }
}

/* Fernway Plumbing & Heating: calm, gridded, type-led. */
.fw-root > .fw-frame {
  --bone: #f3f2ee;
  --white: #ffffff;
  --ink: #0f1112;
  --graphite: #2a2d30;
  --line: #d9d6cf;
  --blue: #1f5bff;
  --red: #e5484d;
  --mute: #63666a;
  --soft: #8b8d8f;
  --max: 1320px;
  --gx: max(20px, calc(50% - 660px));
  --pad: clamp(20px, 3.4cqi, 48px);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
}

.fw-root > .fw-frame { background: var(--bone); }
.fw-root .fw-scroll {
  font-family: "Manrope", system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.55;
  color: var(--ink);
  background: var(--bone);
  font-feature-settings: "ss01", "cv11";
}
/* the nav sits above the scroller, so it takes the body's type here */
.fw-root .fw-ov { font-family: "Manrope", system-ui, sans-serif; font-size: 17px; line-height: 1.55; color: var(--ink); font-feature-settings: "ss01", "cv11"; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
.fw-root .fw-skip { position: absolute; left: 12px; top: -60px; z-index: 100; background: var(--ink); color: #fff; padding: 10px 14px; border-radius: 8px; }
.fw-root .fw-skip:focus { top: 12px; }

.fw-root .fw-wrap { width: 100%; max-width: var(--max); margin: 0 auto; padding: 0 var(--pad); }
.fw-root .fw-mute { color: var(--soft); }
.fw-root .fw-mute-d { color: #7d8286; }

.fw-root .fw-lbl { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--mute); }
.fw-root .fw-lbl-d { color: #9a9ea2; }
.fw-root .fw-h2 { font-size: clamp(34px, 4.2cqi, 60px); line-height: 1.04; letter-spacing: -0.035em; font-weight: 500; max-width: 18ch; }

/* ---------- buttons ---------- */
.fw-root .fw-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 52px; padding: 0 24px; border-radius: 999px;
  font-size: 16px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap;
  transition: background-color .35s var(--ease), color .35s var(--ease), transform .35s var(--ease), box-shadow .35s var(--ease), opacity .3s;
}
.fw-root .fw-btn:hover { transform: translateY(-1px); }
.fw-root .fw-btn-sm { height: 40px; padding: 0 16px; font-size: 14px; }
.fw-root .fw-btn-white { background: #fff; color: var(--ink); }
.fw-root .fw-btn-white:hover { background: var(--bone); }
.fw-root .fw-btn-glass { background: rgba(255,255,255,.12); color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.35); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.fw-root .fw-btn-glass:hover { background: rgba(255,255,255,.2); }
.fw-root .fw-btn-ink { background: var(--ink); color: #fff; }
.fw-root .fw-btn-ink:hover { background: var(--graphite); }
.fw-root .fw-btn-ink:disabled { background: #c9c6be; color: #4d5053; cursor: not-allowed; transform: none; }
.fw-root .fw-btn-red { background: var(--red); color: #fff; font-size: 19px; font-weight: 700; height: 58px; padding: 0 28px; }
.fw-root .fw-btn-red:hover { background: #d63d42; }
.fw-root .fw-rdot { width: 8px; height: 8px; border-radius: 50%; background: var(--red); box-shadow: 0 0 0 0 rgba(229,72,77,.6); animation: fw-rpulse 1.8s ease-out infinite; flex: none; }
@keyframes fw-rpulse { 0% { box-shadow: 0 0 0 0 rgba(229,72,77,.55); } 100% { box-shadow: 0 0 0 10px rgba(229,72,77,0); } }

/* ---------- nav ---------- */
.fw-root .fw-nav { position: absolute; inset: 0 0 auto 0; z-index: 50; color: #fff; transition: background-color .5s var(--ease), color .5s var(--ease), box-shadow .5s var(--ease); }
.fw-root .fw-nav-in { max-width: var(--max); margin: 0 auto; padding: 0 var(--pad); height: 72px; display: flex; align-items: center; gap: 40px; transition: height .5s var(--ease); }
.fw-root .fw-nav.fw-is-scrolled { background: rgba(243,242,238,.9); color: var(--ink); box-shadow: 0 1px 0 var(--line); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); }
.fw-root .fw-nav.fw-is-scrolled .fw-nav-in { height: 60px; }
.fw-root .fw-logo { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; font-size: 21px; letter-spacing: -0.03em; }
.fw-root .fw-logo svg { width: 26px; height: 26px; }
.fw-root .fw-nav-links { display: flex; gap: 30px; margin-left: 24px; font-size: 15px; font-weight: 500; }
.fw-root .fw-nav-links a { opacity: .85; transition: opacity .3s; }
.fw-root .fw-nav-links a:hover { opacity: 1; }
.fw-root .fw-nav-r { margin-left: auto; display: flex; align-items: center; gap: 22px; }
.fw-root .fw-nav-phone { font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; }
.fw-root .fw-btn-nav { background: rgba(255,255,255,.14); color: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.4); }
.fw-root .fw-nav.fw-is-scrolled .fw-btn-nav { background: var(--ink); color: #fff; box-shadow: none; }

/* ---------- hero ---------- */
.fw-root .fw-hero { position: relative; height: calc(var(--design-h, 100svh) * 1); height: calc(var(--design-h, 100svh) * 1); min-height: 640px; max-height: 1000px; overflow: hidden; background: #1b1d1e; color: #fff; }
.fw-root .fw-hero-media { position: absolute; inset: 0; overflow: hidden; }
.fw-root .fw-hero-media img { width: 100%; height: 100%; object-position: 62% 40%; transform-origin: 60% 45%; transform: scale(1.16); filter: brightness(.55); will-change: transform; }
.fw-root .fw-hero-shade { position: absolute; inset: 0; background:
  linear-gradient(90deg, rgba(12,13,14,.72) 0%, rgba(12,13,14,.42) 38%, rgba(12,13,14,0) 62%),
  linear-gradient(0deg, rgba(10,11,12,.78) 0%, rgba(10,11,12,.25) 38%, rgba(10,11,12,0) 60%),
  linear-gradient(180deg, rgba(10,11,12,.45) 0%, rgba(10,11,12,0) 18%); }
.fw-root .fw-hero-in { position: relative; height: 100%; display: grid; grid-template-columns: 1fr minmax(300px, 360px); grid-template-rows: 1fr auto auto; column-gap: 48px; padding-bottom: clamp(28px, calc(var(--design-h, 100svh) * 0.045), 48px); }
.fw-root .fw-hero-main { grid-column: 1; grid-row: 2; align-self: end; }
.fw-root .fw-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.32em; text-transform: uppercase; margin-bottom: 18px; color: rgba(255,255,255,.88); }
.fw-root .fw-hero-h { font-size: clamp(58px, 10.6cqi, 158px); line-height: 0.9; letter-spacing: -0.055em; font-weight: 500; margin-left: -0.04em; }
.fw-root .fw-hero-h .fw-l { display: block; }
.fw-root .fw-hero-side { grid-column: 2; grid-row: 2; align-self: end; padding-bottom: 14px; }
.fw-root .fw-hero-p { font-size: 17px; line-height: 1.55; color: rgba(255,255,255,.9); margin: 18px 0 22px; }
.fw-root .fw-hero-btns { display: flex; gap: 10px; flex-wrap: wrap; }
.fw-root .fw-live { display: inline-flex; align-items: center; gap: 10px; height: 36px; padding: 0 14px 0 12px; border-radius: 999px; background: rgba(255,255,255,.95); color: var(--ink); font-size: 14px; font-weight: 500; }
.fw-root .fw-live b { font-weight: 700; }
.fw-root .fw-pulse { position: relative; width: 9px; height: 9px; border-radius: 50%; background: var(--blue); }
.fw-root .fw-pulse::after { content: ""; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--blue); animation: fw-bpulse 2s ease-out infinite; }
@keyframes fw-bpulse { 0% { transform: scale(.4); opacity: .9; } 100% { transform: scale(1.6); opacity: 0; } }
.fw-root .fw-rating { opacity: 0; grid-column: 1 / -1; grid-row: 3; display: flex; align-items: center; gap: 12px; margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.22); font-size: 15px; color: rgba(255,255,255,.85); }
.fw-root .fw-rating b { color: #fff; }

.fw-root .fw-rating .fw-gl { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #fff; color: var(--ink); font-weight: 800; font-size: 14px; }
.fw-root .fw-stars { letter-spacing: 0.12em; color: #fff; font-size: 14px; }

/* ---------- the grid (thin vertical lines with dot intersections) ---------- */
.fw-root section.fw-g { position: relative; }
.fw-root section.fw-g::before { content: ""; position: absolute; top: 0; bottom: 0; left: var(--gx); right: var(--gx); border-left: 1px solid var(--line); border-right: 1px solid var(--line); pointer-events: none; z-index: 0; }
.fw-root section.fw-g > * { position: relative; z-index: 1; }
.fw-root .fw-rule { height: 1px; background: var(--line); position: relative; }
.fw-root .fw-rule::before, .fw-root .fw-rule::after { content: ""; position: absolute; top: -3px; width: 7px; height: 7px; border-radius: 50%; background: var(--bone); border: 1px solid #b9b5ac; }
.fw-root .fw-rule::before { left: calc(var(--gx) - 3px); }
.fw-root .fw-rule::after { right: calc(var(--gx) - 3px); }
.fw-root section.fw-g .fw-rule { z-index: 2; }

/* ---------- stats ---------- */
.fw-root .fw-stats { padding: 0; }
.fw-root .fw-stats .fw-wrap { padding: 0; max-width: calc(var(--max) + 0px); }
.fw-root .fw-stat-row { display: grid; grid-template-columns: repeat(4, 1fr); margin: 0 var(--gx); margin: 0; }
.fw-root .fw-stats .fw-wrap { width: auto; margin: 0 var(--gx); }
.fw-root .fw-stat { padding: 34px clamp(18px, 2.4cqi, 36px) 32px; border-right: 1px solid var(--line); }
.fw-root .fw-stat:last-child { border-right: 0; }
.fw-root .fw-stat .fw-lbl { font-size: 12px; }
.fw-root .fw-stat-n { font-size: clamp(48px, 5.4cqi, 80px); line-height: 1; letter-spacing: -0.05em; font-weight: 500; margin: 22px 0 14px; font-variant-numeric: tabular-nums; }
.fw-root .fw-stat-n small { font-size: 0.34em; letter-spacing: -0.01em; margin-left: 6px; color: var(--mute); font-weight: 500; }
.fw-root .fw-stat-t { font-size: 16px; color: var(--mute); max-width: 22ch; }

/* ---------- about ---------- */
.fw-root .fw-about-in { padding-top: clamp(56px, 6cqi, 84px); padding-bottom: clamp(52px, 5.6cqi, 80px); text-align: center; display: flex; flex-direction: column; align-items: center; }
.fw-root .fw-about-p { font-size: clamp(28px, 3.25cqi, 48px); line-height: 1.16; letter-spacing: -0.03em; font-weight: 500; max-width: 1040px; margin: 26px auto 0; }
.fw-root .fw-trust { display: grid; grid-template-columns: repeat(3, auto); gap: 18px 56px; margin-top: 40px; text-align: left; }
.fw-root .fw-trust li { display: flex; gap: 14px; align-items: flex-start; font-weight: 600; font-size: 17px; }
.fw-root .fw-trust small { display: block; font-weight: 500; font-size: 15px; color: var(--mute); margin-top: 2px; }
.fw-root .fw-trust svg { width: 28px; height: 28px; flex: none; fill: none; stroke: var(--blue); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; margin-top: 1px; }

/* ---------- section heads ---------- */
.fw-root .fw-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; padding-top: clamp(60px, 6.4cqi, 92px); padding-bottom: clamp(30px, 3.2cqi, 44px); }
.fw-root .fw-sec-head .fw-lbl { margin-bottom: 20px; }
.fw-root .fw-sec-aside { max-width: 360px; color: var(--mute); font-size: 17px; }

/* ---------- booking widget ---------- */
.fw-root .fw-book { padding-bottom: clamp(56px, 6cqi, 88px); }
.fw-root .fw-bk { display: grid; grid-template-columns: minmax(0, 1.42fr) minmax(0, 1fr); background: var(--white); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; box-shadow: 0 30px 80px -40px rgba(15,17,18,.25); }
.fw-root .fw-bk-form { position: relative; padding: clamp(22px, 2.4cqi, 34px); display: flex; flex-direction: column; gap: 20px; }
.fw-root fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.fw-root .fw-bk-legend { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 17px; letter-spacing: -0.01em; margin-bottom: 14px; padding: 0; }
.fw-root .fw-bk-legend .fw-n { font-size: 12px; font-weight: 700; color: var(--blue); letter-spacing: 0.06em; border: 1px solid color-mix(in srgb, var(--blue) 24%, #fff); border-radius: 6px; padding: 2px 6px; }
.fw-root .fw-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.fw-root .fw-tile { display: flex; align-items: center; gap: 14px; height: 68px; padding: 0 16px; border-radius: 14px; background: var(--bone); box-shadow: inset 0 0 0 1px transparent; font-weight: 600; font-size: 16px; text-align: left; transition: background-color .35s var(--ease), box-shadow .35s var(--ease), color .35s var(--ease), transform .35s var(--ease); }
.fw-root .fw-tile svg { width: 30px; height: 30px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; transition: transform .5s var(--ease); }
.fw-root .fw-tile:hover { box-shadow: inset 0 0 0 1px var(--line); background: #ecebe5; }
.fw-root .fw-tile[aria-pressed="true"] { background: #fff; box-shadow: inset 0 0 0 2px var(--blue), 0 10px 24px -14px color-mix(in srgb, var(--blue) 60%, transparent); color: var(--ink); }
.fw-root .fw-tile[aria-pressed="true"] svg { color: var(--blue); transform: scale(1.08); }
.fw-root .fw-tile-sos svg { color: var(--red); }
.fw-root .fw-tile-sos[aria-pressed="true"] { box-shadow: inset 0 0 0 2px var(--red), 0 10px 24px -14px rgba(229,72,77,.7); }
.fw-root .fw-tile-sos[aria-pressed="true"] svg { color: var(--red); }
.fw-root .fw-tile.fw-is-press { transform: scale(.97); }

.fw-root .fw-quote { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--line); border-radius: 14px; }
.fw-root .fw-q { padding: 14px 18px; border-right: 1px solid var(--line); }
.fw-root .fw-q:last-child { border-right: 0; }
.fw-root .fw-q-k { font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mute); }
.fw-root .fw-q-v { font-size: clamp(20px, 1.8cqi, 26px); font-weight: 600; letter-spacing: -0.03em; margin-top: 4px; font-variant-numeric: tabular-nums; white-space: nowrap; transition: color .4s; }
.fw-root .fw-quote.fw-is-set .fw-q-v { color: var(--ink); }
.fw-root .fw-q-v.fw-is-empty { color: #b7b4ac; }
.fw-root .fw-bk.fw-is-sos .fw-q-v { color: var(--red); }

.fw-root .fw-bk-row { display: grid; grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr); gap: 24px; }
.fw-root .fw-zipbox input, .fw-root .fw-zipcheck input {
  width: 100%; height: 52px; border-radius: 12px; border: 1px solid var(--line); background: var(--bone); padding: 0 16px;
  font-size: 20px; font-weight: 600; letter-spacing: 0.08em; font-variant-numeric: tabular-nums; outline: none;
  transition: border-color .3s, background-color .3s, box-shadow .3s;
}
.fw-root .fw-zipbox input::placeholder, .fw-root .fw-zipcheck input::placeholder { color: #8f918f; font-weight: 500; letter-spacing: 0.02em; }
.fw-root .fw-zipbox input:focus, .fw-root .fw-zipbox input.fw-is-demo-focus, .fw-root .fw-zipcheck input:focus { border-color: var(--blue); background: #fff; box-shadow: 0 0 0 4px color-mix(in srgb, var(--blue) 14%, transparent); }
.fw-root .fw-zipbox input.fw-is-ok { border-color: var(--blue); background: #fff; }
.fw-root .fw-zipbox input.fw-is-bad { border-color: var(--red); }
.fw-root .fw-zip-msg, .fw-root .fw-zc-msg { font-size: 14px; color: var(--mute); margin-top: 8px; min-height: 22px; display: flex; align-items: center; gap: 8px; }
.fw-root .fw-zip-msg.fw-ok, .fw-root .fw-zc-msg.fw-ok { color: color-mix(in srgb, var(--blue) 76%, #000); font-weight: 600; }
.fw-root .fw-zip-msg.fw-bad, .fw-root .fw-zc-msg.fw-bad { color: #b4232a; font-weight: 600; }
.fw-root .fw-ok-ic { display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--blue); flex: none; }
.fw-root .fw-ok-ic svg { width: 11px; height: 11px; fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.fw-root .fw-spin { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--line); border-top-color: var(--blue); animation: fw-spin .7s linear infinite; }
@keyframes fw-spin { to { transform: rotate(360deg); } }

.fw-root .fw-wins { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.fw-root .fw-win { min-height: 58px; border-radius: 12px; background: var(--bone); text-align: left; padding: 8px 14px; display: flex; flex-direction: column; justify-content: center; gap: 1px; transition: background-color .3s var(--ease), box-shadow .3s var(--ease), transform .3s var(--ease); }
.fw-root .fw-win span { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; }
.fw-root .fw-win small { font-size: 12px; font-weight: 600; color: var(--mute); letter-spacing: 0.01em; }
.fw-root .fw-win:first-child small { color: var(--blue); }
.fw-root .fw-win:hover { background: #ecebe5; }
.fw-root .fw-win[aria-pressed="true"] { background: var(--ink); color: #fff; }
.fw-root .fw-win[aria-pressed="true"] small { color: color-mix(in srgb, var(--blue) 38%, #fff); }
.fw-root .fw-win.fw-is-press { transform: scale(.97); }
.fw-root .fw-bk.fw-is-sos .fw-win[aria-pressed="true"] { background: var(--red); }
.fw-root .fw-bk.fw-is-sos .fw-win:first-child small { color: #c4282e; }
.fw-root .fw-bk.fw-is-sos .fw-win[aria-pressed="true"] small { color: #fff; }

.fw-root .fw-bk-foot { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.fw-root .fw-bk-go { height: 56px; padding: 0 28px; font-size: 16px; }
.fw-root .fw-bk-go.fw-is-press { transform: scale(.97); }
.fw-root .fw-bk.fw-is-sos .fw-bk-go:not(:disabled) { background: var(--red); font-size: 19px; font-weight: 700; }
.fw-root .fw-bk-go.fw-is-done { background: var(--blue); }
.fw-root .fw-bk-note { font-size: 14px; color: var(--mute); }

.fw-root .fw-cursor { position: absolute; left: 0; top: 0; width: 26px; height: 26px; pointer-events: none; z-index: 5; opacity: 0; transition: opacity .4s; }
.fw-root .fw-cursor svg { width: 26px; height: 26px; fill: var(--ink); stroke: #fff; stroke-width: 1.5; stroke-linejoin: round; filter: drop-shadow(0 4px 6px rgba(0,0,0,.25)); }
.fw-root .fw-cursor.fw-is-on { opacity: 1; }
.fw-root .fw-cursor::after { content: ""; position: absolute; left: -12px; top: -12px; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--blue); opacity: 0; transform: scale(.4); }
.fw-root .fw-cursor.fw-is-click::after { animation: fw-click .55s ease-out; }
@keyframes fw-click { 0% { opacity: .9; transform: scale(.3); } 100% { opacity: 0; transform: scale(1.4); } }

/* tracker */
.fw-root .fw-track { background: var(--ink); color: #fff; display: flex; flex-direction: column; padding: clamp(20px, 2.4cqi, 30px); gap: 16px; }
.fw-root .fw-tr-top { display: flex; justify-content: space-between; align-items: center; }
.fw-root .fw-tr-lbl { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #a5a9ad; }
.fw-root .fw-tr-pill { font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 999px; background: #1f2326; color: #b9bdc1; transition: background-color .4s, color .4s; }
.fw-root .fw-track[data-state="live"] .fw-tr-pill { background: var(--blue); color: #fff; }
.fw-root .fw-track[data-state="done"] .fw-tr-pill { background: #fff; color: var(--ink); }
.fw-root .fw-tr-map { position: relative; flex: 1; min-height: 240px; border-radius: 14px; overflow: hidden; background: #15181a; }
.fw-root .fw-tr-map svg { width: 100%; height: 100%; position: absolute; inset: 0; }
.fw-root .fw-tr-blk { fill: #1d2124; }
.fw-root .fw-tr-street { stroke: #2d3236; stroke-width: 10; fill: none; }
.fw-root .fw-tr-ave { stroke: #2d3236; stroke-width: 14; fill: none; }
.fw-root .fw-tr-name { fill: #8a9095; font-size: 12px; font-weight: 600; letter-spacing: 0.04em; font-family: "Manrope", sans-serif; }
.fw-root .fw-tr-route-bg { fill: none; stroke: #3a4046; stroke-width: 5; stroke-dasharray: 2 9; stroke-linecap: round; }
.fw-root .fw-tr-route { fill: none; stroke: var(--blue); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 8px color-mix(in srgb, var(--blue) 70%, transparent)); }
.fw-root .fw-tr-home circle { fill: #fff; }
.fw-root .fw-tr-home path { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.fw-root .fw-tr-van-dot { fill: var(--blue); stroke: #fff; stroke-width: 3; }
.fw-root .fw-tr-van-ring { fill: color-mix(in srgb, var(--blue) 25%, transparent); transform-origin: 0 0; animation: fw-vring 1.6s ease-out infinite; }
.fw-root .fw-track[data-state="idle"] .fw-tr-van { opacity: .35; }
.fw-root .fw-track[data-state="idle"] .fw-tr-van-ring { animation: none; opacity: 0; }
@keyframes fw-vring { 0% { transform: scale(.5); opacity: 1; } 100% { transform: scale(1.7); opacity: 0; } }
.fw-root .fw-tr-status { font-size: clamp(20px, 1.9cqi, 27px); line-height: 1.2; font-weight: 600; letter-spacing: -0.025em; min-height: 2.4em; }
.fw-root .fw-track[data-state="idle"] .fw-tr-status { color: #a8adb1; font-size: 18px; font-weight: 500; letter-spacing: -0.01em; }
.fw-root .fw-tr-tech { display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid #2a2e31; }
.fw-root .fw-tr-av { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: #2a2e31; font-weight: 700; font-size: 15px; flex: none; }
.fw-root .fw-tr-tech p { display: flex; flex-direction: column; font-size: 16px; line-height: 1.3; }
.fw-root .fw-tr-tech p span { font-size: 14px; color: #a5a9ad; }
.fw-root .fw-tr-eta { margin-left: auto; align-items: flex-end; flex-direction: row !important; align-items: baseline !important; gap: 4px; }
.fw-root .fw-tr-eta b { font-size: 40px; font-weight: 600; letter-spacing: -0.05em; font-variant-numeric: tabular-nums; line-height: 1; }
.fw-root .fw-tr-eta span { font-size: 14px; color: #a5a9ad !important; }

/* ---------- services ---------- */
.fw-root .fw-services { padding-bottom: 0; }
.fw-root .fw-svc { border-top: 1px solid var(--line); }
.fw-root .fw-svc-in { display: grid; grid-template-columns: 1fr 1fr; padding: 0; align-items: stretch; }
.fw-root .fw-services .fw-svc-in { max-width: none; margin: 0; width: auto; margin-left: var(--gx); margin-right: var(--gx); }
.fw-root .fw-svc-ph { margin: 12px; border-radius: 14px; min-height: 320px; }
.fw-root .fw-svc-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(10,11,12,.35), rgba(10,11,12,0) 40%); pointer-events: none; }
.fw-root .fw-chips { position: absolute; left: 18px; bottom: 18px; z-index: 2; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.fw-root .fw-chips li { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 14px 0 8px; border-radius: 999px; background: rgba(20,22,24,.55); color: #fff; font-size: 14px; font-weight: 600; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
.fw-root .fw-chips li::before { content: ""; width: 20px; height: 20px; border-radius: 50%; background: var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.4l3 3 6-6.4' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat; flex: none; }
.fw-root .fw-svc-tx { padding: clamp(24px, 2.8cqi, 40px) clamp(28px, 4cqi, 64px); display: flex; flex-direction: column; justify-content: center; border-left: 1px solid var(--line); }
.fw-root .fw-svc-rev .fw-svc-ph { order: 2; }
.fw-root .fw-svc-rev .fw-svc-tx { order: 1; border-left: 0; border-right: 1px solid var(--line); }
.fw-root .fw-svc-n { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); }
.fw-root .fw-svc h3 { font-size: clamp(30px, 2.9cqi, 42px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 500; margin: 10px 0 10px; max-width: 18ch; }
.fw-root .fw-svc-p { color: var(--mute); max-width: 44ch; }
.fw-root .fw-prices { margin: 16px 0 18px; max-width: 460px; }
.fw-root .fw-prices li { display: flex; justify-content: space-between; gap: 16px; padding: 7px 0; border-top: 1px solid var(--line); font-size: 16px; }
.fw-root .fw-prices li:last-child { border-bottom: 1px solid var(--line); }
.fw-root .fw-prices b { font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fw-root .fw-link { font-weight: 700; display: inline-flex; gap: 8px; align-items: center; align-self: flex-start; border-bottom: 2px solid var(--ink); padding-bottom: 3px; }
.fw-root .fw-link span { transition: transform .35s var(--ease); }
.fw-root .fw-link:hover span { transform: translateX(4px); }

/* ---------- promise: inline photo headline ---------- */
.fw-root .fw-promise-in { text-align: center; padding-top: clamp(56px, 6cqi, 84px); padding-bottom: clamp(56px, 6cqi, 80px); }
.fw-root .fw-promise-h { font-size: clamp(46px, 8.4cqi, 126px); line-height: 1.0; letter-spacing: -0.055em; font-weight: 500; }
.fw-root .fw-pl { display: inline-block; }
.fw-root .fw-pill { display: inline-block; width: 2.05em; height: 0.8em; border-radius: 999px; overflow: hidden; vertical-align: -0.02em; margin: 0 0 0 0.02em; position: relative; }
.fw-root .fw-pill img { width: 100%; height: 100%; object-position: 50% 36%; }
.fw-root .fw-promise-p { font-size: clamp(17px, 1.5cqi, 21px); color: var(--mute); margin-top: 22px; }

/* ---------- pinned: how a visit works ---------- */
.fw-root .fw-visit { position: relative; height: calc(var(--design-h, 100svh) * 1.48); background: var(--ink); color: #fff; }
.fw-root .fw-visit-stick { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); overflow: hidden; display: flex; align-items: center; }
.fw-root .fw-visit-in { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; gap: clamp(36px, calc(var(--design-h, 100svh) * 0.07), 72px) 64px; padding-top: 60px; }
.fw-root .fw-visit-head .fw-lbl { margin-bottom: 20px; }
.fw-root .fw-visit-h { font-size: clamp(34px, 4.2cqi, 60px); line-height: 1.04; letter-spacing: -0.035em; font-weight: 500; max-width: 13ch; }
.fw-root .fw-visit-now { display: flex; gap: 28px; align-items: flex-start; align-self: end; }
.fw-root .fw-vn-num { font-size: clamp(72px, 9cqi, 136px); line-height: .8; font-weight: 300; letter-spacing: -0.06em; color: var(--blue); font-variant-numeric: tabular-nums; }
.fw-root .fw-vn-body { padding-top: 4px; }
.fw-root .fw-vn-title { font-size: clamp(30px, 3cqi, 44px); font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
.fw-root .fw-vn-text { font-size: 18px; color: #b8bcc0; margin-top: 14px; max-width: 34ch; }
.fw-root .fw-visit-now.fw-is-swap .fw-vn-num, .fw-root .fw-visit-now.fw-is-swap .fw-vn-body { opacity: 0; transform: translateY(14px); }
.fw-root .fw-vn-num, .fw-root .fw-vn-body { transition: opacity .45s var(--ease), transform .6s var(--ease); }
.fw-root .fw-pipe { grid-column: 1 / -1; position: relative; display: grid; grid-template-columns: repeat(5, 1fr); padding-top: 0; }
.fw-root .fw-pipe-track { position: absolute; left: 10%; right: 10%; top: 22px; height: 10px; border-radius: 99px; background: #23272a; box-shadow: inset 0 1px 2px rgba(0,0,0,.6); overflow: hidden; }
.fw-root .fw-pipe-fill { position: absolute; inset: 0; transform-origin: 0 50%; transform: scaleX(0); border-radius: 99px;
  background: repeating-linear-gradient(110deg, var(--blue) 0 18px, color-mix(in srgb, var(--blue) 80%, #fff) 18px 30px); background-size: 200% 100%; animation: fw-flow 1.4s linear infinite; }
@keyframes fw-flow { from { background-position: 0 0; } to { background-position: -64px 0; } }
.fw-root .fw-node { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; }
.fw-root .fw-node .fw-dot { width: 54px; height: 54px; border-radius: 50%; background: var(--ink); border: 2px solid #3a3f43; display: grid; place-items: center; margin-bottom: 14px; transition: background-color .5s var(--ease), border-color .5s var(--ease), box-shadow .6s var(--ease), transform .6s var(--ease); }
.fw-root .fw-node .fw-dot svg { width: 22px; height: 22px; fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transform: scale(.5); transition: opacity .4s, transform .5s var(--ease); }
.fw-root .fw-node b { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; color: #7d8286; transition: color .5s; }
.fw-root .fw-node small { font-size: 14px; color: #6f7478; transition: color .5s; }
.fw-root .fw-node.fw-is-on .fw-dot { background: var(--blue); border-color: var(--blue); box-shadow: 0 0 0 8px color-mix(in srgb, var(--blue) 16%, transparent); }
.fw-root .fw-node.fw-is-on .fw-dot svg { opacity: 1; transform: scale(1); }
.fw-root .fw-node.fw-is-on b { color: #fff; }
.fw-root .fw-node.fw-is-on small { color: #a9aeb2; }
.fw-root .fw-node.fw-is-cur .fw-dot { transform: scale(1.12); box-shadow: 0 0 0 12px color-mix(in srgb, var(--blue) 20%, transparent), 0 0 40px color-mix(in srgb, var(--blue) 50%, transparent); }

/* ---------- service area ---------- */
.fw-root .fw-area-in { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(32px, 4cqi, 64px); padding-top: clamp(56px, 5.4cqi, 76px); padding-bottom: clamp(56px, 5.4cqi, 76px); align-items: center; }
.fw-root .fw-area-tx .fw-lbl { margin-bottom: 20px; }
.fw-root .fw-area-tx .fw-h2 { max-width: 13ch; }
.fw-root .fw-area-p { color: var(--mute); margin-top: 22px; max-width: 40ch; }
.fw-root .fw-zipcheck { margin-top: 30px; max-width: 460px; }
.fw-root .fw-zipcheck label { display: block; font-size: 13px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--mute); margin-bottom: 10px; }
.fw-root .fw-zc-row { display: flex; gap: 10px; }
.fw-root .fw-zc-row input { flex: 1; min-width: 0; background: #fff; }
.fw-root .fw-zc-row .fw-btn { height: 52px; flex: none; }
.fw-root .fw-area-map { position: relative; background: #fff; border: 1px solid var(--line); border-radius: 22px; padding: 18px; }
.fw-root .fw-area-map svg { width: 100%; height: auto; }
.fw-root .fw-zone { fill: #eeede8; stroke: #fff; stroke-width: 3; stroke-linejoin: round; transition: fill .6s var(--ease); }
.fw-root .fw-zone.fw-core { fill: #e3e2dc; }
.fw-root .fw-zone.fw-is-lit { fill: color-mix(in srgb, var(--blue) 18%, #fff); }
.fw-root .fw-zone.fw-core.fw-is-lit { fill: color-mix(in srgb, var(--blue) 27%, #fff); }
.fw-root .fw-zone.fw-is-hot { fill: var(--blue) !important; }
.fw-root .fw-zl { font-size: 13px; font-weight: 600; fill: #4f5256; text-anchor: middle; font-family: "Manrope", sans-serif; letter-spacing: -0.01em; transition: fill .4s; pointer-events: none; }
.fw-root .fw-zl.fw-is-hot { fill: #fff; }
.fw-root .fw-m-river { fill: none; stroke: #8fb0ff; stroke-width: 6; stroke-linecap: round; opacity: .9; }
.fw-root .fw-m-hwy { fill: none; stroke: #b9b5ac; stroke-width: 2; stroke-dasharray: 8 6; }
.fw-root .fw-m-yard circle { fill: var(--ink); }
.fw-root .fw-m-yard .fw-m-yard-c { fill: #fff; }
.fw-root .fw-map-key { display: flex; flex-wrap: wrap; gap: 8px 22px; padding: 14px 6px 4px; font-size: 14px; color: var(--mute); font-weight: 500; }
.fw-root .fw-map-key span { display: inline-flex; align-items: center; gap: 8px; }
.fw-root .fw-map-key i { width: 14px; height: 14px; border-radius: 4px; display: inline-block; }
.fw-root .fw-k-core { background: color-mix(in srgb, var(--blue) 27%, #fff); } .fw-root .fw-k-out { background: color-mix(in srgb, var(--blue) 18%, #fff); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--blue) 27%, #fff); } .fw-root .fw-k-yard { background: var(--ink); border-radius: 50% !important; }
.fw-root .fw-map-tip { position: absolute; left: 50%; top: 40px; background: var(--ink); color: #fff; padding: 9px 14px; border-radius: 12px; font-size: 14px; font-weight: 600; white-space: nowrap; text-align: center; opacity: 0; transform: translate(-50%, calc(-100% + 6px)); transition: opacity .4s var(--ease), transform .5s var(--ease), left .6s var(--ease), top .6s var(--ease); pointer-events: none; box-shadow: 0 10px 30px -12px rgba(15,17,18,.5); }
.fw-root .fw-map-tip::after { content: ""; position: absolute; left: 50%; bottom: -5px; width: 10px; height: 10px; background: var(--ink); transform: translateX(-50%) rotate(45deg); }
.fw-root .fw-map-tip.fw-is-on { opacity: 1; transform: translate(-50%, -100%); }
.fw-root .fw-map-tip small { display: block; font-weight: 500; color: #b8bcc0; font-size: 13px; }

/* ---------- reviews ---------- */
.fw-root .fw-reviews { padding-bottom: clamp(52px, 5.4cqi, 76px); overflow: hidden; }
.fw-root .fw-rev-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; padding-top: clamp(56px, 5.6cqi, 80px); padding-bottom: 32px; }
.fw-root .fw-rev-head .fw-lbl { margin-bottom: 20px; }
.fw-root .fw-rev-score { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; font-size: 15px; color: var(--mute); font-weight: 500; }
.fw-root .fw-rev-score .fw-stars { color: var(--ink); font-size: 26px; }
.fw-root .fw-marq { overflow: hidden; }
.fw-root .fw-marq-row { gap: 16px; padding: 0 8px; }
.fw-root .fw-rc { flex: none; width: clamp(300px, 27cqi, 390px); background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 22px 24px 18px; margin-right: 16px; display: flex; flex-direction: column; gap: 14px; }
.fw-root .fw-marq-row { gap: 0; }
.fw-root .fw-rc-s { color: var(--blue); letter-spacing: 0.12em; font-size: 16px; }
.fw-root .fw-rc-q { font-size: 18px; line-height: 1.45; letter-spacing: -0.01em; flex: 1; }
.fw-root .fw-rc-who { font-size: 14px; color: var(--mute); border-top: 1px solid var(--line); padding-top: 14px; }
.fw-root .fw-rc-who b { color: var(--ink); margin-right: 6px; }

/* ---------- footer + emergency ---------- */
.fw-root .fw-foot { background: var(--ink); color: #fff; padding-top: clamp(40px, 4.4cqi, 64px); overflow: hidden; }
.fw-root .fw-sos { position: relative; display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; align-items: center; padding: clamp(28px, 3.4cqi, 48px) clamp(28px, 4cqi, 56px); border-radius: 24px; background: #17191b; box-shadow: inset 0 0 0 1px #2a2d30; overflow: hidden; }
.fw-root .fw-sos-rings { position: absolute; right: 18%; top: 50%; width: 0; height: 0; }
.fw-root .fw-sos-rings i { position: absolute; left: -160px; top: -160px; width: 320px; height: 320px; border-radius: 50%; border: 1.5px solid rgba(229,72,77,.55); animation: fw-ring 3.6s cubic-bezier(.2,.6,.3,1) infinite; opacity: 0; }
.fw-root .fw-sos-rings i:nth-child(2) { animation-delay: 1.2s; }
.fw-root .fw-sos-rings i:nth-child(3) { animation-delay: 2.4s; }
@keyframes fw-ring { 0% { transform: scale(.25); opacity: .9; } 100% { transform: scale(2.2); opacity: 0; } }
.fw-root .fw-sos-tx, .fw-root .fw-sos-cta { position: relative; }
.fw-root .fw-sos-tag { display: inline-flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #ff8d90; }
.fw-root .fw-sos-tag .fw-rdot { width: 10px; height: 10px; }
.fw-root .fw-sos-h { font-size: clamp(36px, 4.4cqi, 62px); line-height: 1.02; letter-spacing: -0.04em; font-weight: 500; margin: 16px 0 14px; }
.fw-root .fw-sos-p { color: #b8bcc0; max-width: 48ch; font-size: 17px; }
.fw-root .fw-sos-cta { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
.fw-root .fw-sos-phone { font-size: clamp(36px, 4.4cqi, 64px); font-weight: 600; letter-spacing: -0.045em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fw-root .fw-foot-cols { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 32px; padding: 40px 0 28px; border-bottom: 1px solid #2a2d30; }
.fw-root .fw-foot-cols h3 { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8c9195; margin-bottom: 12px; }
.fw-root .fw-foot-cols p { color: #d2d5d8; font-size: 16px; }
.fw-root .fw-foot-cols a:hover { color: #fff; text-decoration: underline; }
.fw-root .fw-logo-foot { color: #fff; }
.fw-root .fw-foot-p { margin-top: 14px; color: #a5a9ad !important; max-width: 28ch; }
.fw-root .fw-foot-word { font-size: clamp(80px, 13cqi, 190px); font-weight: 600; letter-spacing: -0.07em; line-height: .9; color: #24272a; margin: 28px 0 -0.02em -0.05em; white-space: nowrap; user-select: none; }
.fw-root .fw-foot-legal { font-size: 13px; color: #8c9195; padding: 18px 0 24px; position: relative; }

/* ---------- responsive ---------- */
@container (max-width: 1100px) {
  .fw-root .fw-nav-links { display: none; }
  .fw-root .fw-hero-in { grid-template-columns: 1fr; grid-template-rows: 1fr auto auto auto; }
  .fw-root .fw-hero-side { grid-column: 1; grid-row: 3; max-width: 520px; padding-top: 8px; }
  .fw-root .fw-rating { grid-row: 4; }
  .fw-root .fw-bk { grid-template-columns: 1fr; }
  .fw-root .fw-track { min-height: 520px; }
  .fw-root .fw-area-in { grid-template-columns: 1fr; }
  .fw-root .fw-visit-in { grid-template-columns: 1fr; }
  .fw-root .fw-visit-now { align-self: start; }
}
@container (max-width: 760px) {
  .fw-root .fw-scroll { font-size: 16px; }
  .fw-root .fw-nav-in { height: 60px; gap: 12px; }
  .fw-root .fw-nav-phone { display: none; }
  .fw-root .fw-hero { min-height: 700px; }
  .fw-root .fw-hero-media img { object-position: 70% 40%; }
  .fw-root .fw-hero-shade { background: linear-gradient(0deg, rgba(10,11,12,.9) 0%, rgba(10,11,12,.55) 50%, rgba(10,11,12,.25) 100%); }
  .fw-root .fw-eyebrow { letter-spacing: 0.2em; font-size: 12px; }
  .fw-root .fw-hero-p { font-size: 16px; margin: 14px 0 18px; }
  .fw-root .fw-rating { margin-top: 20px; padding-top: 16px; font-size: 14px; flex-wrap: wrap; gap: 8px 10px; }
  .fw-root .fw-stat-row { grid-template-columns: 1fr 1fr; }
  .fw-root .fw-stat { padding: 24px 16px; }
  .fw-root .fw-stat:nth-child(2) { border-right: 0; }
  .fw-root .fw-stat:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
  .fw-root .fw-stat-n { margin: 14px 0 10px; }
  .fw-root .fw-stat-t { font-size: 15px; }
  .fw-root .fw-trust { grid-template-columns: 1fr; margin-top: 40px; }
  .fw-root .fw-sec-head { flex-direction: column; align-items: flex-start; gap: 18px; }
  .fw-root .fw-tiles { grid-template-columns: 1fr 1fr; }
  .fw-root .fw-tile { height: 60px; padding: 0 12px; gap: 10px; font-size: 15px; }
  .fw-root .fw-tile svg { width: 26px; height: 26px; }
  .fw-root .fw-quote { grid-template-columns: 1fr; }
  .fw-root .fw-q { border-right: 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: baseline; padding: 12px 16px; }
  .fw-root .fw-q:last-child { border-bottom: 0; }
  .fw-root .fw-q-v { font-size: 19px; margin: 0; }
  .fw-root .fw-bk-row { grid-template-columns: 1fr; }
  .fw-root .fw-bk-go { width: 100%; }
  .fw-root .fw-track { min-height: 500px; }
  .fw-root .fw-svc-in { grid-template-columns: 1fr; }
  .fw-root .fw-svc-rev .fw-svc-ph { order: 0; }
  .fw-root .fw-svc-tx, .fw-root .fw-svc-rev .fw-svc-tx { border: 0; border-top: 1px solid var(--line); padding: 28px 20px 40px; }
  .fw-root .fw-svc-ph { height: 340px; margin: 10px; }
  .fw-root .fw-pill { width: 1.7em; }
  .fw-root .fw-visit { height: calc(var(--design-h, 100svh) * 2.3); }
  .fw-root .fw-visit-in { gap: 32px; padding-top: 40px; }
  .fw-root .fw-visit-now { gap: 18px; }
  .fw-root .fw-vn-text { font-size: 16px; }
  .fw-root .fw-pipe-track { top: 17px; }
  .fw-root .fw-node .fw-dot { width: 42px; height: 42px; margin-bottom: 10px; }
  .fw-root .fw-node .fw-dot svg { width: 18px; height: 18px; }
  .fw-root .fw-node b { font-size: 13px; }
  .fw-root .fw-node small { display: none; }
  .fw-root .fw-rev-head { flex-direction: column; align-items: flex-start; }
  .fw-root .fw-rev-score { align-items: flex-start; }
  .fw-root .fw-rc { width: 300px; padding: 22px; }
  .fw-root .fw-rc-q { font-size: 17px; }
  .fw-root .fw-sos { grid-template-columns: 1fr; padding: 28px 22px; }
  .fw-root .fw-sos-rings { right: 20%; top: 78%; }
  .fw-root .fw-sos-phone { font-size: 38px; }
  .fw-root .fw-btn-red { width: 100%; }
  .fw-root .fw-foot-cols { grid-template-columns: 1fr 1fr; padding-top: 48px; }
  .fw-root .fw-foot-cols > div:first-child { grid-column: 1 / -1; }
  .fw-root .fw-zc-row { flex-direction: column; }
  .fw-root .fw-zc-row input { flex: none; }
  .fw-root .fw-zl { display: none; }
  .fw-root .fw-stat .fw-lbl { letter-spacing: 0.06em; }
  .fw-root .fw-tr-eta { white-space: nowrap; }
  .fw-root .fw-foot-cols { grid-template-columns: 1fr 1.3fr; gap: 28px 20px; }
  .fw-root .fw-foot-cols > div:last-child { grid-column: 1 / -1; }
}
@container (max-width: 420px) {
  .fw-root .fw-btn-nav { padding: 0 12px; font-size: 13px; }
  .fw-root .fw-hero-btns .fw-btn { flex: 1; padding: 0 16px; }
}

.fw-root .fw-svc-ph > img[data-px] { position: absolute; left: 0; top: -9%; width: 100%; height: 118%; margin: 0; }
.fw-root .fw-bk.fw-is-sos .fw-tr-route { stroke: var(--red); filter: drop-shadow(0 0 8px rgba(229,72,77,.7)); }
.fw-root .fw-bk.fw-is-sos .fw-tr-van-dot { fill: var(--red); }
.fw-root .fw-bk.fw-is-sos .fw-tr-van-ring { fill: rgba(229,72,77,.3); }
.fw-root .fw-bk.fw-is-sos .fw-track[data-state="live"] .fw-tr-pill { background: var(--red); }

.fw-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.fw-root>.fw-frame{position:absolute;inset:0;overflow:hidden}
.fw-root>.fw-frame>.fw-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.fw-root>.fw-frame>.fw-scroll::-webkit-scrollbar{display:none}
.fw-root.fw-flow{height:auto;overflow:visible}
.fw-root.fw-flow>.fw-frame{position:relative;inset:auto;overflow:visible}
.fw-root.fw-flow>.fw-frame>.fw-scroll{position:static;overflow:visible}
.fw-root.fw-flow .fw-ov{position:fixed}`;
