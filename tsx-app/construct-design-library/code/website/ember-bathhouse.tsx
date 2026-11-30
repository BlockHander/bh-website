"use client";
// Construct Design · ember-bathhouse. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ember-bathhouse

/**
 * EMBER BATHHOUSE · website (an industry template: the whole page, scrolling in its own box)
 *
 * A one-page site for Ember, a wood-fired sauna, hammam and massage house in Vesterbro, Copenhagen, for a spa,
 * bathhouse or wellness studio whose guests book a slot online and want to know what the visit feels like before
 * they come. Oxblood, ember and smoke grounds with cream and sand sections between them, one warm amber accent.
 *
 * In order: a full-screen steaming sauna hero (the photo settles out of the dark, EMBER rises letter by letter,
 * a pill bar of quick links, the hours and the address in the corners); "Heat, water, stillness." beside three
 * tall photo panels; the booking widget, "Build your ritual." (ritual, guests, day, time with open / few left /
 * full dots, add-ons, a live summary and a total that counts to its new value, then a reserved panel that wipes
 * open from the button with a booking code); the guest journey, pinned while five steps light along a glowing
 * line and the photo changes; "La carte", seven treatments as circles that turn every 2.6 s; what's included,
 * four photo cards whose buttons pick that ritual in the widget; a gift card that tilts in 3D and changes with
 * the amount; hours, address and a drawn map; a footer with a full-width EMBER.
 *
 * The widget demos itself the first time it is on screen: a soft round cursor picks Sauna circuit, adds a
 * second guest, Saturday 5, 18:30 and a tea ceremony, presses Reserve, and the reserved panel opens with
 * EMB-SC05-1830. The first touch inside the widget stops the demo for good. With tour on, the page glides
 * from section to section inside its own frame and pauses for 8 s when you scroll.
 *
 * One file, React only. Typefaces from Google Fonts (loaded in the CSS): Italiana (the wordmark and big caps),
 * Cormorant Garamond (headlines and the voice), Jost (body, labels and buttons).
 *
 *   <EmberBathhouse />
 *   <EmberBathhouse flow tour={false} autoplay={false} accent="#c2786a" />
 *
 * Props
 *   accent    the page's accent colour                          "#c98b52"
 *   images    where its pictures live                           "/design/websites/ember-bathhouse/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: every choice in the widget is a real button (radios for ritual, day, time and gift amount, toggles for
 * the add-ons), the carousel has previous and next buttons, and in-page links glide the page's own scroller.
 * Reduced motion: the hero, every reveal and the counter are shown finished, the steam, the gift card and the
 * carousel stand still, and the widget waits for a real visitor.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type EmberBathhouseProps = {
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
    if (el.classList.contains("eb-is-split")) return;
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
            word.className = "eb-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "eb-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "eb-kwi";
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
    el.classList.add("eb-is-split");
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
    for (const h of headers) h.classList.toggle("eb-is-scrolled", env.sy() > 40);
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
  const fmt = (n?: any) => n.toLocaleString("en-US") + " kr";

  /* ---------------------------------------------------------------- hero intro (on the Kit clock, so it plays from frame one) */
  const reduce = env.mq("(prefers-reduced-motion: reduce)").matches;
  const rise = (dist?: any) => (el?: any, e?: any, p?: any) => { el.style.opacity = Kit.clamp(p * 1.6); el.style.transform = p >= 1 ? "" : `translate3d(0, ${((1 - e) * dist).toFixed(2)}px, 0)`; };
  const intro: any[] = [
    { el: $(".eb-hero-media"), d: 0, dur: 2400, f: (el?: any, e?: any, p?: any) => { el.style.transform = `scale(${(1.22 - 0.22 * e).toFixed(4)})`; el.style.filter = p >= 1 ? "none" : `brightness(${(0.25 + 0.75 * e).toFixed(3)}) blur(${((1 - e) * 6).toFixed(2)}px)`; } },
    { el: $(".eb-nav"), d: 700, dur: 1100, f: rise(-16) },
    ...$$(".eb-hin").map((el?: any) => ({ el, d: parseFloat(el.style.getPropertyValue("--d")) * 1000, dur: 1100, f: rise(22) })),
  ];
  let introDone = false;
  Kit.loop((t?: any) => {
    if (introDone) return;
    let all = true;
    for (const it of intro) {
      if (it.done) continue;
      const p = reduce ? 1 : Kit.clamp((t - it.d) / it.dur);
      it.f(it.el, Kit.ease.quint(p), p);
      if (p >= 1) it.done = true; else all = false;
    }
    introDone = all;
  });

  /* ---------------------------------------------------------------- booking */
  const RITUALS = [
    { name: "Sauna circuit", price: 345, code: "SC", len: "90 min" },
    { name: "Hammam & scrub", price: 520, code: "HS", len: "75 min" },
    { name: "Massage", price: 790, code: "MA", len: "60 min" },
    { name: "The full ember", price: 1450, code: "FE", len: "3 hours" },
  ];
  const ADDONS = [{ name: "Oil upgrade", price: 140 }, { name: "Tea ceremony", price: 95 }, { name: "Robe to keep", price: 480 }];
  const DAYS = [["Thu", 3], ["Fri", 4], ["Sat", 5], ["Sun", 6], ["Mon", 7], ["Tue", 8], ["Wed", 9]];
  const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "18:30", "20:00"];
  // o = open, f = few left, x = full, per day
  const AVAIL = ["ooxfoofo", "ofoxofxf", "xfxoofof", "fxooxoof", "oooofooo", "ooxooofo", "ofoofxoo"];

  const bk = $("#eb-bk");
  const state: any = { rit: -1, guests: 1, day: -1, time: -1, add: new Set() };
  let shownTotal = 0, totalTween = 0;

  const daysEl = $(".eb-days", bk), slotsEl = $(".eb-slots", bk);
  DAYS.forEach(([d, n]: any = {}, i?: any) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "eb-day"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.dataset.day = i; b.setAttribute("aria-label", `${d} ${n} December`);
    b.innerHTML = `<small>${d}</small><b>${n}</b>`;
    daysEl.appendChild(b);
  });
  TIMES.forEach((t?: any, i?: any) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "eb-slot"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.dataset.time = i;
    b.innerHTML = `<i class="eb-dot"></i>${t}`;
    slotsEl.appendChild(b);
  });

  function paintSlots() {
    const av = AVAIL[state.day < 0 ? 0 : state.day];
    $$(".eb-slot", slotsEl).forEach((b?: any, i?: any) => {
      const s = av[i];
      b.disabled = s === "x";
      b.querySelector(".eb-dot").className = "eb-dot" + (s === "f" ? " eb-dot-few" : s === "x" ? " eb-dot-full" : "");
      b.setAttribute("aria-label", `${TIMES[i]}, ${s === "x" ? "full" : s === "f" ? "few places left" : "open"}`);
      b.setAttribute("aria-checked", String(i === state.time));
    });
  }

  function total() {
    if (state.rit < 0) return 0;
    let per = RITUALS[state.rit].price;
    state.add.forEach((a?: any) => (per += ADDONS[a].price));
    return per * state.guests;
  }

  function render() {
    $$(".eb-rit", bk).forEach((b?: any, i?: any) => b.setAttribute("aria-checked", String(i === state.rit)));
    $$(".eb-day", bk).forEach((b?: any, i?: any) => b.setAttribute("aria-checked", String(i === state.day)));
    $$(".eb-addon", bk).forEach((b?: any, i?: any) => b.setAttribute("aria-pressed", String(state.add.has(i))));
    $("#eb-guests").textContent = state.guests;
    $('[data-g="-1"]', bk).disabled = state.guests <= 1;
    $('[data-g="1"]', bk).disabled = state.guests >= 4;
    paintSlots();
    const parts: any = [];
    if (state.rit >= 0) parts.push(RITUALS[state.rit].name);
    parts.push(state.guests === 1 ? "1 guest" : `${state.guests} guests`);
    if (state.day >= 0) parts.push(`${DAYS[state.day][0]} ${DAYS[state.day][1]} Dec`);
    if (state.time >= 0) parts.push(TIMES[state.time]);
    $("#eb-bk-sum").textContent = state.rit < 0 ? "Choose a ritual to begin" : parts.join(" · ");
    $("#eb-bk-hint").textContent = "";
    animateTotal(total());
  }

  function animateTotal(to?: any) {
    const from = shownTotal, id = ++totalTween, el = $("#eb-bk-total");
    if (from === to) { el.textContent = fmt(to); return; }
    Kit.tween(700, (p?: any) => {
      if (id !== totalTween) return;
      shownTotal = Math.round(from + (to - from) * p);
      el.textContent = fmt(shownTotal);
    }, Kit.ease.expo);
  }

  bk.addEventListener("click", (e?: any) => {
    const t = e.target.closest("button");
    if (!t || !bk.contains(t)) return;
    if (t.dataset.rit) state.rit = Number(t.dataset.rit);
    else if (t.dataset.g) state.guests = Math.min(4, Math.max(1, state.guests + Number(t.dataset.g)));
    else if (t.dataset.day) { state.day = Number(t.dataset.day); if (state.time >= 0 && AVAIL[state.day][state.time] === "x") state.time = -1; }
    else if (t.dataset.time) state.time = Number(t.dataset.time);
    else if (t.dataset.add) { const a = Number(t.dataset.add); state.add.has(a) ? state.add.delete(a) : state.add.add(a); }
    else if (t.id === "eb-bk-go") return reserve(t);
    else if (t.id === "eb-bk-again") return reset();
    else return;
    render();
  });

  function reserve(btn?: any) {
    const missing = state.rit < 0 ? "a ritual" : state.day < 0 ? "a day" : state.time < 0 ? "a time" : null;
    if (missing) { $("#eb-bk-hint").textContent = `Choose ${missing} to continue.`; return; }
    const r = RITUALS[state.rit], d = DAYS[state.day];
    $("#eb-bk-code").textContent = `EMB-${r.code}${String(d[1]).padStart(2, "0")}-${TIMES[state.time].replace(":", "")}`;
    const lines = [
      ["Ritual", `${r.name}, ${r.len}`],
      ["When", `${d[0]} ${d[1]} December, ${TIMES[state.time]}`],
      ["Guests", String(state.guests)],
    ];
    if (state.add.size) lines.push(["Add-ons", [...state.add].sort().map((a?: any) => ADDONS[a].name).join(", ")]);
    lines.push(["Total, paid at the house", fmt(total())]);
    $("#eb-bk-lines").innerHTML = lines.map(([k, v]: any = {}) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    const done = $("#eb-bk-done");
    const br = env.rect(bk), b = env.rect(btn);
    done.style.setProperty("--cx", `${((b.left + b.width / 2 - br.left) / br.width) * 100}%`);
    done.style.setProperty("--cy", `${((b.top + b.height / 2 - br.top) / br.height) * 100}%`);
    done.hidden = false;
    done.classList.remove("eb-opening"); void done.offsetWidth; done.classList.add("eb-opening");
    $$(".eb-bk-done-in > *", done).forEach((el?: any, i?: any) => { el.classList.remove("eb-anim"); void el.offsetWidth; el.style.animationDelay = `${0.35 + i * 0.08}s`; el.classList.add("eb-anim"); });
    if (userTook) $("#eb-bk-again").focus({ preventScroll: true });
  }

  function reset() {
    $("#eb-bk-done").hidden = true;
    state.rit = -1; state.guests = 1; state.day = -1; state.time = -1; state.add.clear();
    render();
  }
  render();

  /* self-demo: a soft cursor books Saturday 18:30 for two */
  const ghost = $(".eb-ghost", bk);
  let userTook = false, demoRan = false;
  bk.addEventListener("pointerdown", (e?: any) => { if (e.isTrusted) { userTook = true; ghost.style.opacity = 0; } });
  bk.addEventListener("keydown", (e?: any) => { if (e.isTrusted) { userTook = true; ghost.style.opacity = 0; } });
  // The demo is a timeline read every frame (not a promise chain), so it plays at the same pace however the clock is driven.
  const gpos: any = { x: 0, y: 0 };
  const paint = (scale: any = 1) => (ghost.style.transform = `translate3d(${gpos.x.toFixed(1)}px, ${gpos.y.toFixed(1)}px, 0) scale(${scale})`);
  const MOVE = 380, PRESS = 100, REL = 150, REST = 130;
  const plan: any[] = [
    () => $('[data-rit="0"]', bk),
    () => $('[data-g="1"]', bk),
    () => $('[data-day="2"]', bk),
    () => $('[data-time="6"]', bk),
    () => $('[data-add="1"]', bk),
    () => $("#eb-bk-go", bk),
  ].map((get?: any, i?: any) => { const t0 = 200 + i * (MOVE + PRESS + REL + REST); return { get, t0, t1: t0 + MOVE, tc: t0 + MOVE + PRESS, t2: t0 + MOVE + PRESS + REL }; });
  const END = plan[plan.length - 1].t2 + 500;
  let demoStart = -1;
  function demoFrame() {
    if (userTook) { ghost.style.opacity = 0; demoStart = -2; return; }
    const e = Kit.now() - demoStart;
    ghost.style.opacity = e > END ? Kit.clamp(1 - (e - END) / 500) : Kit.clamp(e / 300);
    if (e > END + 500) { demoStart = -2; return; }
    for (const s of plan) {
      if (e < s.t0) break;
      if (!s.el) {
        s.el = s.get();
        const br = env.rect(bk), r = env.rect(s.el);
        s.fx = gpos.x; s.fy = gpos.y; s.tx = r.left - br.left + r.width * 0.5; s.ty = r.top - br.top + r.height * 0.58;
      }
      if (e < s.t1) { const p = Kit.ease.inOut((e - s.t0) / MOVE); gpos.x = s.fx + (s.tx - s.fx) * p; gpos.y = s.fy + (s.ty - s.fy) * p; return paint(); }
      gpos.x = s.tx; gpos.y = s.ty;
      if (e < s.tc) return paint(1 - 0.3 * ((e - s.t1) / PRESS));
      if (!s.clicked) { s.clicked = true; s.el.click(); }
      if (e < s.t2) return paint(0.7 + 0.3 * Kit.ease.out((e - s.tc) / REL));
      paint();
    }
  }
  Kit.loop(() => {
    if (demoStart >= 0) return demoFrame();
    // autoplay off (or reduced motion): the widget waits for a real visitor
    if (!autoplay || demoStart === -2 || userTook) return;
    const r = env.rect(bk);
    if (r.top < env.vh() * 0.72 && r.bottom > env.vh() * 0.3) {
      demoStart = Kit.now(); demoRan = true;
      const br = env.rect(bk);
      gpos.x = br.width * 0.72; gpos.y = br.height * 0.92; paint();
    }
  });

  // the "Book a session" buttons on the included cards choose the ritual and bring you to the widget
  $$("[data-pick]").forEach((b?: any) => b.addEventListener("click", () => {
    userTook = true; ghost.style.opacity = 0;
    if (!$("#eb-bk-done").hidden) reset();
    state.rit = Number(b.dataset.pick); render();
    env.scrollTo(env.rect($("#eb-book")).top + env.sy() - 40);
  }));

  /* ---------------------------------------------------------------- journey */
  const journey = $("#eb-journey");
  const steps = $$(".eb-j-steps li", journey), photos = $$(".eb-j-photos img", journey), fill = $(".eb-j-fill", journey), jn = $("#eb-j-n");
  let jIdx = 0;
  Kit.loop(() => {
    const r = env.rect(journey);
    if (r.bottom < 0 || r.top > env.vh()) return;
    const pin = Kit.clamp(-r.top / Math.max(1, r.height - env.vh()));
    fill.style.setProperty("--jf", Kit.clamp((pin * 5) / 4).toFixed(4));
    const idx = Math.min(steps.length - 1, Math.floor(pin * 5));
    if (idx !== jIdx) {
      jIdx = idx;
      steps.forEach((s?: any, i?: any) => s.classList.toggle("eb-on", i <= idx));
      photos.forEach((p?: any, i?: any) => p.classList.toggle("eb-on", i === idx));
      jn.textContent = String(idx + 1).padStart(2, "0");
    }
  });

  /* ---------------------------------------------------------------- carousel */
  const CARTE = [
    { img: "sauna.webp", name: "Wood-fired sauna", meta: "Sauna circuit · 90 min · 345 kr", desc: "Birch logs, a stone heater and löyly every twenty minutes, with the plunge and the quiet room between rounds.", pos: "45% 50%" },
    { img: "rain.webp", name: "Hammam & scrub", meta: "75 min · 520 kr", desc: "Warm marble, eucalyptus steam and a black-soap scrub with a kessa glove, rinsed under a fine rain shower.", pos: "55% 40%" },
    { img: "therapist.webp", name: "Deep tissue", meta: "Massage · 60 min · 790 kr", desc: "Slow, firm work for the back, neck and shoulders, the pressure agreed with you before we begin.", pos: "50% 45%" },
    { img: "massage.webp", name: "Temple ritual", meta: "Add to any massage · 30 min · 360 kr", desc: "Warm towels, a scalp oil of cedar and rosemary, and hands at the temples until the thoughts go quiet.", pos: "50% 38%" },
    { img: "plunge.webp", name: "Cold plunge", meta: "Included in every visit", desc: "A sandstone pool held at eight degrees. Three breaths in, and out again when you're ready.", pos: "50% 60%" },
    { img: "smoke.webp", name: "Smoke & oil", meta: "Aromatherapy · 75 min · 840 kr", desc: "A full-body massage with oils blended at the table and palo santo burning low in the room.", pos: "50% 50%" },
    { img: "room.webp", name: "The full ember", meta: "3 hours · 1,450 kr", desc: "Sauna circuit, hammam and scrub, a sixty-minute massage and tea in the quiet room afterwards.", pos: "40% 60%" },
  ];
  const track = $("#eb-orbit");
  const orbs = CARTE.map((c?: any, i?: any) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "eb-orb"; b.setAttribute("aria-label", c.name);
    b.innerHTML = `<img src="${IMG}${c.img}" alt="" style="object-position:${c.pos}"><span>${c.name}</span>`;
    b.addEventListener("click", () => { pauseUntil = Kit.now() + 9000; go(i); });
    track.appendChild(b);
    return b;
  });
  let cur = 3, pauseUntil = 0;
  const info = $(".eb-carte-info");
  function layout() {
    const W = orbs[0].offsetWidth, n = orbs.length;
    orbs.forEach((o?: any, i?: any) => {
      const off = ((i - cur + n + 3) % n) - 3, a = Math.abs(off);
      const x = off === 0 ? 0 : Math.sign(off) * (a === 1 ? 0.88 : a === 2 ? 1.74 : 2.4) * W;
      const s = a === 0 ? 1 : a === 1 ? 0.56 : 0.44;
      o.style.transform = `translate(-50%, -50%) translateX(${x.toFixed(1)}px) scale(${s})`;
      o.style.opacity = a >= 3 ? 0 : a === 2 ? 0.55 : 1;
      o.style.filter = a === 0 ? "none" : "saturate(0.75) brightness(0.8)";
      o.style.zIndex = 10 - a;
      o.classList.toggle("eb-is-c", a === 0);
      o.tabIndex = a <= 1 ? 0 : -1;
      o.setAttribute("aria-current", a === 0 ? "true" : "false");
    });
    $("#eb-carte-meta").textContent = CARTE[cur].meta;
    $("#eb-carte-desc").textContent = CARTE[cur].desc;
  }
  function go(i?: any) {
    cur = (i + orbs.length) % orbs.length;
    layout();
    info.classList.remove("eb-swap"); void info.offsetWidth; info.classList.add("eb-swap");
  }
  layout();
  env.on("resize", layout);
  $("#eb-orbit-prev").addEventListener("click", () => { pauseUntil = Kit.now() + 9000; go(cur - 1); });
  $("#eb-orbit-next").addEventListener("click", () => { pauseUntil = Kit.now() + 9000; go(cur + 1); });
  // the carousel turns by itself every 2.6s while on screen, never under reduced motion
  if (!reduce) Kit.every(2600, () => { if (Kit.now() > pauseUntil) go(cur + 1); }, track.parentElement);

  /* ---------------------------------------------------------------- gift card */
  const amounts = $$(".eb-amounts button");
  amounts.forEach((b?: any) => b.addEventListener("click", () => {
    amounts.forEach((x?: any) => x.setAttribute("aria-checked", String(x === b)));
    const val = $("#eb-gcard-val"), f = $("#eb-gcard-for");
    Kit.tween(220, (p?: any) => (val.style.opacity = f.style.opacity = String(1 - p))).then(() => {
      val.textContent = b.dataset.v; f.textContent = b.dataset.f;
      Kit.tween(420, (p?: any) => (val.style.opacity = f.style.opacity = String(p)));
    });
  }));
  $("#eb-gift-go").addEventListener("click", () => {
    const sel = amounts.find((b?: any) => b.getAttribute("aria-checked") === "true");
    $("#eb-gift-note").textContent = `${sel.dataset.v} card ready. Add your message and a delivery time on the next step.`;
  });

}

