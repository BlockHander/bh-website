"use client";
// Construct Design · lumen-dental. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lumen-dental

/**
 * LUMEN DENTAL · website (an industry template: the whole page, scrolling in its own box)
 *
 * The site of Lumen Dental Studio, the practice of Dr. Adrian Kovač, an oral surgeon and implantologist in River
 * North, Chicago. It is for adults weighing an implant, veneers or a full new arch, who are nervous about the chair
 * and the bill. White and light-grey rounded panels, one ink, and lime as the signal: everything you can press or
 * that is "yours" is lime.
 *
 * In order: a rounded grey hero panel with the surgeon's portrait, his name set huge, two counters, three floating
 * glass badges and a lime "Book a consultation"; "What brings patients to me", a pinned fan of five treatment cards
 * that spreads open as you scroll (arrows shift it); "Implants for every clinical case", a glass jaw model inside
 * slowly orbiting rings with four notes that appear one by one; the treatment planner; "When full-arch restoration
 * is the right answer", six cards sliding with the scroll over a giant ghost "All-on-4"; "Nervous? Good." with three
 * tiles (IV sedation, a 10 year warranty, 0% financing), each with a before and after line; 4.9 stars and a
 * marquee of reviews; the clinic photo with address and hours; and a near-black footer, "One CT scan. Every
 * answer." A dark pill bar with "Get a consultation" rises from the bottom once the hero is past.
 *
 * The planner is the widget: pick a treatment, tap teeth on a drawn upper arch (14 teeth, numbered), toggle
 * sedation and choose 12, 24 or 36 months; a dark card counts the price range and the monthly payment, then takes
 * a mobile number and confirms a free CT consult. When it scrolls in, a lime cursor demos it: Veneers, the six front
 * teeth, 24 months, types a number and reserves. Any real press stops the demo. "Learn more" on the technology
 * notes and the fan cards preselect a treatment and glide down to the planner.
 *
 * One file, React only. Typeface from Google Fonts (loaded in the CSS): Onest (300 to 800).
 *
 *   <LumenDental />
 *   <LumenDental flow tour={false} autoplay={false} accent="#7fe3d6" />
 *
 * Props
 *   accent    the page's accent colour                          "#c6f24a"
 *   images    where its pictures live                           "/design/websites/lumen-dental/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: Tab reaches every control; arrow keys move between treatments and between terms; Enter or Space toggles a
 * focused tooth. Reduced motion: every reveal, count, headline and note is shown finished, the cursor never demos
 * and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type LumenDentalProps = {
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
    if (el.classList.contains("ld-is-split")) return;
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
            word.className = "ld-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "ld-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "ld-kwi";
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
    el.classList.add("ld-is-split");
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
    for (const h of headers) h.classList.toggle("ld-is-scrolled", env.sy() > 40);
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

  // hero intro: CSS keyframes start on the first frame (so the film clock plays them from t=0)
  requestAnimationFrame(() => frame.classList.add("ld-is-go"));
  const $ = (s?: any, r: any = frame) => r.querySelector(s);
  const $$ = (s?: any, r: any = frame) => [...r.querySelectorAll(s)];
  const clamp = Kit.clamp;
  const money = (v?: any) => "$" + Math.round(v).toLocaleString("en-US");

  // run fn once, the first time el's top crosses `frac` of the viewport height
  const when = (el?: any, frac?: any, fn?: any) => {
    let done = false;
    Kit.loop(() => {
      if (done) return;
      const r = env.rect(el);
      if (r.top < env.vh() * frac && r.bottom > 0) { done = true; fn(); }
    });
  };

  // ---- mobile menu -----------------------------------------------------------------------------------------
  const burger = $("#ld-burger"), links = $("#ld-navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    links.classList.toggle("ld-open", open);
  });
  links.addEventListener("click", (e?: any) => { if (e.target.closest("a")) { burger.setAttribute("aria-expanded", "false"); links.classList.remove("ld-open"); } });

  // ---- fan of cards (scroll-linked, pinned) ----------------------------------------------------------------
  const fanWrap = $(".ld-fan-wrap"), cards = $$("#ld-fan .ld-card"), C = 2;
  const prev = $("#ld-fanPrev"), next = $("#ld-fanNext");
  let shift = 0, shiftT = 0;
  const setShift = (v?: any) => { shiftT = clamp(v, -C, cards.length - 1 - C); prev.disabled = shiftT <= -C; next.disabled = shiftT >= cards.length - 1 - C; };
  prev.addEventListener("click", () => setShift(shiftT - 1));
  next.addEventListener("click", () => setShift(shiftT + 1));
  setShift(0);
  Kit.loop((t?: any, dt?: any) => {
    const r = env.rect(fanWrap), H = env.vh();
    if (r.bottom < -100 || r.top > H + 100) return;
    const pin = clamp(-r.top / Math.max(1, r.height - H));
    const arrive = clamp((H - r.top) / H);
    const open = Kit.ease.inOut(clamp((pin - 0.04) / 0.62));
    shift += (shiftT - shift) * Math.min(1, dt / 120);
    const cw = cards[0].offsetWidth, mobile = env.vw() < 860;
    const spread = cw * (mobile ? 0.56 : 0.76);
    cards.forEach((c?: any, i?: any) => {
      const k = i - C - shift, ak = Math.abs(k);
      const x = k * (16 + (spread - 16) * open);
      const y = (1 - open) * (ak * 6 + 24) + open * (ak * ak * 12 + ak * 18) + (1 - Kit.ease.out(arrive)) * 160;
      const rot = k * (3 + 6 * open);
      const s = 1 - Math.min(ak, 2) * 0.035;
      c.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      c.style.zIndex = String(100 - Math.round(ak * 10));
    });
  });

  // ---- technology: annotations appear in sequence ----------------------------------------------------------
  const anns = [".ld-ann-2", ".ld-ann-1", ".ld-ann-3", ".ld-ann-4"].map((s?: any) => $(s));
  // reduced motion: the four notes are simply there
  if (env.mq("(prefers-reduced-motion: reduce)").matches) anns.forEach((a?: any) => a.classList.add("ld-on"));
  else when($("#ld-techStage"), 0.62, async () => { for (const a of anns) { a.classList.add("ld-on"); await Kit.wait(420); } });

  // ---- treatment planner -----------------------------------------------------------------------------------
  const TREAT: any = {
    implant: { name: "Single implant", per: [4200, 5400], surg: true, visits: (n?: any) => (n <= 2 ? "4" : "5"), time: "4–6 months", tip: "Every implant is planned on your CT scan first: bone, nerve and sinus are mapped before anything is placed." },
    allon4: { name: "All-on-4", flat: [22000, 28000], surg: true, arch: true, visits: () => "5", time: "Same day · final in 5 mo", tip: "Four implants carry a fixed twelve-tooth bridge. Your temporary teeth go in the same day." },
    veneers: { name: "Veneers", per: [1600, 2200], visits: () => "3", time: "3–4 weeks", tip: "Most smiles start with the front six, canine to canine. Thin porcelain, minimal reshaping." },
    whitening: { name: "Whitening", flat: [650, 850], arch: true, visits: () => "1", time: "Same day, 90 min", tip: "In-office whitening for both arches in one 90-minute visit. Take-home trays included." },
    aligners: { name: "Clear aligners", flat: [4800, 6800], arch: true, visits: () => "6–8", time: "6–12 months", tip: "Aligners for both jaws. A 3D scan replaces putty impressions, check-ins take fifteen minutes." },
  };
  const APR: any = { 12: 0, 24: 0, 36: 0.079 };
  const S: any = { t: "implant", teeth: new Set([3]), sed: false, term: 12, last: 3 };

  // build the arch: 14 upper teeth (Universal #2–#15) along an elliptical arc, front teeth at the top
  const TEETH = [
    [2, "second molar", 44, 50], [3, "first molar", 47, 52], [4, "second premolar", 32, 42], [5, "first premolar", 32, 42],
    [6, "canine", 31, 38], [7, "lateral incisor", 27, 30], [8, "central incisor", 34, 30],
  ];
  const ALL = [...TEETH.map(([n, nm, w, d]: any = {}) => ({ n, name: "Upper right " + nm, w, d })), ...TEETH.slice().reverse().map(([n, nm, w, d]: any = {}) => ({ n: 17 - n, name: "Upper left " + nm, w, d }))];
  const svg = $("#ld-arch"), NS = "http://www.w3.org/2000/svg";
  const cx = 220, cy = 236, a = 156, b = 206, t0 = Math.PI + 0.33, t1 = -0.33;
  const pt = (t?: any) => [cx + a * Math.cos(t), cy - b * Math.sin(t)];
  const samples: any = []; let L = 0, [px, py] = pt(t0);
  for (let i = 0; i <= 600; i++) { const t = t0 + (t1 - t0) * (i / 600); const [x, y] = pt(t); L += Math.hypot(x - px, y - py); samples.push({ t, s: L }); px = x; py = y; }
  const gap = 4, sumW = ALL.reduce((s?: any, q?: any) => s + q.w, 0), k = (L - gap * (ALL.length - 1)) / sumW;
  const tAt = (s?: any) => { let lo = 0, hi = samples.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (samples[m].s < s) lo = m; else hi = m; } return samples[hi].t; };
  const toothEls = new Map();
  let acc = 0;
  for (const q of ALL) {
    const w = q.w * k, d = q.d * (k * 0.92), sC = acc + w / 2; acc += w + gap;
    const t = tAt(sC), [x, y] = pt(t);
    const dx = a * Math.sin(t), dy = b * Math.cos(t); const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    let nx = -dy, ny = dx; const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
    if (nx * (cx - x) + ny * (cy - 40 - y) < 0) { nx = -nx; ny = -ny; }
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "ld-tooth"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "checkbox");
    g.setAttribute("aria-label", `${q.name} (#${q.n})`); g.dataset.n = q.n;
    const inner = document.createElementNS(NS, "g"); inner.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    const rc = document.createElementNS(NS, "rect");
    const rx = Math.min(w, d) * (q.d > 40 ? 0.34 : 0.46);
    rc.setAttribute("x", (-w / 2).toFixed(1)); rc.setAttribute("y", (-d / 2).toFixed(1)); rc.setAttribute("width", w.toFixed(1)); rc.setAttribute("height", d.toFixed(1)); rc.setAttribute("rx", rx.toFixed(1));
    inner.appendChild(rc);
    if (q.d > 40) {
      const f = document.createElementNS(NS, "path");
      const fw = w * 0.22;
      f.setAttribute("d", q.w > 40 ? `M${-fw} -6 Q0 0 ${fw} -6 M0 -2 L0 ${d * 0.22}` : `M${-fw} 0 Q0 4 ${fw} 0`);
      f.setAttribute("class", "ld-tooth-in"); inner.appendChild(f);
    }
    g.appendChild(inner);
    const lab = document.createElementNS(NS, "text");
    lab.setAttribute("class", "ld-tnum"); lab.setAttribute("x", (x + nx * (d / 2 + 13)).toFixed(1)); lab.setAttribute("y", (y + ny * (d / 2 + 13)).toFixed(1));
    lab.textContent = q.n;
    g.appendChild(lab);
    svg.appendChild(g);
    toothEls.set(q.n, { g, q });
  }

  const treatBtns = $$("#ld-treats button"), termBtns = $$("#ld-terms button"), sedBtn = $("#ld-sedation");
  const out: any = { name: $("#ld-outName"), price: $("#ld-outPrice"), visits: $("#ld-outVisits"), time: $("#ld-outTime"), monthly: $("#ld-outMonthly"), terms: $("#ld-outTerms") };
  const shown: any = { lo: 0, hi: 0, m: 0 }; let tok = 0;

  function calc() {
    const T = TREAT[S.t], n = T.arch ? 14 : S.teeth.size;
    let lo: any, hi: any;
    if (T.per) { lo = T.per[0] * n; hi = T.per[1] * n; } else { [lo, hi] = T.flat; }
    if (S.sed && (T.arch || n > 0)) { const add = T.surg ? 650 : 250; lo += add; hi += add; }
    const mid = (lo + hi) / 2, r = APR[S.term] / 12;
    const m = !lo ? 0 : r ? (mid * r) / (1 - Math.pow(1 + r, -S.term)) : mid / S.term;
    return { T, n, lo, hi, m };
  }
  function render() {
    const { T, n, lo, hi, m } = calc();
    treatBtns.forEach((b?: any) => b.setAttribute("aria-checked", String(b.dataset.t === S.t)));
    termBtns.forEach((b?: any) => b.setAttribute("aria-checked", String(+b.dataset.m === S.term)));
    sedBtn.setAttribute("aria-checked", String(S.sed));
    $("#ld-sedNote").textContent = T.surg ? "IV sedation · +$650" : "Oral sedation · +$250";
    svg.classList.toggle("ld-locked", !!T.arch);
    for (const [num, { g }] of toothEls) { const on = T.arch || S.teeth.has(num); g.classList.toggle("ld-on", on); g.setAttribute("aria-checked", String(on)); g.setAttribute("aria-disabled", String(!!T.arch)); }
    $("#ld-archHint").textContent = T.arch ? "whole arch included" : "tap to select";
    $("#ld-toothCount").textContent = n;
    $("#ld-toothWord").textContent = T.arch ? "teeth · full arch" : n === 1 ? "tooth" : "teeth";
    $("#ld-toothLast").textContent = T.arch ? (S.t === "allon4" ? "on four implants" : "upper and lower") : n ? toothEls.get(S.last)?.q.name || "" : "Nothing selected yet";
    out.name.textContent = T.name;
    $("#ld-archTip").textContent = T.tip;
    out.visits.textContent = n || T.arch ? T.visits(n) : "–";
    out.time.textContent = T.time;
    out.terms.textContent = `${S.term} months · ${APR[S.term] ? (APR[S.term] * 100).toFixed(1) + "%" : "0%"} APR · $0 down`;
    const from: any = { ...shown }, id = ++tok;
    Kit.tween(700, (p?: any) => {
      if (id !== tok) return;
      shown.lo = from.lo + (lo - from.lo) * p; shown.hi = from.hi + (hi - from.hi) * p; shown.m = from.m + (m - from.m) * p;
      out.price.textContent = lo ? `${money(shown.lo)} – ${money(shown.hi)}` : "Tap a tooth";
      out.monthly.textContent = money(shown.m);
    }, Kit.ease.expo);
  }
  function toggleTooth(num?: any) {
    if (TREAT[S.t].arch) return;
    if (S.teeth.has(num)) S.teeth.delete(num); else { S.teeth.add(num); S.last = num; }
    const g = toothEls.get(num).g; g.classList.remove("ld-pulse"); void g.getBBox(); g.classList.add("ld-pulse");
    render();
  }
  treatBtns.forEach((b?: any) => b.addEventListener("click", () => { const prevT = S.t; S.t = b.dataset.t; if (S.t !== prevT && TREAT[S.t].per) S.teeth.clear(); if (S.t === "implant" && !S.teeth.size) { S.teeth.add(3); S.last = 3; } render(); }));
  termBtns.forEach((b?: any) => b.addEventListener("click", () => { S.term = +b.dataset.m; render(); }));
  sedBtn.addEventListener("click", () => { S.sed = !S.sed; render(); });
  $("#ld-clearTeeth").addEventListener("click", () => { S.teeth.clear(); render(); });
  svg.addEventListener("click", (e?: any) => { const g = e.target.closest(".ld-tooth"); if (g) toggleTooth(+g.dataset.n); });
  svg.addEventListener("keydown", (e?: any) => { const g = e.target.closest(".ld-tooth"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleTooth(+g.dataset.n); } });
  // keyboard: arrow keys move between radio buttons
  for (const group of [treatBtns, termBtns]) group.forEach((b?: any, i?: any) => b.addEventListener("keydown", (e?: any) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return; e.preventDefault(); const nb = group[(i + d + group.length) % group.length]; nb.focus(); nb.click();
  }));

  // phone + reserve
  const phone = $("#ld-phone"), form = $("#ld-reserve"), err = $("#ld-phoneErr"), confirm = $("#ld-confirm");
  const fmtPhone = (v?: any) => { let d = v.replace(/\D/g, ""); if (d.length > 10 && d[0] === "1") d = d.slice(1); d = d.slice(0, 10); if (d.length < 4) return d.length ? "(" + d : ""; if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`; return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`; };
  phone.addEventListener("input", () => { phone.value = fmtPhone(phone.value); if (err.textContent) { err.textContent = ""; phone.removeAttribute("aria-invalid"); } });
  form.addEventListener("submit", (e?: any) => {
    e.preventDefault();
    const { T, n, lo, hi } = calc();
    if (!T.arch && !n) { err.textContent = "Tap at least one tooth on the arch first."; return; }
    if (phone.value.replace(/\D/g, "").length !== 10) { err.textContent = "Enter a 10-digit mobile number so we can text you a time."; phone.setAttribute("aria-invalid", "true"); phone.focus({ preventScroll: true }); return; }
    $("#ld-confirmText").textContent = `${T.name}${T.per ? ` · ${n} ${n === 1 ? "tooth" : "teeth"}` : ""} · ${money(lo)}–${money(hi)}. We will text ${phone.value} within one business hour to pick your CT time.`;
    form.hidden = true; confirm.hidden = false;
  });
  $("#ld-again").addEventListener("click", () => { confirm.hidden = true; form.hidden = false; phone.value = ""; });

  // jump-to-planner buttons on the fan cards and the technology notes
  const goPlan = (t?: any, sed?: any) => {
    stopDemo();
    S.t = t; if (TREAT[t].per && t !== "implant") S.teeth.clear(); if (t === "implant" && !S.teeth.size) { S.teeth.add(3); S.last = 3; }
    if (sed) S.sed = true;
    confirm.hidden = true; form.hidden = false;
    render();
    const y0 = env.sy(), y1 = env.rect($("#ld-planner")).top + env.sy();
    Kit.tween(900, (p?: any) => env.scrollTo(y0 + (y1 - y0) * p), Kit.ease.inOut);
  };
  $$("[data-treat]").forEach((b?: any) => b.addEventListener("click", () => goPlan(b.dataset.treat, b.dataset.sed)));
  render();

  // ---- the self-demo: Veneers, six front teeth, 24 months, phone, reserve -----------------------------------
  const panel = $("#ld-plPanel"), cursor = $("#ld-cursor");
  let touched = false, cur: any = null;
  const stopDemo = () => { touched = true; cursor.classList.remove("ld-show"); };
  panel.addEventListener("pointerdown", (e?: any) => { if (e.isTrusted) stopDemo(); }, true);
  panel.addEventListener("keydown", (e?: any) => { if (e.isTrusted) stopDemo(); }, true);
  const centre = (el?: any) => { const r = env.rect(el), p = env.rect(panel); return [r.left + r.width / 2 - p.left, r.top + r.height / 2 - p.top]; };
  const place = ([x, y]: any = {}) => (cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`);
  const moveTo = async (el?: any, ms: any = 520) => {
    const to = centre(el), from = cur || [to[0] - 120, to[1] + 90];
    await Kit.tween(ms, (p?: any) => { cur = [from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * p]; place(cur); }, Kit.ease.inOut);
  };
  const tap = async (el?: any) => {
    cursor.classList.remove("ld-tap"); void cursor.offsetWidth; cursor.classList.add("ld-tap");
    await Kit.wait(110);
    if (touched) return;
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  };
  async function demo() {
    await Kit.wait(350);
    if (touched) return;
    cursor.classList.add("ld-show");
    const steps = [
      [$('#ld-treats [data-t="veneers"]'), 560, 260],
      ...[6, 7, 8, 9, 10, 11].map((n?: any, i?: any) => [toothEls.get(n).g.querySelector("rect"), i ? 300 : 520, 90]),
      [$('#ld-terms [data-m="24"]'), 520, 420],
    ];
    for (const [el, ms, after] of steps) {
      if (touched) return;
      await moveTo(el, ms); if (touched) return;
      await tap(el.closest(".ld-tooth") || el); await Kit.wait(after);
    }
    if (touched) return;
    await moveTo(phone, 460); await tap(phone);
    if (touched) return;
    await Kit.typeInto(phone, "3125550193", 26);
    await Kit.wait(200);
    const submit = form.querySelector('button[type="submit"]');
    if (touched) return;
    await moveTo(submit, 460); if (touched) return;
    cursor.classList.remove("ld-tap"); void cursor.offsetWidth; cursor.classList.add("ld-tap");
    await Kit.wait(120);
    if (touched) return;
    form.requestSubmit();
    await Kit.wait(900);
    cursor.classList.remove("ld-show");
  }
  if (autoplay) when($(".ld-pl-grid"), 0.78, demo);

  // ---- sticky bottom bar -----------------------------------------------------------------------------------
  const bar = $("#ld-stickybar"), heroPanel = $(".ld-hero-panel"), foot = $("#ld-footer");
  bar.inert = true;
  let barOn = false;
  Kit.loop(() => {
    const on = env.sy() > heroPanel.offsetHeight * 0.7 && env.rect(foot).top > env.vh() - 60;
    if (on !== barOn) { barOn = on; bar.classList.toggle("ld-show", on); bar.inert = !on; bar.setAttribute("aria-hidden", String(!on)); }
  });

}

/* ================================================================ the design */
export default function LumenDental({
  accent = "#c6f24a",
  images = "/design/websites/lumen-dental/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: LumenDentalProps) {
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
    frame.classList.add("ld-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#ld-top" ? 0 : from;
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
    <div ref={rootRef} className={`ld-root${flow ? " ld-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="ld-frame" style={{ "--lime": accent } as CSSProperties}>
          <div className="ld-stickybar ld-ov" id="ld-stickybar">
            <span className="ld-sb-ico">
              <svg viewBox="0 0 24 24">
                <path d="M7.6 6.2c1.7-1.1 3.1-.4 4.4.3 1.3-.7 2.7-1.4 4.4-.3 1.8 1.3 1.5 3.9.8 6-.6 1.8-1 4.4-1.8 5.3-.9.9-1.5-.4-1.9-1.8-.4-1.3-.7-2.1-1.5-2.1s-1.1.8-1.5 2.1c-.4 1.4-1 2.7-1.9 1.8-.8-.9-1.2-3.5-1.8-5.3-.7-2.1-1-4.7.8-6z" fill="none" style={{ stroke: "var(--lime)" }} strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <p>Not sure which treatment fits?<br /><span>A free CT consult answers it.</span></p>
            <a className="ld-btn-lime ld-btn-s" href="#ld-planner">Get a consultation{" "}<span className="ld-plus">+</span></a>
          </div>
        <div ref={scrollRef} className="ld-scroll" data-design-scroll="">
            <header className="ld-nav" id="ld-top">
              <a className="ld-logo" href="#ld-top" aria-label="Lumen Dental Studio, home">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="20" style={{ fill: "var(--lime)" }} />
                  <path d="M13.2 12.6c2.4-1.6 4.4-.6 6.8.4 2.4-1 4.4-2 6.8-.4 2.6 1.8 2.2 5.6 1.2 8.6-.9 2.6-1.4 6.3-2.6 7.6-1.3 1.3-2.2-.6-2.8-2.6-.5-1.8-1-3-2.6-3s-2.1 1.2-2.6 3c-.6 2-1.5 3.9-2.8 2.6-1.2-1.3-1.7-5-2.6-7.6-1-3-1.4-6.8 1.2-8.6z" fill="none" stroke="#15171a" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                {" "}
                <span>Lumen{" "}<em>Dental Studio</em></span>
              </a>
              <nav className="ld-nav-links" id="ld-navLinks" aria-label="Main">
                <a href="#ld-treatments">Treatments</a>
                {" "}
                <a href="#ld-technology">Technology</a>
                {" "}
                <a href="#ld-planner">Planner</a>
                {" "}
                <a href="#ld-all-on-4">All-on-4</a>
                {" "}
                <a href="#ld-clinic">Clinic</a>
              </nav>
              <div className="ld-nav-end">
                <a className="ld-pill-glass" href="tel:+13125550148">(312) 555-0148</a>
                {" "}
                <a className="ld-round-lime" href="#ld-planner" aria-label="Book a consultation">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </a>
                {" "}
                <button className="ld-burger" id="ld-burger" aria-expanded="false" aria-controls="ld-navLinks" aria-label="Menu">
                  <span />
                  <span />
                </button>
              </div>
            </header>
            <main id="ld-main">
              {/* HERO ============================================================== */}
              <section className="ld-hero" aria-labelledby="ld-h-name" data-stop="0">
                <div className="ld-hero-panel">
                  <div className="ld-hero-photo">
                    <img src={img("dentist.webp")} alt="Dr. Adrian Kovač in a white coat over navy scrubs, hands clasped, smiling" width="2368" height="1776" />
                  </div>
                  <div className="ld-hero-copy">
                    <p className="ld-chip" data-r="up" data-d="350" data-dist="16">Oral surgeon &amp; implantologist</p>
                    <h1 id="ld-h-name" aria-label="Adrian Kovač">
                      <span className="ld-ln">
                        <span className="ld-tone-light" data-r="rise" data-d="300" data-dur="1100">Adrian</span>
                      </span>
                      {" "}
                      <span className="ld-ln">
                        <span data-r="rise" data-d="440" data-dur="1100">Kova<span className="ld-cv">c</span></span>
                      </span>
                    </h1>
                    <p className="ld-hero-sub" data-r="up" data-d="700" data-dist="20">Implants and full-arch restoration in River North, Chicago. The precision starts before the first incision: every case is planned in 3D first.</p>
                    <div className="ld-hero-cta" data-r="up" data-d="820" data-dist="20">
                      <a className="ld-btn-lime" href="#ld-planner">Book a consultation{" "}<span className="ld-plus" aria-hidden="true">+</span></a>
                      {" "}
                      <a className="ld-btn-ghost" href="#ld-treatments">See treatments</a>
                    </div>
                  </div>
                  <div className="ld-stats" data-r="up" data-d="950" data-dist="20">
                    <p>
                      <b>
                        <span data-count="20" data-d="1000" data-dur="1600">0</span>
                        <i>+</i>
                      </b>
                      <span>years in<br />oral surgery</span>
                    </p>
                    <p>
                      <b>
                        <span data-count="600" data-d="1100" data-dur="1800">0</span>
                        <i>+</i>
                      </b>
                      <span>implants placed<br />every year</span>
                    </p>
                  </div>
                  <div className="ld-badge ld-badge-1" data-r="right" data-d="1050" data-dist="60">
                    <div className="ld-float">
                      <span className="ld-badge-ico">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z" style={{ fill: "var(--lime)" }} />
                          <path d="M8.5 12.2l2.3 2.3 4.7-4.8" fill="none" stroke="#15171a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {" "}
                      <span>Board-certified<br /><b>Oral &amp; maxillofacial surgery</b></span>
                    </div>
                  </div>
                  <div className="ld-badge ld-badge-2" data-r="left" data-d="1250" data-dist="60">
                    <div className="ld-float">
                      <span className="ld-badge-ico">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="2" y="2" width="20" height="20" rx="10" style={{ fill: "var(--lime)" }} />
                          <path d="M12 6.5v7.2M9.6 8.6h4.8M10 11h4M10.4 13.4h3.2" stroke="#15171a" strokeWidth="1.6" strokeLinecap="round" />
                          <path d="M9.2 14.6h5.6l-.8 3h-4z" fill="#15171a" />
                        </svg>
                      </span>
                      {" "}
                      <span>Full-arch specialist<br /><b>1,100+ All-on-4 arches</b></span>
                    </div>
                  </div>
                  <div className="ld-badge ld-badge-3" data-r="up" data-d="1400" data-dist="30">
                    <div className="ld-float">
                      <span className="ld-badge-dot" />
                      <span><b>In-house CT</b>{" "}· results the same visit</span>
                    </div>
                  </div>
                </div>
              </section>
              {/* FAN: what brings patients ============================================ */}
              <section className="ld-fan-wrap" id="ld-treatments" aria-labelledby="ld-h-fan" data-progress="" data-stop="0">
                <div className="ld-fan-sticky">
                  <div className="ld-fan-panel">
                    <div className="ld-fan-head">
                      <p className="ld-chip" data-r="up" data-dist="14">Treatments</p>
                      <h2 id="ld-h-fan" data-split="words">What brings patients<br />{" "}<span className="ld-tone-light">to me</span></h2>
                      <div className="ld-fan-arrows" data-r="up" data-d="300" data-dist="14">
                        <button className="ld-arrow" id="ld-fanPrev" aria-label="Previous treatment">
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M16 10H4m5-5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        {" "}
                        <button className="ld-arrow" id="ld-fanNext" aria-label="Next treatment">
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M4 10h12m-5-5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <ul className="ld-fan" id="ld-fan">
                      <li className="ld-card ld-card-photo">
                        <img src={img("room.webp")} alt="A bright white treatment room with a grey chair" style={{ objectPosition: "38% 60%" }} />
                        <div className="ld-card-top">
                          <div>
                            <h3>Fear of the chair</h3>
                            <p>IV or oral sedation, quiet rooms</p>
                          </div>
                          <button className="ld-card-go" data-treat="whitening" data-sed="1" aria-label="Plan a visit with sedation">
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M6 14L14 6M7 6h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                      </li>
                      <li className="ld-card ld-card-photo">
                        <img src={img("smile.webp")} alt="Close-up of a bright, natural smile" style={{ objectPosition: "52% 55%" }} />
                        <div className="ld-card-top">
                          <div>
                            <h3>A smile you hide</h3>
                            <p>Veneers, whitening, aligners</p>
                          </div>
                          <button className="ld-card-go" data-treat="veneers" aria-label="Plan veneers">
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M6 14L14 6M7 6h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                      </li>
                      <li className="ld-card ld-card-light">
                        <img src={img("implant.webp")} alt="3D render of a glass jaw model with an implant and crown" style={{ objectPosition: "62% 60%" }} />
                        <div className="ld-card-top">
                          <div>
                            <h3>A missing tooth</h3>
                            <p>One implant, one crown, no bridge</p>
                          </div>
                          <button className="ld-card-go" data-treat="implant" aria-label="Plan a single implant">
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M6 14L14 6M7 6h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                      </li>
                      <li className="ld-card ld-card-photo">
                        <img src={img("surgery.webp")} alt="Surgeon and assistant in lime-green gowns operating under a surgical lamp" style={{ objectPosition: "50% 40%" }} />
                        <div className="ld-card-top">
                          <div>
                            <h3>Extractions</h3>
                            <p>Wisdom teeth, broken roots</p>
                          </div>
                          <button className="ld-card-go" data-treat="implant" data-sed="1" aria-label="Plan an extraction and implant">
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M6 14L14 6M7 6h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                      </li>
                      <li className="ld-card ld-card-lime">
                        <div className="ld-card-top">
                          <div>
                            <h3>Failing teeth or dentures</h3>
                            <p>A fixed new arch in one day</p>
                          </div>
                          <button className="ld-card-go" data-treat="allon4" aria-label="Plan All-on-4">
                            <svg viewBox="0 0 20 20" aria-hidden="true">
                              <path d="M6 14L14 6M7 6h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </div>
                        <p className="ld-card-big">All‑on‑4</p>
                        <svg className="ld-card-implants" viewBox="0 0 220 70" aria-hidden="true">
                          <path d="M10 14c40 26 160 26 200 0" fill="none" stroke="#15171a" strokeWidth="2.5" strokeLinecap="round" />
                          <g stroke="#15171a" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M42 26l-8 36M86 33l-2 32M134 33l2 32M178 26l8 36" />
                          </g>
                        </svg>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
              {/* TECHNOLOGY ========================================================= */}
              <section className="ld-tech" id="ld-technology" aria-labelledby="ld-h-tech" data-stop="0">
                <div className="ld-tech-head">
                  <p className="ld-chip" data-r="up" data-dist="14">Technology</p>
                  <h2 id="ld-h-tech" data-split="words">Implants for{" "}<span className="ld-tone-light">every</span>{" "}clinical case</h2>
                </div>
                <div className="ld-tech-stage" id="ld-techStage">
                  <svg className="ld-rings" viewBox="-600 -600 1200 1200" aria-hidden="true">
                    <circle r="250" className="ld-ring" />
                    <circle r="350" className="ld-ring" />
                    <circle r="460" className="ld-ring" />
                    <circle r="580" className="ld-ring" />
                    <circle r="250" className="ld-ripple" />
                    <circle r="250" className="ld-ripple ld-ripple-2" />
                    <g className="ld-orbit ld-o1">
                      <circle cx="350" cy="0" r="6" className="ld-sat" />
                      <circle cx="-350" cy="0" r="3.5" className="ld-sat-g" />
                    </g>
                    <g className="ld-orbit ld-o2">
                      <circle cx="0" cy="460" r="5" className="ld-sat" />
                      <circle cx="0" cy="-460" r="3.5" className="ld-sat-g" />
                    </g>
                    <g className="ld-orbit ld-o3">
                      <circle cx="250" cy="0" r="4" className="ld-sat-g" />
                    </g>
                  </svg>
                  <div className="ld-tech-glow" aria-hidden="true" />
                  <img className="ld-tech-img" src={img("implant.webp")} alt="3D render: a translucent glass jaw with a titanium implant and a crown, lit lime from below" data-r="scale" data-d="150" data-dur="1400" width="2048" height="2048" />
                  <article className="ld-ann ld-ann-1">
                    <span className="ld-ann-dot" aria-hidden="true" />
                    <h3>All-on-4</h3>
                    <p>A full fixed arch on four implants. Walk in with failing teeth, leave the same day with a fixed bridge.</p>
                    <button className="ld-more" data-treat="allon4">Learn more{" "}<span aria-hidden="true">+</span></button>
                  </article>
                  <article className="ld-ann ld-ann-2">
                    <span className="ld-ann-dot" aria-hidden="true" />
                    <h3>Immediate loading</h3>
                    <p>The implant goes in the same visit as the extraction and carries a temporary crown that day.</p>
                    <button className="ld-more" data-treat="implant">Learn more{" "}<span aria-hidden="true">+</span></button>
                  </article>
                  <article className="ld-ann ld-ann-3">
                    <span className="ld-ann-dot" aria-hidden="true" />
                    <h3>Guided surgery</h3>
                    <p>Planned on your CT scan to a tenth of a millimetre, placed through a 3D-printed guide made in-house.</p>
                    <button className="ld-more" data-treat="implant">Learn more{" "}<span aria-hidden="true">+</span></button>
                  </article>
                  <article className="ld-ann ld-ann-4">
                    <span className="ld-ann-dot" aria-hidden="true" />
                    <h3>Classic implant</h3>
                    <p>Two stages for low bone: implant first, crown after three months of healing. Still the gold standard.</p>
                    <button className="ld-more" data-treat="implant">Learn more{" "}<span aria-hidden="true">+</span></button>
                  </article>
                </div>
              </section>
              {/* PLANNER (widget) ==================================================== */}
              <section className="ld-planner" id="ld-planner" aria-labelledby="ld-h-plan" data-stop="0">
                <div className="ld-pl-panel" id="ld-plPanel">
                  <div className="ld-pl-head">
                    <div>
                      <p className="ld-chip" data-r="up" data-dist="14">Treatment planner</p>
                      <h2 id="ld-h-plan" data-split="words">Plan it, price it,<br />{" "}<span className="ld-tone-light">then decide</span></h2>
                    </div>
                    <p className="ld-pl-lede" data-r="up" data-d="200">Pick a treatment, tap the teeth, choose a term. Fees are from our 2026 schedule; the CT consult that confirms them is free.</p>
                  </div>
                  <div className="ld-pl-grid">
                    <div className="ld-pl-col ld-pl-left" data-r="up" data-d="100">
                      <p className="ld-pl-label" id="ld-lbl-treat">1 · Treatment</p>
                      <div className="ld-treats" role="radiogroup" aria-labelledby="ld-lbl-treat" id="ld-treats">
                        <button role="radio" aria-checked="true" data-t="implant">
                          <span>Single implant</span>
                          <small>$4,200+ / tooth</small>
                        </button>
                        {" "}
                        <button role="radio" aria-checked="false" data-t="allon4">
                          <span>All-on-4</span>
                          <small>$22,000+ / arch</small>
                        </button>
                        {" "}
                        <button role="radio" aria-checked="false" data-t="veneers">
                          <span>Veneers</span>
                          <small>$1,600+ / tooth</small>
                        </button>
                        {" "}
                        <button role="radio" aria-checked="false" data-t="whitening">
                          <span>Whitening</span>
                          <small>$650+</small>
                        </button>
                        {" "}
                        <button role="radio" aria-checked="false" data-t="aligners">
                          <span>Clear aligners</span>
                          <small>$4,800+</small>
                        </button>
                      </div>
                      <div className="ld-sed-row">
                        <div>
                          <p className="ld-pl-label" id="ld-lbl-sed">Sedation</p>
                          <p className="ld-sed-note" id="ld-sedNote">IV sedation · +$650</p>
                        </div>
                        <button className="ld-switch" id="ld-sedation" role="switch" aria-checked="false" aria-labelledby="ld-lbl-sed">
                          <span />
                        </button>
                      </div>
                      <p className="ld-pl-label" id="ld-lbl-term">3 · Financing term</p>
                      <div className="ld-terms" role="radiogroup" aria-labelledby="ld-lbl-term" id="ld-terms">
                        <button role="radio" aria-checked="true" data-m="12">12 mo</button>
                        {" "}
                        <button role="radio" aria-checked="false" data-m="24">24 mo</button>
                        {" "}
                        <button role="radio" aria-checked="false" data-m="36">36 mo</button>
                      </div>
                    </div>
                    <div className="ld-pl-col ld-pl-arch" data-r="up" data-d="220">
                      <div className="ld-arch-top">
                        <p className="ld-pl-label">2 · Teeth{" "}<span className="ld-muted" id="ld-archHint">tap to select</span></p>
                        <button className="ld-txt-btn" id="ld-clearTeeth">Clear</button>
                      </div>
                      <div className="ld-arch-wrap">
                        <svg className="ld-arch" id="ld-arch" viewBox="0 0 440 330" role="group" aria-label="Upper arch, 14 teeth" />
                        <div className="ld-arch-center" aria-live="polite">
                          <b id="ld-toothCount">1</b>
                          <span id="ld-toothWord">tooth</span>
                          <small id="ld-toothLast">Upper right first molar</small>
                        </div>
                      </div>
                      <div className="ld-arch-legend">
                        <span>Patient's right</span>
                        <span className="ld-lg"><i className="ld-sw ld-sw-on" />Selected</span>
                        <span>Patient's left</span>
                      </div>
                      <p className="ld-arch-tip" id="ld-archTip" />
                    </div>
                    <div className="ld-pl-col ld-pl-out" data-r="up" data-d="340" aria-live="polite">
                      <p className="ld-out-label">Your estimate ·{" "}<span id="ld-outName">Single implant</span></p>
                      <p className="ld-out-price" id="ld-outPrice">$4,200 – $5,400</p>
                      <dl className="ld-out-kv">
                        <div>
                          <dt>Visits</dt>
                          <dd id="ld-outVisits">4</dd>
                        </div>
                        <div>
                          <dt>Time to final smile</dt>
                          <dd id="ld-outTime">4–6 months</dd>
                        </div>
                      </dl>
                      <div className="ld-out-month">
                        <p className="ld-out-label">Monthly</p>
                        <p className="ld-out-m">
                          <b id="ld-outMonthly">$400</b>
                          <span>/mo</span>
                        </p>
                        <p className="ld-out-terms" id="ld-outTerms">12 months · 0% APR · $0 down</p>
                      </div>
                      <form className="ld-reserve" id="ld-reserve" noValidate>
                        <label htmlFor="ld-phone" className="ld-out-label">Mobile number</label>
                        <div className="ld-reserve-row">
                          <input id="ld-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(312) 555-0000" aria-describedby="ld-phoneErr" />
                        </div>
                        <p className="ld-err" id="ld-phoneErr" role="alert" />
                        <button className="ld-btn-lime ld-btn-wide" type="submit">Reserve a free CT scan consult{" "}<span className="ld-plus" aria-hidden="true">+</span></button>
                      </form>
                      <div className="ld-confirm" id="ld-confirm" hidden>
                        <span className="ld-tick" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#15171a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <div>
                          <p className="ld-confirm-h">CT consult reserved</p>
                          <p className="ld-confirm-p" id="ld-confirmText">We will text you within one business hour to pick a time.</p>
                          <button className="ld-txt-btn ld-txt-lime" id="ld-again">Plan something else</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="ld-demo-cursor" id="ld-cursor" aria-hidden="true" />
                </div>
              </section>
              {/* ALL-ON-4: horizontal track ========================================== */}
              <section className="ld-ao" id="ld-all-on-4" aria-labelledby="ld-h-ao" data-progress="" data-stop="0">
                <div className="ld-ao-panel">
                  <div className="ld-ao-head">
                    <h2 id="ld-h-ao" data-split="words">When full-arch restoration{" "}<span className="ld-tone-light">is the right answer</span></h2>
                    <p data-r="up" data-d="250">All-on-4 replaces a whole arch with a fixed bridge on four implants. It is for patients who are done patching, and for whom one more filling or a new denture would only buy a year.</p>
                  </div>
                  <ol className="ld-ao-track ld-no-overflow-check" id="ld-aoTrack">
                    <li>
                      <span className="ld-ao-n">01</span>
                      <h3>No teeth left at all</h3>
                      <p>Upper, lower or both. A fixed arch instead of a denture you take out at night.</p>
                    </li>
                    <li>
                      <span className="ld-ao-n">02</span>
                      <h3>Most teeth beyond saving</h3>
                      <p>Advanced gum disease, cracked roots, decay under old crowns.</p>
                    </li>
                    <li>
                      <span className="ld-ao-n">03</span>
                      <h3>Remaining teeth are loose</h3>
                      <p>When the teeth that are left move, they can no longer anchor a bridge.</p>
                    </li>
                    <li>
                      <span className="ld-ao-n">04</span>
                      <h3>You were told “not enough bone”</h3>
                      <p>Angled rear implants reach denser bone, often without a graft.</p>
                    </li>
                    <li>
                      <span className="ld-ao-n">05</span>
                      <h3>Dentures that slip</h3>
                      <p>No adhesive, no clicking, no avoiding steak. Bite force returns to near normal.</p>
                    </li>
                    <li>
                      <span className="ld-ao-n">06</span>
                      <h3>You need teeth fast</h3>
                      <p>Extractions, implants and a fixed temporary bridge, all in one day.</p>
                    </li>
                  </ol>
                  <p className="ld-ghost" aria-hidden="true">All-on-4</p>
                </div>
              </section>
              {/* REASSURANCE ======================================================== */}
              <section className="ld-calm" aria-labelledby="ld-h-calm" data-stop="0">
                <div className="ld-calm-head">
                  <h2 id="ld-h-calm" data-split="words">Nervous? Good.<br />{" "}<span className="ld-tone-light">We planned{" "}<span className="ld-nw">for that.</span></span></h2>
                </div>
                <div className="ld-tiles">
                  <article className="ld-tile ld-tile-lime" data-r="up" data-d="0">
                    <p className="ld-tile-big">IV</p>
                    <h3>Sedation, start to finish</h3>
                    <p>A dedicated anaesthesia nurse watches every breath. Most patients remember the coffee afterwards, not the surgery.</p>
                    <p className="ld-ba"><span>Before</span>“Nine years avoiding the chair.”<br /><span>After</span>One morning, asleep.</p>
                  </article>
                  <article className="ld-tile" data-r="up" data-d="140">
                    <p className="ld-tile-big">
                      <span data-count="10" data-dur="1400">0</span>
                      <small>yr</small>
                    </p>
                    <h3>Written implant warranty</h3>
                    <p>Every implant, abutment and crown we place is covered for ten years, lab work included. If it fails, we replace it.</p>
                    <p className="ld-ba"><span>Before</span>“What if it doesn’t take?”<br /><span>After</span>It is on paper.</p>
                  </article>
                  <article className="ld-tile ld-tile-ink" data-r="up" data-d="280">
                    <p className="ld-tile-big">0%</p>
                    <h3>Financing, no down payment</h3>
                    <p>0% APR over 12 or 24 months, 7.9% over 36. A two-minute soft check that does not touch your credit score.</p>
                    <p className="ld-ba"><span>Before</span>“I can’t pay $24,000 at once.”<br /><span>After</span>$1,000 a month, 0%.</p>
                  </article>
                </div>
              </section>
              {/* REVIEWS ============================================================ */}
              <section className="ld-reviews" aria-labelledby="ld-h-rev" data-stop="0">
                <div className="ld-rev-head">
                  <div className="ld-stars" aria-hidden="true">
                    <svg viewBox="0 0 24 24" data-r="pop" data-d="0">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                    {" "}
                    <svg viewBox="0 0 24 24" data-r="pop" data-d="90">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                    {" "}
                    <svg viewBox="0 0 24 24" data-r="pop" data-d="180">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                    {" "}
                    <svg viewBox="0 0 24 24" data-r="pop" data-d="270">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                    {" "}
                    <svg viewBox="0 0 24 24" data-r="pop" data-d="360">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                  </div>
                  <h2 id="ld-h-rev">
                    <span data-count="4.9" data-dec="1" data-dur="1400">0</span>
                    {" "}
                    <span className="ld-tone-light">from 612 patient reviews</span>
                  </h2>
                </div>
                <div className="ld-rev-viewport">
                  <ul className="ld-rev-row" data-marquee="38">
                    <li>
                      <p>“I had put off my upper teeth for a decade. Dr. Kova<span className="ld-cv">c</span>{" "}showed me the plan on the CT, I slept through it, and I left with fixed teeth the same afternoon.”</p>
                      <span><b>Marisol T.</b>{" "}· All-on-4, upper arch</span>
                    </li>
                    <li>
                      <p>“Two implants, zero drama. He told me exactly what each visit would be and every one went the way he said.”</p>
                      <span><b>Dev P.</b>{" "}· Two implants</span>
                    </li>
                    <li>
                      <p>“The planner number was within $300 of the final bill. That never happens with dentists.”</p>
                      <span><b>Hannah R.</b>{" "}· Six veneers</span>
                    </li>
                    <li>
                      <p>“Wisdom teeth out under IV sedation on a Thursday, back at my desk on Monday. The aftercare texts were a nice touch.”</p>
                      <span><b>Jonah W.</b>{" "}· Extractions</span>
                    </li>
                    <li>
                      <p>“I am a nervous patient. They let me see the room first, explained the sedation twice, and never rushed me.”</p>
                      <span><b>Celeste A.</b>{" "}· Implant + sedation</span>
                    </li>
                    <li>
                      <p>“My aligners finished a month early. Check-ins took fifteen minutes before work.”</p>
                      <span><b>Tomás G.</b>{" "}· Clear aligners</span>
                    </li>
                  </ul>
                </div>
              </section>
              {/* CLINIC ============================================================= */}
              <section className="ld-clinic" id="ld-clinic" aria-labelledby="ld-h-clinic" data-stop="0">
                <div className="ld-clinic-photo ld-imgframe" data-r="clip-c" data-dur="1300">
                  <img src={img("room.webp")} alt="Treatment room at Lumen Dental Studio: white curved walls, a grey chair and a lime stool" data-zoom="1.15" width="2368" height="1776" />
                  <p className="ld-photo-tag"><span className="ld-badge-dot" />8 treatment rooms · in-house CT &amp; 3D printing</p>
                </div>
                <div className="ld-clinic-card">
                  <p className="ld-chip" data-r="up" data-dist="14">The clinic</p>
                  <h2 id="ld-h-clinic" data-split="words">River North, sixth floor,{" "}<span className="ld-tone-light">two blocks from the Brown Line</span></h2>
                  <div className="ld-clinic-info" data-r="up" data-d="250">
                    <div>
                      <p className="ld-pl-label">Address</p>
                      <p>211 W Kinzie St, Suite 610<br />Chicago, IL 60654</p>
                      <p className="ld-muted-s">Validated parking at Kinzie &amp; Wells</p>
                    </div>
                    <div>
                      <p className="ld-pl-label">Hours</p>
                      <ul className="ld-hours">
                        <li>
                          <span>Mon – Thu</span>
                          <span>7:30 – 6:00</span>
                        </li>
                        <li>
                          <span>Friday</span>
                          <span>7:30 – 3:00</span>
                        </li>
                        <li>
                          <span>Saturday</span>
                          <span>8:00 – 1:00</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="ld-clinic-cta" data-r="up" data-d="380">
                    <a className="ld-btn-lime" href="#ld-planner">Book a consultation{" "}<span className="ld-plus" aria-hidden="true">+</span></a>
                    {" "}
                    <a className="ld-btn-line" href="tel:+13125550148">(312) 555-0148</a>
                  </div>
                </div>
              </section>
            </main>
            {/* FOOTER ============================================================= */}
            <footer className="ld-foot" id="ld-footer" data-stop="0">
              <div className="ld-foot-panel">
                <div className="ld-foot-cta">
                  <h2 data-split="words">One CT scan.{" "}<span className="ld-tone-dim">Every answer.</span></h2>
                  <a className="ld-btn-lime" href="#ld-planner" data-r="up" data-d="300">Reserve a free consult{" "}<span className="ld-plus" aria-hidden="true">+</span></a>
                </div>
                <div className="ld-foot-grid">
                  <div className="ld-foot-brand">
                    <p className="ld-foot-logo">Lumen{" "}<em>Dental Studio</em></p>
                    <p>Dr. Adrian Kova<span className="ld-cv">c</span>, DDS, MD<br />Oral &amp; maxillofacial surgery, implantology</p>
                  </div>
                  <div>
                    <p className="ld-foot-h">Visit</p>
                    <p>211 W Kinzie St, Suite 610<br />Chicago, IL 60654</p>
                  </div>
                  <div>
                    <p className="ld-foot-h">Talk</p>
                    <p>
                      <a href="tel:+13125550148">(312) 555-0148</a>
                      <br />
                      <a href="mailto:hello@lumendental.studio">hello@lumendental.studio</a>
                    </p>
                  </div>
                  <div>
                    <p className="ld-foot-h">Treatments</p>
                    <p>Implants · All-on-4 · Veneers<br />Whitening · Aligners · Sedation</p>
                  </div>
                </div>
                <p className="ld-foot-small">© 2026 Lumen Dental Studio. Fees shown are estimates; your plan is confirmed after a clinical exam and CT scan.</p>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Onest:wght@300..800&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.ld-root *, .ld-root *::before, .ld-root *::after { box-sizing: border-box; }
.ld-root > .ld-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.ld-root .ld-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.ld-root img, .ld-root video, .ld-root svg { display: block; max-width: 100%; }
.ld-root img { object-fit: cover; }
.ld-root button, .ld-root input, .ld-root select, .ld-root textarea { font: inherit; color: inherit; }
.ld-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.ld-root a { color: inherit; text-decoration: none; }
.ld-root h1, .ld-root h2, .ld-root h3, .ld-root h4, .ld-root p, .ld-root figure, .ld-root ul, .ld-root ol { margin: 0; padding: 0; }
.ld-root ul, .ld-root ol { list-style: none; }
.ld-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.ld-root .ld-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ld-root .ld-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ld-root .ld-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.ld-root .ld-imgframe { position: relative; overflow: hidden; }
.ld-root .ld-imgframe > img { width: 100%; height: 100%; }
.ld-root .ld-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .ld-root [data-marquee] { transform: none !important; }
  .ld-root *, .ld-root *::before, .ld-root *::after { animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}

/* Lumen Dental Studio: clinical precision, made friendly. Onest on white and light-grey panels, lime as the signal. */
.ld-root > .ld-frame {
  --white: #ffffff;
  --panel: #ececee;
  --panel-2: #dcdee1;
  --ink: #15171a;
  --mid: #6c7178;
  --mid-s: #5a5f66;          /* mid grey for body text on the grey panels (AA) */
  --light: #a7abb1;
  --lime: #c6f24a;
  --lime-d: color-mix(in oklab, var(--lime) 80%, #4a6a00);
  --hero: #cfcfcd;
  --r-xl: clamp(24px, 2.6cqi, 36px);
  --r-l: clamp(20px, 2cqi, 28px);
  --gut: 16px;
  --pad: clamp(20px, 4.4cqi, 64px);
  --ease: cubic-bezier(.16, 1, .3, 1);
  --ff: "Onest", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}
.ld-root > .ld-frame { background: var(--white); }
.ld-root .ld-scroll { font-family: var(--ff); color: var(--ink); background: var(--white); font-size: 17px; line-height: 1.5; font-weight: 400; }
/* the sticky bar sits above the scroller, outside the old body: it takes the body's type itself */
.ld-root .ld-ov { font-family: var(--ff); font-size: 17px; line-height: 1.5; font-weight: 400; -webkit-font-smoothing: antialiased; }
.ld-root ::selection { background: var(--lime); color: var(--ink); }
.ld-root :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; border-radius: 10px; }
.ld-root .ld-skip { position: absolute; left: 16px; top: -60px; z-index: 50; background: var(--ink); color: #fff; padding: 10px 16px; border-radius: 999px; }
.ld-root .ld-skip:focus { top: 16px; }
.ld-root .ld-tone-light { color: #84898f; }
.ld-root .ld-hero .ld-tone-light { color: var(--mid); }
.ld-root .ld-tone-dim { color: #7d828a; }
.ld-root .ld-muted { color: var(--mid); font-weight: 400; }
.ld-root .ld-nw { white-space: nowrap; }

/* č: Onest's file has no caron, so we draw it */
.ld-root .ld-cv { position: relative; display: inline-block; line-height: .9; }
.ld-root .ld-cv::after { content: ""; position: absolute; left: 50%; top: 0.02em; width: 0.32em; height: 0.15em; transform: translateX(-52%); background: currentColor; clip-path: polygon(0 0, 24% 0, 50% 56%, 76% 0, 100% 0, 62% 100%, 38% 100%); }
.ld-root .ld-cv::after { top: 0.06em; width: 0.3em; height: 0.13em; }

/* shared bits ------------------------------------------------------------------------------------------------ */
.ld-root .ld-chip { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; letter-spacing: 0.01em; padding: 7px 12px; border-radius: 10px; background: var(--panel-2); color: var(--ink); line-height: 1.1; }
.ld-root .ld-hero .ld-chip { background: rgba(255, 255, 255, 0.5); }
.ld-root .ld-btn-lime { display: inline-flex; align-items: center; gap: 14px; background: var(--lime); color: var(--ink); font-weight: 600; font-size: 16px; padding: 8px 8px 8px 24px; border-radius: 999px; line-height: 1; transition: background .35s var(--ease), box-shadow .35s var(--ease), transform .35s var(--ease); white-space: nowrap; }
.ld-root .ld-btn-lime .ld-plus { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--ink); color: var(--lime); font-size: 22px; font-weight: 400; line-height: 1; padding-bottom: 2px; transition: transform .5s var(--ease); }
.ld-root .ld-btn-lime:hover { background: color-mix(in srgb, var(--lime) 80%, #fff); box-shadow: 0 0 0 4px color-mix(in srgb, var(--lime-d) 35%, transparent); }
.ld-root .ld-btn-lime:hover .ld-plus { transform: rotate(90deg); }
.ld-root .ld-btn-ghost { display: inline-flex; align-items: center; font-weight: 500; font-size: 16px; padding: 14px 20px; border-radius: 999px; background: rgba(255, 255, 255, .45); transition: background .3s; }
.ld-root .ld-btn-ghost:hover { background: rgba(255, 255, 255, .75); }
.ld-root .ld-btn-line { display: inline-flex; align-items: center; font-weight: 600; font-size: 16px; padding: 14px 22px; border-radius: 999px; box-shadow: inset 0 0 0 1.5px var(--ink); transition: background .3s, color .3s; }
.ld-root .ld-btn-line:hover { background: var(--ink); color: #fff; }
.ld-root .ld-txt-btn { font-size: 14px; font-weight: 600; color: var(--mid-s); padding: 6px 10px; border-radius: 999px; transition: background .3s; }
.ld-root .ld-txt-btn:hover { background: var(--panel); color: var(--ink); }
.ld-root .ld-pl-label { font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--mid-s); margin-bottom: 12px; }
.ld-root .ld-pl-label .ld-muted { text-transform: none; letter-spacing: 0; font-weight: 500; margin-left: 6px; }
.ld-root h2 { font-weight: 600; letter-spacing: -0.04em; line-height: 1.02; text-wrap: balance; }

/* NAV -------------------------------------------------------------------------------------------------------- */
.ld-root .ld-nav { position: absolute; z-index: 20; top: calc(var(--gut) + 18px); left: calc(var(--gut) + clamp(16px, 2.6cqi, 40px)); right: calc(var(--gut) + clamp(16px, 2.6cqi, 40px)); display: flex; align-items: center; gap: clamp(20px, 3cqi, 48px); }
.ld-root .ld-is-go .ld-nav { animation: ld-navIn 1s var(--ease) .45s both; }
.ld-root > .ld-frame:not(.ld-is-go) .ld-nav, .ld-root > .ld-frame:not(.ld-is-go) .ld-hero-panel { opacity: 0; }
.ld-root .ld-logo { display: inline-flex; align-items: center; gap: 10px; font-weight: 600; font-size: 18px; letter-spacing: -0.02em; white-space: nowrap; }
.ld-root .ld-logo svg { width: 36px; height: 36px; }
.ld-root .ld-logo em { font-style: normal; font-weight: 400; color: #4c5157; }
.ld-root .ld-nav-links { display: flex; gap: 4px; }
.ld-root .ld-nav-links a { font-size: 15px; font-weight: 500; padding: 9px 14px; border-radius: 999px; transition: background .3s; }
.ld-root .ld-nav-links a:hover { background: rgba(255, 255, 255, .5); }
.ld-root .ld-nav-end { margin-left: auto; display: flex; align-items: center; gap: 8px; }
.ld-root .ld-pill-glass { font-size: 15px; font-weight: 600; padding: 12px 18px; border-radius: 999px; background: rgba(255, 255, 255, .45); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); transition: background .3s; }
.ld-root .ld-pill-glass:hover { background: rgba(255, 255, 255, .8); }
.ld-root .ld-round-lime { width: 46px; height: 46px; border-radius: 50%; background: var(--lime); display: grid; place-items: center; transition: box-shadow .35s var(--ease), transform .5s var(--ease); }
.ld-root .ld-round-lime svg { width: 18px; height: 18px; }
.ld-root .ld-round-lime:hover { box-shadow: 0 0 0 4px color-mix(in srgb, var(--lime-d) 40%, transparent); transform: rotate(90deg); }
.ld-root .ld-burger { display: none; width: 46px; height: 46px; border-radius: 50%; background: rgba(255, 255, 255, .55); position: relative; }
.ld-root .ld-burger span { position: absolute; left: 14px; right: 14px; height: 2px; background: var(--ink); border-radius: 2px; transition: transform .4s var(--ease); }
.ld-root .ld-burger span:first-child { top: 19px; } .ld-root .ld-burger span:last-child { top: 26px; }
.ld-root .ld-burger[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
.ld-root .ld-burger[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
@keyframes ld-navIn { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }

/* HERO ------------------------------------------------------------------------------------------------------- */
.ld-root .ld-hero { padding: var(--gut); }
.ld-root .ld-hero-panel { position: relative; height: calc(calc(var(--design-h, 100svh) * 1) - 2 * var(--gut)); min-height: 660px; max-height: 940px; border-radius: var(--r-xl); overflow: hidden; background: linear-gradient(180deg, #d4d4d2 0%, #cbcbc9 100%); }
.ld-root .ld-is-go .ld-hero-panel { animation: ld-panelIn 1.2s var(--ease) both; }
@keyframes ld-panelIn { from { transform: scale(.955); opacity: 0; border-radius: 64px; } to { transform: none; opacity: 1; } }
.ld-root .ld-hero-photo { position: absolute; top: 0; bottom: 0; right: -5%; width: 78%; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 24%); mask-image: linear-gradient(90deg, transparent 0, #000 24%); }
.ld-root .ld-hero-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 12%; filter: brightness(1.1) contrast(1.02); transform-origin: 50% 30%; }
.ld-root .ld-is-go .ld-hero-photo img { animation: ld-settle 1.8s var(--ease) both; }
@keyframes ld-settle { from { transform: scale(1.16); filter: brightness(1.1) blur(6px); } to { transform: scale(1); filter: brightness(1.1) contrast(1.02) blur(0); } }
.ld-root .ld-hero-copy { position: absolute; left: clamp(20px, 4.4cqi, 72px); top: clamp(120px, calc(var(--design-h, 100svh) * 0.21), 200px); width: min(600px, 46%); }
.ld-root .ld-hero h1 { margin: 22px 0 26px; font-size: clamp(60px, 8.6cqi, 132px); font-weight: 600; letter-spacing: -0.055em; line-height: 0.9; }
.ld-root .ld-hero h1 .ld-ln { display: block; overflow: hidden; padding: 0.06em 0 0.1em; margin: -0.06em 0 -0.1em; }
.ld-root .ld-hero h1 .ld-ln > span { display: inline-block; }
.ld-root .ld-hero-sub { font-size: clamp(17px, 1.3cqi, 19px); line-height: 1.5; color: #33373c; max-width: 30em; }
.ld-root .ld-hero-cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 30px; }
.ld-root .ld-stats { position: absolute; left: clamp(20px, 4.4cqi, 72px); bottom: clamp(24px, calc(var(--design-h, 100svh) * 0.05), 52px); display: flex; gap: clamp(28px, 3.4cqi, 56px); }
.ld-root .ld-stats p { display: flex; flex-direction: column; gap: 6px; }
.ld-root .ld-stats b { font-size: clamp(44px, 4.4cqi, 68px); font-weight: 600; letter-spacing: -0.05em; line-height: .9; display: flex; align-items: flex-start; }
.ld-root .ld-stats b i { font-style: normal; font-size: .62em; margin-left: 2px; display: inline-grid; place-items: center; width: .9em; height: .9em; border-radius: 50%; background: var(--lime); line-height: 1; margin-top: 0; }
.ld-root .ld-stats > p > span { font-size: 14px; line-height: 1.3; color: #3c4045; font-weight: 500; }
.ld-root .ld-badge { position: absolute; z-index: 3; }
.ld-root .ld-badge .ld-float { display: flex; align-items: center; gap: 12px; padding: 9px 20px 9px 9px; border-radius: 999px; background: rgba(255, 255, 255, .42); backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .7), 0 20px 40px -24px rgba(21, 23, 26, .35); font-size: 14px; line-height: 1.25; color: #2b2f34; animation: ld-float 7s ease-in-out infinite; }
.ld-root .ld-badge b { font-weight: 600; color: var(--ink); }
.ld-root .ld-badge-ico { width: 42px; height: 42px; border-radius: 50%; background: var(--ink); display: grid; place-items: center; flex: none; }
.ld-root .ld-badge-ico svg { width: 26px; height: 26px; }
.ld-root .ld-badge-1 { right: 3.5%; top: 31%; }
.ld-root .ld-badge-2 { left: 41%; bottom: 17%; }
.ld-root .ld-badge-2 .ld-float { animation-delay: -3s; animation-duration: 8s; }
.ld-root .ld-badge-3 { right: 4%; bottom: 7%; }
.ld-root .ld-badge-3 .ld-float { padding: 12px 18px; animation-delay: -1.5s; }
.ld-root .ld-badge-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 4px color-mix(in srgb, var(--lime) 35%, transparent); flex: none; animation: ld-blink 2.4s ease-in-out infinite; }
@keyframes ld-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -9px; } }
@keyframes ld-blink { 0%, 100% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--lime) 50%, transparent); } 50% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--lime) 0%, transparent); } }

/* FAN -------------------------------------------------------------------------------------------------------- */
.ld-root .ld-fan-wrap { position: relative; height: calc(var(--design-h, 100svh) * 1.45); padding: 0 var(--gut); }
.ld-root .ld-fan-sticky { position: sticky; top: var(--gut); height: calc(calc(var(--design-h, 100svh) * 1) - 2 * var(--gut)); max-height: 940px; }
.ld-root .ld-fan-panel { position: relative; height: 100%; border-radius: var(--r-xl); background: var(--panel); overflow: hidden; }
.ld-root .ld-fan-head { position: relative; z-index: 2; text-align: center; padding-top: clamp(36px, calc(var(--design-h, 100svh) * 0.07), 72px); }
.ld-root .ld-fan-head h2 { font-size: clamp(38px, 4.6cqi, 68px); margin: 18px auto 22px; }
.ld-root .ld-fan-arrows { display: flex; justify-content: center; gap: 8px; }
.ld-root .ld-arrow { width: 60px; height: 38px; border-radius: 999px; background: var(--lime); display: grid; place-items: center; transition: background .3s, box-shadow .35s var(--ease); }
.ld-root .ld-arrow svg { width: 20px; height: 20px; }
.ld-root .ld-arrow:hover { box-shadow: 0 0 0 4px color-mix(in srgb, var(--lime-d) 40%, transparent); }
.ld-root .ld-arrow:disabled { background: var(--panel-2); color: var(--mid); cursor: default; box-shadow: none; }
.ld-root .ld-fan { --cw: clamp(200px, min(24cqi, calc((calc(var(--design-h, 100svh) * 1) - 380px) / 1.2)), 340px); position: absolute; left: 50%; bottom: clamp(24px, calc(var(--design-h, 100svh) * 0.05), 56px); width: 0; height: 0; }
.ld-root .ld-card { position: absolute; left: calc(var(--cw) / -2); bottom: 0; width: var(--cw); height: calc(var(--cw) * 1.2); border-radius: var(--r-l); overflow: hidden; background: #fff; box-shadow: 0 40px 70px -40px rgba(21, 23, 26, .45), 0 0 0 1px rgba(21, 23, 26, .04); transform-origin: 50% 100%; will-change: transform; }
.ld-root .ld-card > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ld-root .ld-card-top { position: absolute; z-index: 1; left: 10px; right: 10px; top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 10px 12px 16px; border-radius: 18px; background: rgba(21, 23, 26, .42); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #fff; }
.ld-root .ld-card-top h3 { font-size: clamp(16px, 1.35cqi, 19px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.15; }
.ld-root .ld-card-top p { font-size: 13px; line-height: 1.3; opacity: .85; margin-top: 3px; }
.ld-root .ld-card-go { flex: none; width: 42px; height: 42px; border-radius: 50%; background: #fff; color: var(--ink); display: grid; place-items: center; transition: background .3s, transform .5s var(--ease); }
.ld-root .ld-card-go svg { width: 18px; height: 18px; }
.ld-root .ld-card-go:hover { background: var(--lime); transform: rotate(45deg); }
.ld-root .ld-card-light .ld-card-top { background: rgba(255, 255, 255, .62); color: var(--ink); box-shadow: inset 0 0 0 1px rgba(21, 23, 26, .06); }
.ld-root .ld-card-light .ld-card-go { background: var(--ink); color: #fff; }
.ld-root .ld-card-light .ld-card-go:hover { background: var(--lime); color: var(--ink); }
.ld-root .ld-card-lime { background: var(--lime); }
.ld-root .ld-card-lime .ld-card-top { background: rgba(21, 23, 26, .07); color: var(--ink); backdrop-filter: none; }
.ld-root .ld-card-lime .ld-card-go { background: var(--ink); color: var(--lime); }
.ld-root .ld-card-big { position: absolute; left: 18px; bottom: 74px; font-size: clamp(48px, 5.2cqi, 74px); font-weight: 700; letter-spacing: -0.06em; line-height: .9; }
.ld-root .ld-card-implants { position: absolute; left: 18px; right: 18px; bottom: 16px; width: calc(100% - 36px); height: auto; }

/* TECH ------------------------------------------------------------------------------------------------------- */
.ld-root .ld-tech { position: relative; overflow: hidden; padding: clamp(80px, 8cqi, 120px) var(--gut) clamp(20px, 3cqi, 40px); }
.ld-root .ld-tech-head { position: relative; z-index: 2; max-width: 1408px; margin: 0 auto; padding: 0 var(--pad); }
.ld-root .ld-tech-head h2 { font-size: clamp(38px, 4.8cqi, 70px); max-width: 9.5em; margin-top: 18px; }
.ld-root .ld-tech-stage { position: relative; max-width: 1408px; height: clamp(540px, 50cqi, 740px); margin: clamp(-70px, -4cqi, -20px) auto 0; }
.ld-root .ld-rings { position: absolute; left: 50%; top: 50%; width: clamp(760px, 88cqi, 1280px); height: auto; transform: translate(-50%, -50%); overflow: visible; }
.ld-root .ld-ring { fill: none; stroke: #e2e4e7; stroke-width: 1.4; }
.ld-root .ld-ripple { fill: none; stroke: var(--lime-d); stroke-width: 1.5; transform-origin: 0 0; animation: ld-ripple 5s cubic-bezier(.2, .7, .3, 1) infinite; opacity: 0; }
.ld-root .ld-ripple-2 { animation-delay: 2.5s; }
@keyframes ld-ripple { 0% { transform: scale(.9); opacity: .9; } 100% { transform: scale(2.4); opacity: 0; } }
.ld-root .ld-orbit { transform-origin: 0 0; animation: ld-spin 60s linear infinite; }
.ld-root .ld-o2 { animation-duration: 90s; animation-direction: reverse; }
.ld-root .ld-o3 { animation-duration: 40s; }
.ld-root .ld-sat { fill: var(--lime); stroke: var(--lime-d); stroke-width: 1.5; }
.ld-root .ld-sat-g { fill: #c4c8cd; }
@keyframes ld-spin { to { transform: rotate(360deg); } }
.ld-root .ld-tech-glow { position: absolute; left: 50%; top: 58%; width: clamp(240px, 30cqi, 440px); height: clamp(120px, 12cqi, 180px); transform: translate(-50%, -50%); border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--lime) 75%, transparent), color-mix(in srgb, var(--lime) 0%, transparent)); filter: blur(18px); animation: ld-glow 4.5s ease-in-out infinite; }
@keyframes ld-glow { 0%, 100% { opacity: .65; } 50% { opacity: 1; } }
.ld-root .ld-tech-img { -webkit-mask-image: radial-gradient(closest-side, #000 78%, transparent 100%); mask-image: radial-gradient(closest-side, #000 78%, transparent 100%); filter: brightness(1.035) contrast(1.03); position: absolute; left: 50%; top: 50%; width: clamp(300px, 40cqi, 580px); height: auto; margin: calc(clamp(300px, 40cqi, 580px) / -2) 0 0 calc(clamp(300px, 40cqi, 580px) / -2); mix-blend-mode: multiply; }
.ld-root .ld-ann { position: absolute; z-index: 2; width: clamp(240px, 21cqi, 300px); opacity: 0; transform: translateY(26px); transition: opacity 1s var(--ease), transform 1.1s var(--ease); }
.ld-root .ld-ann.ld-on { opacity: 1; transform: none; }
.ld-root .ld-ann-dot { display: block; width: 14px; height: 14px; border-radius: 50%; background: var(--ink); box-shadow: 0 0 0 5px #fff, 0 0 0 6px #dfe1e4; margin-bottom: 16px; }
.ld-root .ld-ann.ld-on .ld-ann-dot { animation: ld-dotPing 2.6s ease-out .4s infinite; }
@keyframes ld-dotPing { 0% { box-shadow: 0 0 0 5px #fff, 0 0 0 6px #dfe1e4, 0 0 0 6px color-mix(in srgb, var(--lime) 80%, transparent); } 100% { box-shadow: 0 0 0 5px #fff, 0 0 0 6px #dfe1e4, 0 0 0 22px color-mix(in srgb, var(--lime) 0%, transparent); } }
.ld-root .ld-ann h3 { font-size: clamp(19px, 1.6cqi, 23px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.15; }
.ld-root .ld-ann p { font-size: 16px; color: var(--mid); margin: 8px 0 12px; line-height: 1.45; }
.ld-root .ld-more { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; padding: 4px 4px 4px 0; }
.ld-root .ld-more span { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--lime); font-weight: 500; font-size: 16px; line-height: 1; transition: transform .5s var(--ease); }
.ld-root .ld-more:hover span { transform: rotate(90deg); }
.ld-root .ld-ann-1 { left: var(--pad); top: 22%; }
.ld-root .ld-ann-2 { right: var(--pad); top: 4%; }
.ld-root .ld-ann-3 { right: calc(var(--pad) - 10px); top: 60%; }
.ld-root .ld-ann-4 { left: calc(var(--pad) + 4%); top: 74%; }

/* PLANNER ---------------------------------------------------------------------------------------------------- */
.ld-root .ld-planner { padding: clamp(30px, 4cqi, 60px) var(--gut) var(--gut); }
.ld-root .ld-pl-panel { position: relative; max-width: 1408px; margin: 0 auto; border-radius: var(--r-xl); background: var(--panel); padding: clamp(28px, 4.4cqi, 64px); }
.ld-root .ld-pl-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; flex-wrap: wrap; }
.ld-root .ld-pl-head h2 { font-size: clamp(38px, 4.8cqi, 70px); margin-top: 18px; max-width: 10em; }
.ld-root .ld-pl-lede { max-width: 400px; color: var(--mid-s); font-size: 17px; }
.ld-root .ld-pl-grid { display: grid; grid-template-columns: minmax(280px, 330px) minmax(0, 1fr) minmax(320px, 400px); gap: 16px; margin-top: clamp(28px, 3cqi, 44px); }
.ld-root .ld-pl-col { background: #fff; border-radius: var(--r-l); padding: clamp(20px, 1.8cqi, 26px); }
.ld-root .ld-treats { display: flex; flex-direction: column; gap: 6px; }
.ld-root .ld-treats button, .ld-root .ld-terms button { transition: background .35s var(--ease), color .35s, box-shadow .35s; }
.ld-root .ld-treats button { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding: 13px 16px; border-radius: 14px; background: #f3f4f5; text-align: left; font-size: 16px; font-weight: 500; }
.ld-root .ld-treats button small { font-size: 13px; color: var(--mid-s); font-weight: 500; white-space: nowrap; }
.ld-root .ld-treats button:hover { background: var(--panel); }
.ld-root .ld-treats button[aria-checked="true"] { background: var(--lime); font-weight: 600; box-shadow: inset 0 0 0 1.5px var(--lime-d); }
.ld-root .ld-treats button[aria-checked="true"] small { color: #2f3a12; }
.ld-root .ld-sed-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 22px 0 22px; padding: 16px 0; border-top: 1px solid #e8e9eb; border-bottom: 1px solid #e8e9eb; }
.ld-root .ld-sed-row .ld-pl-label { margin-bottom: 4px; }
.ld-root .ld-sed-note { font-size: 14px; color: var(--mid-s); }
.ld-root .ld-switch { flex: none; width: 56px; height: 32px; border-radius: 999px; background: var(--panel-2); position: relative; transition: background .35s var(--ease); }
.ld-root .ld-switch span { position: absolute; left: 4px; top: 4px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(21, 23, 26, .2); transition: transform .45s var(--ease); }
.ld-root .ld-switch[aria-checked="true"] { background: var(--lime); box-shadow: inset 0 0 0 1.5px var(--lime-d); }
.ld-root .ld-switch[aria-checked="true"] span { transform: translateX(24px); background: var(--ink); }
.ld-root .ld-terms { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; background: #f3f4f5; border-radius: 14px; }
.ld-root .ld-terms button { padding: 11px 0; border-radius: 11px; font-size: 15px; font-weight: 600; color: var(--mid-s); }
.ld-root .ld-terms button[aria-checked="true"] { background: var(--ink); color: #fff; }
.ld-root .ld-pl-arch { display: flex; flex-direction: column; }
.ld-root .ld-arch-top { display: flex; justify-content: space-between; align-items: baseline; }
.ld-root .ld-arch-wrap { position: relative; flex: 1; display: grid; place-items: center; padding: 6px 0; }
.ld-root .ld-arch { width: 100%; max-width: 470px; height: auto; overflow: visible; }
.ld-root .ld-tooth { cursor: pointer; outline: none; }
.ld-root .ld-tooth rect { fill: #fff; stroke: #c9cdd2; stroke-width: 1.6; transition: fill .35s var(--ease), stroke .35s; }
.ld-root .ld-tooth .ld-tooth-in { fill: none; stroke: #e3e5e8; stroke-width: 1.2; transition: stroke .35s; }
.ld-root .ld-tooth:hover rect { stroke: var(--ink); }
.ld-root .ld-tooth:focus-visible rect { stroke: var(--ink); stroke-width: 2.6; }
.ld-root .ld-tooth.ld-on rect { fill: var(--lime); stroke: var(--lime-d); }
.ld-root .ld-tooth.ld-on .ld-tooth-in { stroke: rgba(21, 23, 26, .18); }
.ld-root .ld-tooth.ld-pulse rect { animation: ld-toothPop .6s var(--ease); }
@keyframes ld-toothPop { 0% { stroke-width: 8; stroke: color-mix(in srgb, var(--lime-d) 90%, transparent); } 100% { stroke-width: 1.6; } }
.ld-root .ld-arch.ld-locked .ld-tooth { cursor: default; }
.ld-root .ld-arch.ld-locked .ld-tooth rect { fill: color-mix(in srgb, var(--lime) 35%, #fff); stroke: var(--lime-d); }
.ld-root .ld-tnum { font-size: 12.5px; font-weight: 600; fill: var(--mid); text-anchor: middle; dominant-baseline: central; pointer-events: none; }
.ld-root .ld-arch-center { position: absolute; left: 50%; top: 56%; transform: translate(-50%, -50%); text-align: center; display: flex; flex-direction: column; align-items: center; pointer-events: none; }
.ld-root .ld-arch-center b { font-size: clamp(64px, 6cqi, 96px); font-weight: 600; letter-spacing: -0.06em; line-height: .9; }
.ld-root .ld-arch-center span { font-size: 16px; font-weight: 600; margin-top: 4px; }
.ld-root .ld-arch-center small { font-size: 13px; color: var(--mid); margin-top: 4px; min-height: 1.3em; }
.ld-root .ld-arch-legend { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--mid); font-weight: 500; }
.ld-root .ld-arch-tip { margin-top: 14px; display: flex; gap: 10px; align-items: flex-start; background: #f3f4f5; border-radius: 14px; padding: 12px 14px; font-size: 14px; line-height: 1.45; color: #3c4045; }
.ld-root .ld-arch-tip::before { content: ""; flex: none; width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; background: var(--lime-d); }
.ld-root .ld-lg { display: inline-flex; align-items: center; gap: 6px; color: var(--ink); }
.ld-root .ld-sw { width: 14px; height: 14px; border-radius: 4px; display: inline-block; }
.ld-root .ld-sw-on { background: var(--lime); box-shadow: inset 0 0 0 1.5px var(--lime-d); }
.ld-root .ld-pl-out { background: var(--ink); color: #fff; display: flex; flex-direction: column; }
.ld-root .ld-out-label { font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #a3a8ae; }
.ld-root .ld-out-label span { color: #fff; }
.ld-root .ld-out-price { font-size: clamp(30px, 2.7cqi, 40px); font-weight: 600; letter-spacing: -0.04em; margin: 8px 0 18px; line-height: 1.05; font-variant-numeric: tabular-nums; }
.ld-root .ld-out-kv { display: grid; grid-template-columns: 1fr 1.3fr; gap: 10px; padding-bottom: 18px; border-bottom: 1px solid rgba(255, 255, 255, .12); }
.ld-root .ld-out-kv dt { font-size: 13px; color: #a3a8ae; }
.ld-root .ld-out-kv dd { margin: 2px 0 0; font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
.ld-root .ld-out-month { padding: 18px 0 16px; }
.ld-root .ld-out-m { display: flex; align-items: baseline; gap: 6px; margin-top: 4px; }
.ld-root .ld-out-m b { font-size: clamp(54px, 5cqi, 76px); font-weight: 600; letter-spacing: -0.055em; color: var(--lime); line-height: .95; font-variant-numeric: tabular-nums; }
.ld-root .ld-out-m span { font-size: 18px; color: #c9ccd0; font-weight: 500; }
.ld-root .ld-out-terms { font-size: 14px; color: #a3a8ae; margin-top: 6px; }
.ld-root .ld-reserve[hidden] { display: none; }
.ld-root .ld-reserve { margin-top: auto; display: flex; flex-direction: column; gap: 8px; }
.ld-root .ld-reserve input { width: 100%; background: rgba(255, 255, 255, .07); border: 1px solid rgba(255, 255, 255, .2); border-radius: 14px; padding: 13px 16px; color: #fff; font-size: 17px; outline: none; transition: border-color .3s, background .3s; }
.ld-root .ld-reserve input::placeholder { color: #80858c; }
.ld-root .ld-reserve input:focus { border-color: var(--lime); background: rgba(255, 255, 255, .1); }
.ld-root .ld-reserve input[aria-invalid="true"] { border-color: #ff8a7a; }
.ld-root .ld-err { min-height: 0; font-size: 14px; color: #ffab9f; }
.ld-root .ld-err:empty { display: none; }
.ld-root .ld-btn-wide { justify-content: space-between; width: 100%; margin-top: 4px; }
.ld-root .ld-confirm { margin-top: auto; display: flex; gap: 14px; align-items: flex-start; background: color-mix(in srgb, var(--lime) 10%, transparent); border: 1px solid color-mix(in srgb, var(--lime) 40%, transparent); border-radius: 18px; padding: 18px; animation: ld-confIn .9s var(--ease); }
.ld-root .ld-confirm[hidden] { display: none; }
@keyframes ld-confIn { from { opacity: 0; transform: translateY(16px) scale(.98); } to { opacity: 1; transform: none; } }
.ld-root .ld-tick { flex: none; width: 42px; height: 42px; border-radius: 50%; background: var(--lime); display: grid; place-items: center; }
.ld-root .ld-tick svg { width: 24px; height: 24px; }
.ld-root .ld-confirm-h { font-size: 19px; font-weight: 600; }
.ld-root .ld-confirm-p { font-size: 15px; color: #c9ccd0; margin: 4px 0 8px; }
.ld-root .ld-txt-lime { color: var(--lime); padding-left: 0; }
.ld-root .ld-txt-lime:hover { background: none; color: #fff; }
.ld-root .ld-demo-cursor { position: absolute; left: 0; top: 0; z-index: 10; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; background: color-mix(in srgb, var(--lime) 55%, transparent); box-shadow: 0 0 0 2px var(--ink), 0 8px 20px rgba(21, 23, 26, .25); pointer-events: none; opacity: 0; transition: opacity .4s; }
.ld-root .ld-demo-cursor.ld-show { opacity: 1; }
.ld-root .ld-demo-cursor.ld-tap { animation: ld-tap .45s var(--ease); }
@keyframes ld-tap { 0% { scale: 1; } 40% { scale: .7; } 100% { scale: 1; } }

/* ALL-ON-4 track --------------------------------------------------------------------------------------------- */
.ld-root .ld-ao { padding: clamp(30px, 4cqi, 60px) var(--gut) 0; }
.ld-root .ld-ao-panel { position: relative; max-width: 1408px; margin: 0 auto; border-radius: var(--r-xl); background: var(--panel); overflow: hidden; padding-top: clamp(40px, 5.4cqi, 80px); }
.ld-root .ld-ao-head { display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: end; padding: 0 var(--pad); }
.ld-root .ld-ao-head h2 { font-size: clamp(34px, 4.2cqi, 62px); max-width: 12em; }
.ld-root .ld-ao-head p { color: var(--mid-s); font-size: 17px; max-width: 30em; }
.ld-root .ld-ao-track { position: relative; z-index: 2; display: flex; gap: 14px; padding: clamp(36px, 4cqi, 56px) var(--pad) 0; width: max-content; transform: translate3d(calc(12cqi - var(--p, .5) * 64cqi), 0, 0); }
.ld-root .ld-ao-track li { flex: 0 0 clamp(250px, 23cqi, 320px); background: #fff; border-radius: var(--r-l); padding: 22px 24px 26px; display: flex; flex-direction: column; min-height: 210px; box-shadow: 0 24px 40px -32px rgba(21, 23, 26, .3); }
.ld-root .ld-ao-n { align-self: flex-start; font-size: 13px; font-weight: 600; padding: 5px 10px; border-radius: 8px; background: var(--panel); margin-bottom: 26px; }
.ld-root .ld-ao-track li:nth-child(3n + 1) .ld-ao-n { background: var(--lime); }
.ld-root .ld-ao-track h3 { font-size: clamp(19px, 1.6cqi, 22px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; }
.ld-root .ld-ao-track p { font-size: 16px; color: var(--mid); margin-top: 8px; line-height: 1.45; }
.ld-root .ld-ghost { position: relative; z-index: 1; margin: clamp(-70px, -4.6cqi, -30px) 0 0; font-size: clamp(130px, 25cqi, 380px); font-weight: 600; letter-spacing: -0.065em; line-height: .78; color: #fff; white-space: nowrap; padding-left: var(--pad); transform: translate3d(calc((var(--p, .5) - .5) * 18cqi), 0, 0); user-select: none; }

/* CALM tiles ------------------------------------------------------------------------------------------------- */
.ld-root .ld-calm { max-width: 1440px; margin: 0 auto; padding: clamp(80px, 7cqi, 110px) var(--gut) 0; }
.ld-root .ld-calm-head { padding: 0 var(--pad); }
.ld-root .ld-calm-head h2 { font-size: clamp(38px, 4.8cqi, 70px); max-width: 11em; }
.ld-root .ld-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: clamp(32px, 4cqi, 56px); }
.ld-root .ld-tile { border-radius: var(--r-xl); background: var(--panel); padding: clamp(24px, 2.6cqi, 36px); display: flex; flex-direction: column; min-height: clamp(340px, 28cqi, 400px); }
.ld-root .ld-tile-big { font-size: clamp(76px, 8cqi, 124px); font-weight: 600; letter-spacing: -0.06em; line-height: .85; margin-bottom: auto; padding-bottom: 32px; }
.ld-root .ld-tile-big small { font-size: .36em; letter-spacing: -0.02em; margin-left: 6px; }
.ld-root .ld-tile h3 { font-size: clamp(21px, 1.8cqi, 26px); font-weight: 600; letter-spacing: -0.025em; line-height: 1.15; }
.ld-root .ld-tile > p:not(.ld-tile-big):not(.ld-ba) { color: var(--mid-s); margin-top: 10px; font-size: 16px; }
.ld-root .ld-ba { margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(21, 23, 26, .12); font-size: 15px; line-height: 1.7; font-weight: 500; }
.ld-root .ld-ba span { display: inline-block; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; padding: 2px 8px; border-radius: 6px; background: #fff; margin-right: 6px; }
.ld-root .ld-ba span:nth-of-type(2) { margin-top: 4px; background: var(--ink); color: var(--lime); }
.ld-root .ld-tile-lime { background: var(--lime); }
.ld-root .ld-tile-lime > p:not(.ld-tile-big):not(.ld-ba) { color: #2c3410; }
.ld-root .ld-tile-ink { background: var(--ink); color: #fff; }
.ld-root .ld-tile-ink .ld-tile-big { color: var(--lime); }
.ld-root .ld-tile-ink > p:not(.ld-tile-big):not(.ld-ba) { color: #b7bbc1; }
.ld-root .ld-tile-ink .ld-ba { border-top-color: rgba(255, 255, 255, .14); }
.ld-root .ld-tile-ink .ld-ba span:first-child { background: rgba(255, 255, 255, .12); color: #fff; }
.ld-root .ld-tile-ink .ld-ba span:nth-of-type(2) { background: var(--lime); color: var(--ink); }

/* REVIEWS ---------------------------------------------------------------------------------------------------- */
.ld-root .ld-reviews { padding: clamp(80px, 7cqi, 110px) 0 clamp(30px, 4cqi, 50px); }
.ld-root .ld-rev-head { text-align: center; padding: 0 var(--gut); }
.ld-root .ld-stars { display: flex; justify-content: center; gap: 6px; margin-bottom: 18px; }
.ld-root .ld-stars svg { width: 30px; height: 30px; fill: var(--lime); stroke: var(--lime-d); stroke-width: 1.2; stroke-linejoin: round; }
.ld-root .ld-rev-head h2 { font-size: clamp(36px, 4.4cqi, 64px); }
.ld-root .ld-rev-viewport { overflow: hidden; margin-top: clamp(32px, 4cqi, 52px); -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.ld-root .ld-rev-row { gap: 16px; padding: 0 8px; }
.ld-root .ld-rev-row li { flex: 0 0 clamp(300px, 30cqi, 420px); margin-right: 16px; background: var(--panel); border-radius: var(--r-l); padding: 28px 28px 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; }
.ld-root .ld-rev-row { gap: 0; }
.ld-root .ld-rev-row li p { font-size: clamp(17px, 1.3cqi, 19px); line-height: 1.45; letter-spacing: -0.01em; }
.ld-root .ld-rev-row li > span { font-size: 14px; color: var(--mid-s); }
.ld-root .ld-rev-row li b { color: var(--ink); font-weight: 600; }

/* CLINIC ----------------------------------------------------------------------------------------------------- */
.ld-root .ld-clinic { max-width: 1440px; margin: 0 auto; padding: clamp(30px, 4cqi, 60px) var(--gut) 0; display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; }
.ld-root .ld-clinic-photo { border-radius: var(--r-xl); min-height: clamp(420px, 44cqi, 640px); }
.ld-root .ld-clinic-photo img { position: absolute; inset: 0; object-position: 40% 60%; }
.ld-root .ld-photo-tag { position: absolute; left: 20px; bottom: 20px; display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 999px; background: rgba(255, 255, 255, .62); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 14px; font-weight: 600; }
.ld-root .ld-clinic-card { border-radius: var(--r-xl); background: var(--panel); padding: clamp(28px, 3.6cqi, 52px); display: flex; flex-direction: column; gap: 28px; }
.ld-root .ld-clinic-card .ld-chip { align-self: flex-start; }
.ld-root .ld-clinic-card h2 { font-size: clamp(32px, 3.3cqi, 50px); margin-top: -10px; }
.ld-root .ld-clinic-info { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: auto; }
.ld-root .ld-clinic-info p { font-size: 16px; }
.ld-root .ld-muted-s { color: var(--mid-s); font-size: 14px !important; margin-top: 6px; }
.ld-root .ld-hours li { display: flex; justify-content: space-between; font-size: 16px; padding: 5px 0; border-bottom: 1px solid #dcdee1; }
.ld-root .ld-hours li span:last-child { font-weight: 600; font-variant-numeric: tabular-nums; }
.ld-root .ld-clinic-cta { display: flex; gap: 10px; flex-wrap: wrap; }

/* FOOTER ----------------------------------------------------------------------------------------------------- */
.ld-root .ld-foot { padding: clamp(30px, 4cqi, 60px) var(--gut) var(--gut); }
.ld-root .ld-foot-panel { max-width: 1408px; margin: 0 auto; border-radius: var(--r-xl); background: var(--ink); color: #fff; padding: clamp(40px, 5cqi, 76px) var(--pad) 28px; }
.ld-root .ld-foot-cta { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; flex-wrap: wrap; }
.ld-root .ld-foot-cta h2 { font-size: clamp(52px, 7.6cqi, 120px); letter-spacing: -0.055em; line-height: .92; max-width: 8em; }
.ld-root .ld-foot-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 24px; margin-top: clamp(48px, 6cqi, 88px); padding-top: 32px; border-top: 1px solid rgba(255, 255, 255, .12); }
.ld-root .ld-foot-grid p { font-size: 16px; color: #b9bdc3; }
.ld-root .ld-foot-grid a:hover { color: var(--lime); }
.ld-root .ld-foot-logo { font-size: 22px !important; font-weight: 600; color: #fff !important; letter-spacing: -0.02em; margin-bottom: 8px; }
.ld-root .ld-foot-logo em { font-style: normal; font-weight: 400; color: #8d9198; }
.ld-root .ld-foot-h { font-size: 13px !important; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #8d9198 !important; margin-bottom: 8px; }
.ld-root .ld-foot-small { margin-top: 40px; font-size: 14px; color: #8d9198; }

/* STICKY BAR ------------------------------------------------------------------------------------------------- */
.ld-root .ld-stickybar { position: absolute; z-index: 40; left: 50%; bottom: 14px; display: flex; align-items: center; gap: 14px; padding: 6px 6px 6px 7px; border-radius: 999px; background: rgba(21, 23, 26, .94); color: #fff; box-shadow: 0 18px 40px -18px rgba(21, 23, 26, .6); transform: translate(-50%, 160%); transition: transform .8s var(--ease); max-width: calc(100cqi - 24px); }
.ld-root .ld-stickybar.ld-show { transform: translate(-50%, 0); }
.ld-root .ld-sb-ico { width: 42px; height: 42px; border-radius: 50%; background: rgba(255, 255, 255, .08); display: grid; place-items: center; flex: none; }
.ld-root .ld-sb-ico svg { width: 24px; height: 24px; }
.ld-root .ld-stickybar p { font-size: 14px; line-height: 1.25; font-weight: 500; white-space: nowrap; }
.ld-root .ld-stickybar p span { color: var(--light); }
.ld-root .ld-btn-s { font-size: 15px; padding: 5px 5px 5px 18px; gap: 10px; }
.ld-root .ld-btn-s .ld-plus { width: 32px; height: 32px; font-size: 20px; }

/* RESPONSIVE ------------------------------------------------------------------------------------------------- */
@container (max-width: 1180px) {
  .ld-root .ld-nav-links { display: none; }
  .ld-root .ld-pl-grid { grid-template-columns: minmax(240px, 1fr) minmax(0, 1.3fr); }
  .ld-root .ld-pl-out { grid-column: 1 / -1; }
  .ld-root .ld-ann { width: 230px; }
  .ld-root .ld-ann p { font-size: 15px; }
}
@container (max-width: 860px) {
  .ld-root > .ld-frame { --gut: 10px; }
  .ld-root .ld-scroll { font-size: 16px; }
  .ld-root .ld-nav { top: calc(var(--gut) + 12px); left: calc(var(--gut) + 14px); right: calc(var(--gut) + 14px); }
  .ld-root .ld-logo { font-size: 16px; } .ld-root .ld-logo svg { width: 32px; height: 32px; }
  .ld-root .ld-logo em { display: none; }
  .ld-root .ld-pill-glass { display: none; }
  .ld-root .ld-burger { display: block; }
  .ld-root .ld-nav-links { display: none; position: absolute; top: 58px; right: 0; flex-direction: column; background: rgba(255, 255, 255, .92); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); padding: 8px; border-radius: 20px; box-shadow: 0 20px 40px -20px rgba(21, 23, 26, .4); min-width: 200px; }
  .ld-root .ld-nav-links.ld-open { display: flex; }
  .ld-root .ld-nav-links a { font-size: 17px; padding: 12px 16px; }
  .ld-root .ld-hero-panel { height: auto; min-height: 0; max-height: none; padding: 96px 20px 0; display: flex; flex-direction: column; }
  .ld-root .ld-hero-copy { position: relative; left: 0; top: 0; width: 100%; }
  .ld-root .ld-hero h1 { font-size: clamp(56px, 17cqi, 76px); margin: 16px 0 16px; }
  .ld-root .ld-hero-sub { font-size: 16px; }
  .ld-root .ld-hero-cta { margin-top: 20px; }
  .ld-root .ld-hero-cta .ld-btn-ghost { display: none; }
  .ld-root .ld-hero-photo { position: relative; right: auto; width: calc(100% + 40px); margin: 16px -20px 0; height: 400px; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 22%); mask-image: linear-gradient(180deg, transparent 0, #000 22%); order: 2; }
  .ld-root .ld-hero-photo img { object-position: 56% 10%; object-fit: cover; }
  .ld-root .ld-stats { position: relative; left: auto; bottom: auto; order: 1; margin-top: 28px; gap: 32px; }
  .ld-root .ld-stats b { font-size: 44px; }
  .ld-root .ld-badge-1 { right: 12px; top: auto; bottom: 230px; }
  .ld-root .ld-badge-2, .ld-root .ld-badge-3 { display: none; }
  .ld-root .ld-badge .ld-float { font-size: 13px; padding: 7px 14px 7px 7px; }
  .ld-root .ld-badge-ico { width: 34px; height: 34px; } .ld-root .ld-badge-ico svg { width: 22px; height: 22px; }
  .ld-root .ld-fan-wrap { height: calc(var(--design-h, 100svh) * 1.5); }
  .ld-root .ld-fan { --cw: clamp(200px, 72cqi, 290px); bottom: calc(var(--design-h, 100svh) * 0.16); }
  .ld-root .ld-card-top { padding: 10px 8px 10px 12px; }
  .ld-root .ld-card-top p { display: none; }
  .ld-root .ld-card-go { width: 36px; height: 36px; }
  .ld-root .ld-card-big { font-size: 46px; bottom: 60px; }
  .ld-root .ld-tech-stage { height: auto; margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 28px 18px; padding: 0 6px; }
  .ld-root .ld-tech-img { position: relative; left: auto; top: auto; margin: 0 auto; width: min(92cqi, 420px); grid-column: 1 / -1; }
  .ld-root .ld-tech-glow { top: 190px; }
  .ld-root .ld-rings { top: 190px; width: 760px; }
  .ld-root .ld-ann { position: relative; left: auto !important; right: auto !important; top: auto !important; width: auto; }
  .ld-root .ld-ann h3 { font-size: 18px; }
  .ld-root .ld-ann p { font-size: 15px; }
  .ld-root .ld-pl-grid { grid-template-columns: minmax(0, 1fr); }
  .ld-root .ld-btn-wide { white-space: normal; font-size: 15px; text-align: left; line-height: 1.2; }
  .ld-root .ld-pl-head { flex-direction: column; align-items: flex-start; gap: 14px; }
  .ld-root .ld-ao-head { grid-template-columns: 1fr; gap: 16px; }
  .ld-root .ld-ao-track { transform: translate3d(calc(20cqi - var(--p, .5) * 230cqi), 0, 0); }
  .ld-root .ld-ao-track li { flex-basis: 250px; }
  .ld-root .ld-ghost { font-size: 34cqi; margin-top: -20px; }
  .ld-root .ld-tiles { grid-template-columns: 1fr; }
  .ld-root .ld-tile { min-height: 0; }
  .ld-root .ld-tile-big { padding-bottom: 28px; }
  .ld-root .ld-clinic { grid-template-columns: 1fr; }
  .ld-root .ld-clinic-photo { min-height: 320px; }
  .ld-root .ld-clinic-info { grid-template-columns: 1fr; }
  .ld-root .ld-foot-grid { grid-template-columns: 1fr 1fr; }
  .ld-root .ld-foot-brand { grid-column: 1 / -1; }
  .ld-root .ld-stickybar p { font-size: 13px; }
  .ld-root .ld-stickybar p span { display: none; }
}
@container (max-width: 420px) {
  .ld-root .ld-stickybar p { display: none; }
  .ld-root .ld-stickybar { gap: 8px; }
}

.ld-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.ld-root>.ld-frame{position:absolute;inset:0;overflow:hidden}
.ld-root>.ld-frame>.ld-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.ld-root>.ld-frame>.ld-scroll::-webkit-scrollbar{display:none}
.ld-root.ld-flow{height:auto;overflow:visible}
.ld-root.ld-flow>.ld-frame{position:relative;inset:auto;overflow:visible}
.ld-root.ld-flow>.ld-frame>.ld-scroll{position:static;overflow:visible}
.ld-root.ld-flow .ld-ov{position:fixed}`;
