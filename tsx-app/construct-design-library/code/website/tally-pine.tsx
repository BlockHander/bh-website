"use client";
// Construct Design · tally-pine. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tally-pine

/**
 * TALLY & PINE · website (an industry template: the whole page, scrolling in its own box)
 *
 * A homepage for Tally & Pine, a Portland firm of CPAs and bookkeepers, for the founders, freelancers and small
 * companies who want a person to keep their books and plan their taxes. Pale paper and one deep pine green, set in
 * Inter Tight with DM Mono for every label. Its job is to make an anxious owner calm: real numbers, flat prices
 * and the next deadline, all before the contact form.
 *
 * In order: the name "tally&pine" set as one giant word across the width (letters rise one by one), sitting over a
 * meeting-room photograph with "Numbers that let you sleep at night." and a call button; a marquee of client
 * logos; an about line over a ghost "about" with four counted stats; five service cards (three photographs, two
 * green panels) with prices; the estimator; "From shoebox to sorted" in four steps that light along a rail while
 * the section is pinned; three flat monthly plans with a monthly or yearly toggle; the next tax deadline counted
 * down in days on a twelve-month timeline with six upcoming dates to pick; a client quote beside a FAQ; and a
 * dark footer with the address and "numbers, made human." across the width.
 *
 * The widget is the estimator: business type, annual revenue, expenses and employees in, and on a green panel the
 * yearly saving, "tax now" against "with Tally & Pine" as stacked bars (federal, self-employment, Oregon) and one
 * sentence naming the plan. It uses real 2025 federal and Oregon brackets. Its demo, when it scrolls into view: a
 * cursor picks LLC, drags revenue up to $480,000, presses + three times for employees, and pulses "Get my
 * full plan". Any touch stops the demo and hands it over.
 *
 * One file, React only. Fonts from Google Fonts (loaded in the CSS): Inter Tight 300 to 800, DM Mono 400 and 500.
 *
 *   <TallyPine />
 *   <TallyPine flow tour={false} accent="#1f3550" />
 *
 * Props
 *   accent    the page's accent colour                          "#1f4a32"
 *   images    where its pictures live                           "/design/websites/tally-pine/"
 *   autoplay  the estimator demos itself when it scrolls in       true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * The accent is the pine green: the giant name, buttons, the active step, the featured plan, and (darkened) the
 * services, deadline and footer grounds and the photo shades. With autoplay off the estimator and the pricing
 * toggle wait for a visitor; everything still works by hand.
 *
 * Keys: every control is a real button, radio or range input (arrows move the sliders); the FAQ buttons carry
 * aria-expanded. Reduced motion: every reveal, count and headline is shown finished, the estimator and the
 * countdown land at once, and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type TallyPineProps = {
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
    if (el.classList.contains("tp-is-split")) return;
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
            word.className = "tp-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "tp-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "tp-kwi";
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
    el.classList.add("tp-is-split");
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
    for (const h of headers) h.classList.toggle("tp-is-scrolled", env.sy() > 40);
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
  const clamp = (v?: any, a?: any, b?: any) => Math.min(b, Math.max(a, v));
  const money = (v?: any) => "$" + Math.round(v).toLocaleString("en-US");
  const mobile = () => env.mq("(max-width: 760px)").matches;
  // reduced motion: every number lands at once (autoplay is already off then)
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- fit the giant one-line words to the width ------------------------------------------------------------ */
  const hero = $(".tp-hero");
  function fit() {
    for (const el of $$(".tp-fit")) {
      const inner = $(".tp-fit-in", el);
      const cs = getComputedStyle(el);
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const fs = parseFloat(cs.fontSize);
      const w = env.rect(inner).width;
      if (!w) continue;
      const next = (fs * avail) / w;
      if (el.classList.contains("tp-wm")) hero.style.setProperty("--wmfs", next.toFixed(2) + "px");
      else el.style.fontSize = next.toFixed(2) + "px";
    }
  }
  fit();
  fit();
  if (document.fonts) document.fonts.ready.then(() => { fit(); fit(); });
  env.on("resize", fit);

  /* ---- estimator ------------------------------------------------------------------------------------------- */
  const FED = [[11925, 0.1], [48475, 0.12], [103350, 0.22], [197300, 0.24], [250525, 0.32], [626350, 0.35], [Infinity, 0.37]];
  const ORE = [[4400, 0.0475], [11050, 0.0675], [125000, 0.0875], [Infinity, 0.099]];
  const bracket = (table?: any, x?: any) => { let tax = 0, lo = 0; for (const [hi, r] of table) { if (x <= lo) break; tax += (Math.min(x, hi) - lo) * r; lo = hi; } return tax; };
  const fica = (base?: any) => Math.min(base, 176100) * 0.124 + base * 0.029;

  function taxes(income?: any, k1?: any, retire: any = 0, credits: any = 0) {
    const agi = Math.max(0, income - retire);
    const before = Math.max(0, agi - 15000);
    const qbi = Math.min(0.2 * Math.max(0, k1), 0.2 * before);
    return { f: Math.max(0, bracket(FED, before - qbi) - credits), o: bracket(ORE, Math.max(0, agi - 2800)) };
  }

  function compute(type?: any, rev?: any, expPct?: any, emp?: any) {
    const profit = Math.max(0, rev * (1 - expPct / 100));
    // as things stand
    let now: any;
    if (type === "scorp") {
      const sal = 0.7 * profit, s = fica(sal), income = profit - s / 2;
      now = { s, ...taxes(income, income - sal) };
    } else {
      const s = fica(profit * 0.9235), income = profit - s / 2;
      now = { s, ...taxes(income, income) };
    }
    // with a plan
    const reimb = Math.min(0.02 * rev, 9000);
    const p2 = Math.max(0, profit - reimb);
    const retire = Math.min(0.15 * p2, 40000);
    const credits = Math.min(emp, 20) * 1100;
    let plan: any, corp = false;
    if (p2 >= 50000) {
      corp = true;
      const sal = Math.min(p2, clamp(0.4 * p2, 45000, 160000)), s = fica(sal), income = p2 - s / 2;
      plan = { s, ...taxes(income, income - sal, retire, credits) };
    } else {
      const s = fica(p2 * 0.9235), income = p2 - s / 2;
      plan = { s, ...taxes(income, income, retire, credits) };
    }
    now.t = now.f + now.s + now.o;
    plan.t = plan.f + plan.s + plan.o;
    if (plan.t > now.t) plan = { ...now };
    const how: any = [];
    if (corp) how.push(type === "scorp" ? "a fairer S-Corp salary" : "an S-Corp election");
    if (retire > 0) how.push(`a ${money(retire)} retirement plan`);
    if (reimb > 0) how.push(`${money(reimb)} of reimbursements`);
    if (emp > 0) how.push(`credits for ${emp} employee${emp > 1 ? "s" : ""}`);
    return { now, plan, save: now.t - plan.t, how };
  }

  const calc = $(".tp-calc");
  const typeBtns = $$(".tp-seg button", calc);
  const segInd = $(".tp-seg-ind", calc);
  const rev = $("#tp-rev"), exp = $("#tp-exp");
  const empOut = $("#tp-emp");
  const st: any = { type: "sole", emp: 0 };
  const revOf = (v?: any) => Math.round((50000 * Math.pow(40, v / 1000)) / 1000) * 1000;
  let target: any = null;
  const disp: any = { save: 0, nf: 0, ns: 0, no: 0, pf: 0, ps: 0, po: 0 };

  function setType(t?: any) {
    st.type = t;
    typeBtns.forEach((b?: any, i?: any) => { const on = b.dataset.type === t; b.setAttribute("aria-checked", on); if (on) segInd.style.transform = `translateX(${i * 100}%)`; });
    update();
  }
  function update() {
    const r = revOf(+rev.value), e = +exp.value;
    $("#tp-rev-out").textContent = money(r);
    rev.setAttribute("aria-valuetext", money(r));
    $("#tp-exp-out").textContent = `${money((r * e) / 100)} · ${e}%`;
    exp.setAttribute("aria-valuetext", `${e}% of revenue, ${money((r * e) / 100)}`);
    rev.style.setProperty("--fill", (+rev.value / 10) + "%");
    exp.style.setProperty("--fill", (((e - 5) / 75) * 100) + "%");
    empOut.textContent = st.emp;
    $("#tp-profit").textContent = money(r * (1 - e / 100));
    target = compute(st.type, r, e, st.emp);
    const how = target.how;
    $("#tp-res-how").textContent = target.save > 1 ? "The plan: " + (how.length > 1 ? how.slice(0, -1).join(", ") + " and " + how[how.length - 1] : how[0]) + "." : "You are already set up well. We would check the details on a call.";
  }
  typeBtns.forEach((b?: any) => b.addEventListener("click", () => setType(b.dataset.type)));
  rev.addEventListener("input", update);
  exp.addEventListener("input", update);
  $$(".tp-step-btn", calc).forEach((b?: any) => b.addEventListener("click", () => { st.emp = clamp(st.emp + +b.dataset.step, 0, 60); update(); }));
  update();

  const bars: any = { now: $$("#tp-bar-now i"), plan: $$("#tp-bar-plan i") };
  Kit.loop((t?: any, dt?: any) => {
    if (!target) return;
    const k = still ? 1 : 1 - Math.exp(-dt / 120);
    const goal: any = { save: target.save, nf: target.now.f, ns: target.now.s, no: target.now.o, pf: target.plan.f, ps: target.plan.s, po: target.plan.o };
    let moving = false;
    for (const key in goal) { const d = goal[key] - disp[key]; if (Math.abs(d) > 0.5) { disp[key] += d * k; moving = true; } else disp[key] = goal[key]; }
    if (!moving && disp._painted) return;
    disp._painted = true;
    const nowT = disp.nf + disp.ns + disp.no, planT = disp.pf + disp.ps + disp.po;
    $("#tp-save").textContent = money(Math.max(0, disp.save));
    $("#tp-save-m").textContent = `About ${money(Math.max(0, disp.save) / 12)} a month back in your business`;
    $("#tp-now-v").textContent = money(nowT);
    $("#tp-plan-v").textContent = money(planT);
    const max = Math.max(1, nowT);
    const pct = (v?: any) => (Math.max(0, v) / max) * 100 + "%";
    [disp.nf, disp.ns, disp.no].forEach((v?: any, i?: any) => (bars.now[i].style.width = pct(v)));
    [disp.pf, disp.ps, disp.po].forEach((v?: any, i?: any) => (bars.plan[i].style.width = pct(v)));
    bars.plan[3].style.width = pct(nowT - planT);
  });

  // plan form
  const planBtn = $("#tp-plan-btn"), form = $("#tp-plan-form"), email = $("#tp-plan-email"), msg = $("#tp-plan-msg");
  planBtn.addEventListener("click", () => { planBtn.hidden = true; form.hidden = false; msg.textContent = ""; email.focus(); });
  form.addEventListener("submit", (e?: any) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { msg.textContent = "That email does not look right. Try again?"; msg.classList.add("tp-is-err"); email.focus(); return; }
    msg.classList.remove("tp-is-err");
    const names: any = { sole: "sole prop", llc: "LLC", scorp: "S-Corp" };
    msg.textContent = `Sent. Your plan for a ${names[st.type]} at ${money(revOf(+rev.value))} lands within one business day.`;
    form.hidden = true;
  });

  // self-demo: runs once when the widget enters view, stops the moment a visitor touches it
  const cursor = $("#tp-cursor");
  let stopped = false;
  const stop = () => { if (stopped) return; stopped = true; cursor.style.opacity = 0; rev.classList.remove("tp-is-drag"); };
  ["pointerdown", "keydown", "wheel"].forEach((ev?: any) => calc.addEventListener(ev, (e?: any) => { if (e.isTrusted) stop(); }, { passive: true }));
  const cur: any = { x: 0, y: 0 };
  const placeCursor = () => (cursor.style.transform = `translate3d(${cur.x - 6}px, ${cur.y - 4}px, 0)`);
  const at = (el?: any, fx: any = 0.5, fy: any = 0.5) => { const c = env.rect(calc), r = env.rect(el); return { x: r.left - c.left + r.width * fx, y: r.top - c.top + r.height * fy }; };
  const thumb = (input?: any) => { const c = env.rect(calc), r = env.rect(input); const f = (input.value - input.min) / (input.max - input.min); return { x: r.left - c.left + 12 + f * (r.width - 24), y: r.top - c.top + r.height / 2 }; };
  // a frame-driven timeline (no promise chains, so it plays the same under any clock)
  function timeline(steps?: any) {
    let i = -1, t0 = 0;
    const next = (t?: any) => { i++; t0 = t; if (i < steps.length && steps[i].start) steps[i].start(); };
    Kit.loop((t?: any) => {
      if (stopped || i >= steps.length) return;
      if (i < 0) next(t);
      while (i < steps.length) {
        const s = steps[i], d = s.dur || 0;
        const p = d ? Math.min(1, (t - t0) / d) : 1;
        if (s.tick) s.tick(s.ease ? s.ease(p) : p);
        if (p < 1) break;
        if (s.end) s.end();
        next(t0 + d);
      }
    });
  }
  const wait = (dur?: any) => ({ dur });
  const move = (target?: any, dur: any = 700) => { let a: any, b: any; return { dur, ease: Kit.ease.inOut, start: () => { a = { ...cur }; b = target(); }, tick: (e?: any) => { cur.x = a.x + (b.x - a.x) * e; cur.y = a.y + (b.y - a.y) * e; placeCursor(); } }; };
  const click = () => { cursor.classList.remove("tp-is-click"); void cursor.offsetWidth; cursor.classList.add("tp-is-click"); };
  const plus = $('.tp-step-btn[data-step="1"]', calc);
  const bump = () => [
    { dur: 170, start: () => { click(); plus.classList.add("tp-is-press"); st.emp += 1; update(); }, end: () => plus.classList.remove("tp-is-press") },
    wait(190),
  ];
  let revFrom = 237;
  // autoplay off: the estimator waits for a visitor
  if (autoplay) Kit.onReveal(calc, () => timeline([
    wait(250),
    { dur: 220, start: () => { const p = at($(".tp-calc-ctrl", calc), 0.85, 0.95); cur.x = p.x; cur.y = p.y; placeCursor(); }, tick: (e?: any) => (cursor.style.opacity = e) },
    move(() => at(typeBtns[1], 0.55, 0.6), 560),
    { dur: 300, start: () => { click(); setType("llc"); } },
    move(() => thumb(rev), 480),
    { dur: 120, start: () => { rev.classList.add("tp-is-drag"); revFrom = +rev.value; } },
    { dur: 1800, ease: Kit.ease.inOut, tick: (e?: any) => { rev.value = Math.round(revFrom + (613 - revFrom) * e); update(); const p = thumb(rev); cur.x = p.x; cur.y = p.y; placeCursor(); }, end: () => rev.classList.remove("tp-is-drag") },
    wait(220),
    move(() => at(plus), 500),
    ...bump(), ...bump(), ...bump(),
    wait(150),
    move(() => at(planBtn, 0.5, 0.6), 560),
    { dur: 900, start: () => planBtn.classList.add("tp-is-pulse") },
    { dur: 450, tick: (e?: any) => (cursor.style.opacity = 1 - e) },
    { dur: 1600, end: () => planBtn.classList.remove("tp-is-pulse") },
  ]));

  /* ---- how it works: pinned steps ---------------------------------------------------------------------------- */
  const how = $("#tp-how");
  const steps = $$(".tp-step", how);
  const rail = $(".tp-rail", how);
  const count = $(".tp-how-count", how);
  const T = [0, 0.2, 0.45, 0.7, 1.0001];
  let lastIdx = -1;
  Kit.loop(() => {
    const rr = env.rect(rail);
    if (rr.bottom < -200 || rr.top > env.vh() + 200) return;
    const centers = steps.map((s?: any) => { const d = env.rect($(".tp-step-dot", s)); return d.top + d.height / 2 - rr.top; });
    let idx: any, fillPx: any;
    if (mobile()) {
      const line = env.vh() * 0.6;
      idx = -1;
      steps.forEach((s?: any, i?: any) => { if (env.rect(s).top < line) idx = i; });
      fillPx = line - rr.top;
    } else {
      const pin = parseFloat(how.style.getPropertyValue("--pin")) || 0;
      idx = T.findIndex((v?: any, i?: any) => pin >= v && pin < T[i + 1]);
      idx = idx < 0 ? 3 : Math.min(3, idx);
      const local = clamp((pin - T[idx]) / (T[idx + 1] - T[idx]), 0, 1);
      const a = centers[idx], b = idx < 3 ? centers[idx + 1] : rr.height;
      fillPx = a + (b - a) * local * (idx < 3 ? 0.55 : 1);
    }
    rail.style.setProperty("--fill", clamp(fillPx / rr.height, 0, 1).toFixed(4));
    if (idx !== lastIdx) {
      lastIdx = idx;
      steps.forEach((s?: any, i?: any) => { s.classList.toggle("tp-is-on", i === idx); s.classList.toggle("tp-is-done", i < idx); });
      count.style.setProperty("--step", Math.max(0, idx));
    }
  });

  /* ---- pricing toggle ---------------------------------------------------------------------------------------- */
  const billBtns = $$(".tp-bill-toggle button");
  const billInd = $(".tp-bill-ind");
  const amts = $$(".tp-plan .tp-amt");
  function setBill(mode?: any) {
    billBtns.forEach((b?: any, i?: any) => { const on = b.dataset.bill === mode; b.setAttribute("aria-checked", on); if (on) billInd.style.transform = `translateX(${i * 100}%)`; });
    $$(".tp-plan-bill").forEach((p?: any) => (p.textContent = p.dataset[mode]));
    amts.forEach((a?: any) => {
      const m = +a.dataset.m, to = mode === "y" ? Math.round((m * 10) / 12) : m;
      const from = +(a.textContent.replace(/,/g, ""));
      const token = (a._t = (a._t || 0) + 1);
      if (still) { a.textContent = to.toLocaleString("en-US"); return; }
      Kit.tween(800, (e?: any) => { if (a._t === token) a.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US"); }, Kit.ease.expo);
    });
  }
  billBtns.forEach((b?: any) => b.addEventListener("click", () => setBill(b.dataset.bill)));
  // a quiet hint for the film: flip to yearly and back once the plans are in view
  let billTouched = false;
  billBtns.forEach((b?: any) => b.addEventListener("click", (e?: any) => { if (e.isTrusted) billTouched = true; }));
  if (autoplay) Kit.onReveal($(".tp-plans"), () => { env.timeout(() => !billTouched && setBill("y"), 1200); env.timeout(() => !billTouched && setBill("m"), 3600); });

  /* ---- tax deadlines ----------------------------------------------------------------------------------------- */
  const RULES: [number, number, string, string][] = [
    [0, 15, "Q4 estimated tax payment", "Federal 1040-ES and Oregon OR-40-V for last year’s fourth quarter."],
    [0, 31, "W-2s and 1099-NECs due", "Send them to your team and contractors, and file copies."],
    [2, 15, "S-Corp & partnership returns", "Form 1120-S or 1065, or file an extension."],
    [3, 15, "Personal returns + Q1 estimate", "Form 1040, Oregon OR-40 and your first quarterly payment."],
    [5, 15, "Q2 estimated tax payment", "Federal and Oregon, for income from April and May."],
    [8, 15, "Q3 estimate + extended S-Corps", "Third quarterly payment, and extended 1120-S returns."],
    [9, 15, "Extended personal returns", "The last day for an extended Form 1040 and OR-40."],
  ];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const DAY = 86400000;
  const all: any = [];
  for (const y of [today.getFullYear(), today.getFullYear() + 1]) {
    for (const [m, d, name, info] of RULES) {
      const dt = new Date(y, m, d);
      const wd = dt.getDay();
      if (wd === 6) dt.setDate(dt.getDate() + 2);
      if (wd === 0) dt.setDate(dt.getDate() + 1);
      all.push({ dt, name, info, days: Math.round((dt.getTime() - today.getTime()) / DAY) });
    }
  }
  const upcoming = all.filter((x?: any) => x.days >= 0).sort((a?: any, b?: any) => a.dt - b.dt).slice(0, 6);
  const start = new Date(today.getFullYear(), today.getMonth(), 1);
  const end = new Date(today.getFullYear(), today.getMonth() + 12, 1);
  const frac = (d?: any) => clamp((d - start.getTime()) / (end.getTime() - start.getTime()), 0, 1);
  const fmtDate = (d?: any, wd?: any) => d.toLocaleDateString("en-US", wd ? { weekday: "short", month: "short", day: "numeric" } : { month: "short", day: "numeric" });

  const months = $("#tp-tl-months"), marks = $("#tp-tl-marks"), list = $("#tp-dl-list");
  for (let i = 0; i < 12; i++) { const s = document.createElement("span"); s.textContent = new Date(start.getFullYear(), start.getMonth() + i, 1).toLocaleDateString("en-US", { month: "short" }); months.appendChild(s); }
  const todayEl = document.createElement("i");
  todayEl.className = "tp-tl-today";
  todayEl.innerHTML = '<span class="tp-mono">Today</span>';
  todayEl.style.left = frac(today) * 100 + "%";
  marks.appendChild(todayEl);
  const label = document.createElement("span");
  label.className = "tp-tl-label tp-mono";
  marks.appendChild(label);
  const markEls = upcoming.map((u?: any) => { const m = document.createElement("i"); m.className = "tp-tl-mark"; m.style.left = frac(u.dt) * 100 + "%"; marks.appendChild(m); return m; });
  const chips = upcoming.map((u?: any, i?: any) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tp-dl-item";
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = `<span class="tp-mono">${fmtDate(u.dt, true)} · in ${u.days} days</span><b>${u.name}</b>`;
    b.addEventListener("click", () => select(i, true));
    li.appendChild(b);
    list.appendChild(li);
    return b;
  });
  const daysEl = $("#tp-dl-days"), what = $("#tp-dl-what"), fill = $("#tp-tl-fill");
  let shown = 0, sel = 0, fillW = 0;
  function select(i?: any, animate?: any) {
    sel = i;
    const u = upcoming[i];
    chips.forEach((c?: any, j?: any) => c.setAttribute("aria-pressed", j === i));
    markEls.forEach((m?: any, j?: any) => m.classList.toggle("tp-is-on", j === i));
    label.textContent = fmtDate(u.dt);
    label.style.left = frac(u.dt) * 100 + "%";
    what.innerHTML = `<b>${u.name}</b> · ${fmtDate(u.dt, true)}. ${u.info}`;
    if (!animate) return;
    const from = shown, fw = fillW, tf = frac(u.dt) - frac(today);
    if (still) { shown = u.days; fillW = tf; daysEl.textContent = u.days; fill.style.width = tf * 100 + "%"; return; }
    Kit.tween(1100, (e?: any) => {
      shown = from + (u.days - from) * e; daysEl.textContent = Math.round(shown);
      fillW = fw + (tf - fw) * e; fill.style.width = fillW * 100 + "%";
    }, Kit.ease.expo);
  }
  fill.style.left = frac(today) * 100 + "%";
  select(0, false);
  Kit.onReveal($("#tp-deadlines"), () => env.timeout(() => select(sel, true), 250));

  /* ---- FAQ accordion ----------------------------------------------------------------------------------------- */
  $$(".tp-acc-item").forEach((item?: any) => {
    const btn = $(".tp-acc-btn", item);
    btn.addEventListener("click", () => {
      const open = !item.classList.contains("tp-is-open");
      $$(".tp-acc-item").forEach((o?: any) => { o.classList.remove("tp-is-open"); $(".tp-acc-btn", o).setAttribute("aria-expanded", "false"); });
      if (open) { item.classList.add("tp-is-open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });

}

/* ================================================================ the design */
export default function TallyPine({
  accent = "#1f4a32",
  images = "/design/websites/tally-pine/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: TallyPineProps) {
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
    frame.classList.add("tp-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#tp-top" ? 0 : from;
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
    <div ref={rootRef} className={`tp-root${flow ? " tp-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="tp-frame" style={{ "--forest": accent } as CSSProperties}>
          <header className="tp-nav tp-ov" data-header="">
            <div className="tp-nav-in">
              <a className="tp-brand" href="#tp-top" aria-label="Tally & Pine, home" data-r="fade" data-d="900">
                <svg className="tp-brand-mark" viewBox="0 0 32 32" aria-hidden="true">
                  <rect width="32" height="32" rx="9" style={{ fill: "var(--forest)" }} />
                  <g stroke="#e8f0c8" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M10 9v14M14.5 9v14M19 9v14M23.5 9v14" />
                    <path d="M7.5 20.5 26 11.5" />
                  </g>
                </svg>
                {" "}
                <span>Tally &amp; Pine</span>
              </a>
              <nav className="tp-nav-links" aria-label="Main">
                <a href="#tp-services" data-r="fade" data-d="980">Services</a>
                {" "}
                <a href="#tp-estimator" data-r="fade" data-d="1040">Estimator</a>
                {" "}
                <a href="#tp-how" data-r="fade" data-d="1100">How it works</a>
                {" "}
                <a href="#tp-pricing" data-r="fade" data-d="1160">Pricing</a>
                {" "}
                <a href="#tp-deadlines" data-r="fade" data-d="1220">Deadlines</a>
              </nav>
              <a className="tp-btn tp-btn-sm" href="#tp-contact" data-r="fade" data-d="1280">Book a free call</a>
            </div>
          </header>
        <div ref={scrollRef} className="tp-scroll" data-design-scroll="">
            <main id="tp-main">
              {/* HERO */}
              <section className="tp-hero" id="tp-top" aria-labelledby="tp-hero-title" data-stop="0">
                <div className="tp-wm tp-fit" aria-hidden="true" data-split="chars" data-stagger="60" data-d="80" data-dur="1150">
                  <span className="tp-fit-in">tally<span className="tp-amp">&amp;</span>pine</span>
                </div>
                <div className="tp-hero-stage">
                  <figure className="tp-hero-media" data-r="clip" data-d="420" data-dur="1400">
                    <img className="tp-hero-img" src={img("hero.webp")} alt="A Tally & Pine advisor in a green cardigan walks five business owners through their year at a meeting table" width="2400" height="1350" />
                    {" "}
                    <span className="tp-hero-shade" />
                  </figure>
                  <div className="tp-hero-tags tp-mono">
                    <span data-r="fade" data-d="1250">Since 2011 / Based in Portland, OR</span>
                    {" "}
                    <span data-r="fade" data-d="1330">Accountants &amp; tax advisors</span>
                  </div>
                  <div className="tp-hero-bottom">
                    <h1 id="tp-hero-title" className="tp-hero-title" data-split="words" data-d="900" data-stagger="70">Numbers that let you<br />{" "}sleep at night.</h1>
                    <p className="tp-mono tp-hero-kicker">Since 2011 / Portland, Oregon</p>
                    <div className="tp-hero-aside" data-r="up" data-d="1250">
                      <p>Bookkeeping, tax planning and payroll for founders, freelancers and small companies. A real person, a plan for the year, and no April panic.</p>
                      <a className="tp-btn tp-btn-arrow" href="#tp-contact">Book a free call{" "}<span className="tp-btn-ico" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span></a>
                    </div>
                  </div>
                </div>
              </section>
              {/* CLIENTS MARQUEE */}
              <section className="tp-clients" aria-label="Some of the businesses on our books" data-stop="0">
                <p className="tp-mono tp-clients-label" data-r="fade">On our books<br />420+ local businesses</p>
                <div className="tp-clients-track tp-no-overflow-check">
                  <ul className="tp-clients-row" data-marquee="42">
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 5v14" stroke="currentColor" strokeWidth="2" /></svg><b>Fernhill</b>{" "}Coffee Roasters</li>
                    <li className="tp-c-mono">OXBOW/CERAMICS</li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 20 12 4l9 16z" fill="currentColor" />
                      </svg>
                      <b>Northgrain</b>
                    </li>
                    <li className="tp-c-light">willamette bike co.</li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="3" fill="currentColor" />
                      </svg>
                      <b>Juniper &amp; Rye</b>
                    </li>
                    <li className="tp-c-mono">STARK ST. DENTAL</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c4-10 12-10 16 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg><b>Halyard</b>{" "}Studio</li>
                    <li className="tp-c-light">cedar mill builders</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><b>Lumen</b>{" "}Yoga</li>
                    <li className="tp-c-mono">KETTLE+ASH</li>
                  </ul>
                </div>
              </section>
              {/* ABOUT */}
              <section className="tp-about" id="tp-about" aria-labelledby="tp-about-title" data-stop="0">
                <div className="tp-ghost" aria-hidden="true">
                  <span data-px="-0.08">about</span>
                </div>
                <div className="tp-wrap tp-about-grid">
                  <div className="tp-about-meta tp-mono" data-r="fade">
                    <span>About Tally &amp; Pine</span>
                    {" "}
                    <span>Since 2011 / SE Portland</span>
                  </div>
                  <h2 id="tp-about-title" className="tp-sr">About Tally &amp; Pine</h2>
                  <p className="tp-about-text" data-split="words" data-stagger="16">We are eleven CPAs and bookkeepers in Southeast Portland. We keep the books for founders, freelancers and small companies, plan their taxes a year ahead, and pick up the phone when the numbers feel scary.</p>
                </div>
                <ul className="tp-wrap tp-stats">
                  <li data-r="up" data-d="0">
                    <span className="tp-stat-n">
                      <span data-count="14">14</span>
                    </span>
                    <span className="tp-stat-l">Years doing the books in Portland</span>
                  </li>
                  <li data-r="up" data-d="90">
                    <span className="tp-stat-n">
                      <span data-count="420" data-suffix="+">420+</span>
                    </span>
                    <span className="tp-stat-l">Businesses on our books today</span>
                  </li>
                  <li data-r="up" data-d="180">
                    <span className="tp-stat-n">
                      <span data-count="3.1" data-dec="1" data-prefix="$" data-suffix="M">$3.1M</span>
                    </span>
                    <span className="tp-stat-l">Saved for clients last tax year</span>
                  </li>
                  <li data-r="up" data-d="270">
                    <span className="tp-stat-n">
                      <span data-count="98" data-suffix="%">98%</span>
                    </span>
                    <span className="tp-stat-l">Of returns filed before the deadline</span>
                  </li>
                </ul>
              </section>
              {/* SERVICES */}
              <section className="tp-services" id="tp-services" aria-labelledby="tp-services-title" data-stop="0">
                <div className="tp-wrap">
                  <div className="tp-sec-head">
                    <div>
                      <p className="tp-mono tp-sec-label" data-r="fade">Services</p>
                      <h2 id="tp-services-title" className="tp-h2" data-split="words">Everything with a number on it, handled.</h2>
                    </div>
                    <p className="tp-sec-sub" data-r="up" data-d="200">Pick one service or hand us all of it. Every client gets one advisor who knows the business by name, not a ticket queue.</p>
                  </div>
                  <div className="tp-svc-grid">
                    <article className="tp-svc tp-svc-photo tp-svc-tax" data-r="up">
                      <div className="tp-imgframe tp-svc-img">
                        <img src={img("portrait.webp")} alt="Tax advisor Nora Lindqvist smiling in an oatmeal linen blazer" data-zoom="1.14" />
                      </div>
                      <div className="tp-svc-body">
                        <span className="tp-mono tp-svc-n">01 / Tax</span>
                        <h3>Tax returns &amp; planning</h3>
                        <p>Federal and Oregon returns, quarterly estimates, and a plan that makes April boring.</p>
                        <span className="tp-mono tp-svc-price">From $650 / year</span>
                      </div>
                    </article>
                    <article className="tp-svc tp-svc-photo tp-svc-books" data-r="up" data-d="100">
                      <div className="tp-imgframe tp-svc-img">
                        <img src={img("desk.webp")} alt="Balance sheets, a brass calculator, a green notebook and an espresso on a wooden desk" data-zoom="1.14" />
                      </div>
                      <div className="tp-svc-body">
                        <span className="tp-mono tp-svc-n">02 / Bookkeeping</span>
                        <h3>Bookkeeping</h3>
                        <p>Reconciled by a real person every month and closed by the 10th.</p>
                        <span className="tp-mono tp-svc-price">From $240 / month</span>
                      </div>
                    </article>
                    <article className="tp-svc tp-svc-text tp-svc-payroll" data-r="up" data-d="200">
                      <span className="tp-mono tp-svc-n">03 / Payroll</span>
                      {" "}
                      <svg className="tp-svc-ico" viewBox="0 0 40 40" aria-hidden="true">
                        <rect x="5" y="9" width="30" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M5 16h30M11 25h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      <h3>Payroll</h3>
                      <p>Pay runs, Oregon filings and year-end W-2s for teams of 1 to 60.</p>
                      <span className="tp-mono tp-svc-price">From $90 / month</span>
                    </article>
                    <article className="tp-svc tp-svc-text tp-svc-year" data-r="up" data-d="120">
                      <span className="tp-mono tp-svc-n">04 / Year-end</span>
                      {" "}
                      <svg className="tp-svc-ico" viewBox="0 0 40 40" aria-hidden="true">
                        <rect x="7" y="8" width="26" height="26" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M7 15h26M14 5v6M26 5v6M14 24l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <h3>Year-end close</h3>
                      <p>Catch-up books, 1099s and a clean handoff into tax season.</p>
                      <span className="tp-mono tp-svc-price">From $480 once</span>
                    </article>
                    <article className="tp-svc tp-svc-photo tp-svc-cfo" data-r="up" data-d="220">
                      <div className="tp-imgframe tp-svc-img">
                        <img src={img("consult.webp")} alt="A founder and her Tally & Pine advisor laughing over a forecast on a tablet" data-zoom="1.14" />
                      </div>
                      <div className="tp-svc-body">
                        <span className="tp-mono tp-svc-n">05 / CFO-for-hire</span>
                        <h3>CFO-for-hire</h3>
                        <p>Forecasts, pricing, cash runway, and someone in the room for the big decisions.</p>
                        <span className="tp-mono tp-svc-price">From $1,800 / month</span>
                      </div>
                    </article>
                  </div>
                </div>
              </section>
              {/* ESTIMATOR WIDGET */}
              <section className="tp-est" id="tp-estimator" aria-labelledby="tp-est-title" data-stop="0">
                <div className="tp-wrap tp-est-grid">
                  <div className="tp-est-intro">
                    <p className="tp-mono tp-sec-label" data-r="fade">The estimator</p>
                    <h2 id="tp-est-title" className="tp-h2" data-split="words">What could you save?</h2>
                    <p className="tp-est-lede" data-r="up" data-d="200">Move the controls. It is the same rough first pass we do on a free call: your tax as things stand, and your tax with a plan.</p>
                    <ul className="tp-est-notes tp-mono" data-r="up" data-d="300">
                      <li>2025 federal brackets</li>
                      <li>Oregon personal income tax</li>
                      <li>Single filer, standard deduction</li>
                    </ul>
                  </div>
                  <div className="tp-calc" data-r="up" data-d="120">
                    <div className="tp-calc-ctrl">
                      <fieldset className="tp-field">
                        <legend className="tp-f-label">Business type</legend>
                        <div className="tp-seg" role="radiogroup" aria-label="Business type">
                          <span className="tp-seg-ind" aria-hidden="true" />
                          {" "}
                          <button type="button" role="radio" aria-checked="true" data-type="sole">Sole prop</button>
                          {" "}
                          <button type="button" role="radio" aria-checked="false" data-type="llc">LLC</button>
                          {" "}
                          <button type="button" role="radio" aria-checked="false" data-type="scorp">S-Corp</button>
                        </div>
                      </fieldset>
                      <div className="tp-field">
                        <div className="tp-f-row">
                          <label className="tp-f-label" htmlFor="tp-rev">Annual revenue</label>
                          <output className="tp-f-val" id="tp-rev-out" htmlFor="tp-rev">$120,000</output>
                        </div>
                        <input className="tp-range" type="range" id="tp-rev" min="0" max="1000" step="1" aria-valuetext="$120,000" defaultValue="237" />
                        <div className="tp-f-scale tp-mono">
                          <span>$50k</span>
                          <span>$2M</span>
                        </div>
                      </div>
                      <div className="tp-field">
                        <div className="tp-f-row">
                          <label className="tp-f-label" htmlFor="tp-exp">Business expenses</label>
                          <output className="tp-f-val" id="tp-exp-out" htmlFor="tp-exp">$36,000 · 30%</output>
                        </div>
                        <input className="tp-range" type="range" id="tp-exp" min="5" max="80" step="1" defaultValue="30" />
                        <div className="tp-f-scale tp-mono">
                          <span>5% of revenue</span>
                          <span>80%</span>
                        </div>
                      </div>
                      <div className="tp-field tp-f-row tp-f-emp">
                        <span className="tp-f-label" id="tp-emp-label">Employees</span>
                        <div className="tp-stepper" role="group" aria-labelledby="tp-emp-label">
                          <button type="button" className="tp-step-btn" data-step="-1" aria-label="One fewer employee">
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                              <path d="M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </button>
                          {" "}
                          <output id="tp-emp" aria-live="polite">0</output>
                          {" "}
                          <button type="button" className="tp-step-btn" data-step="1" aria-label="One more employee">
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                              <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="tp-ctrl-sum">
                        <div className="tp-f-row">
                          <span className="tp-f-label">Profit before tax</span>
                          <output className="tp-f-val" id="tp-profit">$84,000</output>
                        </div>
                        <p className="tp-ctrl-note">An estimate, not advice. We check every number with you on the free call.</p>
                      </div>
                    </div>
                    <div className="tp-calc-res" aria-live="polite">
                      <p className="tp-mono tp-res-label">Estimated saving per year</p>
                      <p className="tp-res-big" id="tp-save">$0</p>
                      <p className="tp-res-month" id="tp-save-m">About $0 a month back in your business</p>
                      <div className="tp-bars">
                        <div className="tp-bar-row">
                          <div className="tp-bar-head">
                            <span>Tax now</span>
                            <span className="tp-mono" id="tp-now-v">$0</span>
                          </div>
                          <div className="tp-bar" id="tp-bar-now">
                            <i className="tp-seg-f" />
                            <i className="tp-seg-s" />
                            <i className="tp-seg-o" />
                          </div>
                        </div>
                        <div className="tp-bar-row">
                          <div className="tp-bar-head">
                            <span>With Tally &amp; Pine</span>
                            <span className="tp-mono" id="tp-plan-v">$0</span>
                          </div>
                          <div className="tp-bar" id="tp-bar-plan">
                            <i className="tp-seg-f" />
                            <i className="tp-seg-s" />
                            <i className="tp-seg-o" />
                            <i className="tp-seg-saved" />
                          </div>
                        </div>
                        <ul className="tp-legend tp-mono">
                          <li><i className="tp-k-f" />Federal</li>
                          <li><i className="tp-k-s" />Self-employment / payroll</li>
                          <li><i className="tp-k-o" />Oregon</li>
                        </ul>
                      </div>
                      <p className="tp-res-how" id="tp-res-how">Plan: S-Corp election, a fair salary, a retirement plan.</p>
                      <div className="tp-res-cta">
                        <button type="button" className="tp-btn tp-btn-lime" id="tp-plan-btn">Get my full plan{" "}<span className="tp-btn-ico" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span></button>
                        <form className="tp-plan-form" id="tp-plan-form" noValidate hidden>
                          <label className="tp-sr" htmlFor="tp-plan-email">Your email</label>
                          {" "}
                          <input type="email" id="tp-plan-email" placeholder="you@business.com" autoComplete="email" required />
                          {" "}
                          <button type="submit" className="tp-btn tp-btn-lime tp-btn-sm">Send</button>
                        </form>
                        <p className="tp-plan-msg" id="tp-plan-msg" role="status" />
                      </div>
                    </div>
                    <svg className="tp-cursor" id="tp-cursor" viewBox="0 0 28 28" aria-hidden="true">
                      <path d="M6 3.5 22 15l-7.2 1.4L11 23z" fill="#121612" stroke="#f2f2ec" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </section>
              {/* HOW IT WORKS (pinned) */}
              <section className="tp-how" id="tp-how" data-progress="" aria-labelledby="tp-how-title" data-stop="0">
                <div className="tp-how-sticky">
                  <div className="tp-wrap tp-how-grid">
                    <div className="tp-how-left">
                      <p className="tp-mono tp-sec-label">How it works</p>
                      <h2 id="tp-how-title" className="tp-h2" data-split="words">From shoebox to sorted, in four steps.</h2>
                      <p className="tp-how-sub" data-r="up" data-d="200">Most clients are fully set up inside three weeks. After that, it runs itself and you hear from us once a month.</p>
                      <div className="tp-how-count" aria-hidden="true">
                        <span className="tp-how-digits">
                          <span>01</span>
                          <span>02</span>
                          <span>03</span>
                          <span>04</span>
                        </span>
                        <span className="tp-how-of">/04</span>
                      </div>
                    </div>
                    <ol className="tp-steps">
                      <li className="tp-rail" aria-hidden="true">
                        <i />
                      </li>
                      <li className="tp-step">
                        <span className="tp-step-dot tp-mono">1</span>
                        <div className="tp-step-card">
                          <span className="tp-mono tp-step-when">Day 1 · 30 minutes</span>
                          <h3>A free call</h3>
                          <p>Tell us what you do and what keeps you up. You leave with a straight answer and a fixed quote.</p>
                        </div>
                      </li>
                      <li className="tp-step">
                        <span className="tp-step-dot tp-mono">2</span>
                        <div className="tp-step-card">
                          <span className="tp-mono tp-step-when">Week 1–2</span>
                          <h3>We tidy the books</h3>
                          <p>We connect your accounts, catch up the backlog and fix last year’s loose ends.</p>
                        </div>
                      </li>
                      <li className="tp-step">
                        <span className="tp-step-dot tp-mono">3</span>
                        <div className="tp-step-card">
                          <span className="tp-mono tp-step-when">Week 3</span>
                          <h3>A plan for the year</h3>
                          <p>Entity, salary, retirement, estimates: one page that says what to set aside and when.</p>
                        </div>
                      </li>
                      <li className="tp-step">
                        <span className="tp-step-dot tp-mono">4</span>
                        <div className="tp-step-card">
                          <span className="tp-mono tp-step-when">Every month</span>
                          <h3>A close and a human</h3>
                          <p>Books closed by the 10th, a one-page report, and an advisor who answers the phone.</p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>
              </section>
              {/* PRICING */}
              <section className="tp-pricing" id="tp-pricing" aria-labelledby="tp-pricing-title" data-stop="0">
                <div className="tp-wrap">
                  <div className="tp-sec-head">
                    <div>
                      <p className="tp-mono tp-sec-label" data-r="fade">Pricing</p>
                      <h2 id="tp-pricing-title" className="tp-h2" data-split="words">Flat monthly plans.<br />{" "}No surprise invoices.</h2>
                    </div>
                    <div className="tp-bill" data-r="up" data-d="200">
                      <div className="tp-bill-toggle" role="radiogroup" aria-label="Billing period">
                        <span className="tp-bill-ind" aria-hidden="true" />
                        {" "}
                        <button type="button" role="radio" aria-checked="true" data-bill="m">Monthly</button>
                        {" "}
                        <button type="button" role="radio" aria-checked="false" data-bill="y">Yearly</button>
                      </div>
                      <span className="tp-mono tp-bill-note">Yearly = 2 months free</span>
                    </div>
                  </div>
                  <div className="tp-plans">
                    <article className="tp-plan" data-r="up" data-d="0">
                      <h3>Freelancer</h3>
                      <p className="tp-plan-for">Sole props and single-member LLCs.</p>
                      <p className="tp-plan-price">
                        <span className="tp-cur">$</span>
                        <span className="tp-amt" data-m="290">290</span>
                        <span className="tp-per">/mo</span>
                      </p>
                      <p className="tp-mono tp-plan-bill" data-m="Billed monthly" data-y="Billed yearly · $2,900">Billed monthly</p>
                      <ul className="tp-plan-list">
                        <li>Monthly bookkeeping, up to 150 transactions</li>
                        <li>Federal and Oregon return</li>
                        <li>Quarterly estimate reminders</li>
                        <li>Email replies within one business day</li>
                      </ul>
                      <a className="tp-btn tp-btn-ghost" href="#tp-contact">Start with Freelancer</a>
                    </article>
                    <article className="tp-plan tp-plan-feat" data-r="up" data-d="110">
                      <span className="tp-mono tp-plan-tag">Most chosen</span>
                      <h3>Studio</h3>
                      <p className="tp-plan-for">S-Corps and teams up to 10.</p>
                      <p className="tp-plan-price">
                        <span className="tp-cur">$</span>
                        <span className="tp-amt" data-m="590">590</span>
                        <span className="tp-per">/mo</span>
                      </p>
                      <p className="tp-mono tp-plan-bill" data-m="Billed monthly" data-y="Billed yearly · $5,900">Billed monthly</p>
                      <ul className="tp-plan-list">
                        <li>Everything in Freelancer</li>
                        <li>Payroll for up to 10 people</li>
                        <li>S-Corp return (1120-S) and owner return</li>
                        <li>A tax planning call every quarter</li>
                      </ul>
                      <a className="tp-btn tp-btn-lime" href="#tp-contact">Start with Studio</a>
                    </article>
                    <article className="tp-plan" data-r="up" data-d="220">
                      <h3>Company</h3>
                      <p className="tp-plan-for">Companies of 10 to 60 people.</p>
                      <p className="tp-plan-price">
                        <span className="tp-cur">$</span>
                        <span className="tp-amt" data-m="1250">1,250</span>
                        <span className="tp-per">/mo</span>
                      </p>
                      <p className="tp-mono tp-plan-bill" data-m="Billed monthly" data-y="Billed yearly · $12,500">Billed monthly</p>
                      <ul className="tp-plan-list">
                        <li>Everything in Studio</li>
                        <li>Payroll for up to 60 people</li>
                        <li>Monthly forecast and cash runway</li>
                        <li>One CFO hour each month</li>
                      </ul>
                      <a className="tp-btn tp-btn-ghost" href="#tp-contact">Start with Company</a>
                    </article>
                  </div>
                </div>
              </section>
              {/* DEADLINES */}
              <section className="tp-dl" id="tp-deadlines" aria-labelledby="tp-dl-title" data-stop="0">
                <div className="tp-wrap tp-dl-grid">
                  <div className="tp-dl-left">
                    <p className="tp-mono tp-sec-label" data-r="fade">Tax calendar · Federal &amp; Oregon</p>
                    <h2 id="tp-dl-title" className="tp-dl-title" data-r="up">Next deadline in</h2>
                    <p className="tp-dl-big" data-r="up" data-d="120">
                      <span id="tp-dl-days">0</span>
                      <span className="tp-dl-unit">days</span>
                    </p>
                    <p className="tp-dl-what" id="tp-dl-what" data-r="up" data-d="200">

                    </p>
                  </div>
                  <div className="tp-dl-right" data-r="up" data-d="150">
                    <div className="tp-tl" id="tp-tl">
                      <div className="tp-tl-line">
                        <i className="tp-tl-fill" id="tp-tl-fill" />
                      </div>
                      <div className="tp-tl-months tp-mono" id="tp-tl-months" />
                      <div className="tp-tl-marks" id="tp-tl-marks" />
                    </div>
                    <ul className="tp-dl-list" id="tp-dl-list" aria-label="Upcoming deadlines" />
                  </div>
                </div>
              </section>
              {/* TESTIMONIAL + FAQ */}
              <section className="tp-voices" aria-label="What clients say and common questions" data-stop="0">
                <div className="tp-wrap tp-voices-grid">
                  <figure className="tp-quote" data-r="up">
                    <p className="tp-mono tp-sec-label">From a client</p>
                    <blockquote>“I used to do my taxes in a panic every April. Now I get one page a month, I know what I owe before I owe it, and last year they found us $38,000. I sleep fine.”</blockquote>
                    <figcaption>
                      <span className="tp-avatar" aria-hidden="true">DW</span>
                      {" "}
                      <span><b>Dana Whitlock</b><br />Founder, Fernhill Coffee Roasters</span>
                    </figcaption>
                    <div className="tp-trust">
                      <span className="tp-stack" aria-hidden="true">
                        <i>MA</i>
                        <i>JT</i>
                        <i>RK</i>
                        <i>SL</i>
                      </span>
                      {" "}
                      <span><b>4.9 / 5</b>{" "}from 212 client reviews</span>
                    </div>
                  </figure>
                  <div className="tp-faq" id="tp-faq">
                    <h2 className="tp-h2 tp-faq-title" data-split="words">Questions, answered plainly.</h2>
                    <div className="tp-acc">
                      <div className="tp-acc-item tp-is-open">
                        <h3>
                          <button type="button" className="tp-acc-btn" aria-expanded="true" aria-controls="tp-a1" id="tp-q1">Do I need to be in Portland?<span className="tp-acc-ico" aria-hidden="true" /></button>
                        </h3>
                        <div className="tp-acc-panel" id="tp-a1" role="region" aria-labelledby="tp-q1">
                          <div>
                            <p>No. We file in all 50 states and most clients never visit. If you are local, the coffee on Morrison Street is good.</p>
                          </div>
                        </div>
                      </div>
                      <div className="tp-acc-item">
                        <h3>
                          <button type="button" className="tp-acc-btn" aria-expanded="false" aria-controls="tp-a2" id="tp-q2">When should I become an S-Corp?<span className="tp-acc-ico" aria-hidden="true" /></button>
                        </h3>
                        <div className="tp-acc-panel" id="tp-a2" role="region" aria-labelledby="tp-q2">
                          <div>
                            <p>Usually once profit stays above about $60,000 a year. Below that, the extra payroll and filing cost eats the saving. We run your real numbers first.</p>
                          </div>
                        </div>
                      </div>
                      <div className="tp-acc-item">
                        <h3>
                          <button type="button" className="tp-acc-btn" aria-expanded="false" aria-controls="tp-a3" id="tp-q3">My books are a mess. Is that a problem?<span className="tp-acc-ico" aria-hidden="true" /></button>
                        </h3>
                        <div className="tp-acc-panel" id="tp-a3" role="region" aria-labelledby="tp-q3">
                          <div>
                            <p>It is most of our first weeks. Catch-up work is quoted as one fixed fee after the call and usually takes two to four weeks.</p>
                          </div>
                        </div>
                      </div>
                      <div className="tp-acc-item">
                        <h3>
                          <button type="button" className="tp-acc-btn" aria-expanded="false" aria-controls="tp-a4" id="tp-q4">What happens on the free call?<span className="tp-acc-ico" aria-hidden="true" /></button>
                        </h3>
                        <div className="tp-acc-panel" id="tp-a4" role="region" aria-labelledby="tp-q4">
                          <div>
                            <p>Thirty minutes on video or at our office. We look at last year’s return, ask about this year, and tell you what we would change. No obligation.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>
            {/* FOOTER */}
            <footer className="tp-foot" id="tp-contact" data-stop="0">
              <div className="tp-wrap tp-foot-top">
                <div className="tp-foot-cta">
                  <p className="tp-mono tp-sec-label" data-r="fade">Since 2011 / Based in Portland, Oregon</p>
                  <h2 className="tp-foot-h" data-split="words">Let’s make April boring.</h2>
                  <a className="tp-btn tp-btn-lime tp-btn-arrow" href="tel:+15035550148" data-r="up" data-d="250">Book a free call{" "}<span className="tp-btn-ico" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span></a>
                </div>
                <div className="tp-foot-cols">
                  <div data-r="up" data-d="0">
                    <p className="tp-mono">Visit</p>
                    <p>1120 SE Morrison St, Suite 300<br />Portland, OR 97214</p>
                  </div>
                  <div data-r="up" data-d="80">
                    <p className="tp-mono">Call</p>
                    <p>
                      <a href="tel:+15035550148">(503) 555-0148</a>
                    </p>
                  </div>
                  <div data-r="up" data-d="160">
                    <p className="tp-mono">Write</p>
                    <p>
                      <a href="mailto:hello@tallyandpine.com">hello@tallyandpine.com</a>
                    </p>
                  </div>
                  <div data-r="up" data-d="240">
                    <p className="tp-mono">Hours</p>
                    <p>Mon–Fri, 8:30–5:30<br />Saturdays in March &amp; April</p>
                  </div>
                </div>
              </div>
              <p className="tp-statement tp-fit" data-split="chars" data-stagger="32" aria-label="Numbers, made human.">
                <span className="tp-fit-in">numbers, made human.</span>
              </p>
              <div className="tp-wrap tp-foot-legal tp-mono">
                <span>© 2026 Tally &amp; Pine LLP</span>
                {" "}
                <span>Licensed CPA firm · Oregon Board of Accountancy #F-4812</span>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300..800;1,300..800&family=DM+Mono:wght@400;500&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.tp-root *, .tp-root *::before, .tp-root *::after { box-sizing: border-box; }
.tp-root > .tp-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.tp-root .tp-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.tp-root img, .tp-root video, .tp-root svg { display: block; max-width: 100%; }
.tp-root img { object-fit: cover; }
.tp-root button, .tp-root input, .tp-root select, .tp-root textarea { font: inherit; color: inherit; }
.tp-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.tp-root a { color: inherit; text-decoration: none; }
.tp-root h1, .tp-root h2, .tp-root h3, .tp-root h4, .tp-root p, .tp-root figure, .tp-root ul, .tp-root ol { margin: 0; padding: 0; }
.tp-root ul, .tp-root ol { list-style: none; }
.tp-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.tp-root .tp-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.tp-root .tp-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.tp-root .tp-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.tp-root .tp-imgframe { position: relative; overflow: hidden; }
.tp-root .tp-imgframe > img { width: 100%; height: 100%; }
.tp-root .tp-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .tp-root [data-marquee] { transform: none !important; }
  /* reduced motion: the hero lands finished and nothing eases */
  .tp-root *, .tp-root *::before, .tp-root *::after { animation: none !important; transition: none !important; }
}

/* Tally & Pine: accountants and tax advisors, Portland */
.tp-root > .tp-frame {
  --forest: #1f4a32;
  --deep: color-mix(in srgb, var(--forest) 62%, #000); /* #13301f with the default forest: the dark grounds follow the accent */
  --card: color-mix(in srgb, var(--forest) 87%, #000); /* #1c4029 */
  --shade: color-mix(in srgb, var(--forest) 42%, #000); /* rgb(12, 34, 21), the photo shades */
  --shade-2: color-mix(in srgb, var(--forest) 38%, #000); /* rgb(10, 30, 18) */
  --sage: #a9b6a2;
  --pale: #d5dccf;
  --paper: #f2f2ec;
  --ink: #121612;
  --lime: #e8f0c8;
  --muted: #4a564c;
  --line: rgba(18, 22, 18, 0.14);
  --gut: clamp(16px, 2.8cqi, 40px);
  --max: 1360px;
  --ex: cubic-bezier(0.16, 1, 0.3, 1);
  --sans: "Inter Tight", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, monospace;
}
.tp-root > .tp-frame { background: var(--paper); }
.tp-root .tp-scroll { font-family: var(--sans); color: var(--ink); background: var(--paper); font-size: 17px; line-height: 1.5; font-feature-settings: "ss01", "cv11"; }
/* the nav sits above the scroller, so it takes the body's type itself */
.tp-root .tp-ov { font-family: var(--sans); color: var(--ink); font-size: 17px; line-height: 1.5; font-feature-settings: "ss01", "cv11"; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
.tp-root .tp-wrap { width: 100%; max-width: var(--max); margin: 0 auto; padding: 0 var(--gut); }
.tp-root .tp-mono { font-family: var(--mono); font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; line-height: 1.45; }
.tp-root .tp-sr, .tp-root .tp-skip { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.tp-root .tp-skip:focus { position: absolute; z-index: 99; top: 8px; left: 8px; width: auto; height: auto; clip: auto; padding: 10px 14px; background: var(--ink); color: var(--paper); border-radius: 8px; }
.tp-root .tp-h2 { font-size: clamp(36px, 4.3cqi, 64px); font-weight: 500; letter-spacing: -0.035em; line-height: 1.02; }
.tp-root .tp-sec-label { color: var(--muted); margin-bottom: 18px; }
.tp-root .tp-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: clamp(32px, 3.2cqi, 46px); }
.tp-root .tp-sec-head .tp-h2 { max-width: 16ch; }
.tp-root .tp-sec-sub { max-width: 400px; font-size: 18px; }
.tp-root :focus-visible { outline: 2px solid var(--forest); outline-offset: 3px; }

/* buttons */
.tp-root .tp-btn { display: inline-flex; align-items: center; gap: 12px; height: 52px; padding: 0 22px; border-radius: 999px; background: var(--forest); color: var(--paper); font-size: 16px; font-weight: 500; letter-spacing: -0.01em; white-space: nowrap; transition: background 0.35s var(--ex), transform 0.35s var(--ex), box-shadow 0.35s var(--ex); }
.tp-root .tp-btn:hover { background: var(--deep); }
.tp-root .tp-btn-sm { height: 42px; padding: 0 18px; font-size: 15px; }
.tp-root .tp-btn-arrow { padding-right: 6px; }
.tp-root .tp-btn-ico { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--lime); color: var(--deep); transition: transform 0.4s var(--ex); }
.tp-root .tp-btn-ico svg { width: 16px; height: 16px; }
.tp-root .tp-btn:hover .tp-btn-ico { transform: rotate(45deg); }
.tp-root .tp-btn-lime { background: var(--lime); color: var(--deep); }
.tp-root .tp-btn-lime:hover { background: #f4f8e2; }
.tp-root .tp-btn-lime .tp-btn-ico { background: var(--deep); color: var(--lime); }
.tp-root .tp-btn-ghost { background: transparent; color: var(--ink); box-shadow: inset 0 0 0 1.5px var(--ink); }
.tp-root .tp-btn-ghost:hover { background: var(--ink); color: var(--paper); }

/* nav */
.tp-root .tp-nav { position: absolute; inset: 0 0 auto; z-index: 40; transition: background 0.4s var(--ex), box-shadow 0.4s var(--ex); }
.tp-root .tp-nav-in { max-width: var(--max); margin: 0 auto; padding: 0 var(--gut); height: 72px; display: flex; align-items: center; gap: 24px; }
.tp-root .tp-nav.tp-is-scrolled { background: rgba(242, 242, 236, 0.88); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 1px 0 var(--line); }
.tp-root .tp-nav.tp-is-scrolled .tp-nav-in { height: 60px; }
.tp-root .tp-nav-in { transition: height 0.4s var(--ex); }
.tp-root .tp-brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 18px; letter-spacing: -0.02em; }
.tp-root .tp-brand-mark { width: 30px; height: 30px; }
.tp-root .tp-nav-links { display: flex; gap: 30px; margin: 0 auto; font-size: 15px; font-weight: 500; }
.tp-root .tp-nav-links a { position: relative; padding: 4px 0; }
.tp-root .tp-nav-links a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1.5px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform 0.45s var(--ex); }
.tp-root .tp-nav-links a:hover::after { transform: scaleX(1); transform-origin: left; }

/* hero */
.tp-root .tp-hero { --wmfs: 22cqi; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; max-height: 1040px; display: flex; flex-direction: column; padding: 72px var(--gut) var(--gut); }
.tp-root .tp-wm { position: relative; z-index: 2; font-size: var(--wmfs); font-weight: 500; letter-spacing: -0.07em; line-height: 0.9; color: var(--forest); white-space: nowrap; text-align: center; margin: 0 0 calc(var(--wmfs) * -0.2); pointer-events: none; }
.tp-root .tp-fit-in { display: inline-block; }
.tp-root .tp-wm .tp-amp { color: var(--sage); }
.tp-root .tp-wm .tp-kc, .tp-root .tp-statement .tp-kc { padding: 0.06em 0 0.2em; margin: -0.06em 0 -0.2em; }
.tp-root .tp-hero-stage { position: relative; flex: 1; min-height: 0; }
.tp-root .tp-hero-media { position: absolute; inset: 0; border-radius: 22px; overflow: hidden; background: var(--pale); }
.tp-root .tp-hero-img { width: 100%; height: 100%; object-position: 50% 16%; animation: tp-heroZoom 2.2s var(--ex) 0.35s both; }
@keyframes tp-heroZoom { from { transform: scale(1.16); } to { transform: scale(1); } }
.tp-root .tp-hero-shade { position: absolute; inset: 0; background: linear-gradient(to top, color-mix(in srgb, var(--shade) 90%, transparent) 0%, color-mix(in srgb, var(--shade) 62%, transparent) 28%, color-mix(in srgb, var(--shade) 18%, transparent) 52%, color-mix(in srgb, var(--shade) 0%, transparent) 66%); }
.tp-root .tp-hero-kicker { display: none; }
.tp-root .tp-hero-tags { position: absolute; top: calc(var(--wmfs, 22cqi) * 0.1 + 16px); left: 28px; right: 28px; display: flex; justify-content: space-between; color: var(--ink); pointer-events: none; }
.tp-root .tp-hero-bottom { position: absolute; left: 0; right: 0; bottom: 0; padding: 0 clamp(20px, 2.6cqi, 40px) clamp(22px, 2.6cqi, 38px); display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; color: var(--paper); }
@container (min-width: 761px) { .tp-root .tp-hero-bottom, .tp-root .tp-hero-tags { animation: tp-heroIn 0.5s linear 0.7s both; } }
@keyframes tp-heroIn { from { opacity: 0; } to { opacity: 1; } }
.tp-root .tp-hero-title { font-size: clamp(38px, 4.5cqi, 68px); font-weight: 500; letter-spacing: -0.035em; line-height: 1.0; text-shadow: 0 2px 30px color-mix(in srgb, var(--shade) 35%, transparent); }
.tp-root .tp-hero-aside { max-width: 360px; display: grid; gap: 22px; justify-items: start; }
.tp-root .tp-hero-aside p { font-size: 17px; color: rgba(242, 242, 236, 0.92); }

/* clients marquee */
.tp-root .tp-clients { display: flex; align-items: center; gap: 32px; padding: clamp(28px, 3cqi, 44px) 0 clamp(28px, 3cqi, 44px) var(--gut); max-width: 100%; overflow: hidden; border-bottom: 1px solid var(--line); }
.tp-root .tp-clients-label { flex: none; color: var(--muted); padding-right: 28px; border-right: 1px solid var(--line); }
.tp-root .tp-clients-track { flex: 1; overflow: hidden; -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent); }
.tp-root .tp-clients-row { gap: 0; align-items: center; }
.tp-root .tp-clients-row li { display: flex; align-items: center; gap: 8px; padding: 0 34px; font-size: 22px; letter-spacing: -0.025em; color: #3c463e; white-space: nowrap; }
.tp-root .tp-clients-row li b { font-weight: 650; }
.tp-root .tp-clients-row svg { width: 22px; height: 22px; color: var(--forest); }
.tp-root .tp-clients-row .tp-c-mono { font-family: var(--mono); font-size: 17px; letter-spacing: 0.08em; }
.tp-root .tp-clients-row .tp-c-light { font-weight: 300; font-size: 25px; letter-spacing: -0.04em; }

/* about */
.tp-root .tp-about { position: relative; overflow: hidden; padding: clamp(72px, 7.5cqi, 110px) 0 clamp(64px, 6cqi, 90px); }
.tp-root .tp-ghost { position: absolute; left: 0; right: 0; top: clamp(40px, 5cqi, 70px); text-align: left; pointer-events: none; }
.tp-root .tp-ghost span { display: block; font-size: clamp(150px, 27cqi, 420px); font-weight: 500; letter-spacing: -0.075em; line-height: 0.85; color: #e1e5da; padding-left: calc(var(--gut) - 0.04em); }
.tp-root .tp-about-grid { position: relative; display: grid; grid-template-columns: 5fr 7fr; gap: 40px; align-items: start; }
.tp-root .tp-about-meta { display: grid; gap: 6px; color: var(--muted); padding-top: 12px; }
.tp-root .tp-about-text { font-size: clamp(26px, 2.7cqi, 40px); font-weight: 400; letter-spacing: -0.025em; line-height: 1.18; }
.tp-root .tp-stats { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; margin-top: clamp(56px, 6cqi, 88px); }
.tp-root .tp-stats li { border-top: 1px solid var(--ink); padding-top: 22px; display: grid; gap: 10px; }
.tp-root .tp-stat-n { font-size: clamp(54px, 5.6cqi, 84px); font-weight: 400; letter-spacing: -0.05em; line-height: 0.95; font-variant-numeric: tabular-nums; }
.tp-root .tp-stat-l { color: var(--muted); font-size: 16px; max-width: 20ch; }

/* services */
.tp-root .tp-services { background: var(--deep); color: var(--paper); padding: clamp(64px, 6cqi, 88px) 0; }
.tp-root .tp-services .tp-sec-label { color: var(--sage); }
.tp-root .tp-services .tp-sec-sub { color: rgba(242, 242, 236, 0.78); }
.tp-root .tp-svc-grid { display: grid; grid-template-columns: 1.05fr 1fr 1fr 1fr; grid-template-rows: 272px 272px; gap: 14px; }
.tp-root .tp-svc { position: relative; border-radius: 20px; overflow: hidden; }
.tp-root .tp-svc h3 { font-size: clamp(24px, 2cqi, 30px); font-weight: 500; letter-spacing: -0.03em; line-height: 1.05; }
.tp-root .tp-svc p { font-size: 16px; line-height: 1.45; }
.tp-root .tp-svc-n { color: var(--lime); opacity: 0.9; }
.tp-root .tp-svc-price { color: var(--lime); }
.tp-root .tp-svc-photo .tp-svc-img { position: absolute; inset: 0; }
.tp-root .tp-svc-photo .tp-svc-img img { transform-origin: 50% 50%; }
.tp-root .tp-svc-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, color-mix(in srgb, var(--shade-2) 90%, transparent) 0%, color-mix(in srgb, var(--shade-2) 55%, transparent) 38%, color-mix(in srgb, var(--shade-2) 0%, transparent) 70%); pointer-events: none; }
.tp-root .tp-svc-body { position: absolute; z-index: 1; left: 0; right: 0; bottom: 0; padding: 24px; display: grid; gap: 8px; }
.tp-root .tp-svc-body .tp-svc-n { margin-bottom: 4px; }
.tp-root .tp-svc-body p { color: rgba(242, 242, 236, 0.9); max-width: 34ch; }
.tp-root .tp-svc-body .tp-svc-price { margin-top: 6px; }
.tp-root .tp-svc-tax { grid-column: 1; grid-row: 1 / 3; }
.tp-root .tp-svc-tax img { object-position: 50% 22%; }
.tp-root .tp-svc-books { grid-column: 2 / 4; grid-row: 1; }
.tp-root .tp-svc-books img { object-position: 50% 45%; }
.tp-root .tp-svc-payroll { grid-column: 4; grid-row: 1; }
.tp-root .tp-svc-year { grid-column: 2; grid-row: 2; }
.tp-root .tp-svc-cfo { grid-column: 3 / 5; grid-row: 2; }
.tp-root .tp-svc-cfo img { object-position: 50% 30%; }
.tp-root .tp-svc-text { background: var(--card); box-shadow: inset 0 0 0 1px rgba(232, 240, 200, 0.1); padding: 24px; display: flex; flex-direction: column; gap: 10px; }
.tp-root .tp-svc-text p { color: rgba(242, 242, 236, 0.8); }
.tp-root .tp-svc-ico { width: 40px; height: 40px; color: var(--sage); margin: auto 0 6px; }
.tp-root .tp-svc-text .tp-svc-price { margin-top: 4px; }

/* estimator */
.tp-root .tp-est { padding: clamp(64px, 6cqi, 88px) 0; background: var(--paper); }
.tp-root .tp-est-grid { display: grid; grid-template-columns: 4fr 8fr; gap: clamp(32px, 4cqi, 64px); align-items: start; }
.tp-root .tp-est-intro { position: relative; padding-top: 8px; }
.tp-root .tp-est-intro .tp-h2 { max-width: 8ch; }
.tp-root .tp-est-lede { margin-top: 24px; font-size: 18px; max-width: 34ch; color: #2b342d; }
.tp-root .tp-est-notes { margin-top: 28px; display: grid; gap: 0; color: var(--muted); border-top: 1px solid var(--line); }
.tp-root .tp-est-notes li { padding: 10px 0; border-bottom: 1px solid var(--line); }
.tp-root .tp-calc { position: relative; display: grid; grid-template-columns: 1fr 1fr; border-radius: 24px; overflow: hidden; background: #fbfbf7; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px color-mix(in srgb, var(--deep) 25%, transparent); }
.tp-root .tp-calc-ctrl { padding: clamp(22px, 2.6cqi, 36px); display: flex; flex-direction: column; gap: 26px; }
.tp-root .tp-ctrl-sum { margin-top: auto; padding-top: 20px; border-top: 1px dashed rgba(18, 22, 18, 0.22); }
.tp-root .tp-ctrl-note { margin-top: 8px; font-size: 14px; color: #56625a; }
.tp-root .tp-field { border: 0; margin: 0; padding: 0; min-width: 0; }
.tp-root .tp-f-label { font-size: 15px; font-weight: 500; color: #2b342d; padding: 0; }
.tp-root .tp-f-row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.tp-root .tp-f-val { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.tp-root .tp-f-scale { display: flex; justify-content: space-between; color: #5a665c; font-size: 12px; margin-top: 6px; }
.tp-root fieldset.tp-field legend { margin-bottom: 10px; }
.tp-root .tp-seg, .tp-root .tp-bill-toggle { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; background: #e7e9e0; border-radius: 999px; }
.tp-root .tp-seg button, .tp-root .tp-bill-toggle button { position: relative; z-index: 1; height: 42px; border-radius: 999px; font-size: 15px; font-weight: 500; color: #3c463e; transition: color 0.35s var(--ex); }
.tp-root .tp-seg button[aria-checked="true"], .tp-root .tp-bill-toggle button[aria-checked="true"] { color: var(--paper); }
.tp-root .tp-seg-ind, .tp-root .tp-bill-ind { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 3); border-radius: 999px; background: var(--forest); transition: transform 0.6s var(--ex); }
.tp-root .tp-range { -webkit-appearance: none; appearance: none; width: 100%; height: 28px; margin-top: 10px; background: transparent; --fill: 20%; }
.tp-root .tp-range::-webkit-slider-runnable-track { height: 6px; border-radius: 6px; background: linear-gradient(to right, var(--forest) var(--fill), #dfe2d8 var(--fill)); }
.tp-root .tp-range::-moz-range-track { height: 6px; border-radius: 6px; background: linear-gradient(to right, var(--forest) var(--fill), #dfe2d8 var(--fill)); }
.tp-root .tp-range::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -9px; border-radius: 50%; background: var(--paper); border: 2px solid var(--forest); box-shadow: 0 2px 8px color-mix(in srgb, var(--deep) 25%, transparent); transition: transform 0.3s var(--ex); }
.tp-root .tp-range::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: var(--paper); border: 2px solid var(--forest); }
.tp-root .tp-range.tp-is-drag::-webkit-slider-thumb, .tp-root .tp-range:active::-webkit-slider-thumb { transform: scale(1.18); }
.tp-root .tp-f-emp { align-items: center; padding-top: 4px; }
.tp-root .tp-stepper { display: flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px; background: #e7e9e0; }
.tp-root .tp-step-btn { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--paper); color: var(--forest); transition: background 0.3s var(--ex), color 0.3s var(--ex), transform 0.3s var(--ex); }
.tp-root .tp-step-btn svg { width: 16px; height: 16px; }
.tp-root .tp-step-btn:hover, .tp-root .tp-step-btn.tp-is-press { background: var(--forest); color: var(--paper); }
.tp-root .tp-step-btn.tp-is-press { transform: scale(0.92); }
.tp-root #tp-emp { min-width: 36px; text-align: center; font-size: 20px; font-weight: 500; font-variant-numeric: tabular-nums; }

.tp-root .tp-calc-res { background: var(--forest); color: var(--paper); padding: clamp(22px, 2.6cqi, 36px); display: flex; flex-direction: column; }
.tp-root .tp-res-label { color: var(--sage); }
.tp-root .tp-res-big { font-size: clamp(56px, 5.6cqi, 84px); font-weight: 500; letter-spacing: -0.05em; line-height: 1; margin-top: 10px; color: var(--lime); font-variant-numeric: tabular-nums; }
.tp-root .tp-res-month { margin-top: 10px; font-size: 16px; color: rgba(242, 242, 236, 0.85); }
.tp-root .tp-bars { margin-top: 26px; display: grid; gap: 16px; }
.tp-root .tp-bar-head { display: flex; justify-content: space-between; font-size: 15px; margin-bottom: 8px; }
.tp-root .tp-bar-head .tp-mono { font-size: 14px; letter-spacing: 0.02em; }
.tp-root .tp-bar { position: relative; display: flex; height: 16px; border-radius: 5px; background: rgba(0, 0, 0, 0.16); overflow: hidden; }
.tp-root .tp-bar i { display: block; height: 100%; width: 0; }
.tp-root .tp-seg-f, .tp-root .tp-k-f { background: var(--lime); }
.tp-root .tp-seg-s, .tp-root .tp-k-s { background: var(--sage); }
.tp-root .tp-seg-o, .tp-root .tp-k-o { background: #6e8f76; }
.tp-root .tp-seg-saved { background: repeating-linear-gradient(-45deg, rgba(232, 240, 200, 0.5) 0 2px, transparent 2px 7px); box-shadow: inset 0 0 0 1px rgba(232, 240, 200, 0.55); border-radius: 0 5px 5px 0; }
.tp-root .tp-legend { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 12px; color: rgba(242, 242, 236, 0.8); letter-spacing: 0.03em; }
.tp-root .tp-legend li { display: flex; align-items: center; gap: 7px; }
.tp-root .tp-legend i { width: 10px; height: 10px; border-radius: 3px; }
.tp-root .tp-res-how { margin-top: 18px; font-size: 15px; color: rgba(242, 242, 236, 0.82); min-height: 2.9em; }
.tp-root .tp-res-cta { margin-top: auto; padding-top: 18px; }
.tp-root .tp-plan-form { display: flex; gap: 8px; }
.tp-root .tp-plan-form input { flex: 1; min-width: 0; height: 52px; border-radius: 999px; border: 0; padding: 0 20px; background: var(--paper); color: var(--ink); font-size: 16px; }
.tp-root .tp-plan-form input:focus-visible { outline: 2px solid var(--lime); }
.tp-root .tp-plan-form .tp-btn { height: 52px; }
.tp-root .tp-plan-msg { font-size: 15px; margin-top: 10px; min-height: 1.4em; color: var(--lime); }
.tp-root .tp-plan-msg.tp-is-err { color: #ffd9c7; }
.tp-root #tp-plan-btn.tp-is-pulse { animation: tp-pulse 1.2s var(--ex) 2; }
@keyframes tp-pulse { 0% { box-shadow: 0 0 0 0 rgba(232, 240, 200, 0.7); transform: scale(1); } 30% { transform: scale(1.04); } 100% { box-shadow: 0 0 0 22px rgba(232, 240, 200, 0); transform: scale(1); } }
.tp-root .tp-cursor { position: absolute; left: 0; top: 0; width: 38px; height: 38px; z-index: 5; pointer-events: none; opacity: 0; filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.25)); }
.tp-root .tp-cursor.tp-is-click { animation: tp-click 0.35s var(--ex); }
@keyframes tp-click { 50% { scale: 0.8; } }

/* how it works (pinned) */
.tp-root .tp-how { position: relative; height: 1400px; background: var(--pale); }
.tp-root .tp-how-sticky { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; display: flex; align-items: center; overflow: hidden; }
.tp-root .tp-how-grid { display: grid; grid-template-columns: 5fr 6fr; gap: clamp(32px, 5cqi, 90px); align-items: center; }
.tp-root .tp-how .tp-sec-label { color: #3f4c42; }
.tp-root .tp-how-left .tp-h2 { max-width: 11ch; }
.tp-root .tp-how-sub { margin-top: 22px; font-size: 18px; max-width: 36ch; color: #2b342d; }
.tp-root .tp-how-count { margin-top: clamp(24px, calc(var(--design-h, 100svh) * 0.04), 48px); display: flex; align-items: flex-start; font-weight: 400; letter-spacing: -0.06em; color: var(--forest); }
.tp-root .tp-how-digits { display: flex; flex-direction: column; height: 1em; overflow: hidden; font-size: clamp(90px, 10cqi, 150px); line-height: 1; }
.tp-root .tp-how-digits span { display: block; transform: translateY(calc(var(--step, 0) * -100%)); transition: transform 0.9s var(--ex); font-variant-numeric: tabular-nums; }
.tp-root .tp-how-of { font-size: clamp(26px, 2.4cqi, 36px); margin-top: 0.4em; color: #57705e; letter-spacing: -0.03em; }
.tp-root .tp-steps { position: relative; display: grid; gap: 12px; padding-left: 64px; }
.tp-root .tp-rail { position: absolute; left: 21px; top: 30px; bottom: 30px; width: 2px; background: color-mix(in srgb, var(--forest) 18%, transparent); }
.tp-root .tp-rail i { position: absolute; inset: 0; background: var(--forest); transform-origin: top; transform: scaleY(var(--fill, 0)); }
.tp-root .tp-step { position: relative; }
.tp-root .tp-step-dot { position: absolute; left: -64px; top: 22px; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--pale); box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--forest) 30%, transparent); color: var(--forest); font-size: 15px; transition: background 0.5s var(--ex), color 0.5s var(--ex), box-shadow 0.5s var(--ex); }
.tp-root .tp-step-card { padding: 20px 26px 22px; border-radius: 18px; background: rgba(242, 242, 236, 0.55); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--forest) 12%, transparent); transition: background 0.6s var(--ex), color 0.6s var(--ex), transform 0.6s var(--ex), box-shadow 0.6s var(--ex); }
.tp-root .tp-step-card h3 { font-size: clamp(22px, 1.9cqi, 28px); font-weight: 500; letter-spacing: -0.03em; margin: 6px 0 6px; }
.tp-root .tp-step-card p { font-size: 16px; color: #3a463c; transition: color 0.6s var(--ex); }
.tp-root .tp-step-when { color: #4f6354; transition: color 0.6s var(--ex); }
.tp-root .tp-step.tp-is-done .tp-step-dot { background: var(--forest); color: var(--lime); box-shadow: none; }
.tp-root .tp-step.tp-is-on .tp-step-dot { background: var(--forest); color: var(--lime); box-shadow: 0 0 0 6px color-mix(in srgb, var(--forest) 16%, transparent); }
.tp-root .tp-step.tp-is-on .tp-step-card { background: var(--forest); color: var(--paper); transform: translateX(-6px); box-shadow: 0 24px 50px -24px color-mix(in srgb, var(--deep) 60%, transparent); }
.tp-root .tp-step.tp-is-on .tp-step-card p { color: rgba(242, 242, 236, 0.86); }
.tp-root .tp-step.tp-is-on .tp-step-when { color: var(--lime); }

/* pricing */
.tp-root .tp-pricing { padding: clamp(64px, 6cqi, 88px) 0; }
.tp-root .tp-bill { display: grid; justify-items: end; gap: 10px; }
.tp-root .tp-bill-toggle { grid-template-columns: repeat(2, 1fr); width: 260px; }
.tp-root .tp-bill-ind { width: calc((100% - 8px) / 2); }
.tp-root .tp-bill-note { color: var(--forest); }
.tp-root .tp-plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: stretch; }
.tp-root .tp-plan { position: relative; display: flex; flex-direction: column; padding: clamp(24px, 2.4cqi, 34px); border-radius: 22px; background: #fbfbf7; box-shadow: inset 0 0 0 1px var(--line); }
.tp-root .tp-plan h3 { font-size: 26px; font-weight: 500; letter-spacing: -0.03em; }
.tp-root .tp-plan-for { color: var(--muted); font-size: 16px; margin-top: 4px; }
.tp-root .tp-plan-price { display: flex; align-items: flex-start; margin-top: 18px; font-weight: 500; letter-spacing: -0.05em; line-height: 1; }
.tp-root .tp-plan-price .tp-cur { font-size: 30px; margin-top: 8px; margin-right: 2px; }
.tp-root .tp-plan-price .tp-amt { font-size: clamp(60px, 5.4cqi, 80px); font-variant-numeric: tabular-nums; }
.tp-root .tp-plan-price .tp-per { font-size: 18px; letter-spacing: -0.01em; align-self: flex-end; margin: 0 0 10px 6px; color: var(--muted); font-weight: 400; }
.tp-root .tp-plan-bill { margin-top: 10px; color: var(--muted); }
.tp-root .tp-plan-list { margin: 20px 0 24px; display: grid; gap: 10px; font-size: 16px; padding-top: 20px; border-top: 1px solid var(--line); }
.tp-root .tp-plan-list li { position: relative; padding-left: 28px; }
.tp-root .tp-plan-list li::before { content: ""; position: absolute; left: 0; top: 4px; width: 17px; height: 17px; border-radius: 50%; background: var(--pale) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.3 7 10.6l4.6-5' fill='none' stroke='%231f4a32' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 13px no-repeat; }
.tp-root .tp-plan .tp-btn { margin-top: auto; justify-content: center; }
.tp-root .tp-plan-feat { background: var(--forest); color: var(--paper); box-shadow: 0 30px 60px -30px color-mix(in srgb, var(--deep) 60%, transparent); }
.tp-root .tp-plan-feat .tp-plan-for, .tp-root .tp-plan-feat .tp-plan-bill, .tp-root .tp-plan-feat .tp-per { color: rgba(242, 242, 236, 0.75); }
.tp-root .tp-plan-feat .tp-plan-list { border-color: rgba(242, 242, 236, 0.18); }
.tp-root .tp-plan-feat .tp-plan-list li::before { background-color: var(--lime); }
.tp-root .tp-plan-tag { position: absolute; top: 28px; right: 28px; padding: 6px 12px; border-radius: 999px; background: var(--lime); color: var(--deep); font-size: 12px; }

/* deadlines */
.tp-root .tp-dl { background: var(--forest); color: var(--paper); padding: clamp(64px, 6cqi, 90px) 0; overflow: hidden; }
.tp-root .tp-dl .tp-sec-label { color: var(--sage); }
.tp-root .tp-dl-grid { display: grid; grid-template-columns: 4fr 8fr; gap: clamp(32px, 5cqi, 80px); align-items: end; }
.tp-root .tp-dl-title { font-size: clamp(26px, 2.4cqi, 34px); font-weight: 400; letter-spacing: -0.025em; }
.tp-root .tp-dl-big { display: flex; align-items: baseline; gap: 14px; margin-top: 4px; color: var(--lime); }
.tp-root #tp-dl-days { font-size: clamp(120px, 13cqi, 200px); font-weight: 400; letter-spacing: -0.07em; line-height: 0.9; font-variant-numeric: tabular-nums; }
.tp-root .tp-dl-unit { font-size: clamp(26px, 2.4cqi, 36px); letter-spacing: -0.03em; }
.tp-root .tp-dl-what { margin-top: 14px; font-size: 18px; color: rgba(242, 242, 236, 0.88); min-height: 2.9em; max-width: 30ch; }
.tp-root .tp-dl-what b { font-weight: 500; color: var(--paper); }
.tp-root .tp-tl { position: relative; height: 120px; margin-bottom: 26px; }
.tp-root .tp-tl-line { position: absolute; left: 0; right: 0; top: 64px; height: 2px; background: rgba(242, 242, 236, 0.18); }
.tp-root .tp-tl-fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: var(--lime); }
.tp-root .tp-tl-months { position: absolute; left: 0; right: 0; top: 84px; display: grid; grid-template-columns: repeat(12, 1fr); color: rgba(242, 242, 236, 0.7); font-size: 12px; }
.tp-root .tp-tl-months span { border-left: 1px solid rgba(242, 242, 236, 0.2); padding-left: 6px; padding-top: 16px; margin-top: -16px; }
.tp-root .tp-tl-marks { position: absolute; inset: 0; }
.tp-root .tp-tl-mark { position: absolute; top: 57px; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; background: var(--forest); box-shadow: inset 0 0 0 2px var(--sage); transition: transform 0.5s var(--ex), background 0.5s var(--ex), box-shadow 0.5s var(--ex); }
.tp-root .tp-tl-mark.tp-is-on { background: var(--lime); box-shadow: 0 0 0 6px rgba(232, 240, 200, 0.22); transform: scale(1.2); }
.tp-root .tp-tl-today { font-style: normal; position: absolute; top: 20px; height: 52px; width: 2px; margin-left: -1px; background: var(--paper); }
.tp-root .tp-tl-today span { position: absolute; top: -2px; left: 8px; white-space: nowrap; font-size: 12px; color: var(--paper); }
.tp-root .tp-tl-label { position: absolute; top: 22px; transform: translateX(-50%); padding: 5px 10px; border-radius: 999px; background: var(--lime); color: var(--deep); font-size: 12px; white-space: nowrap; transition: left 0.7s var(--ex); }
.tp-root .tp-dl-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.tp-root .tp-dl-item { text-align: left; display: grid; gap: 4px; padding: 14px 16px; border-radius: 14px; background: rgba(242, 242, 236, 0.06); box-shadow: inset 0 0 0 1px rgba(242, 242, 236, 0.14); color: var(--paper); transition: background 0.4s var(--ex), color 0.4s var(--ex); width: 100%; }
.tp-root .tp-dl-item:hover { background: rgba(242, 242, 236, 0.12); }
.tp-root .tp-dl-item[aria-pressed="true"] { background: var(--lime); color: var(--deep); }
.tp-root .tp-dl-item .tp-mono { font-size: 12px; opacity: 0.85; }
.tp-root .tp-dl-item b { font-weight: 500; font-size: 16px; letter-spacing: -0.01em; line-height: 1.25; }

/* testimonial + faq */
.tp-root .tp-voices { padding: clamp(64px, 6cqi, 88px) 0; }
.tp-root .tp-voices-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5cqi, 80px); align-items: start; }
.tp-root .tp-quote { background: var(--pale); border-radius: 24px; padding: clamp(26px, 3cqi, 44px); }
.tp-root .tp-quote .tp-sec-label { color: #3f4c42; }
.tp-root .tp-quote blockquote { margin: 0; font-size: clamp(24px, 2.3cqi, 34px); font-weight: 450; letter-spacing: -0.03em; line-height: 1.16; }
.tp-root .tp-quote figcaption { display: flex; align-items: center; gap: 14px; margin-top: 30px; font-size: 16px; color: #2b342d; line-height: 1.35; }
.tp-root .tp-quote figcaption b { font-weight: 600; color: var(--ink); }
.tp-root .tp-avatar { flex: none; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; background: var(--forest); color: var(--lime); font-family: var(--mono); font-size: 16px; }
.tp-root .tp-trust { display: flex; align-items: center; gap: 14px; margin-top: 26px; padding-top: 22px; border-top: 1px solid color-mix(in srgb, var(--forest) 20%, transparent); font-size: 16px; color: #2b342d; }
.tp-root .tp-trust b { color: var(--ink); font-weight: 600; }
.tp-root .tp-stack { display: flex; }
.tp-root .tp-stack i { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-family: var(--mono); font-size: 12px; box-shadow: 0 0 0 3px var(--pale); margin-left: -4px; background: var(--sage); color: var(--deep); }
.tp-root .tp-stack i:first-child { margin-left: 0; background: var(--paper); }
.tp-root .tp-stack i:nth-child(3) { background: var(--deep); color: var(--lime); }
.tp-root .tp-stack i:nth-child(4) { background: var(--lime); }
.tp-root .tp-faq-title { font-size: clamp(36px, 3.4cqi, 50px); max-width: 12ch; margin-bottom: 24px; }
.tp-root .tp-acc { border-top: 1px solid var(--ink); }
.tp-root .tp-acc-item { border-bottom: 1px solid var(--line); }
.tp-root .tp-acc-btn { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 20px 0; text-align: left; font-size: clamp(18px, 1.5cqi, 21px); font-weight: 500; letter-spacing: -0.02em; }
.tp-root .tp-acc-ico { position: relative; flex: none; width: 30px; height: 30px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--forest); transition: background 0.4s var(--ex); }
.tp-root .tp-acc-ico::before, .tp-root .tp-acc-ico::after { content: ""; position: absolute; left: 9px; right: 9px; top: 14px; height: 1.6px; background: var(--forest); transition: transform 0.5s var(--ex), background 0.4s var(--ex); }
.tp-root .tp-acc-ico::after { transform: rotate(90deg); }
.tp-root .tp-acc-item.tp-is-open .tp-acc-ico { background: var(--forest); }
.tp-root .tp-acc-item.tp-is-open .tp-acc-ico::before, .tp-root .tp-acc-item.tp-is-open .tp-acc-ico::after { background: var(--lime); }
.tp-root .tp-acc-item.tp-is-open .tp-acc-ico::after { transform: rotate(0deg); }
.tp-root .tp-acc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.6s var(--ex); }
.tp-root .tp-acc-panel > div { overflow: hidden; }
.tp-root .tp-acc-panel p { padding: 0 48px 22px 0; color: #34403a; font-size: 17px; }
.tp-root .tp-acc-item.tp-is-open .tp-acc-panel { grid-template-rows: 1fr; }

/* footer */
.tp-root .tp-foot { background: var(--deep); color: var(--paper); padding-top: clamp(64px, 6cqi, 90px); overflow: hidden; }
.tp-root .tp-foot .tp-sec-label { color: var(--sage); }
.tp-root .tp-foot-top { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: end; }
.tp-root .tp-foot-h { font-size: clamp(40px, 4.6cqi, 68px); font-weight: 500; letter-spacing: -0.04em; line-height: 1; margin-bottom: 30px; max-width: 10ch; }
.tp-root .tp-foot-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 32px; }
.tp-root .tp-foot-cols p.tp-mono { color: var(--sage); margin-bottom: 6px; font-size: 13px; }
.tp-root .tp-foot-cols p { font-size: 17px; }
.tp-root .tp-foot-cols a:hover { color: var(--lime); }
.tp-root .tp-statement { font-size: 15cqi; font-weight: 300; letter-spacing: -0.06em; line-height: 0.9; color: var(--pale); white-space: nowrap; text-align: center; margin: clamp(40px, 4.5cqi, 64px) 0 0; padding: 0 var(--gut); }
.tp-root .tp-foot-legal { display: flex; justify-content: space-between; gap: 20px; padding-top: 18px; padding-bottom: 26px; margin-top: 18px; color: rgba(242, 242, 236, 0.7); font-size: 12px; border-top: 1px solid rgba(242, 242, 236, 0.14); }

/* responsive */
@container (max-width: 1100px) {
  .tp-root .tp-nav-links { display: none; }
  .tp-root .tp-nav-in .tp-btn { margin-left: auto; }
  .tp-root .tp-svc-grid { grid-template-columns: 1fr 1fr; grid-template-rows: none; grid-auto-rows: 300px; }
  .tp-root .tp-svc-tax { grid-column: 1; grid-row: span 2; }
  .tp-root .tp-svc-books, .tp-root .tp-svc-payroll, .tp-root .tp-svc-year, .tp-root .tp-svc-cfo { grid-column: auto; grid-row: auto; }
  .tp-root .tp-svc-cfo { grid-column: 1 / -1; }
  .tp-root .tp-est-grid { grid-template-columns: 1fr; }
  .tp-root .tp-est-intro .tp-h2 { max-width: none; }
  .tp-root .tp-dl-grid { grid-template-columns: 1fr; }
}
@container (max-width: 760px) {
  .tp-root .tp-scroll, .tp-root .tp-ov { font-size: 16px; }
  .tp-root .tp-sec-head { flex-direction: column; align-items: flex-start; gap: 18px; }
  .tp-root .tp-bill { justify-items: start; }
  .tp-root .tp-hero { height: auto; min-height: 0; max-height: none; padding-top: 76px; }
  .tp-root .tp-wm { margin-bottom: calc(var(--wmfs) * -0.18); }
  .tp-root .tp-hero-stage { flex: none; }
  .tp-root .tp-hero-media { position: relative; inset: auto; aspect-ratio: 4 / 4.4; border-radius: 18px; }
  .tp-root .tp-hero-img { object-position: 50% 10%; }
  .tp-root .tp-hero-shade { display: none; }
  .tp-root .tp-hero-tags { top: 20px; left: 16px; right: 16px; font-size: 12px; }
  .tp-root .tp-hero-tags { display: none; }
  .tp-root .tp-hero-kicker { display: block; color: var(--muted); margin-bottom: -6px; }
  .tp-root .tp-hero-bottom { position: static; flex-direction: column; align-items: flex-start; gap: 18px; padding: 24px 0 8px; color: var(--ink); }
  .tp-root .tp-hero-title { font-size: 44px; }
  .tp-root .tp-hero-title br { display: none; }
  .tp-root .tp-hero-aside p { color: #2b342d; }
  .tp-root .tp-clients { flex-direction: column; align-items: stretch; gap: 16px; padding-right: var(--gut); }
  .tp-root .tp-clients-label { border-right: 0; padding-right: 0; }
  .tp-root .tp-about-grid { grid-template-columns: 1fr; gap: 20px; }
  .tp-root .tp-ghost { top: 40px; }
  .tp-root .tp-stats { grid-template-columns: 1fr 1fr; gap: 28px 20px; }
  .tp-root .tp-svc-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
  .tp-root .tp-svc-tax, .tp-root .tp-svc-cfo { grid-column: auto; grid-row: auto; }
  .tp-root .tp-svc-photo { height: 340px; }
  .tp-root .tp-svc-tax { height: 440px; }
  .tp-root .tp-calc { grid-template-columns: 1fr; }
  .tp-root .tp-how { height: auto; }
  .tp-root .tp-how-sticky { position: static; height: auto; min-height: 0; padding: 80px 0; display: block; }
  .tp-root .tp-how-grid { grid-template-columns: 1fr; }
  .tp-root .tp-how-count { display: none; }
  .tp-root .tp-steps { padding-left: 56px; }
  .tp-root .tp-step-dot { left: -56px; width: 40px; height: 40px; }
  .tp-root .tp-rail { left: 19px; }
  .tp-root .tp-step.tp-is-on .tp-step-card { transform: none; }
  .tp-root .tp-bill-toggle { width: 240px; }
  .tp-root .tp-plans { grid-template-columns: 1fr; }
  .tp-root .tp-tl { display: none; }
  .tp-root .tp-dl-list { grid-template-columns: 1fr 1fr; }
  .tp-root .tp-voices-grid { grid-template-columns: 1fr; }
  .tp-root .tp-foot-top { grid-template-columns: 1fr; }
  .tp-root .tp-foot-cols { grid-template-columns: 1fr; }
  .tp-root .tp-foot-legal { flex-direction: column; gap: 4px; }
}
@container (max-width: 420px) {
  .tp-root .tp-dl-list { grid-template-columns: 1fr; }
}
.tp-root [hidden] { display: none !important; }

.tp-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.tp-root>.tp-frame{position:absolute;inset:0;overflow:hidden}
.tp-root>.tp-frame>.tp-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.tp-root>.tp-frame>.tp-scroll::-webkit-scrollbar{display:none}
.tp-root.tp-flow{height:auto;overflow:visible}
.tp-root.tp-flow>.tp-frame{position:relative;inset:auto;overflow:visible}
.tp-root.tp-flow>.tp-frame>.tp-scroll{position:static;overflow:visible}
.tp-root.tp-flow .tp-ov{position:fixed}`;