/* ================================================================ the design */
export default function EmberBathhouse({
  accent = "#c98b52",
  images = "/design/websites/ember-bathhouse/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: EmberBathhouseProps) {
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
    frame.classList.add("eb-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#eb-top" ? 0 : from;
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
    <div ref={rootRef} className={`eb-root${flow ? " eb-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="eb-frame" style={{ "--amber": accent } as CSSProperties}>
          <header className="eb-nav eb-ov" data-header="">
            <a className="eb-nav-mark" href="#eb-top" aria-label="Ember Bathhouse, home">EMBER</a>
            <nav className="eb-nav-links" aria-label="Main">
              <a href="#eb-rituals">Rituals</a>
              {" "}
              <a href="#eb-carte">La carte</a>
              {" "}
              <a href="#eb-gift">Gift cards</a>
              {" "}
              <a href="#eb-visit">Visit</a>
            </nav>
            <div className="eb-nav-right">
              <a className="eb-nav-phone" href="tel:+4533214790">+45 33 21 47 90</a>
              {" "}
              <a className="eb-pill eb-pill-tan" href="#eb-book">Book a session</a>
            </div>
          </header>
        <div ref={scrollRef} className="eb-scroll" data-design-scroll="">
            <main id="eb-main">
              {/* HERO */}
              <section className="eb-hero" id="eb-top" aria-label="Ember Bathhouse" data-stop="0">
                <div className="eb-hero-media eb-no-overflow-check">
                  <img src={img("sauna.webp")} alt="A dark wooden sauna filled with steam, the stone heater glowing at its centre and lit benches to the right" fetchPriority="high" />
                </div>
                <div className="eb-steam eb-no-overflow-check" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="eb-hero-shade" aria-hidden="true" />
                <div className="eb-hero-copy">
                  <p className="eb-hero-kicker" data-r="fade" data-d="500">Sauna · Hammam<span className="eb-k-long">{" "}· Cold plunge</span>{" "}· Massage</p>
                  <h1 className="eb-hero-title" data-split="chars" data-stagger="70" data-d="150" data-dur="1300">EMBER</h1>
                  <p className="eb-hero-sub" data-r="up" data-d="900" data-dist="24">A wood-fired bathhouse in{" "}<em>Vesterbro</em></p>
                </div>
                <div className="eb-hero-foot">
                  <p className="eb-hero-note eb-hin" style={{ "--d": "1.5s" } as CSSProperties}>Open every day<br /><strong>07 – 22</strong></p>
                  <ul className="eb-hero-pills eb-hin" style={{ "--d": "0.95s" } as CSSProperties} aria-label="Quick links">
                    <li className="eb-hin" style={{ "--d": "1.1s" } as CSSProperties}>
                      <a href="#eb-book">Book a session</a>
                    </li>
                    <li className="eb-hin" style={{ "--d": "1.18s" } as CSSProperties}>
                      <a href="#eb-carte">La carte</a>
                    </li>
                    <li className="eb-hin" style={{ "--d": "1.26s" } as CSSProperties}>
                      <a href="#">WhatsApp</a>
                    </li>
                    <li className="eb-hin" style={{ "--d": "1.34s" } as CSSProperties}>
                      <a href="#eb-visit">Location</a>
                    </li>
                  </ul>
                  <p className="eb-hero-note eb-hero-note-r eb-hin" style={{ "--d": "1.5s" } as CSSProperties}>Sønder Boulevard 41<br /><strong>Copenhagen V</strong></p>
                </div>
              </section>
              {/* INTRO */}
              <section className="eb-intro" id="eb-rituals" aria-labelledby="eb-intro-h" data-stop="0">
                <div className="eb-intro-left">
                  <p className="eb-label" data-r="fade">The house</p>
                  <h2 id="eb-intro-h" className="eb-intro-h" data-split="words" data-stagger="90">Heat, water,{" "}<em>stillness.</em></h2>
                  <p className="eb-intro-p" data-r="up" data-d="300">A birch fire in the sauna since seven this morning, a marble hammam, an eight-degree plunge and five quiet rooms for massage. Choose the ritual that answers how you feel today. We take care of the rest.</p>
                  <div className="eb-intro-mark" data-r="fade" data-d="500">
                    <span>EMBER</span>
                    <small>bathhouse · est. 2019</small>
                  </div>
                </div>
                <div className="eb-intro-panels">
                  <figure className="eb-panel" data-r="clip" data-d="100" data-dur="1300">
                    <img src={img("therapist.webp")} alt="A therapist in silhouette massaging a guest's back against bright window slats" data-zoom="1.15" />
                    <figcaption>
                      <span className="eb-panel-n">01</span>
                      <span>Massage rituals of 60, 75 or 90 minutes, pressure and warmth set to you</span>
                    </figcaption>
                  </figure>
                  <figure className="eb-panel" data-r="clip" data-d="320" data-dur="1300">
                    <img src={img("smoke.webp")} alt="Incense smoke curling beside a piece of charred palo santo" data-zoom="1.15" />
                    <figcaption>
                      <span className="eb-panel-n">02</span>
                      <span>Scent by the hour: bright citrus in the morning, cedar and resin after dark</span>
                    </figcaption>
                  </figure>
                  <figure className="eb-panel" data-r="clip" data-d="540" data-dur="1300">
                    <img src={img("plunge.webp")} alt="A sandstone cold-plunge pool with a warm line of light and a folded white towel" data-zoom="1.15" />
                    <figcaption>
                      <span className="eb-panel-n">03</span>
                      <span>A calm route: welcome, heat, cold, rest, then tea and advice to take home</span>
                    </figcaption>
                  </figure>
                </div>
              </section>
              {/* BOOKING WIDGET */}
              <section className="eb-book" id="eb-book" aria-labelledby="eb-book-h" data-stop="0">
                <div className="eb-book-head">
                  <p className="eb-label eb-label-dark" data-r="fade">Reservations</p>
                  <h2 id="eb-book-h" className="eb-book-h" data-split="words" data-stagger="90">Build your{" "}<em>ritual.</em></h2>
                  <p className="eb-book-p" data-r="up" data-d="250">Pick the ritual, the day and the hour. Robes, towels, slippers and tea are always included; cancel free until 24 hours before.</p>
                  <ul className="eb-book-facts" data-r="up" data-d="400">
                    <li><strong>Max 4</strong>{" "}guests per booking</li>
                    <li><strong>40</strong>{" "}guests in the house at once</li>
                    <li><strong>Free</strong>{" "}cancellation to 24 h</li>
                  </ul>
                </div>
                <div className="eb-bk" id="eb-bk" data-r="up" data-d="150">
                  <div className="eb-bk-grid">
                    <div className="eb-bk-col">
                      <fieldset className="eb-bk-field">
                        <legend><span>01</span>{" "}Ritual</legend>
                        <div className="eb-bk-rituals" role="radiogroup" aria-label="Ritual">
                          <button type="button" className="eb-rit" role="radio" aria-checked="false" data-rit="0">
                            <span className="eb-rit-name">Sauna circuit</span>
                            <span className="eb-rit-meta">90′</span>
                            <span className="eb-rit-price">345 kr</span>
                          </button>
                          {" "}
                          <button type="button" className="eb-rit" role="radio" aria-checked="false" data-rit="1">
                            <span className="eb-rit-name">Hammam &amp; scrub</span>
                            <span className="eb-rit-meta">75′</span>
                            <span className="eb-rit-price">520 kr</span>
                          </button>
                          {" "}
                          <button type="button" className="eb-rit" role="radio" aria-checked="false" data-rit="2">
                            <span className="eb-rit-name">Massage</span>
                            <span className="eb-rit-meta">60′</span>
                            <span className="eb-rit-price">790 kr</span>
                          </button>
                          {" "}
                          <button type="button" className="eb-rit" role="radio" aria-checked="false" data-rit="3">
                            <span className="eb-rit-name">The full ember</span>
                            <span className="eb-rit-meta">3 h</span>
                            <span className="eb-rit-price">1,450 kr</span>
                          </button>
                        </div>
                      </fieldset>
                      <fieldset className="eb-bk-field eb-bk-guests">
                        <legend><span>02</span>{" "}Guests</legend>
                        <div className="eb-step">
                          <button type="button" className="eb-step-b" data-g="-1" aria-label="One guest fewer">−</button>
                          {" "}
                          <output className="eb-step-v" id="eb-guests" aria-live="polite">1</output>
                          {" "}
                          <button type="button" className="eb-step-b" data-g="1" aria-label="One guest more">+</button>
                          {" "}
                          <span className="eb-step-l">prices per guest</span>
                        </div>
                      </fieldset>
                    </div>
                    <div className="eb-bk-col">
                      <fieldset className="eb-bk-field">
                        <legend><span>03</span>{" "}Day{" "}<em className="eb-bk-month">December</em></legend>
                        <div className="eb-days" role="radiogroup" aria-label="Day" />
                      </fieldset>
                      <fieldset className="eb-bk-field">
                        <legend><span>04</span>{" "}Time{" "}<span className="eb-legend-key"><i className="eb-dot" />open{" "}<i className="eb-dot eb-dot-few" />few left{" "}<i className="eb-dot eb-dot-full" />full</span></legend>
                        <div className="eb-slots" role="radiogroup" aria-label="Time" />
                      </fieldset>
                      <fieldset className="eb-bk-field">
                        <legend><span>05</span>{" "}Add-ons{" "}<span className="eb-legend-key">per guest</span></legend>
                        <div className="eb-addons">
                          <button type="button" className="eb-addon" aria-pressed="false" data-add="0">Oil upgrade{" "}<b>+140</b></button>
                          {" "}
                          <button type="button" className="eb-addon" aria-pressed="false" data-add="1">Tea ceremony{" "}<b>+95</b></button>
                          {" "}
                          <button type="button" className="eb-addon" aria-pressed="false" data-add="2">Robe to keep{" "}<b>+480</b></button>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                  <div className="eb-bk-bar">
                    <p className="eb-bk-sum" id="eb-bk-sum" aria-live="polite">Choose a ritual to begin</p>
                    <div className="eb-bk-total">
                      <span>Total</span>
                      <strong id="eb-bk-total">0 kr</strong>
                    </div>
                    <button type="button" className="eb-pill eb-pill-ember eb-bk-go" id="eb-bk-go">Reserve</button>
                  </div>
                  <p className="eb-bk-hint" id="eb-bk-hint" role="status" />
                  <div className="eb-bk-done" id="eb-bk-done" hidden>
                    <div className="eb-bk-done-in">
                      <p className="eb-label">Reserved</p>
                      <p className="eb-bk-done-h">Your ritual is{" "}<em>held.</em></p>
                      <p className="eb-bk-code">Booking code{" "}<strong id="eb-bk-code">EMB-0000</strong></p>
                      <dl className="eb-bk-lines" id="eb-bk-lines" />
                      <p className="eb-bk-done-p">A text reminder arrives the day before. Come ten minutes early: the fire is already lit.</p>
                      <button type="button" className="eb-pill eb-pill-line" id="eb-bk-again">Make another booking</button>
                    </div>
                  </div>
                  <span className="eb-ghost" aria-hidden="true" />
                </div>
              </section>
              {/* JOURNEY (pinned) */}
              <section className="eb-journey" id="eb-journey" aria-labelledby="eb-journey-h" data-progress="" data-stop="0">
                <div className="eb-journey-pin">
                  <div className="eb-j-left">
                    <p className="eb-label" data-r="fade">The guest journey</p>
                    <h2 id="eb-journey-h" className="eb-j-h" data-split="words" data-stagger="80">The ritual, from door to{" "}<em>afterglow.</em></h2>
                    <div className="eb-j-stat">
                      <p className="eb-j-num">
                        <span data-count="92">0</span>
                        <small>%</small>
                      </p>
                      <p className="eb-j-stat-p">of guests return within a month. A ritual you can predict is the easiest one to sink into.</p>
                    </div>
                  </div>
                  <div className="eb-j-photos">
                    <img className="eb-on" src={img("room.webp")} alt="A calm limewashed treatment room with a massage bed and a stone basin" />
                    {" "}
                    <img src={img("rain.webp")} alt="A guest's wet shoulder and profile under a fine rain shower" />
                    {" "}
                    <img src={img("plunge.webp")} alt="The sandstone cold-plunge pool lit by a warm line of light" />
                    {" "}
                    <img src={img("massage.webp")} alt="A guest with eyes closed, head wrapped in a towel, a therapist's hands at her temples" />
                    {" "}
                    <img src={img("smoke.webp")} alt="Incense smoke curling beside charred palo santo" />
                    <p className="eb-j-photo-n" aria-hidden="true"><span id="eb-j-n">01</span>{" "}/ 05</p>
                  </div>
                  <ol className="eb-j-steps">
                    <li className="eb-on"><i /><strong>Welcome</strong>{" "}by name, warm lemon water and a robe that fits</li>
                    <li><i /><strong>Heat</strong>{" "}the birch sauna at 85°, löyly poured every twenty minutes</li>
                    <li><i /><strong>Cold</strong>{" "}eight degrees, three breaths, and the body resets</li>
                    <li><i /><strong>Hands</strong>{" "}oil chosen for the hour, pressure for the day you've had</li>
                    <li><i /><strong>Afterglow</strong>{" "}tea, a wool blanket and ten minutes of silence</li>
                    <span className="eb-j-line" aria-hidden="true">
                      <span className="eb-j-fill" />
                    </span>
                  </ol>
                </div>
              </section>
              {/* CAROUSEL */}
              <section className="eb-carte" id="eb-carte" aria-labelledby="eb-carte-h" data-stop="0">
                <p className="eb-label eb-label-c" data-r="fade">La carte</p>
                <h2 id="eb-carte-h" className="eb-carte-h" data-split="words" data-stagger="90">Seven ways to find your{" "}<em>balance.</em></h2>
                <div className="eb-orbit eb-no-overflow-check" aria-roledescription="carousel" aria-label="Treatments">
                  <div className="eb-orbit-track" id="eb-orbit" />
                </div>
                <div className="eb-carte-info" aria-live="polite">
                  <p className="eb-carte-meta" id="eb-carte-meta" />
                  <p className="eb-carte-desc" id="eb-carte-desc" />
                </div>
                <div className="eb-carte-ctrl">
                  <button type="button" className="eb-round" id="eb-orbit-prev" aria-label="Previous treatment">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                  {" "}
                  <a className="eb-pill eb-pill-tan" href="#eb-book">Book this ritual</a>
                  {" "}
                  <button type="button" className="eb-round" id="eb-orbit-next" aria-label="Next treatment">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </section>
              {/* INCLUDED */}
              <section className="eb-incl" aria-labelledby="eb-incl-h" data-stop="0">
                <div className="eb-incl-head">
                  <h2 id="eb-incl-h" className="eb-incl-h" data-split="words" data-stagger="80">What's included</h2>
                  <p className="eb-incl-p" data-r="up" data-d="200">Every session comes with a linen robe, slippers, two towels, a locker, lemon water and tea, and as long as you like in the quiet room afterwards.</p>
                </div>
                <div className="eb-cards">
                  <article className="eb-card" data-r="up" data-d="0" data-dist="60">
                    <div className="eb-imgframe eb-card-img">
                      <img src={img("sauna.webp")} alt="Steam rising from the stone heater of the wood-fired sauna" style={{ objectPosition: "42% 50%" }} data-zoom="1.2" />
                    </div>
                    <h3>Wood-fired sauna</h3>
                    <p>85° · birch and cedar · löyly every 20 min</p>
                    <button type="button" className="eb-pill eb-pill-dark" data-pick="0">Book a session</button>
                  </article>
                  <article className="eb-card" data-r="up" data-d="120" data-dist="60">
                    <div className="eb-imgframe eb-card-img">
                      <img src={img("rain.webp")} alt="Fine rain falling on a guest's shoulder in the hammam" style={{ objectPosition: "40% 50%" }} data-zoom="1.2" />
                    </div>
                    <h3>Steam hammam</h3>
                    <p>Marble benches · eucalyptus · rain shower</p>
                    <button type="button" className="eb-pill eb-pill-dark" data-pick="1">Book a session</button>
                  </article>
                  <article className="eb-card" data-r="up" data-d="240" data-dist="60">
                    <div className="eb-imgframe eb-card-img">
                      <img src={img("plunge.webp")} alt="The sandstone cold-plunge pool" style={{ objectPosition: "50% 60%" }} data-zoom="1.2" />
                    </div>
                    <h3>Cold plunge</h3>
                    <p>Sandstone pool · 8° · as often as you dare</p>
                    <button type="button" className="eb-pill eb-pill-dark" data-pick="0">Book a session</button>
                  </article>
                  <article className="eb-card" data-r="up" data-d="360" data-dist="60">
                    <div className="eb-imgframe eb-card-img">
                      <img src={img("room.webp")} alt="The limewashed quiet room with a stone basin" style={{ objectPosition: "70% 50%" }} data-zoom="1.2" />
                    </div>
                    <h3>Quiet room</h3>
                    <p>Wool blankets · tea · no phones, no hurry</p>
                    <button type="button" className="eb-pill eb-pill-dark" data-pick="3">Book a session</button>
                  </article>
                </div>
              </section>
              {/* GIFT */}
              <section className="eb-gift" id="eb-gift" aria-labelledby="eb-gift-h" data-stop="0">
                <div className="eb-gift-stage eb-no-overflow-check" data-r="scale" data-dur="1400">
                  <div className="eb-gcard" aria-hidden="true">
                    <div className="eb-gcard-face">
                      <span className="eb-gcard-mark">EMBER</span>
                      {" "}
                      <span className="eb-gcard-arc" />
                      {" "}
                      <span className="eb-gcard-type">Gift card</span>
                      {" "}
                      <span className="eb-gcard-val" id="eb-gcard-val">1,450 kr</span>
                      {" "}
                      <span className="eb-gcard-for" id="eb-gcard-for">The full ember · three hours</span>
                      {" "}
                      <span className="eb-gcard-no">Nº 0417 · valid 24 months</span>
                      {" "}
                      <span className="eb-gcard-sheen" />
                    </div>
                  </div>
                </div>
                <div className="eb-gift-copy">
                  <p className="eb-label" data-r="fade">Gift certificate</p>
                  <h2 id="eb-gift-h" className="eb-gift-h" data-split="words" data-stagger="80">Give someone an evening{" "}<em>off.</em></h2>
                  <p className="eb-gift-p" data-r="up" data-d="200">A printed card in a linen envelope, or an e-card that arrives at the minute you choose. Any ritual, any day, for two years.</p>
                  <div className="eb-amounts" role="radiogroup" aria-label="Gift amount" data-r="up" data-d="320">
                    <button type="button" role="radio" aria-checked="false" data-v="500 kr" data-f="Towards any ritual">500 kr</button>
                    {" "}
                    <button type="button" role="radio" aria-checked="false" data-v="1,000 kr" data-f="Towards any ritual">1,000 kr</button>
                    {" "}
                    <button type="button" role="radio" aria-checked="true" data-v="1,450 kr" data-f="The full ember · three hours">The full ember</button>
                    {" "}
                    <button type="button" role="radio" aria-checked="false" data-v="2,900 kr" data-f="The full ember · for two">For two</button>
                  </div>
                  <div className="eb-gift-act" data-r="up" data-d="420">
                    <button type="button" className="eb-pill eb-pill-tan" id="eb-gift-go">Send a gift card</button>
                    <p className="eb-gift-note" id="eb-gift-note" role="status">Delivered by e-mail in minutes, or by post in two days.</p>
                  </div>
                </div>
              </section>
              {/* VISIT */}
              <section className="eb-visit" id="eb-visit" aria-labelledby="eb-visit-h" data-stop="0">
                <h2 id="eb-visit-h" className="eb-visit-h" data-split="words" data-stagger="80">Find us in{" "}<em>Vesterbro.</em></h2>
                <div className="eb-visit-grid">
                  <div className="eb-visit-col" data-r="up">
                    <h3 className="eb-label eb-label-dark">Hours</h3>
                    <dl className="eb-hours">
                      <div>
                        <dt>Every day</dt>
                        <dd>07 – 22</dd>
                      </div>
                      <div>
                        <dt>Last entry</dt>
                        <dd>20:30</dd>
                      </div>
                      <div>
                        <dt>Women only</dt>
                        <dd>Tue 07 – 11</dd>
                      </div>
                      <div>
                        <dt>Silent evening</dt>
                        <dd>Sun 18 – 22</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="eb-visit-col" data-r="up" data-d="120">
                    <h3 className="eb-label eb-label-dark">Address</h3>
                    <p className="eb-addr">Sønder Boulevard 41<br />1720 Copenhagen V</p>
                    <p className="eb-visit-small">Four minutes from Dybbølsbro station. Bike racks in the courtyard.</p>
                    <p className="eb-visit-links">
                      <a href="tel:+4533214790">+45 33 21 47 90</a>
                      <a href="mailto:hello@emberbathhouse.dk">hello@emberbathhouse.dk</a>
                    </p>
                  </div>
                  <div className="eb-map eb-no-overflow-check" data-r="clip" data-d="200" role="img" aria-label="Map: Ember Bathhouse on Sønder Boulevard, between Dybbølsbro station and Enghave Plads">
                    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                      <rect width="400" height="300" fill="#3b1a12" />
                      <g stroke="#5a2e22" strokeWidth="10" fill="none" strokeLinecap="round">
                        <path d="M-20 70 L420 150" />
                        <path d="M-20 250 L420 300" />
                        <path d="M60 -20 L140 320" />
                        <path d="M250 -20 L300 320" />
                        <path d="M-20 180 L420 220" />
                      </g>
                      <g style={{ stroke: "var(--amber)" }} strokeWidth="2.5" fill="none" opacity=".9">
                        <path d="M-20 120 L420 196" />
                      </g>
                      <path d="M330 -20 L380 320" stroke="#15110f" strokeWidth="18" />
                      <text x="20" y="108" fill="#dccab0" fontFamily="Jost" fontSize="12" letterSpacing="2" transform="rotate(10 20 108)">SØNDER BOULEVARD</text>
                      <text x="346" y="40" fill="#dccab0" fontFamily="Jost" fontSize="11" letterSpacing="2" transform="rotate(81 346 40)">RAIL · DYBBØLSBRO</text>
                      <text x="150" y="290" fill="#dccab0" fontFamily="Jost" fontSize="11" letterSpacing="2">ENGHAVE PLADS</text>
                      <circle className="eb-map-pulse" cx="196" cy="160" r="20" style={{ fill: "var(--amber)" }} opacity=".3" />
                      <circle cx="196" cy="160" r="7" fill="#efe5d6" style={{ stroke: "var(--amber)" }} strokeWidth="3" />
                    </svg>
                    {" "}
                    <span className="eb-map-tag">Ember · Nº 41</span>
                  </div>
                </div>
              </section>
            </main>
            <footer className="eb-foot" data-stop="0">
              <div className="eb-foot-row">
                <p className="eb-foot-line">Slow heat, cold water, warm hands.{" "}<em>See you by the fire.</em></p>
                <nav aria-label="Footer" className="eb-foot-links">
                  <a href="#eb-book">Book</a>
                  <a href="#eb-carte">La carte</a>
                  <a href="#eb-gift">Gift cards</a>
                  <a href="#eb-visit">Visit</a>
                  <a href="#">WhatsApp</a>
                </nav>
              </div>
              <p className="eb-foot-mark" data-split="chars" data-stagger="80">EMBER</p>
              <div className="eb-foot-row eb-foot-small">
                <p>© 2026 Ember Bathhouse ApS · CVR 41 92 07 33</p>
                <p>Sønder Boulevard 41, 1720 Copenhagen V · Open every day 07–22</p>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Italiana:wght@400&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Jost:ital,wght@0,300..700;1,300..700&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.eb-root *, .eb-root *::before, .eb-root *::after { box-sizing: border-box; }
.eb-root > .eb-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.eb-root .eb-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.eb-root img, .eb-root video, .eb-root svg { display: block; max-width: 100%; }
.eb-root img { object-fit: cover; }
.eb-root button, .eb-root input, .eb-root select, .eb-root textarea { font: inherit; color: inherit; }
.eb-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.eb-root a { color: inherit; text-decoration: none; }
.eb-root h1, .eb-root h2, .eb-root h3, .eb-root h4, .eb-root p, .eb-root figure, .eb-root ul, .eb-root ol { margin: 0; padding: 0; }
.eb-root ul, .eb-root ol { list-style: none; }
.eb-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.eb-root .eb-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.eb-root .eb-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.eb-root .eb-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.eb-root .eb-imgframe { position: relative; overflow: hidden; }
.eb-root .eb-imgframe > img { width: 100%; height: 100%; }
.eb-root .eb-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .eb-root [data-marquee] { transform: none !important; }
  .eb-root .eb-hero-media img, .eb-root .eb-steam i, .eb-root .eb-gcard, .eb-root .eb-gcard-sheen, .eb-root .eb-map-pulse { animation: none !important; }
  .eb-root .eb-bk-done .eb-anim, .eb-root .eb-bk-done.eb-opening, .eb-root .eb-carte-info.eb-swap p { animation: none !important; opacity: 1; transform: none; }
  .eb-root .eb-gcard { transform: rotateX(14deg) rotateY(-10deg) rotateZ(2deg); }
}

/* Ember Bathhouse: oxblood, ember and smoke; Italiana for the wordmark, Cormorant for the voice, Jost for the work. */
.eb-root > .eb-frame {
  --ox: #2a0f0c;
  --ember: #3b1a12;
  --smoke: #15110f;
  --amber: #c98b52;
  --tan: #b89272;
  --cream: #efe5d6;
  --sand: #dccab0;
  --ink: #2a1610;
  --muted-d: rgba(239, 229, 214, 0.72);
  --muted-l: #5d4436;
  --display: "Italiana", "Cormorant Garamond", serif;
  --serif: "Cormorant Garamond", Georgia, serif;
  --sans: "Jost", system-ui, sans-serif;
  --gut: clamp(20px, 4.4cqi, 64px);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
.eb-root > .eb-frame { background: var(--smoke); }
.eb-root .eb-scroll { font-variant-numeric: lining-nums; font-family: var(--sans); font-size: 17px; line-height: 1.55; color: var(--cream); background: var(--smoke); }
.eb-root em { font-style: italic; }
/* the nav sits above the scroller, outside the body's inheritance: give it the body's type and colour */
.eb-root > .eb-frame > .eb-ov { font-variant-numeric: lining-nums; font-family: var(--sans); font-size: 17px; line-height: 1.55; color: var(--cream); -webkit-font-smoothing: antialiased; }
.eb-root .eb-skip { position: absolute; left: -999px; top: 8px; z-index: 99; background: var(--cream); color: var(--ink); padding: 8px 14px; }
.eb-root .eb-skip:focus { left: 8px; }

.eb-root .eb-label { font-family: var(--sans); font-size: 13px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: var(--amber); }
.eb-root .eb-label-dark { color: #8a5530; }

/* pills */
.eb-root .eb-pill { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 24px; border-radius: 999px; font-size: 13px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; transition: background 0.4s var(--ease), color 0.4s var(--ease), transform 0.4s var(--ease); white-space: nowrap; }
.eb-root .eb-pill-tan { background: var(--tan); color: var(--smoke); }
.eb-root .eb-pill-tan:hover { background: var(--sand); }
.eb-root .eb-pill-ember { background: var(--ox); color: var(--cream); }
.eb-root .eb-pill-ember:hover { background: var(--ember); }
.eb-root .eb-pill-dark { background: rgba(21, 17, 15, 0.82); color: var(--cream); border: 1px solid rgba(239, 229, 214, 0.25); backdrop-filter: blur(6px); }
.eb-root .eb-pill-dark:hover { background: var(--cream); color: var(--smoke); }
.eb-root .eb-pill-line { border: 1px solid currentColor; }

/* ------------------------------------------------------------------ nav */
.eb-root .eb-nav { opacity: 0; position: absolute; inset: 0 0 auto 0; z-index: 50; display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 72px; padding: 0 var(--gut); transition: background 0.6s var(--ease), height 0.6s var(--ease); }
.eb-root .eb-nav.eb-is-scrolled { background: rgba(21, 17, 15, 0.86); backdrop-filter: blur(14px); height: 60px; }
@keyframes eb-navIn { from { opacity: 0; transform: translateY(-16px); } }
.eb-root .eb-nav-mark { font-family: var(--display); font-size: 26px; letter-spacing: 0.42em; margin-right: -0.42em; }
.eb-root .eb-nav-links { display: flex; gap: 36px; font-size: 13px; letter-spacing: 0.2em; text-transform: uppercase; }
.eb-root .eb-nav-links a { opacity: 0.85; transition: opacity 0.3s; }
.eb-root .eb-nav-links a:hover { opacity: 1; }
.eb-root .eb-nav-right { display: flex; align-items: center; gap: 24px; }
.eb-root .eb-nav-phone { font-size: 14px; letter-spacing: 0.06em; opacity: 0.85; }
.eb-root .eb-nav .eb-pill { min-height: 40px; padding: 0 20px; }

/* ------------------------------------------------------------------ hero */
.eb-root .eb-hero { position: relative; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; max-height: 1100px; overflow: hidden; background: var(--smoke); display: grid; place-items: center; }
.eb-root .eb-hero-media { position: absolute; inset: 0; transform: scale(1.22); filter: brightness(0.25); }
.eb-root .eb-hero-media img { width: 100%; height: 100%; object-position: 50% 60%; animation: eb-breathe 14s ease-in-out 2.2s infinite alternate; transform-origin: 50% 62%; }
@keyframes eb-settle { from { transform: scale(1.22); filter: brightness(0.2) blur(6px); } to { transform: scale(1); filter: brightness(1) blur(0); } }
@keyframes eb-breathe { from { transform: scale(1); } to { transform: scale(1.07); } }
.eb-root .eb-hero-shade { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 50% at 50% 48%, rgba(21, 17, 15, 0.35), transparent 70%), linear-gradient(180deg, rgba(21, 17, 15, 0.55) 0%, rgba(21, 17, 15, 0.05) 30%, rgba(21, 17, 15, 0.1) 60%, rgba(21, 17, 15, 0.8) 100%); }
.eb-root .eb-steam { position: absolute; inset: -10%; pointer-events: none; mix-blend-mode: screen; }
.eb-root .eb-steam i { position: absolute; border-radius: 50%; background: radial-gradient(closest-side, rgba(239, 229, 214, 0.42), rgba(239, 229, 214, 0.14) 55%, transparent); filter: blur(30px); }
.eb-root .eb-steam i:nth-child(1) { width: 60cqi; height: 40cqi; left: 18%; top: 30%; animation: eb-drift1 19s ease-in-out infinite alternate; }
.eb-root .eb-steam i:nth-child(2) { width: 46cqi; height: 34cqi; left: 44%; top: 8%; animation: eb-drift2 23s ease-in-out infinite alternate; }
.eb-root .eb-steam i:nth-child(3) { width: 52cqi; height: 30cqi; left: 0%; top: 50%; animation: eb-drift3 17s ease-in-out infinite alternate; opacity: 0.8; }
.eb-root .eb-steam i:nth-child(4) { width: 30cqi; height: 30cqi; left: 36%; top: 40%; animation: eb-drift4 11s ease-in-out infinite alternate; }
@keyframes eb-drift1 { from { transform: translate(-6%, 4%) scale(1); opacity: 0.55; } to { transform: translate(10%, -12%) scale(1.25); opacity: 0.95; } }
@keyframes eb-drift2 { from { transform: translate(8%, 0) scale(1.1); opacity: 0.8; } to { transform: translate(-14%, -6%) scale(0.9); opacity: 0.4; } }
@keyframes eb-drift3 { from { transform: translate(0, 0) scale(1); opacity: 0.5; } to { transform: translate(18%, -10%) scale(1.3); opacity: 0.85; } }
@keyframes eb-drift4 { from { transform: translate(0, 10%) scale(0.8); opacity: 0.2; } to { transform: translate(4%, -30%) scale(1.4); opacity: 0.7; } }

.eb-root .eb-hero-copy { position: relative; z-index: 2; text-align: center; padding: 0 var(--gut); margin-top: calc(var(--design-h, 100svh) * -0.04); }
.eb-root .eb-hero-kicker { font-size: 13px; letter-spacing: 0.34em; text-transform: uppercase; color: var(--sand); margin-bottom: clamp(10px, calc(var(--design-h, 100svh) * 0.02), 24px); }
.eb-root .eb-hero-title { font-family: var(--display); font-weight: 400; font-size: clamp(84px, 19cqi, 300px); line-height: 0.92; letter-spacing: 0.16em; margin-right: -0.16em; color: var(--cream); text-shadow: 0 0 60px rgba(21, 17, 15, 0.35); }
.eb-root .eb-hero-sub { text-wrap: balance; font-family: var(--serif); font-weight: 400; font-size: clamp(26px, 2.8cqi, 40px); line-height: 1.2; margin-top: clamp(8px, calc(var(--design-h, 100svh) * 0.015), 18px); color: var(--cream); }
.eb-root .eb-hero-sub em { color: var(--amber); }
.eb-root .eb-hero-foot { position: absolute; z-index: 3; left: 0; right: 0; bottom: clamp(20px, calc(var(--design-h, 100svh) * 0.04), 40px); padding: 0 var(--gut); display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; }
.eb-root .eb-hin { opacity: 0; }
.eb-root .eb-hero-note { font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--sand); line-height: 1.7; }
.eb-root .eb-hero-note strong { font-weight: 500; color: var(--cream); }
.eb-root .eb-hero-note-r { text-align: right; }
.eb-root .eb-hero-pills { display: flex; gap: 6px; padding: 6px; border-radius: 999px; background: rgba(21, 17, 15, 0.42); backdrop-filter: blur(10px); border: 1px solid rgba(239, 229, 214, 0.14); }
.eb-root .eb-hero-pills a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 20px; border-radius: 999px; font-size: 12px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--cream); transition: background 0.4s var(--ease), color 0.4s; }
.eb-root .eb-hero-pills li:first-child a { background: var(--cream); color: var(--smoke); }
.eb-root .eb-hero-pills a:hover { background: rgba(239, 229, 214, 0.16); }
.eb-root .eb-hero-pills li:first-child a:hover { background: var(--sand); }

/* ------------------------------------------------------------------ intro (Ritual Calm) */
.eb-root .eb-intro { background: var(--ox); display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.5fr); min-height: calc(var(--design-h, 100svh) * 1); max-height: 980px; }
.eb-root .eb-intro-left { padding: clamp(80px, calc(var(--design-h, 100svh) * 0.12), 120px) var(--gut) clamp(40px, calc(var(--design-h, 100svh) * 0.06), 64px); display: flex; flex-direction: column; gap: 28px; border-right: 1px solid rgba(239, 229, 214, 0.12); }
.eb-root .eb-intro-h { font-family: var(--serif); font-weight: 400; font-size: clamp(54px, 6.4cqi, 104px); line-height: 0.95; letter-spacing: -0.01em; }
.eb-root .eb-intro-h em, .eb-root .eb-book-h em, .eb-root .eb-j-h em, .eb-root .eb-carte-h em, .eb-root .eb-gift-h em, .eb-root .eb-visit-h em, .eb-root .eb-bk-done-h em { color: var(--amber); font-weight: 400; }
.eb-root .eb-intro-p { max-width: 30em; color: var(--muted-d); }
.eb-root .eb-intro-mark { margin-top: auto; display: flex; align-items: baseline; gap: 16px; }
.eb-root .eb-intro-mark span { font-family: var(--display); font-size: 28px; letter-spacing: 0.3em; }
.eb-root .eb-intro-mark small { font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--tan); }
.eb-root .eb-intro-panels { display: grid; grid-template-columns: repeat(3, 1fr); }
.eb-root .eb-panel { position: relative; overflow: hidden; border-right: 1px solid rgba(21, 17, 15, 0.6); background: var(--ember); }
.eb-root .eb-panel:last-child { border-right: 0; }
.eb-root .eb-panel img { position: absolute; inset: 0; width: 100%; height: 100%; }
.eb-root .eb-panel::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(21, 10, 8, 0.85) 100%); }
.eb-root .eb-panel figcaption { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; padding: 0 clamp(16px, 1.8cqi, 28px) clamp(20px, calc(var(--design-h, 100svh) * 0.03), 32px); font-size: 15px; line-height: 1.45; color: var(--cream); }
.eb-root .eb-panel-n { display: block; font-family: var(--serif); font-weight: 300; font-size: clamp(60px, 6cqi, 96px); line-height: 1; color: rgba(239, 229, 214, 0.8); margin-bottom: 10px; }

/* ------------------------------------------------------------------ booking */
.eb-root .eb-book { background: var(--cream); color: var(--ink); display: grid; grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.6fr); gap: clamp(32px, 4cqi, 64px); padding: clamp(64px, calc(var(--design-h, 100svh) * 0.08), 80px) var(--gut); align-items: start; }
.eb-root .eb-book-head { position: relative; display: flex; flex-direction: column; gap: 24px; padding-top: 12px; }
.eb-root .eb-book-h { font-family: var(--serif); font-weight: 400; font-size: clamp(50px, 5.4cqi, 86px); line-height: 0.98; }
.eb-root .eb-book-h em { color: #8a4b26; }
.eb-root .eb-book-p { color: var(--muted-l); max-width: 26em; }
.eb-root .eb-book-facts { display: grid; gap: 0; border-top: 1px solid rgba(42, 22, 16, 0.18); margin-top: 8px; }
.eb-root .eb-book-facts li { padding: 14px 0; border-bottom: 1px solid rgba(42, 22, 16, 0.18); font-size: 15px; color: var(--muted-l); }
.eb-root .eb-book-facts strong { font-family: var(--serif); font-size: 26px; font-weight: 500; color: var(--ink); margin-right: 10px; }

.eb-root .eb-bk { position: relative; background: var(--ox); color: var(--cream); border-radius: 28px; padding: clamp(22px, 2.4cqi, 36px); box-shadow: 0 40px 80px -40px rgba(42, 15, 12, 0.6); overflow: hidden; }
.eb-root .eb-bk-grid { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); gap: clamp(20px, 2.6cqi, 40px); }
.eb-root .eb-bk-col { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
.eb-root .eb-bk-field { border: 0; margin: 0; padding: 0; min-width: 0; }
.eb-root .eb-bk-field legend { display: flex; align-items: baseline; gap: 10px; width: 100%; padding: 0; margin-bottom: 12px; font-size: 13px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: var(--sand); }
.eb-root .eb-bk-field legend > span:first-child { font-family: var(--serif); font-size: 20px; font-weight: 500; letter-spacing: 0.02em; color: var(--amber); }
.eb-root .eb-bk-month { font-family: var(--serif); font-size: 18px; letter-spacing: 0; text-transform: none; color: var(--tan); }
.eb-root .eb-legend-key { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: none; color: rgba(239, 229, 214, 0.75); font-weight: 400; }
.eb-root .eb-legend-key .eb-dot { margin-left: 6px; }

.eb-root .eb-bk-rituals { display: grid; gap: 8px; }
.eb-root .eb-rit { display: grid; grid-template-columns: 1fr auto auto; align-items: baseline; gap: 14px; text-align: left; padding: 12px 18px; border-radius: 16px; border: 1px solid rgba(239, 229, 214, 0.16); background: rgba(239, 229, 214, 0.03); transition: background 0.45s var(--ease), border-color 0.45s var(--ease), color 0.45s; }
.eb-root .eb-rit:hover { border-color: rgba(239, 229, 214, 0.4); }
.eb-root .eb-rit-name { font-family: var(--serif); font-size: 24px; line-height: 1.1; font-weight: 500; }
.eb-root .eb-rit-meta { font-size: 14px; color: var(--tan); }
.eb-root .eb-rit-price { font-size: 15px; font-weight: 500; min-width: 5.2em; text-align: right; }
.eb-root .eb-rit[aria-checked="true"] { background: var(--cream); color: var(--ink); border-color: var(--cream); }
.eb-root .eb-rit[aria-checked="true"] .eb-rit-meta { color: #8a4b26; }

.eb-root .eb-step { display: flex; align-items: center; gap: 6px; }
.eb-root .eb-step-b { width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(239, 229, 214, 0.3); font-size: 22px; line-height: 1; transition: background 0.3s, color 0.3s; }
.eb-root .eb-step-b:hover:not(:disabled) { background: var(--cream); color: var(--ink); }
.eb-root .eb-step-b:disabled { opacity: 0.3; cursor: default; }
.eb-root .eb-step-v { display: inline-block; min-width: 54px; text-align: center; font-family: var(--serif); font-weight: 400; font-size: 40px; line-height: 1; }
.eb-root .eb-step-l { margin-left: 12px; font-size: 14px; color: rgba(239, 229, 214, 0.72); }

.eb-root .eb-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.eb-root .eb-day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 9px 0 10px; border-radius: 14px; border: 1px solid rgba(239, 229, 214, 0.16); transition: background 0.45s var(--ease), color 0.45s, border-color 0.45s; }
.eb-root .eb-day small { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--tan); }
.eb-root .eb-day b { font-family: var(--serif); font-weight: 500; font-size: 26px; line-height: 1.1; }
.eb-root .eb-day:hover { border-color: rgba(239, 229, 214, 0.45); }
.eb-root .eb-day[aria-checked="true"] { background: var(--amber); border-color: var(--amber); color: var(--smoke); }
.eb-root .eb-day[aria-checked="true"] small { color: var(--ox); }

.eb-root .eb-slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.eb-root .eb-slot { display: flex; align-items: center; justify-content: center; gap: 8px; height: 42px; border-radius: 999px; border: 1px solid rgba(239, 229, 214, 0.16); font-size: 15px; font-variant-numeric: lining-nums tabular-nums; transition: background 0.45s var(--ease), color 0.45s, border-color 0.45s; }
.eb-root .eb-slot:hover:not(:disabled) { border-color: rgba(239, 229, 214, 0.45); }
.eb-root .eb-slot:disabled { cursor: not-allowed; color: rgba(239, 229, 214, 0.42); text-decoration: line-through; text-decoration-color: rgba(239, 229, 214, 0.3); }
.eb-root .eb-slot[aria-checked="true"] { background: var(--cream); color: var(--ink); border-color: var(--cream); }
.eb-root .eb-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #9fc28a; box-shadow: 0 0 8px rgba(159, 194, 138, 0.7); flex: none; }
.eb-root .eb-dot-few { background: var(--amber); box-shadow: 0 0 8px rgba(201, 139, 82, 0.8); }
.eb-root .eb-dot-full { background: rgba(239, 229, 214, 0.25); box-shadow: none; }

.eb-root .eb-addons { display: flex; flex-wrap: wrap; gap: 8px; }
.eb-root .eb-addon { display: inline-flex; align-items: center; gap: 8px; min-height: 42px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(239, 229, 214, 0.2); font-size: 15px; transition: background 0.45s var(--ease), color 0.45s, border-color 0.45s; }
.eb-root .eb-addon b { font-weight: 500; font-size: 13px; color: var(--tan); }
.eb-root .eb-addon::before { content: ""; width: 14px; height: 14px; border-radius: 50%; border: 1px solid currentColor; opacity: 0.6; transition: background 0.3s; }
.eb-root .eb-addon[aria-pressed="true"] { background: var(--tan); color: var(--smoke); border-color: var(--tan); }
.eb-root .eb-addon[aria-pressed="true"] b { color: var(--ox); }
.eb-root .eb-addon[aria-pressed="true"]::before { background: var(--ox); opacity: 1; box-shadow: inset 0 0 0 3px var(--tan); }

.eb-root .eb-bk-bar { display: flex; align-items: center; gap: 24px; margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(239, 229, 214, 0.16); }
.eb-root .eb-bk-sum { flex: 1; min-width: 0; font-family: var(--serif); font-size: 21px; line-height: 1.25; color: var(--sand); }
.eb-root .eb-bk-total { display: flex; flex-direction: column; align-items: flex-end; }
.eb-root .eb-bk-total span { font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--tan); }
.eb-root .eb-bk-total strong { font-family: var(--serif); font-weight: 500; font-size: 40px; line-height: 1; font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
.eb-root .eb-bk-go { background: var(--amber); color: var(--smoke); min-height: 54px; padding: 0 34px; font-size: 14px; }
.eb-root .eb-bk-go:hover { background: var(--sand); }
.eb-root .eb-bk-hint { min-height: 0; font-size: 14px; color: var(--amber); text-align: right; }
.eb-root .eb-bk-hint:not(:empty) { margin-top: 8px; }

.eb-root .eb-bk-done { position: absolute; inset: 0; z-index: 5; background: radial-gradient(ellipse 60% 70% at 20% 30%, rgba(201, 139, 82, 0.16), transparent 70%), var(--ox); display: grid; place-items: center; padding: clamp(22px, 3cqi, 48px); }
.eb-root .eb-bk-done[hidden] { display: none; }
.eb-root .eb-bk-done-in { width: 100%; max-width: 880px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "lab lines" "h lines" "code lines" "p lines" "btn lines"; gap: 14px 56px; text-align: left; align-items: start; align-content: center; }
.eb-root .eb-bk-done-in > .eb-label { grid-area: lab; }
.eb-root .eb-bk-done-h { grid-area: h; }
.eb-root .eb-bk-code { grid-area: code; }
.eb-root .eb-bk-lines { grid-area: lines; align-self: center; }
.eb-root .eb-bk-done-p { grid-area: p; }
.eb-root .eb-bk-done .eb-pill { grid-area: btn; justify-self: start; }
.eb-root .eb-bk-done-h { font-family: var(--serif); font-size: clamp(44px, 4.6cqi, 68px); line-height: 1; }
.eb-root .eb-bk-code { font-size: 14px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--sand); }
.eb-root .eb-bk-code strong { display: block; margin-top: 8px; font-family: var(--serif); font-weight: 500; font-size: 40px; letter-spacing: 0.18em; color: var(--cream); }
.eb-root .eb-bk-lines { width: 100%; display: grid; margin: 0; border-top: 1px solid rgba(239, 229, 214, 0.16); }
.eb-root .eb-bk-lines div { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid rgba(239, 229, 214, 0.16); font-size: 16px; }
.eb-root .eb-bk-lines dt { color: var(--tan); }
.eb-root .eb-bk-lines dd { margin: 0; text-align: right; }
.eb-root .eb-bk-done-p { color: var(--muted-d); font-size: 16px; max-width: 30em; }
.eb-root .eb-bk-done .eb-pill { margin-top: 6px; color: var(--cream); }
.eb-root .eb-bk-done .eb-anim { opacity: 0; transform: translateY(24px); animation: eb-doneIn 0.9s var(--ease) forwards; }
@keyframes eb-doneIn { to { opacity: 1; transform: none; } }
.eb-root .eb-bk-done.eb-opening { animation: eb-doneWipe 1s cubic-bezier(0.7, 0, 0.2, 1) both; }
@keyframes eb-doneWipe { from { clip-path: circle(0% at var(--cx, 80%) var(--cy, 90%)); } to { clip-path: circle(150% at var(--cx, 80%) var(--cy, 90%)); } }

.eb-root .eb-ghost { position: absolute; z-index: 9; left: 0; top: 0; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; border: 2px solid var(--cream); background: rgba(201, 139, 82, 0.35); box-shadow: 0 0 0 6px rgba(239, 229, 214, 0.08), 0 8px 20px rgba(0, 0, 0, 0.4); opacity: 0; pointer-events: none; }

/* ------------------------------------------------------------------ journey (pinned) */
.eb-root .eb-journey { position: relative; height: calc(var(--design-h, 100svh) * 1.9); background: var(--ember); }
.eb-root .eb-journey-pin { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; max-height: 1000px; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr) minmax(0, 0.9fr); gap: clamp(24px, 3cqi, 56px); padding: clamp(96px, calc(var(--design-h, 100svh) * 0.13), 120px) var(--gut) clamp(40px, calc(var(--design-h, 100svh) * 0.06), 64px); background: radial-gradient(ellipse 50% 60% at 55% 50%, rgba(201, 139, 82, 0.12), transparent 70%), linear-gradient(160deg, var(--ember), var(--ox) 70%); }
.eb-root .eb-j-left { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.eb-root .eb-j-h { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 4.6cqi, 76px); line-height: 1; }
.eb-root .eb-j-stat { margin-top: auto; }
.eb-root .eb-j-num { font-family: var(--serif); font-weight: 300; font-size: clamp(96px, 11cqi, 170px); line-height: 0.85; letter-spacing: -0.03em; }
.eb-root .eb-j-num small { font-size: 0.5em; color: var(--amber); margin-left: 4px; }
.eb-root .eb-j-stat-p { margin-top: 14px; max-width: 22em; color: var(--muted-d); font-size: 16px; }
.eb-root .eb-j-photos { position: relative; border-radius: 6px; overflow: hidden; background: var(--smoke); }
.eb-root .eb-j-photos img { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transform: scale(1.08); transition: opacity 1.1s var(--ease), transform 2.4s var(--ease); }
.eb-root .eb-j-photos img.eb-on { opacity: 1; transform: scale(1); }
.eb-root .eb-j-photo-n { position: absolute; left: 20px; bottom: 16px; z-index: 2; font-size: 13px; letter-spacing: 0.2em; color: var(--cream); text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6); }
.eb-root .eb-j-photo-n span { font-family: var(--serif); font-size: 30px; letter-spacing: 0.04em; }
.eb-root .eb-j-steps { position: relative; align-self: center; display: flex; flex-direction: column; gap: clamp(20px, calc(var(--design-h, 100svh) * 0.034), 34px); padding-left: 34px; }
.eb-root .eb-j-steps li { position: relative; font-size: 16px; line-height: 1.45; color: rgba(239, 229, 214, 0.42); transition: color 0.8s var(--ease); }
.eb-root .eb-j-steps li strong { display: block; font-family: var(--serif); font-size: 28px; font-weight: 500; line-height: 1.1; margin-bottom: 4px; color: rgba(239, 229, 214, 0.5); transition: color 0.8s var(--ease); }
.eb-root .eb-j-steps li.eb-on { color: var(--muted-d); }
.eb-root .eb-j-steps li.eb-on strong { color: var(--cream); }
.eb-root .eb-j-steps li i { position: absolute; left: -34px; top: 10px; width: 11px; height: 11px; margin-left: -5px; border-radius: 50%; background: var(--ember); border: 1px solid rgba(239, 229, 214, 0.4); z-index: 2; transition: background 0.6s, box-shadow 0.8s, border-color 0.6s; }
.eb-root .eb-j-steps li.eb-on i { background: #ffd9a8; border-color: #ffd9a8; box-shadow: 0 0 0 4px rgba(201, 139, 82, 0.25), 0 0 18px 4px rgba(255, 190, 120, 0.7); }
.eb-root .eb-j-line { position: absolute; left: 0; top: 15px; bottom: 30px; width: 1px; background: rgba(239, 229, 214, 0.18); }
.eb-root .eb-j-fill { position: absolute; inset: 0; background: linear-gradient(180deg, #ffd9a8, var(--amber)); transform-origin: top; transform: scaleY(var(--jf, 0)); }

/* ------------------------------------------------------------------ carte carousel (Serenity) */
.eb-root .eb-carte { background: var(--smoke); padding: clamp(80px, calc(var(--design-h, 100svh) * 0.1), 100px) 0 clamp(64px, calc(var(--design-h, 100svh) * 0.08), 88px); text-align: center; overflow: hidden; }
.eb-root .eb-label-c { margin-bottom: 18px; }
.eb-root .eb-carte-h { font-family: var(--serif); font-weight: 400; font-size: clamp(42px, 4.6cqi, 74px); line-height: 1.02; padding: 0 var(--gut); }
.eb-root .eb-orbit { position: relative; height: clamp(300px, 28cqi, 400px); margin: clamp(28px, calc(var(--design-h, 100svh) * 0.04), 44px) 0 18px; }
.eb-root .eb-orbit-track { position: absolute; inset: 0; }
.eb-root .eb-orb { position: absolute; left: 50%; top: 50%; width: clamp(240px, 27cqi, 390px); aspect-ratio: 1; margin: 0; border-radius: 50%; overflow: hidden; transform: translate(-50%, -50%); transition: transform 1.2s cubic-bezier(0.65, 0, 0.25, 1), opacity 1.2s cubic-bezier(0.65, 0, 0.25, 1), filter 1.2s; background: var(--ember); cursor: pointer; padding: 0; }
.eb-root .eb-orb img { width: 100%; height: 100%; }
.eb-root .eb-orb::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: linear-gradient(180deg, transparent 50%, rgba(21, 17, 15, 0.75)); opacity: 0; transition: opacity 1s; }
.eb-root .eb-orb span { position: absolute; left: 0; right: 0; bottom: 13%; z-index: 2; font-family: var(--serif); font-size: clamp(24px, 2.4cqi, 36px); font-style: italic; color: var(--cream); opacity: 0; transition: opacity 0.8s 0.3s; }
.eb-root .eb-orb.eb-is-c::after, .eb-root .eb-orb.eb-is-c span { opacity: 1; }
.eb-root .eb-carte-info { min-height: 92px; padding: 0 var(--gut); }
.eb-root .eb-carte-meta { font-size: 13px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--amber); }
.eb-root .eb-carte-desc { margin: 10px auto 0; max-width: 34em; color: var(--muted-d); }
.eb-root .eb-carte-info.eb-swap p { animation: eb-infoIn 0.9s var(--ease) both; }
.eb-root .eb-carte-info.eb-swap .eb-carte-desc { animation-delay: 0.08s; }
@keyframes eb-infoIn { from { opacity: 0; transform: translateY(12px); } }
.eb-root .eb-carte-ctrl { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 22px; }
.eb-root .eb-round { width: 48px; height: 48px; border-radius: 50%; border: 1px solid rgba(239, 229, 214, 0.3); display: grid; place-items: center; transition: background 0.3s, color 0.3s; }
.eb-root .eb-round:hover { background: var(--cream); color: var(--smoke); }

/* ------------------------------------------------------------------ included (Neva) */
.eb-root .eb-incl { background: var(--cream); color: var(--ink); padding: clamp(72px, calc(var(--design-h, 100svh) * 0.09), 96px) var(--gut); }
.eb-root .eb-incl-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: clamp(32px, calc(var(--design-h, 100svh) * 0.05), 52px); }
.eb-root .eb-incl-h { font-family: var(--display); font-weight: 400; font-size: clamp(44px, 5.4cqi, 84px); line-height: 1; letter-spacing: 0.04em; text-transform: uppercase; }
.eb-root .eb-incl-p { max-width: 28em; color: var(--muted-l); }
.eb-root .eb-cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(10px, 1.2cqi, 18px); }
.eb-root .eb-card { position: relative; aspect-ratio: 3 / 3.9; border-radius: 18px; overflow: hidden; background: var(--smoke); color: var(--cream); display: flex; flex-direction: column; align-items: center; text-align: center; padding: 26px 18px 22px; }
.eb-root .eb-card-img { position: absolute; inset: 0; }
.eb-root .eb-card-img img { transition: transform 1.4s var(--ease); }
.eb-root .eb-card::before { content: ""; position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, rgba(21, 17, 15, 0.82) 0%, rgba(21, 17, 15, 0.35) 24%, rgba(21, 17, 15, 0.1) 40%, rgba(21, 17, 15, 0.1) 62%, rgba(21, 17, 15, 0.75) 100%); }
.eb-root .eb-card h3, .eb-root .eb-card p, .eb-root .eb-card .eb-pill { position: relative; z-index: 2; }
.eb-root .eb-card h3 { font-family: var(--sans); font-size: 14px; font-weight: 500; letter-spacing: 0.24em; text-transform: uppercase; }
.eb-root .eb-card h3, .eb-root .eb-card p { text-shadow: 0 1px 12px rgba(0, 0, 0, 0.7); }
.eb-root .eb-card p { margin-top: 8px; font-family: var(--serif); font-style: italic; font-size: 19px; line-height: 1.3; color: var(--sand); }
.eb-root .eb-card .eb-pill { margin-top: auto; min-height: 40px; font-size: 12px; }

/* ------------------------------------------------------------------ gift */
.eb-root .eb-gift { background: var(--smoke); display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; gap: clamp(32px, 5cqi, 80px); padding: clamp(64px, calc(var(--design-h, 100svh) * 0.08), 88px) var(--gut); overflow: hidden; background-image: radial-gradient(ellipse 45% 70% at 25% 55%, rgba(201, 139, 82, 0.16), transparent 70%); }
.eb-root .eb-gift-stage { perspective: 1400px; display: grid; place-items: center; min-height: clamp(280px, 30cqi, 440px); }
.eb-root .eb-gcard { width: min(100%, 520px); aspect-ratio: 1.6; transform-style: preserve-3d; animation: eb-tilt 9s ease-in-out infinite alternate; }
@keyframes eb-tilt { 0% { transform: rotateX(24deg) rotateY(-22deg) rotateZ(4deg); } 50% { transform: rotateX(10deg) rotateY(6deg) rotateZ(-2deg); } 100% { transform: rotateX(28deg) rotateY(18deg) rotateZ(-6deg); } }
.eb-root .eb-gcard-face { position: relative; width: 100%; height: 100%; border-radius: 18px; overflow: hidden; background: linear-gradient(135deg, #f3eadc, #dccab0 60%, #cfb894); color: var(--ox); box-shadow: 0 60px 80px -30px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.4) inset; padding: 7% 8%; display: grid; grid-template-rows: auto 1fr auto auto; }
.eb-root .eb-gcard-mark { font-family: var(--display); font-size: clamp(30px, 3.4cqi, 50px); letter-spacing: 0.4em; line-height: 1; }
.eb-root .eb-gcard-arc { position: absolute; right: -18%; top: -40%; width: 70%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(42, 15, 12, 0.25); box-shadow: 0 0 0 18px rgba(42, 15, 12, 0.04), 0 0 0 40px rgba(42, 15, 12, 0.03); }
.eb-root .eb-gcard-type { align-self: end; font-family: var(--serif); font-style: italic; font-size: clamp(20px, 2cqi, 28px); }
.eb-root .eb-gcard-val { font-family: var(--serif); font-weight: 500; font-size: clamp(34px, 3.8cqi, 56px); line-height: 1.05; }
.eb-root .eb-gcard-for { font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; }
.eb-root .eb-gcard-no { position: absolute; right: 8%; bottom: 7%; font-size: 12px; letter-spacing: 0.12em; opacity: 0.7; }
.eb-root .eb-gcard-sheen { position: absolute; inset: -50%; background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.45) 50%, transparent 60%); animation: eb-sheen 6s ease-in-out infinite; }
@keyframes eb-sheen { 0%, 30% { transform: translateX(-60%); } 70%, 100% { transform: translateX(60%); } }
.eb-root .eb-gift-copy { display: flex; flex-direction: column; gap: 22px; }
.eb-root .eb-gift-h { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 4.6cqi, 74px); line-height: 1; }
.eb-root .eb-gift-p { color: var(--muted-d); max-width: 30em; }
.eb-root .eb-amounts { display: flex; flex-wrap: wrap; gap: 8px; }
.eb-root .eb-amounts button { min-height: 42px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(239, 229, 214, 0.25); font-size: 15px; transition: background 0.4s var(--ease), color 0.4s, border-color 0.4s; }
.eb-root .eb-amounts button:hover { border-color: rgba(239, 229, 214, 0.6); }
.eb-root .eb-amounts button[aria-checked="true"] { background: var(--cream); color: var(--smoke); border-color: var(--cream); }
.eb-root .eb-gift-act { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
.eb-root .eb-gift-note { font-size: 15px; color: var(--sand); }

/* ------------------------------------------------------------------ visit */
.eb-root .eb-visit { background: var(--sand); color: var(--ink); padding: clamp(72px, calc(var(--design-h, 100svh) * 0.09), 96px) var(--gut); }
.eb-root .eb-visit-h { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 4.8cqi, 76px); line-height: 1; margin-bottom: clamp(32px, calc(var(--design-h, 100svh) * 0.05), 52px); }
.eb-root .eb-visit-h em { color: #8a4b26; }
.eb-root .eb-visit-grid { display: grid; grid-template-columns: 1fr 1fr 1.35fr; gap: clamp(24px, 3cqi, 48px); align-items: stretch; }
.eb-root .eb-visit-col { display: flex; flex-direction: column; gap: 16px; border-top: 1px solid rgba(42, 22, 16, 0.3); padding-top: 20px; }
.eb-root .eb-hours div { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid rgba(42, 22, 16, 0.16); }
.eb-root .eb-hours dt { color: var(--muted-l); }
.eb-root .eb-hours dd { margin: 0; font-family: var(--serif); font-size: 22px; font-weight: 500; line-height: 1.2; }
.eb-root .eb-addr { font-family: var(--serif); font-size: 30px; line-height: 1.15; font-weight: 500; }
.eb-root .eb-visit-small { color: var(--muted-l); font-size: 16px; }
.eb-root .eb-visit-links { display: flex; flex-direction: column; gap: 4px; font-size: 16px; }
.eb-root .eb-visit-links a { border-bottom: 1px solid rgba(42, 22, 16, 0.3); align-self: flex-start; }
.eb-root .eb-map { position: relative; border-radius: 18px; overflow: hidden; min-height: 280px; }
.eb-root .eb-map svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.eb-root .eb-map-pulse { transform-origin: 196px 160px; animation: eb-pulse 2.8s ease-out infinite; }
@keyframes eb-pulse { from { transform: scale(0.4); opacity: 0.7; } to { transform: scale(2.4); opacity: 0; } }
.eb-root .eb-map-tag { position: absolute; left: 50%; top: calc(53% + 26px); transform: translateX(-50%); background: var(--cream); color: var(--ink); border-radius: 999px; padding: 6px 14px; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; white-space: nowrap; }

/* ------------------------------------------------------------------ footer */
.eb-root .eb-foot { background: var(--ox); padding: clamp(56px, calc(var(--design-h, 100svh) * 0.08), 80px) var(--gut) 28px; overflow: hidden; }
.eb-root .eb-foot-row { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
.eb-root .eb-foot-line { font-family: var(--serif); font-size: clamp(24px, 2.2cqi, 32px); line-height: 1.2; }
.eb-root .eb-foot-line em { color: var(--amber); }
.eb-root .eb-foot-links { display: flex; gap: 28px; flex-wrap: wrap; font-size: 13px; letter-spacing: 0.2em; text-transform: uppercase; }
.eb-root .eb-foot-links a:hover { color: var(--amber); }
.eb-root .eb-foot-mark { font-family: var(--display); font-size: clamp(92px, 23.4cqi, 340px); line-height: 0.9; letter-spacing: 0.17em; margin: clamp(28px, calc(var(--design-h, 100svh) * 0.04), 48px) -0.17em 0 0; text-align: center; color: var(--cream); white-space: nowrap; }
.eb-root .eb-foot-small { margin-top: 24px; padding-top: 18px; border-top: 1px solid rgba(239, 229, 214, 0.14); font-size: 13px; color: rgba(239, 229, 214, 0.7); }

/* ------------------------------------------------------------------ responsive */
@container (max-width: 1180px) {
  .eb-root .eb-nav-links { display: none; }
  .eb-root .eb-book { grid-template-columns: 1fr; }
  .eb-root .eb-book-head { max-width: 640px; }
  .eb-root .eb-book-facts { grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .eb-root .eb-journey-pin { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .eb-root .eb-j-photos { display: none; }
}
@container (max-width: 860px) {
  .eb-root .eb-scroll { font-size: 16px; }
  .eb-root .eb-nav { height: 60px; }
  .eb-root .eb-nav-phone { display: none; }
  .eb-root .eb-nav-mark { font-size: 22px; }
  .eb-root .eb-nav .eb-pill { min-height: 36px; padding: 0 14px; font-size: 12px; letter-spacing: 0.12em; }
  .eb-root .eb-hero { min-height: 600px; }
  .eb-root .eb-hero-title { letter-spacing: 0.1em; margin-right: -0.1em; }
  .eb-root .eb-hero-kicker { font-size: 12px; letter-spacing: 0.2em; }
  .eb-root .eb-hero-foot { flex-direction: column; align-items: center; }
  .eb-root .eb-hero-note { display: none; }
  .eb-root .eb-hero-pills { flex-wrap: wrap; justify-content: center; border-radius: 26px; max-width: 360px; }
  .eb-root .eb-hero-pills a { min-height: 38px; padding: 0 14px; font-size: 12px; letter-spacing: 0.14em; }
  .eb-root .eb-intro { grid-template-columns: 1fr; max-height: none; }
  .eb-root .eb-intro-left { border-right: 0; padding-top: 72px; }
  .eb-root .eb-intro-mark { display: none; }
  .eb-root .eb-intro-panels { grid-template-columns: 1fr; }
  .eb-root .eb-panel { aspect-ratio: 16 / 11; border-right: 0; border-bottom: 1px solid rgba(21, 17, 15, 0.6); }
  .eb-root .eb-panel-n { font-size: 56px; margin-bottom: 4px; }
  .eb-root .eb-book { padding-top: 72px; padding-bottom: 72px; }
  .eb-root .eb-book-facts { display: none; }
  .eb-root .eb-hero-kicker .eb-k-long { display: none; }
  .eb-root .eb-bk { border-radius: 22px; padding: 18px; }
  .eb-root .eb-bk-grid { grid-template-columns: 1fr; }
  .eb-root .eb-rit { padding: 13px 14px; gap: 10px; }
  .eb-root .eb-rit-name { font-size: 21px; }
  .eb-root .eb-days { gap: 4px; }
  .eb-root .eb-day b { font-size: 21px; }
  .eb-root .eb-day small { font-size: 12px; letter-spacing: 0.04em; }
  .eb-root .eb-slots { grid-template-columns: repeat(3, 1fr); }
  .eb-root .eb-legend-key { flex-wrap: wrap; }
  .eb-root .eb-bk-bar { flex-wrap: wrap; gap: 14px; }
  .eb-root .eb-bk-sum { flex-basis: 100%; font-size: 19px; }
  .eb-root .eb-bk-total { align-items: flex-start; }
  .eb-root .eb-bk-go { margin-left: auto; }
  .eb-root .eb-bk-done { padding: 20px; }
  .eb-root .eb-bk-done-in { grid-template-columns: 1fr; grid-template-areas: "lab" "h" "code" "lines" "p" "btn"; gap: 12px; }
  .eb-root .eb-bk-code strong { font-size: 30px; letter-spacing: 0.1em; }
  .eb-root .eb-journey { height: calc(var(--design-h, 100svh) * 2.6); }
  .eb-root .eb-journey-pin { grid-template-columns: 1fr; grid-template-rows: auto auto 1fr; gap: 18px; padding-top: 84px; padding-bottom: 28px; }
  .eb-root .eb-j-left { gap: 10px; }
  .eb-root .eb-j-h { font-size: 38px; }
  .eb-root .eb-j-stat { display: flex; align-items: center; gap: 16px; margin-top: 4px; }
  .eb-root .eb-j-num { font-size: 72px; }
  .eb-root .eb-j-stat-p { margin-top: 0; font-size: 15px; }
  .eb-root .eb-j-photos { display: block; height: calc(var(--design-h, 100svh) * 0.22); min-height: 150px; }
  .eb-root .eb-j-steps { align-self: start; gap: 12px; padding-left: 28px; }
  .eb-root .eb-j-steps li { font-size: 15px; line-height: 1.35; }
  .eb-root .eb-j-steps li strong { font-size: 22px; display: inline; margin-right: 6px; }
  .eb-root .eb-j-steps li i { left: -28px; top: 8px; }
  .eb-root .eb-orbit { height: 300px; }
  .eb-root .eb-orb { width: 240px; }
  .eb-root .eb-carte-info { min-height: 130px; }
  .eb-root .eb-incl-head { flex-direction: column; align-items: flex-start; gap: 16px; }
  .eb-root .eb-cards { grid-template-columns: 1fr 1fr; }
  .eb-root .eb-card { padding: 18px 10px 14px; }
  .eb-root .eb-card h3 { font-size: 12px; letter-spacing: 0.14em; }
  .eb-root .eb-card p { font-size: 16px; }
  .eb-root .eb-card .eb-pill { padding: 0 12px; font-size: 12px; letter-spacing: 0.1em; min-height: 36px; }
  .eb-root .eb-gift { grid-template-columns: 1fr; }
  .eb-root .eb-gift-stage { min-height: 240px; }
  .eb-root .eb-visit-grid { grid-template-columns: 1fr; }
  .eb-root .eb-map { min-height: 270px; }
  .eb-root .eb-gcard-no { display: none; }
  .eb-root .eb-foot-row { flex-direction: column; align-items: flex-start; }
  .eb-root .eb-foot-links { gap: 18px; }
}

.eb-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.eb-root>.eb-frame{position:absolute;inset:0;overflow:hidden}
.eb-root>.eb-frame>.eb-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.eb-root>.eb-frame>.eb-scroll::-webkit-scrollbar{display:none}
.eb-root.eb-flow{height:auto;overflow:visible}
.eb-root.eb-flow>.eb-frame{position:relative;inset:auto;overflow:visible}
.eb-root.eb-flow>.eb-frame>.eb-scroll{position:static;overflow:visible}
.eb-root.eb-flow .eb-ov{position:fixed}`;
