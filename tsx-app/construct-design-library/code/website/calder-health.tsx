"use client";
// Construct Design · calder-health. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=calder-health

/**
 * CALDER HEALTH · website (an industry template: the whole page, scrolling in its own box)
 *
 * A multi-specialty clinic in Seattle, for patients choosing a doctor and booking tonight from the sofa. The hero
 * sets HEALTHCARE / CENTERED / ON YOU in huge caps over a lab photograph, with a pill-shaped doctor portrait inside
 * the second line, an "Open today until 8 PM" live dot, four counted stats on the right and three glass callouts
 * pinned to points of the photo by drawn leader lines. Then: a looping card carousel with a progress hairline, a
 * grid of eight specialties each showing its next open time, the booking widget, a pinned "first visit" scene where
 * four steps light up as a phone walks through booking, check-in, the visit and results, a warm mental-health band
 * with a "How are you feeling today?" chip set, an arc of photos that fans open over a tick-mark dial with four stats,
 * an insurance marquee, three tinted patient quotes, the three clinics on a small map with hours, and a dark footer.
 *
 * The widget is "Find a doctor & book": specialty chips, a live search, eight doctors with their next free slot, and a
 * panel with video or in-person, today or tomorrow, the open times (taken ones struck through) and a Book button that
 * turns into a confirmation with a reference, a toast and an .ics download. When it scrolls in, a cursor demos it:
 * Cardiology, types "Dr. N", picks Dr. Okafor, In person, 2:40 PM, Book. Any press of the visitor's stops the demo.
 *
 * One file, React only. Typefaces from Google Fonts (loaded in the CSS): Figtree (300 to 800), Geist Mono (400 to 600).
 *
 *   <CalderHealth />
 *   <CalderHealth accent="#1e4a7a" autoplay={false} />
 *   <CalderHealth flow tour={false} />
 *
 * Props
 *   accent    the clinic's brand colour (buttons' focus, selections, steps, the logo)   "#0f5f5c"
 *   images    where its pictures live                           "/design/websites/calder-health/"
 *   autoplay  the booking widget demos itself when it scrolls in, the mood chips cycle   true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: every control is a real button, link or input, so Tab and Enter work throughout; in-page links glide this
 * design's own scroller. Reduced motion: every reveal, count, headline and callout is shown finished, the carousel and
 * the demo stay put, and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type CalderHealthProps = {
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
    if (el.classList.contains("ch-is-split")) return;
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
            word.className = "ch-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "ch-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "ch-kwi";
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
    el.classList.add("ch-is-split");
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
    for (const h of headers) h.classList.toggle("ch-is-scrolled", env.sy() > 40);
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
    still,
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
  const clamp = Kit.clamp;

  /* HERO CALLOUTS ---------------------------------------------------------------------------------------------
     Each dot sits on a point of the photo (u, v in image fractions); we map it through object-fit: cover so the
     dot stays on the sample tube / the coat at any viewport size. */
  const hero = $(".ch-hero-media");
  const heroImg = $(".ch-hero-img");
  const IMG_W = 2400, IMG_H = 1350;
  const callouts = $$(".ch-callout").map((el?: any) => {
    const svg = $(".ch-c-line", el);
    svg.innerHTML = '<polyline pathLength="1"/>';
    el.style.setProperty("--d", (Number(el.dataset.d) || 1500) + "ms");
    return { el, line: $("polyline", svg), label: $(".ch-c-label", el) };
  });
  const MOBILE: any = { 0: { side: "up", dx: 0, dy: -64 }, 1: { side: "down", dx: 0, dy: 74 }, 2: null };
  function layoutCallouts() {
    const W = hero.clientWidth, H = hero.clientHeight;
    const s = Math.max(W / IMG_W, H / IMG_H);
    const w = IMG_W * s, h = IMG_H * s;
    const pos = getComputedStyle(heroImg).objectPosition.split(" ").map((p?: any) => parseFloat(p) / 100);
    const ox = (W - w) * (pos[0] ?? 0.5), oy = (H - h) * (pos[1] ?? 0.5);
    const small = W < 700;
    callouts.forEach((c?: any, i?: any) => {
      const d = c.el.dataset;
      const x = ox + Number(d.u) * w, y = oy + Number(d.v) * h;
      const m = small ? MOBILE[i] : { side: d.sideDesk || d.side, dx: Number(d.dx), dy: Number(d.dy) };
      if (!d.sideDesk) d.sideDesk = d.side;
      c.el.style.display = m ? "" : "none";
      if (!m) return;
      c.el.dataset.side = m.side;
      c.el.style.setProperty("--x", x.toFixed(1) + "px");
      c.el.style.setProperty("--y", y.toFixed(1) + "px");
      let lx = m.dx;
      if (m.side === "up" || m.side === "down") {
        const half = c.label.offsetWidth / 2;
        lx = Math.min(Math.max(x + m.dx, half + 8), W - half - 8) - x;
        c.line.setAttribute("points", `0,0 0,${m.dy}`);
      } else {
        const sign = m.side === "left" ? -1 : 1;
        const elbow = m.dx - sign * Math.min(28, Math.abs(m.dx) * 0.4);
        c.line.setAttribute("points", `0,0 ${elbow},${m.dy} ${m.dx},${m.dy}`);
      }
      c.label.style.setProperty("--lx", lx + "px");
      c.label.style.setProperty("--ly", m.dy + "px");
    });
  }
  layoutCallouts();
  env.on("resize", layoutCallouts);

  /* CAROUSEL -------------------------------------------------------------------------------------------------- */
  const car = $(".ch-car"), track = $("#ch-car-track");
  const originals = [...track.children];
  const N = originals.length;
  originals.forEach((li?: any) => { const c = li.cloneNode(true); c.setAttribute("aria-hidden", "true"); $$("img", c).forEach((i?: any) => (i.alt = "")); track.appendChild(c); });
  $("#ch-car-n").textContent = String(N).padStart(2, "0");
  let idx = 0, x = 0, busy = false, lastAdv = 0;
  const INT = 3200;
  const stepW = () => { const a = env.rect(track.children[0]), b = env.rect(track.children[1]); return b.left - a.left; };
  const setX = (v?: any) => { x = v; track.style.transform = `translate3d(${v.toFixed(2)}px,0,0)`; };
  async function go(dir?: any) {
    if (busy) return;
    busy = true;
    lastAdv = Kit.now();
    const w = stepW();
    if (dir < 0 && idx === 0) { idx = N; setX(-idx * w); }
    const from = x, to = -(idx + dir) * w;
    idx += dir;
    $("#ch-car-i").textContent = String((idx % N) + 1).padStart(2, "0");
    await Kit.tween(1100, (p?: any) => setX(from + (to - from) * p), Kit.ease.quint);
    if (idx >= N) { idx -= N; setX(-idx * w); }
    busy = false;
  }
  $("#ch-car-next").addEventListener("click", () => go(1));
  $("#ch-car-prev").addEventListener("click", () => go(-1));
  const fill = $("#ch-car-fill");
  Kit.loop((t?: any) => {
    if (!Kit.visible(car)) { lastAdv = t; return; }
    const k = Kit.still ? 1 : clamp((t - lastAdv) / INT);
    fill.style.transform = `scaleX(${(((idx % N) + k) / N).toFixed(4)})`;
    if (t - lastAdv >= INT && !busy && !Kit.still) go(1);
  });
  env.on("resize", () => setX(-idx * stepW()));

  /* FIND A DOCTOR & BOOK ------------------------------------------------------------------------------------- */
  const LOCS = ["Capitol Hill · 1420 E Pine St, Suite 300", "Ballard · 5320 Leary Ave NW", "South Lake Union · 410 Terry Ave N, Floor 2"];
  const SPECS = ["All", "Primary care", "Cardiology", "Dermatology", "Women's health", "Orthopedics", "Mental health"];
  const DAYS = [
    { label: "Today", slots: ["9:20 AM", "11:00 AM", "1:15 PM", "2:40 PM", "4:05 PM", "5:30 PM"] },
    { label: "Tomorrow", slots: ["8:40 AM", "10:10 AM", "11:50 AM", "1:30 PM", "3:00 PM", "4:45 PM"] },
  ];
  const DOCS = [
    { n: "Dr. Nadia Okafor", s: "Cardiology", r: "4.9", rv: 212, l: "English, Igbo", av: "peach", loc: 0, taken: [[0, 1, 2], [1, 4]] },
    { n: "Dr. Priya Raman", s: "Primary care", r: "5.0", rv: 341, l: "English, Tamil, Hindi", av: "sage", loc: 1, taken: [[0], [0, 2]] },
    { n: "Dr. Marcus Lindgren", s: "Cardiology", r: "4.8", rv: 167, l: "English, Swedish", av: "lilac", loc: 2, taken: [[0, 1, 2, 3], [3]] },
    { n: "Dr. Noor Haddad", s: "Dermatology", r: "4.9", rv: 188, l: "English, Arabic", av: "lilac", loc: 0, taken: [[0, 1, 2, 3, 4, 5], [1]] },
    { n: "Dr. Elena Ruiz", s: "Women's health", r: "4.9", rv: 276, l: "English, Spanish", av: "peach", loc: 1, taken: [[0, 1, 2, 3], [0, 5]] },
    { n: "Dr. Theo Castellano", s: "Cardiology", r: "4.9", rv: 98, l: "English, Italian", av: "sage", loc: 0, taken: [[0, 3], [2]] },
    { n: "Dr. Nathan Brandt", s: "Orthopedics", r: "4.7", rv: 143, l: "English, German", av: "mist", loc: 2, taken: [[0, 1, 2, 3, 4], [4]] },
    { n: "Dr. Grace Whitfield", s: "Mental health", r: "5.0", rv: 119, l: "English, ASL", av: "sage", loc: 0, taken: [[0, 1, 2, 3, 4, 5], [0, 1]] },
  ];
  const initials = (n?: any) => n.replace("Dr. ", "").split(" ").map((w?: any) => w[0]).join("");
  const nextSlot = (d?: any) => {
    for (let day = 0; day < 2; day++) for (let i = 0; i < 6; i++) if (!d.taken[day].includes(i)) return `${DAYS[day].label} ${DAYS[day].slots[i]}`;
    return "Next week";
  };

  const app = $("#ch-app"), chipsEl = $("#ch-chips"), q = $("#ch-q"), qn = $("#ch-q-n"), docsEl = $("#ch-docs"), panel = $("#ch-panel");
  const toast = $("#ch-toast"), toastT = $("#ch-toast-t"), cursor = $("#ch-cursor");
  const st: any = { spec: "All", q: "", doc: null, mode: "video", day: 0, slot: null, booked: false };

  chipsEl.innerHTML = SPECS.map((s?: any) => `<button class="ch-chip" type="button" aria-pressed="${s === "All"}" data-spec="${s}">${s}</button>`).join("");
  docsEl.innerHTML = DOCS.map((d?: any, i?: any) => `<li data-i="${i}"><button class="ch-doc" type="button" aria-pressed="false" data-i="${i}">
      <span class="ch-av ch-av-${d.av}" aria-hidden="true">${initials(d.n)}</span>
      <span class="ch-doc-n">${d.n}</span>
      <span class="ch-doc-next">${nextSlot(d)}</span>
      <span class="ch-doc-m">${d.s} · <b>★ ${d.r}</b> · ${d.l}</span>
    </button></li>`).join("") + `<li class="ch-docs-empty" hidden>No doctors match that search. Try a specialty or a language.</li>`;
  const docItems = $$("li[data-i]", docsEl);

  function renderList() {
    const term = st.q.trim().toLowerCase();
    let n = 0;
    docItems.forEach((li?: any) => {
      const d = DOCS[li.dataset.i];
      const ok = (st.spec === "All" || d.s === st.spec) && (!term || `${d.n} ${d.s} ${d.l}`.toLowerCase().includes(term));
      li.hidden = !ok;
      if (ok) n++;
    });
    $(".ch-docs-empty", docsEl).hidden = n > 0;
    qn.textContent = `${n} doctor${n === 1 ? "" : "s"}`;
    $$(".ch-chip", chipsEl).forEach((c?: any) => c.setAttribute("aria-pressed", String(c.dataset.spec === st.spec)));
    $$(".ch-doc", docsEl).forEach((b?: any) => b.setAttribute("aria-pressed", String(st.doc === Number(b.dataset.i))));
  }

  let lastDoc: any = null;
  function renderPanel() {
    const fresh = st.doc !== lastDoc; lastDoc = st.doc;
    if (st.doc === null) {
      panel.innerHTML = `<div class="ch-pane ch-pane-in ch-empty"><svg class="ch-ic"><use href="#ch-i-cal"/></svg><b>Choose a doctor</b><span>Their open times for today and tomorrow appear here. Video visits from 6 AM to 11 PM.</span></div>`;
      return;
    }
    const d = DOCS[st.doc];
    if (st.booked) {
      const when = `${DAYS[st.day].label}, ${DAYS[st.day].slots[st.slot]}`;
      panel.innerHTML = `<div class="ch-conf">
        <div class="ch-conf-badge"><span class="ch-tick"><svg class="ch-ic"><use href="#ch-i-check"/></svg></span><span>Confirmed · CH-${4810 + st.doc * 37 + st.slot}</span></div>
        <h3>${when}</h3>
        <dl>
          <div><dt>Doctor</dt><dd>${d.n}, ${d.s}</dd></div>
          <div><dt>Visit</dt><dd>${st.mode === "person" ? "In person · arrive 10 min early" : "Video visit · link sent by text"}</dd></div>
          <div><dt>Where</dt><dd>${st.mode === "person" ? "Calder Health " + LOCS[d.loc] : "From anywhere in Washington"}</dd></div>
        </dl>
        <div class="ch-conf-btns"><button class="ch-bk" type="button" data-act="ics"><svg class="ch-ic"><use href="#ch-i-cal"/></svg>Add to calendar</button><button class="ch-alt" type="button" data-act="change">Change</button></div>
      </div>`;
      return;
    }
    const day = DAYS[st.day];
    panel.innerHTML = `<div class="ch-pane${fresh ? " ch-pane-in" : ""}">
      <div class="ch-p-head"><span class="ch-av ch-av-${d.av}" aria-hidden="true">${initials(d.n)}</span><div><b>${d.n}</b><span>${d.s} · ${d.l}</span></div></div>
      <div class="ch-seg" role="group" aria-label="Visit type">
        <button type="button" data-mode="video" aria-pressed="${st.mode === "video"}"><svg class="ch-ic"><use href="#ch-i-video"/></svg>Video visit</button>
        <button type="button" data-mode="person" aria-pressed="${st.mode === "person"}"><svg class="ch-ic"><use href="#ch-i-person"/></svg>In person</button>
      </div>
      <div class="ch-days" role="group" aria-label="Day">${DAYS.map((x?: any, i?: any) => `<button type="button" data-day="${i}" aria-pressed="${st.day === i}">${x.label}</button>`).join("")}</div>
      <div class="ch-slots" role="group" aria-label="Open times">${day.slots.map((s?: any, i?: any) => `<button class="ch-slot" type="button" data-slot="${i}" aria-pressed="${st.slot === i}" ${d.taken[st.day].includes(i) ? "disabled" : ""}>${s}</button>`).join("")}</div>
      <p class="ch-p-loc"><svg class="ch-ic"><use href="#${st.mode === "person" ? "ch-i-pin" : "ch-i-video"}"/></svg><span>${st.mode === "person" ? "Calder Health " + LOCS[d.loc] : "Video visit · we text you a secure link 10 minutes before"}</span></p>
      <button class="ch-bk" type="button" data-act="book" ${st.slot === null ? "disabled" : ""}>${st.slot === null ? "Pick a time" : "Book " + day.slots[st.slot]}</button>
    </div>`;
  }

  let toastTimer = 0;
  function showToast(text?: any) {
    toastT.textContent = text;
    toast.classList.add("ch-is-on");
    clearTimeout(toastTimer);
    toastTimer = env.timeout(() => toast.classList.remove("ch-is-on"), 4200);
  }

  function downloadIcs() {
    const d = DOCS[st.doc];
    const [hm, ap] = DAYS[st.day].slots[st.slot].split(" ");
    let [h, m] = hm.split(":").map(Number);
    if (ap === "PM" && h !== 12) h += 12;
    const start = new Date();
    start.setDate(start.getDate() + st.day);
    start.setHours(h, m, 0, 0);
    const end = new Date(start.getTime() + 30 * 60000);
    const f = (t?: any) => `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}${String(t.getMinutes()).padStart(2, "0")}00`;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Calder Health//Booking//EN", "BEGIN:VEVENT", `UID:ch-${f(start)}@calderhealth.com`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`, `SUMMARY:${d.s} visit with ${d.n}`, `LOCATION:${st.mode === "person" ? "Calder Health " + LOCS[d.loc].replace(/,/g, "\\,") : "Video visit"}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "calder-appointment.ics";
    a.click();
    env.timeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  chipsEl.addEventListener("click", (e?: any) => {
    const b = e.target.closest(".ch-chip"); if (!b) return;
    st.spec = b.dataset.spec;
    if (st.doc !== null && st.spec !== "All" && DOCS[st.doc].s !== st.spec) { st.doc = null; st.slot = null; st.booked = false; renderPanel(); }
    renderList();
  });
  q.addEventListener("input", () => { st.q = q.value; renderList(); });
  docsEl.addEventListener("click", (e?: any) => {
    const b = e.target.closest(".ch-doc"); if (!b) return;
    st.doc = Number(b.dataset.i); st.slot = null; st.booked = false; st.day = DOCS[st.doc].taken[0].length >= 6 ? 1 : 0;
    renderList(); renderPanel();
  });
  panel.addEventListener("click", (e?: any) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    if (b.dataset.mode) { st.mode = b.dataset.mode; renderPanel(); }
    else if (b.dataset.day) { st.day = Number(b.dataset.day); st.slot = null; renderPanel(); }
    else if (b.dataset.slot) { st.slot = Number(b.dataset.slot); renderPanel(); }
    else if (b.dataset.act === "book") {
      st.booked = true; renderPanel();
      const d = DOCS[st.doc];
      showToast(`Confirmed · Dr. ${d.n.split(" ").pop()}, ${DAYS[st.day].label.toLowerCase()} ${DAYS[st.day].slots[st.slot]}`);
    } else if (b.dataset.act === "change") { st.booked = false; st.slot = null; renderPanel(); }
    else if (b.dataset.act === "ics") downloadIcs();
  });
  renderList(); renderPanel();

  // specialty tiles jump into the widget with that specialty chosen
  $$(".ch-spec[data-spec]").forEach((b?: any) => b.addEventListener("click", () => {
    abort = true;
    st.spec = b.dataset.spec; st.q = ""; q.value = ""; st.doc = null; st.booked = false;
    renderList(); renderPanel();
    const from = env.sy(), to = Math.max(0, from + env.rect($("#ch-book")).top - 8);
    Kit.tween(900, (p?: any) => env.scrollTo(from + (to - from) * p), Kit.ease.inOut);
  }));

  /* the self-demo: a cursor picks Cardiology, types "Dr. N", chooses Dr. Okafor, In person, 2:40 PM, books */
  let abort = false, demoRan = false;
  ["pointerdown", "keydown", "wheel"].forEach((ev?: any) => app.addEventListener(ev, (e?: any) => { if (e.isTrusted && demoRan) { abort = true; cursor.classList.remove("ch-is-on"); } }, { passive: true }));
  let cx = 0, cy = 0;
  const place = (x?: any, y?: any) => { cx = x; cy = y; cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
  const centerOf = (el?: any, fx: any = 0.5, fy: any = 0.55) => { const a = env.rect(app), r = env.rect(el); return [r.left - a.left + r.width * fx, r.top - a.top + r.height * fy]; };
  const moveTo = async (el?: any, ms: any = 520, fx?: any, fy?: any) => { const [tx, ty] = centerOf(el, fx, fy); const sx = cx, sy = cy; await Kit.tween(ms, (p?: any) => place(sx + (tx - sx) * p, sy + (ty - sy) * p), Kit.ease.inOut); };
  const press = async (el?: any) => { cursor.classList.add("ch-is-down"); el.classList.add("ch-is-press"); await Kit.wait(120); cursor.classList.remove("ch-is-down"); el.classList.remove("ch-is-press"); if (!abort) el.click(); };
  async function demo() {
    demoRan = true;
    const steps = [
      async () => { const [x0, y0] = centerOf(q, 0.55, 0.6); place(x0, y0 + 40); cursor.classList.add("ch-is-on"); await Kit.wait(80); },
      async () => { const chip = $('.ch-chip[data-spec="Cardiology"]'); await moveTo(chip, 340); await press(chip); await Kit.wait(80); },
      async () => { await moveTo(q, 260, 0.3); if (abort) return; q.focus({ preventScroll: true }); $(".ch-search").classList.add("ch-is-typing"); await Kit.typeInto(q, "Dr. N", 15); await Kit.wait(90); q.blur(); $(".ch-search").classList.remove("ch-is-typing"); },
      async () => { const b = $('.ch-doc[data-i="0"]'); await moveTo(b, 340, 0.4); await press(b); await Kit.wait(160); },
      async () => { const b = $('.ch-seg [data-mode="person"]', panel); await moveTo(b, 320); await press(b); await Kit.wait(120); },
      async () => { const b = $('.ch-slot[data-slot="3"]', panel); await moveTo(b, 300); await press(b); await Kit.wait(120); },
      async () => { const b = $('[data-act="book"]', panel); await moveTo(b, 280, 0.5); await press(b); await Kit.wait(1000); },
    ];
    for (const s of steps) { if (abort) break; await s(); }
    cursor.classList.remove("ch-is-on");
  }
  let demoArmed = true;
  if (autoplay) Kit.loop(() => { if (demoArmed && env.rect(app).top < env.vh() - 40) { demoArmed = false; if (!abort) demo(); } });

  /* FIRST VISIT (pinned) ------------------------------------------------------------------------------------- */
  const visit = $("#ch-visit"), stepsEls = $$(".ch-step"), screens = $$(".ch-scr");
  let cur = -1;
  Kit.loop(() => {
    const pin = Number(visit.style.getPropertyValue("--pin")) || 0;
    const s = pin < 0.2 ? 0 : pin < 0.45 ? 1 : pin < 0.7 ? 2 : 3;
    if (s === cur) return;
    cur = s;
    stepsEls.forEach((el?: any, i?: any) => { el.classList.toggle("ch-is-on", i === s); el.classList.toggle("ch-is-done", i < s); });
    screens.forEach((el?: any, i?: any) => { el.classList.toggle("ch-is-on", i === s); el.classList.toggle("ch-is-past", i < s); });
  });
  // a QR-like code for the check-in screen
  const qr = $("#ch-qr");
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const finder = (r?: any, c?: any) => { for (const [fr, fc] of [[0, 0], [0, 10], [10, 0]]) { const y = r - fr, x = c - fc; if (y >= 0 && y < 5 && x >= 0 && x < 5) return y === 0 || y === 4 || x === 0 || x === 4 || (y === 2 && x === 2); } return null; };
  let cells = "";
  for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) { const f = finder(r, c); cells += `<i class="${(f === null ? rnd() > 0.5 : f) ? "" : "ch-o"}"></i>`; }
  qr.innerHTML = cells;

  /* WELLBEING: how are you feeling --------------------------------------------------------------------------- */
  const feel = $(".ch-feel"), feelChips = $$("#ch-feel-chips button"), feelA = $("#ch-feel-a");
  let feelUser = false;
  const pick = (b?: any) => {
    feelChips.forEach((x?: any) => x.setAttribute("aria-pressed", String(x === b)));
    feelA.textContent = b.dataset.a;
    feelA.classList.remove("ch-is-new"); void feelA.offsetWidth; feelA.classList.add("ch-is-new");
  };
  feelChips.forEach((b?: any) => b.addEventListener("click", (e?: any) => { if (e.isTrusted) feelUser = true; pick(b); }));
  const order = [0, 3, 2, 4];
  // it answers once by itself; with autoplay it keeps trying the other moods until the visitor picks one
  Kit.onReveal(feel, () => (Kit.still ? Promise.resolve() : Kit.wait(1100)).then(() => {
    if (!feelUser) pick(feelChips[order[0]]);
    if (autoplay) Kit.every(2300, (i?: any) => { if (!feelUser) pick(feelChips[order[(i + 1) % order.length]]); }, feel);
  }));

  /* ARC: tick marks light up with scroll ---------------------------------------------------------------------- */
  const arc = $(".ch-arc-sec"), ticksSvg = $("#ch-ticks");
  const NT = 96;
  let tk = "";
  for (let i = 0; i <= NT; i++) {
    const a = Math.PI + (i / NT) * Math.PI;
    const r1 = 480, r0 = i % 6 === 0 ? 440 : 456;
    tk += `<line x1="${(Math.cos(a) * r0).toFixed(1)}" y1="${(Math.sin(a) * r0).toFixed(1)}" x2="${(Math.cos(a) * r1).toFixed(1)}" y2="${(Math.sin(a) * r1).toFixed(1)}"/>`;
  }
  ticksSvg.innerHTML = tk;
  const tickEls = [...ticksSvg.children];
  let lit = -1;
  Kit.loop(() => {
    const p = Number(arc.style.getPropertyValue("--p")) || 0;
    const n = Math.round(clamp((p - 0.12) / 0.38) * tickEls.length);
    if (n === lit) return;
    lit = n;
    tickEls.forEach((t?: any, i?: any) => t.classList.toggle("ch-on", i < n));
  });

  /* LOCATIONS ----------------------------------------------------------------------------------------------- */
  const setLoc = (k?: any) => {
    $$(".ch-pin").forEach((p?: any) => p.classList.toggle("ch-is-on", p.dataset.loc === k));
    $$(".ch-loc").forEach((p?: any) => { p.classList.toggle("ch-is-on", p.dataset.loc === k); p.setAttribute("aria-pressed", String(p.dataset.loc === k)); });
  };
  $$(".ch-pin, .ch-loc").forEach((b?: any) => b.addEventListener("click", () => setLoc(b.dataset.loc)));
  setLoc("0");

}

/* ================================================================ the design */
export default function CalderHealth({
  accent = "#0f5f5c",
  images = "/design/websites/calder-health/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: CalderHealthProps) {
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
    frame.classList.add("ch-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#ch-top" ? 0 : from;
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
    <div ref={rootRef} className={`ch-root${flow ? " ch-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="ch-frame" style={{ "--teal": accent } as CSSProperties}>
          <header className="ch-nav ch-ov" data-header="">
            <div className="ch-nav-in">
              <a className="ch-logo" href="#ch-top" aria-label="Calder Health home">
                <svg className="ch-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M16 3a6.5 6.5 0 0 1 6.5 6.5V13H26a6.5 6.5 0 0 1 0 13h-3.5A6.5 6.5 0 0 1 16 32a6.5 6.5 0 0 1-6.5-6.5V19H6A6.5 6.5 0 0 1 6 6h3.5A6.5 6.5 0 0 1 16 3Z" transform="scale(.94) translate(1 -1.2)" />
                </svg>
                {" "}
                <span>Calder<b>Health</b></span>
              </a>
              <nav aria-label="Primary">
                <ul className="ch-nav-links">
                  <li>
                    <a href="#ch-specialties">Specialties</a>
                  </li>
                  <li>
                    <a href="#ch-book">Doctors</a>
                  </li>
                  <li>
                    <a href="#ch-visit">Your visit</a>
                  </li>
                  <li>
                    <a href="#ch-wellbeing">Mental health</a>
                  </li>
                  <li>
                    <a href="#ch-locations">Locations</a>
                  </li>
                </ul>
              </nav>
              <div className="ch-nav-cta">
                <a className="ch-nav-phone" href="tel:+12065550148">(206) 555-0148</a>
                {" "}
                <a className="ch-btn ch-btn-ink ch-btn-sm" href="#ch-book">Book appointment</a>
              </div>
            </div>
          </header>
        <div ref={scrollRef} className="ch-scroll" data-design-scroll="">
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
              <defs>
                <symbol id="ch-i-cal" viewBox="0 0 24 24">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" />
                </symbol>
                <symbol id="ch-i-search" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4.5 4.5" />
                </symbol>
                <symbol id="ch-i-left" viewBox="0 0 24 24">
                  <path d="M14.5 6 8.5 12l6 6" />
                </symbol>
                <symbol id="ch-i-right" viewBox="0 0 24 24">
                  <path d="m9.5 6 6 6-6 6" />
                </symbol>
                <symbol id="ch-i-arrow" viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </symbol>
                <symbol id="ch-i-check" viewBox="0 0 24 24">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </symbol>
                <symbol id="ch-i-phone" viewBox="0 0 24 24">
                  <path d="M6.6 3.5h2.6l1.5 4.2-2 1.4a12 12 0 0 0 6.2 6.2l1.4-2 4.2 1.5v2.6a2.1 2.1 0 0 1-2.2 2.1A16.6 16.6 0 0 1 4.5 5.7 2.1 2.1 0 0 1 6.6 3.5Z" />
                </symbol>
                <symbol id="ch-i-pin" viewBox="0 0 24 24">
                  <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.3" />
                </symbol>
                <symbol id="ch-i-clock" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </symbol>
                <symbol id="ch-i-plus" viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" />
                </symbol>
                <symbol id="ch-i-shield" viewBox="0 0 24 24">
                  <path d="M12 3.5 19 6v5.5c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6l7-2.5Z" />
                  <path d="m9 12 2.2 2.2L15.5 10" />
                </symbol>
                <symbol id="ch-i-person" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="3.8" />
                  <path d="M4.5 20.5c1-3.9 4-6 7.5-6s6.5 2.1 7.5 6" />
                </symbol>
                <symbol id="ch-i-video" viewBox="0 0 24 24">
                  <rect x="3" y="6.5" width="12.5" height="11" rx="2.5" />
                  <path d="m15.5 10.5 5.5-3v9l-5.5-3" />
                </symbol>
                <symbol id="ch-i-star" viewBox="0 0 24 24">
                  <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8L12 3.6Z" />
                </symbol>
                {/* specialties */}
                <symbol id="ch-s-primary" viewBox="0 0 32 32">
                  <path d="M8 4v8a6 6 0 0 0 12 0V4" />
                  <path d="M14 18v3a6 6 0 0 0 12 0v-3" />
                  <circle cx="26" cy="15" r="3" />
                  <path d="M6 4h4M18 4h4" />
                </symbol>
                <symbol id="ch-s-cardio" viewBox="0 0 32 32">
                  <path d="M16 27S4 19.6 4 11.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 3.5C28 19.6 16 27 16 27Z" />
                  <path d="M7 16h5l2-4 3 7 2-3h6" />
                </symbol>
                <symbol id="ch-s-derm" viewBox="0 0 32 32">
                  <path d="M16 4s8 9 8 15a8 8 0 0 1-16 0c0-6 8-15 8-15Z" />
                  <path d="M12.5 19.5a3.5 3.5 0 0 0 3.5 3.5" />
                  <path d="M25 5v4M23 7h4" />
                </symbol>
                <symbol id="ch-s-women" viewBox="0 0 32 32">
                  <circle cx="16" cy="12" r="7" />
                  <path d="M16 19v9M12 24h8" />
                  <path d="M13 11.5c1-2 5-2 6 0" />
                </symbol>
                <symbol id="ch-s-ortho" viewBox="0 0 32 32">
                  <path d="M10.5 6.5a3 3 0 1 0-4 4l1 1 14 14 1 1a3 3 0 1 0 4-4 3 3 0 1 0-4-4l-1-1-10-10-1-1a3 3 0 0 0 0 0Z" />
                </symbol>
                <symbol id="ch-s-mind" viewBox="0 0 32 32">
                  <path d="M12 27v-4H9a2 2 0 0 1-2-2v-4l-2.5-1L7 11a9 9 0 0 1 17.5 3c0 3-1.5 5.3-3.5 6.7V27" />
                  <path d="M14 12.5a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" />
                </symbol>
                <symbol id="ch-s-lab" viewBox="0 0 32 32">
                  <path d="M12.5 4h7M13.5 4v9L6.6 24.6A2.3 2.3 0 0 0 8.6 28h14.8a2.3 2.3 0 0 0 2-3.4L18.5 13V4" />
                  <path d="M9.5 20h13" />
                </symbol>
                <symbol id="ch-s-imaging" viewBox="0 0 32 32">
                  <path d="M4 10V6a2 2 0 0 1 2-2h4M22 4h4a2 2 0 0 1 2 2v4M28 22v4a2 2 0 0 1-2 2h-4M10 28H6a2 2 0 0 1-2-2v-4" />
                  <path d="M16 8v16M11 11.5c2 1 8 1 10 0M10.5 16c2.5 1 8.5 1 11 0M11 20.5c2 1 8 1 10 0" />
                </symbol>
              </defs>
            </svg>
            <main id="ch-main">
              {/* HERO ======================================================================================================== */}
              <section className="ch-hero" id="ch-top" aria-labelledby="ch-hero-title" data-stop="0">
                <div className="ch-hero-media">
                  <div className="ch-hero-shift">
                    <img className="ch-hero-img" src={img("hero.webp")} alt="A Calder Health physician in a white coat and lavender gloves checks a sample tube" />
                  </div>
                  <div className="ch-callouts" aria-hidden="false">
                    <div className="ch-callout" data-u="0.432" data-v="0.535" data-side="left" data-dx="-120" data-dy="190" data-d="1100">
                      <span className="ch-c-dot" />
                      {" "}
                      <svg className="ch-c-line">
                        <line />
                      </svg>
                      {" "}
                      <span className="ch-c-label"><span className="ch-c-k">Lab on site</span>Same-day lab results</span>
                    </div>
                    <div className="ch-callout" data-u="0.655" data-v="0.60" data-side="right" data-dx="150" data-dy="64" data-d="1300">
                      <span className="ch-c-dot" />
                      {" "}
                      <svg className="ch-c-line">
                        <line />
                      </svg>
                      {" "}
                      <span className="ch-c-label"><span className="ch-c-k">40+ physicians</span>Board-certified</span>
                    </div>
                    <div className="ch-callout" data-u="0.79" data-v="0.81" data-side="right" data-dx="34" data-dy="96" data-d="1500">
                      <span className="ch-c-dot" />
                      {" "}
                      <svg className="ch-c-line">
                        <line />
                      </svg>
                      {" "}
                      <span className="ch-c-label"><span className="ch-c-k">Any time</span>Book online 24/7</span>
                    </div>
                  </div>
                </div>
                <div className="ch-hero-in">
                  <div className="ch-hero-copy">
                    <div className="ch-hero-top" data-r="fade" data-d="200">
                      <p className="ch-open-now"><span className="ch-live" />Open today until 8 PM</p>
                      <p className="ch-eyebrow">Multi-specialty clinic · Seattle</p>
                    </div>
                    <h1 id="ch-hero-title" className="ch-hero-title">
                      <span className="ch-hl" data-split="words" data-d="150">Healthcare</span>
                      {" "}
                      <span className="ch-hl">
                        <span className="ch-pill-img" data-r="clip-x" data-d="520" data-dur="1100">
                          <img src={img("doctor.webp")} alt="" />
                        </span>
                        {" "}
                        <span data-split="words" data-d="300">centered</span>
                      </span>
                      {" "}
                      <span className="ch-hl" data-split="words" data-d="420" data-stagger="90">on you</span>
                    </h1>
                    <div className="ch-hero-btns" data-r="up" data-d="800" data-dist="24">
                      <a className="ch-btn ch-btn-ink" href="#ch-book"><svg className="ch-ic"><use href="#ch-i-cal" /></svg>Book an appointment</a>
                      {" "}
                      <a className="ch-btn ch-btn-white" href="#ch-book"><svg className="ch-ic"><use href="#ch-i-search" /></svg>Find a doctor</a>
                    </div>
                  </div>
                  <dl className="ch-hero-stats">
                    <div data-r="left" data-d="700" data-dist="30">
                      <dt>
                        <span data-count="62" data-suffix="K+" data-d="700">62K+</span>
                      </dt>
                      <dd>Patients cared for</dd>
                    </div>
                    <div data-r="left" data-d="820" data-dist="30">
                      <dt>
                        <span data-count="40" data-suffix="+" data-d="820">40+</span>
                      </dt>
                      <dd>Board-certified physicians</dd>
                    </div>
                    <div data-r="left" data-d="940" data-dist="30">
                      <dt>
                        <span data-count="8" data-d="940">8</span>
                      </dt>
                      <dd>Specialties, one roof</dd>
                    </div>
                    <div data-r="left" data-d="1060" data-dist="30">
                      <dt>
                        <span data-count="4.9" data-dec="1" data-suffix="/5" data-d="1060">4.9/5</span>
                      </dt>
                      <dd>Average patient rating</dd>
                    </div>
                  </dl>
                  <div className="ch-hero-foot">
                    <p data-r="up" data-d="1000" data-dist="20">From yearly physicals to a cardiology work-up, Calder brings 40+ physicians, an on-site lab and imaging together in one building, so you see the right doctor today and have answers by evening.</p>
                  </div>
                </div>
              </section>
              {/* CAROUSEL ==================================================================================================== */}
              <section className="ch-sec ch-cards-sec" aria-labelledby="ch-cards-title" data-stop="0">
                <div className="ch-wrap">
                  <div className="ch-sec-head">
                    <div>
                      <h2 id="ch-cards-title" className="ch-h2" data-split="words" data-stagger="50">Everything you need for better health, in one place.</h2>
                      <p className="ch-lede" data-r="up" data-d="250">No repeating your history to five offices, no waiting weeks for a scan. Your physicians, lab and imaging share one chart and one hallway.</p>
                    </div>
                    <div className="ch-car-ctrl" data-r="fade" data-d="300">
                      <p className="ch-car-count"><span id="ch-car-i">01</span>{" "}/{" "}<span id="ch-car-n">05</span></p>
                      <button className="ch-oval" id="ch-car-prev" aria-label="Previous card">
                        <svg className="ch-ic">
                          <use href="#ch-i-left" />
                        </svg>
                      </button>
                      {" "}
                      <button className="ch-oval" id="ch-car-next" aria-label="Next card">
                        <svg className="ch-ic">
                          <use href="#ch-i-right" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="ch-car ch-no-overflow-check" data-r="left" data-d="150" data-dist="80">
                  <ul className="ch-car-track" id="ch-car-track">
                    <li className="ch-card">
                      <img src={img("doctor.webp")} alt="A grey-haired physician with a stethoscope smiles at his patient" style={{ objectPosition: "30% 30%" }} />
                      <div className="ch-card-cap">
                        <h3>Unhurried primary care</h3>
                        <p>Thirty-minute first visits and a doctor who remembers you next time.</p>
                      </div>
                    </li>
                    <li className="ch-card">
                      <img src={img("team.webp")} alt="Two Calder physicians laugh over a patient's notes in a bright corridor" style={{ objectPosition: "50% 30%" }} />
                      <div className="ch-card-cap">
                        <h3>Doctors who talk</h3>
                        <p>Your specialists share one chart and plan your care together.</p>
                      </div>
                    </li>
                    <li className="ch-card">
                      <img src={img("lab.webp")} alt="A gloved hand holds a flask of green liquid in the Calder lab" style={{ objectPosition: "30% 40%" }} />
                      <div className="ch-card-cap">
                        <h3>Lab down the hall</h3>
                        <p>Blood work, ECG, ultrasound and X-ray without a second trip.</p>
                      </div>
                    </li>
                    <li className="ch-card">
                      <img src={img("consult.webp")} alt="A doctor shows test results on a tablet to a smiling patient" style={{ objectPosition: "40% 40%" }} />
                      <div className="ch-card-cap">
                        <h3>Results you understand</h3>
                        <p>Every result arrives with a plain-English note from your doctor.</p>
                      </div>
                    </li>
                    <li className="ch-card">
                      <img src={img("calm.webp")} alt="A young man with headphones rests with his eyes closed in warm light" style={{ objectPosition: "70% 40%" }} />
                      <div className="ch-card-cap">
                        <h3>Mind and body</h3>
                        <p>Therapists and psychiatrists on the same floor as your physician.</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="ch-wrap">
                  <div className="ch-car-bar" aria-hidden="true">
                    <span id="ch-car-fill" />
                  </div>
                </div>
              </section>
              {/* SPECIALTIES ================================================================================================= */}
              <section className="ch-sec ch-spec-sec" id="ch-specialties" aria-labelledby="ch-spec-title" data-stop="0">
                <div className="ch-wrap">
                  <div className="ch-sec-head">
                    <h2 id="ch-spec-title" className="ch-h2" data-split="words" data-stagger="50">Expert care across every major specialty.</h2>
                    <div className="ch-sec-btns" data-r="fade" data-d="250">
                      <a className="ch-btn ch-btn-ink" href="#ch-book"><svg className="ch-ic"><use href="#ch-i-cal" /></svg>Book an appointment</a>
                      {" "}
                      <a className="ch-btn ch-btn-line" href="#ch-book"><svg className="ch-ic"><use href="#ch-i-search" /></svg>Find a doctor</a>
                    </div>
                  </div>
                  <ul className="ch-spec-grid">
                    <li data-r="up" data-d="0">
                      <button className="ch-spec" data-spec="Primary care">
                        <span className="ch-spec-ic ch-t-sage">
                          <svg>
                            <use href="#ch-s-primary" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Primary care</b>
                          <span>Physicals, prevention, the everyday.</span>
                        </span>
                        <span className="ch-spec-n">Today 11:20 AM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="70">
                      <button className="ch-spec" data-spec="Cardiology">
                        <span className="ch-spec-ic ch-t-peach">
                          <svg>
                            <use href="#ch-s-cardio" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Cardiology</b>
                          <span>Heart health, ECG and echo.</span>
                        </span>
                        <span className="ch-spec-n">Today 2:40 PM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="140">
                      <button className="ch-spec" data-spec="Dermatology">
                        <span className="ch-spec-ic ch-t-lilac">
                          <svg>
                            <use href="#ch-s-derm" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Dermatology</b>
                          <span>Skin checks, acne, eczema.</span>
                        </span>
                        <span className="ch-spec-n">Tomorrow 9:00 AM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="210">
                      <button className="ch-spec" data-spec="Women's health">
                        <span className="ch-spec-ic ch-t-peach">
                          <svg>
                            <use href="#ch-s-women" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Women's health</b>
                          <span>Gynecology, fertility, menopause.</span>
                        </span>
                        <span className="ch-spec-n">Today 4:15 PM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="60">
                      <button className="ch-spec" data-spec="Orthopedics">
                        <span className="ch-spec-ic ch-t-lilac">
                          <svg>
                            <use href="#ch-s-ortho" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Orthopedics</b>
                          <span>Joints, sports injuries, spine.</span>
                        </span>
                        <span className="ch-spec-n">Today 5:30 PM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="130">
                      <button className="ch-spec" data-spec="Mental health">
                        <span className="ch-spec-ic ch-t-sage">
                          <svg>
                            <use href="#ch-s-mind" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Mental health</b>
                          <span>Therapy and psychiatry.</span>
                        </span>
                        <span className="ch-spec-n">Tomorrow 10:30 AM</span>
                      </button>
                    </li>
                    <li data-r="up" data-d="200">
                      <a className="ch-spec" href="#ch-visit">
                        <span className="ch-spec-ic ch-t-sage">
                          <svg>
                            <use href="#ch-s-lab" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>On-site lab</b>
                          <span>Walk in, results by evening.</span>
                        </span>
                        <span className="ch-spec-n">Walk-in · 7 AM – 6 PM</span>
                      </a>
                    </li>
                    <li data-r="up" data-d="270">
                      <a className="ch-spec" href="#ch-visit">
                        <span className="ch-spec-ic ch-t-lilac">
                          <svg>
                            <use href="#ch-s-imaging" />
                          </svg>
                        </span>
                        <span className="ch-spec-t">
                          <b>Imaging</b>
                          <span>X-ray, ultrasound, MRI.</span>
                        </span>
                        <span className="ch-spec-n">Same-week MRI</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </section>
              {/* WIDGET ====================================================================================================== */}
              <section className="ch-book-sec" id="ch-book" aria-labelledby="ch-book-title" data-stop="0">
                <div className="ch-wrap ch-book-stick">
                  <div className="ch-sec-head">
                    <div>
                      <p className="ch-eyebrow" data-r="fade">Find a doctor &amp; book</p>
                      <h2 id="ch-book-title" className="ch-h2" data-split="words" data-stagger="50">Pick a doctor. Pick a time. Done.</h2>
                    </div>
                    <p className="ch-lede ch-lede-r" data-r="up" data-d="200">312 open appointments this week. Same-day slots open every morning at 7.</p>
                  </div>
                  <div className="ch-app" id="ch-app" data-r="up" data-d="100" data-dist="50">
                    <div className="ch-app-l">
                      <div className="ch-chips ch-no-overflow-check" role="group" aria-label="Filter by specialty" id="ch-chips" />
                      <label className="ch-search">
                        <svg className="ch-ic">
                          <use href="#ch-i-search" />
                        </svg>
                        {" "}
                        <span className="ch-sr">Search doctors by name, specialty or language</span>
                        {" "}
                        <input id="ch-q" type="search" placeholder="Search by name, specialty or language" autoComplete="off" />
                        {" "}
                        <span className="ch-search-n" id="ch-q-n">8 doctors</span>
                      </label>
                      <ul className="ch-docs" id="ch-docs" aria-label="Doctors" />
                    </div>
                    <div className="ch-app-r" id="ch-panel" aria-live="polite" />
                    <div className="ch-toast" id="ch-toast" role="status">
                      <span className="ch-toast-ic">
                        <svg className="ch-ic">
                          <use href="#ch-i-check" />
                        </svg>
                      </span>
                      <span id="ch-toast-t">Confirmed</span>
                    </div>
                    <div className="ch-cursor" id="ch-cursor" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 3.5 19 12l-6.2 1.5L9.6 20 5 3.5Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </section>
              {/* PINNED: FIRST VISIT ========================================================================================= */}
              <section className="ch-visit" id="ch-visit" data-progress="" aria-labelledby="ch-visit-title" data-stop="0">
                <div className="ch-visit-pin">
                  <div className="ch-wrap ch-visit-in">
                    <div className="ch-visit-l">
                      <p className="ch-eyebrow">Your first visit</p>
                      <h2 id="ch-visit-title" className="ch-h2">Four steps, one afternoon, no paperwork.</h2>
                      <div className="ch-steps-wrap">
                        <span className="ch-steps-rail" aria-hidden="true">
                          <span className="ch-steps-fill" />
                        </span>
                        <ol className="ch-steps" id="ch-steps">
                          <li className="ch-step ch-is-on">
                            <span className="ch-step-n">01</span>
                            <div>
                              <h3>Book in a minute</h3>
                              <p>Choose a doctor and a time online, any hour. Same-day slots open every morning at 7.</p>
                            </div>
                          </li>
                          <li className="ch-step">
                            <span className="ch-step-n">02</span>
                            <div>
                              <h3>Check in from your phone</h3>
                              <p>Insurance and forms are done before you arrive. Your room number comes by text.</p>
                            </div>
                          </li>
                          <li className="ch-step">
                            <span className="ch-step-n">03</span>
                            <div>
                              <h3>A visit that isn't rushed</h3>
                              <p>Thirty minutes with your doctor, and labs drawn down the hall, not across town.</p>
                            </div>
                          </li>
                          <li className="ch-step">
                            <span className="ch-step-n">04</span>
                            <div>
                              <h3>Results the same day</h3>
                              <p>Most results reach your phone by evening, with a note from your doctor.</p>
                            </div>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="ch-visit-r">
                      <div className="ch-blob ch-b1" />
                      <div className="ch-blob ch-b2" />
                      <div className="ch-phone" aria-label="The Calder app at each step of a first visit" role="img">
                        <div className="ch-phone-notch" />
                        <div className="ch-phone-bar">
                          <span>9:41</span>
                          <span className="ch-pb-r">
                            <i />
                            <i />
                            <i />
                          </span>
                        </div>
                        <div className="ch-screens" id="ch-screens">
                          {/* 1 booking */}
                          <div className="ch-scr ch-is-on">
                            <p className="ch-scr-k">Book a visit</p>
                            <h4 className="ch-scr-h">Cardiology</h4>
                            <div className="ch-scr-doc">
                              <span className="ch-av ch-av-peach">NO</span>
                              <div>
                                <b>Dr. Nadia Okafor</b>
                                <span>4.9 · English, Igbo</span>
                              </div>
                            </div>
                            <div className="ch-scr-week">
                              <span>Mon<b>24</b></span>
                              <span>Tue<b>25</b></span>
                              <span>Wed<b>26</b></span>
                              <span className="ch-on">Thu<b>27</b></span>
                              <span>Fri<b>28</b></span>
                            </div>
                            <div className="ch-scr-slots">
                              <span className="ch-off">11:00</span>
                              <span>1:15</span>
                              <span className="ch-on">2:40</span>
                              <span>4:05</span>
                              <span>5:30</span>
                              <span className="ch-off">6:10</span>
                            </div>
                            <div className="ch-scr-btn">Confirm 2:40 PM</div>
                          </div>
                          {/* 2 check-in */}
                          <div className="ch-scr">
                            <p className="ch-scr-k">Today · 2:25 PM</p>
                            <h4 className="ch-scr-h">You're checked in</h4>
                            <div className="ch-scr-qr" id="ch-qr" />
                            <div className="ch-scr-room">
                              <b>Room 4</b>
                              <span>Capitol Hill · Floor 3</span>
                            </div>
                            <ul className="ch-scr-list">
                              <li><svg className="ch-ic"><use href="#ch-i-check" /></svg>Insurance verified</li>
                              <li><svg className="ch-ic"><use href="#ch-i-check" /></svg>Forms complete</li>
                            </ul>
                          </div>
                          {/* 3 visit */}
                          <div className="ch-scr">
                            <p className="ch-scr-k">In your visit</p>
                            <h4 className="ch-scr-h">Dr. Okafor is with you</h4>
                            <div className="ch-scr-vitals">
                              <div>
                                <span>Blood pressure</span>
                                <b>118/76</b>
                              </div>
                              <div>
                                <span>Heart rate</span>
                                <b>64 bpm</b>
                              </div>
                            </div>
                            <div className="ch-scr-ecg">
                              <svg viewBox="0 0 220 60" preserveAspectRatio="none">
                                <path d="M0 32h30l6-10 6 20 8-38 8 46 6-18h34l6-10 6 20 8-38 8 46 6-18h34l6-10 6 20 8-38 8 46 6-18h12" />
                              </svg>
                            </div>
                            <p className="ch-scr-note">ECG and blood draw ordered · Lab, room 12, two doors down.</p>
                          </div>
                          {/* 4 results */}
                          <div className="ch-scr">
                            <p className="ch-scr-k">Results · 5:12 PM</p>
                            <h4 className="ch-scr-h">All clear, Jordan</h4>
                            <ul className="ch-scr-res">
                              <li>
                                <span>LDL cholesterol</span>
                                <b>92 mg/dL</b>
                                <i style={{ "--x": ".32" } as CSSProperties} />
                              </li>
                              <li>
                                <span>HbA1c</span>
                                <b>5.3 %</b>
                                <i style={{ "--x": ".4" } as CSSProperties} />
                              </li>
                              <li>
                                <span>Vitamin D</span>
                                <b>24 ng/mL</b>
                                <i className="ch-lo" style={{ "--x": ".16" } as CSSProperties} />
                              </li>
                            </ul>
                            <ul className="ch-scr-list ch-scr-list-plain">
                              <li><svg className="ch-ic"><use href="#ch-i-check" /></svg>Shared with your care team</li>
                            </ul>
                            <p className="ch-scr-note">"Heart looks great. Let's add a vitamin D supplement." · Dr. Okafor</p>
                            <div className="ch-scr-btn ch-scr-btn-s">Message Dr. Okafor</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* the tour also rests where the pin ends, on the fourth step */}
                <i className="ch-visit-end" data-stop="1" aria-hidden="true" />
              </section>
              {/* WELLBEING =================================================================================================== */}
              <section className="ch-well" id="ch-wellbeing" aria-labelledby="ch-well-title" data-stop="0">
                <div className="ch-imgframe ch-well-media">
                  <img src={img("calm.webp")} alt="A young man with headphones rests with his eyes closed in warm golden light" data-zoom="1.12" />
                </div>
                <div className="ch-wrap ch-well-in">
                  <div className="ch-well-copy">
                    <p className="ch-tag" data-r="fade"><svg className="ch-ic"><use href="#ch-s-mind" /></svg>Mental health &amp; wellbeing</p>
                    <h2 id="ch-well-title" className="ch-h2 ch-well-h" data-split="words" data-stagger="60">Your mind deserves an appointment too.</h2>
                    <p className="ch-well-p" data-r="up" data-d="300">Therapists and psychiatrists work on the same floor as your primary care doctor, so stress, sleep and anxiety are treated as health, not an afterthought. First sessions within the week.</p>
                    <div className="ch-hero-btns" data-r="up" data-d="420">
                      <a className="ch-btn ch-btn-cream" href="#ch-book">Book a first session</a>
                      {" "}
                      <a className="ch-btn ch-btn-ghost" href="tel:+12065550148">Talk to someone today</a>
                    </div>
                    <ul className="ch-well-badges">
                      <li data-r="up" data-d="200">
                        <svg className="ch-ic">
                          <use href="#ch-i-shield" />
                        </svg>
                        <div>
                          <b>Confidential</b>
                          <span>Private, judgment-free.</span>
                        </div>
                      </li>
                      <li data-r="up" data-d="300">
                        <svg className="ch-ic">
                          <use href="#ch-i-person" />
                        </svg>
                        <div>
                          <b>Personal</b>
                          <span>A plan built around you.</span>
                        </div>
                      </li>
                      <li data-r="up" data-d="400">
                        <svg className="ch-ic">
                          <use href="#ch-i-video" />
                        </svg>
                        <div>
                          <b>Flexible</b>
                          <span>Online or in person.</span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="ch-feel" data-r="blur" data-d="350">
                    <p className="ch-feel-q" id="ch-feel-q">How are you feeling today?</p>
                    <div className="ch-feel-chips" role="group" aria-labelledby="ch-feel-q" id="ch-feel-chips">
                      <button aria-pressed="false" data-a="Lovely. A check-in every few months keeps it that way.">Calm</button>
                      {" "}
                      <button aria-pressed="false" data-a="You're not alone. A therapist can see you this Thursday.">Overwhelmed</button>
                      {" "}
                      <button aria-pressed="false" data-a="Let's talk it through. Same-week sessions are open.">Stressed</button>
                      {" "}
                      <button aria-pressed="false" data-a="Hold on to that. We're here when you want to build on it.">Hopeful</button>
                      {" "}
                      <button aria-pressed="false" data-a="Sleep is health. Ask about our sleep and energy visit.">Tired</button>
                      {" "}
                      <button aria-pressed="false" data-a="Anxiety is treatable. Book a 20-minute intro call, free.">Anxious</button>
                    </div>
                    <p className="ch-feel-a" id="ch-feel-a">"Every feeling is valid. Your care starts wherever you are."</p>
                  </div>
                </div>
              </section>
              {/* ARC + STATS ================================================================================================= */}
              <section className="ch-arc-sec" data-progress="" aria-labelledby="ch-arc-title" data-stop="0">
                <div className="ch-arc-stage ch-no-overflow-check" aria-hidden="true">
                  <svg className="ch-ticks" id="ch-ticks" viewBox="-500 -500 1000 520" preserveAspectRatio="xMidYMax meet" />
                  <div className="ch-arc-cards">
                    <span className="ch-ac" style={{ "--i": "-2" } as CSSProperties}>
                      <img src={img("team.webp")} alt="" style={{ objectPosition: "50% 30%" }} />
                    </span>
                    {" "}
                    <span className="ch-ac" style={{ "--i": "-1" } as CSSProperties}>
                      <img src={img("doctor.webp")} alt="" style={{ objectPosition: "30% 25%" }} />
                    </span>
                    {" "}
                    <span className="ch-ac" style={{ "--i": "0" } as CSSProperties}>
                      <img src={img("consult.webp")} alt="" style={{ objectPosition: "30% 30%" }} />
                    </span>
                    {" "}
                    <span className="ch-ac" style={{ "--i": "1" } as CSSProperties}>
                      <img src={img("lab.webp")} alt="" style={{ objectPosition: "30% 40%" }} />
                    </span>
                    {" "}
                    <span className="ch-ac" style={{ "--i": "2" } as CSSProperties}>
                      <img src={img("calm.webp")} alt="" style={{ objectPosition: "72% 40%" }} />
                    </span>
                  </div>
                </div>
                <div className="ch-arc-copy">
                  <p className="ch-tag ch-tag-line" data-r="fade">About Calder</p>
                  <h2 id="ch-arc-title" className="ch-h2" data-split="words" data-stagger="55">Helping Seattle feel better, one unhurried visit at a time.</h2>
                  <p className="ch-lede" data-r="up" data-d="250">Founded in 2012 by three physicians tired of eight-minute appointments. Still running on one idea: listen first.</p>
                </div>
                <dl className="ch-stats ch-wrap">
                  <div data-r="up" data-d="0">
                    <dt>
                      <span data-count="14">14</span>
                    </dt>
                    <dd>Years caring for Seattle</dd>
                  </div>
                  <div data-r="up" data-d="100">
                    <dt>
                      <span data-count="3">3</span>
                    </dt>
                    <dd>Neighborhood clinics</dd>
                  </div>
                  <div data-r="up" data-d="200">
                    <dt>
                      <span data-count="98" data-suffix="%">98%</span>
                    </dt>
                    <dd>Would recommend us</dd>
                  </div>
                  <div data-r="up" data-d="300">
                    <dt>
                      <span data-count="18" data-prefix="<" data-suffix=" min">{"<"}18 min</span>
                    </dt>
                    <dd>Average time in the waiting room</dd>
                  </div>
                </dl>
              </section>
              {/* INSURANCE =================================================================================================== */}
              <section className="ch-ins" aria-label="Insurance plans we accept" data-stop="0">
                <p className="ch-ins-k">In network with</p>
                <div className="ch-ins-view ch-no-overflow-check">
                  <ul className="ch-ins-row" data-marquee="46">
                    <li>Evergreen Mutual</li>
                    <li>Cascadia Health Plan</li>
                    <li>Puget Sound Care</li>
                    <li>Northstar Benefits</li>
                    <li>Rainier Choice PPO</li>
                    <li>Harborline Health</li>
                    <li>Olympic Shield</li>
                    <li>Summit Family HMO</li>
                    <li>Columbia Care Alliance</li>
                    <li>Pacific Crest Medicare</li>
                  </ul>
                </div>
              </section>
              {/* TESTIMONIALS ================================================================================================ */}
              <section className="ch-sec ch-quotes-sec" aria-labelledby="ch-quotes-title" data-stop="0">
                <div className="ch-wrap">
                  <div className="ch-sec-head">
                    <h2 id="ch-quotes-title" className="ch-h2" data-split="words" data-stagger="55">What patients tell their friends.</h2>
                    <p className="ch-rating" data-r="fade" data-d="200"><span className="ch-stars"><svg><use href="#ch-i-star" /></svg><svg><use href="#ch-i-star" /></svg><svg><use href="#ch-i-star" /></svg><svg><use href="#ch-i-star" /></svg><svg><use href="#ch-i-star" /></svg></span><b>4.9</b>{" "}from 3,812 verified reviews</p>
                  </div>
                  <ul className="ch-quotes">
                    <li className="ch-q ch-t-lilac" data-r="up" data-d="0">
                      <blockquote>"I had chest tightness on a Tuesday morning. By 3 PM I'd seen a cardiologist, had an ECG and bloods, and was told I was fine. One building."</blockquote>
                      <p className="ch-q-who">
                        <span className="ch-av">MT</span>
                        <span><b>Marcus T.</b>Capitol Hill · Cardiology</span>
                      </p>
                    </li>
                    <li className="ch-q ch-t-sage" data-r="up" data-d="120">
                      <blockquote>"My GP walked me down the hall to meet the therapist herself. It's the first time getting help didn't feel like paperwork."</blockquote>
                      <p className="ch-q-who">
                        <span className="ch-av">AR</span>
                        <span><b>Aisha R.</b>Ballard · Mental health</span>
                      </p>
                    </li>
                    <li className="ch-q ch-t-peach" data-r="up" data-d="240">
                      <blockquote>"Booked at 11 PM on my phone, seen at 9 the next morning, results with a note from the doctor before dinner. Unreal."</blockquote>
                      <p className="ch-q-who">
                        <span className="ch-av">DK</span>
                        <span><b>Daniel K.</b>South Lake Union · Primary care</span>
                      </p>
                    </li>
                  </ul>
                </div>
              </section>
              {/* LOCATIONS =================================================================================================== */}
              <section className="ch-sec ch-loc-sec" id="ch-locations" aria-labelledby="ch-loc-title" data-stop="0">
                <div className="ch-wrap ch-loc-in">
                  <div className="ch-loc-l">
                    <p className="ch-eyebrow" data-r="fade">Locations &amp; hours</p>
                    <h2 id="ch-loc-title" className="ch-h2" data-split="words" data-stagger="55">Three clinics. Seven days a week.</h2>
                    <dl className="ch-hours" data-r="up" data-d="200">
                      <div>
                        <dt>Monday – Friday</dt>
                        <dd>7:00 AM – 8:00 PM</dd>
                      </div>
                      <div>
                        <dt>Saturday – Sunday</dt>
                        <dd>8:00 AM – 5:00 PM</dd>
                      </div>
                      <div>
                        <dt>Video visits</dt>
                        <dd>6:00 AM – 11:00 PM daily</dd>
                      </div>
                      <div>
                        <dt>Nurse line</dt>
                        <dd><a href="tel:+12065550148">(206) 555-0148</a>{" "}· 24/7</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="ch-loc-r" data-r="up" data-d="150">
                    <div className="ch-map ch-no-overflow-check">
                      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                        <path className="ch-water" d="M0 0h120c-10 40 20 70 0 110s-40 60-20 110 10 60 0 80H0Z" />
                        <path className="ch-water" d="M330 0h70c-14 30 8 60-4 90s-22 40-14 80c6 40 30 60 20 130h-70c10-60-10-90-14-130s16-70 12-100-6-50 0-70Z" />
                        <path className="ch-water" d="M150 92c40-6 90 6 140-4 20-4 30 6 40 14-40 14-90 4-130 12s-40 4-50-22Z" />
                        <g className="ch-streets">
                          <path d="M120 40h480M110 150h490M120 240h480M180 0v300M260 0v300M440 0v300M520 0v300" />
                        </g>
                      </svg>
                      {" "}
                      <button className="ch-pin" style={{ "--x": "36%", "--y": "30%" } as CSSProperties} data-loc="1" aria-label="Ballard">
                        <span>Ballard</span>
                      </button>
                      {" "}
                      <button className="ch-pin" style={{ "--x": "52%", "--y": "62%" } as CSSProperties} data-loc="2" aria-label="South Lake Union">
                        <span>South Lake Union</span>
                      </button>
                      {" "}
                      <button className="ch-pin ch-is-on" style={{ "--x": "78%", "--y": "70%" } as CSSProperties} data-loc="0" aria-label="Capitol Hill">
                        <span>Capitol Hill</span>
                      </button>
                    </div>
                    <ul className="ch-locs" id="ch-locs">
                      <li>
                        <button className="ch-loc ch-is-on" data-loc="0">
                          <span className="ch-loc-n">Capitol Hill{" "}<em>Flagship · lab &amp; imaging</em></span>
                          <span className="ch-loc-a">1420 E Pine St, Suite 300</span>
                          <span className="ch-loc-s"><span className="ch-live" />Open now</span>
                        </button>
                      </li>
                      <li>
                        <button className="ch-loc" data-loc="1">
                          <span className="ch-loc-n">Ballard{" "}<em>Primary care · women's health</em></span>
                          <span className="ch-loc-a">5320 Leary Ave NW</span>
                          <span className="ch-loc-s"><span className="ch-live" />Open now</span>
                        </button>
                      </li>
                      <li>
                        <button className="ch-loc" data-loc="2">
                          <span className="ch-loc-n">South Lake Union{" "}<em>Primary care · ortho · lab</em></span>
                          <span className="ch-loc-a">410 Terry Ave N, Floor 2</span>
                          <span className="ch-loc-s"><span className="ch-live" />Open now</span>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </main>
            {/* FOOTER ====================================================================================================== */}
            <footer className="ch-foot" aria-labelledby="ch-foot-title" data-stop="0">
              <div className="ch-wrap">
                <div className="ch-foot-top">
                  <h2 id="ch-foot-title" className="ch-foot-h" data-split="words" data-stagger="60">Same-day care starts at{" "}<span className="ch-nw">7 AM.</span></h2>
                  <div className="ch-hero-btns" data-r="up" data-d="250">
                    <a className="ch-btn ch-btn-white" href="#ch-book"><svg className="ch-ic"><use href="#ch-i-cal" /></svg>Book an appointment</a>
                    {" "}
                    <a className="ch-btn ch-btn-ghost" href="tel:+12065550148"><svg className="ch-ic"><use href="#ch-i-phone" /></svg>(206) 555-0148</a>
                  </div>
                </div>
                <div className="ch-foot-mid">
                  <div className="ch-foot-brand">
                    <a className="ch-logo ch-logo-light" href="#ch-top" aria-label="Calder Health home">
                      <svg className="ch-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
                        <path d="M16 3a6.5 6.5 0 0 1 6.5 6.5V13H26a6.5 6.5 0 0 1 0 13h-3.5A6.5 6.5 0 0 1 16 32a6.5 6.5 0 0 1-6.5-6.5V19H6A6.5 6.5 0 0 1 6 6h3.5A6.5 6.5 0 0 1 16 3Z" transform="scale(.94) translate(1 -1.2)" />
                      </svg>
                      <span>Calder<b>Health</b></span>
                    </a>
                    <p>40+ physicians, one chart, one roof.</p>
                  </div>
                  <nav aria-label="Footer">
                    <ul className="ch-foot-links">
                      <li>
                        <a href="#ch-specialties">Specialties</a>
                      </li>
                      <li>
                        <a href="#ch-book">Book online</a>
                      </li>
                      <li>
                        <a href="#ch-visit">Your first visit</a>
                      </li>
                      <li>
                        <a href="#ch-wellbeing">Mental health</a>
                      </li>
                      <li>
                        <a href="#ch-locations">Locations</a>
                      </li>
                      <li>
                        <a href="#ch-top">Patient portal</a>
                      </li>
                    </ul>
                  </nav>
                  <address>1420 E Pine St, Suite 300<br />Seattle, WA 98122<br /><a href="mailto:hello@calderhealth.com">hello@calderhealth.com</a></address>
                </div>
                <div className="ch-foot-bot">
                  <p>© 2026 Calder Health, PLLC · Seattle, Washington</p>
                  <p>In an emergency, call 911.</p>
                </div>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,300..800;1,300..800&family=Geist+Mono:wght@400..600&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.ch-root *, .ch-root *::before, .ch-root *::after { box-sizing: border-box; }
.ch-root > .ch-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.ch-root .ch-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.ch-root img, .ch-root video, .ch-root svg { display: block; max-width: 100%; }
.ch-root img { object-fit: cover; }
.ch-root button, .ch-root input, .ch-root select, .ch-root textarea { font: inherit; color: inherit; }
.ch-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.ch-root a { color: inherit; text-decoration: none; }
.ch-root h1, .ch-root h2, .ch-root h3, .ch-root h4, .ch-root p, .ch-root figure, .ch-root ul, .ch-root ol { margin: 0; padding: 0; }
.ch-root ul, .ch-root ol { list-style: none; }
.ch-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.ch-root .ch-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ch-root .ch-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.ch-root .ch-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.ch-root .ch-imgframe { position: relative; overflow: hidden; }
.ch-root .ch-imgframe > img { width: 100%; height: 100%; }
.ch-root .ch-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .ch-root [data-marquee] { transform: none !important; }
  /* a finished, still page: every entrance lands on its last frame, nothing loops */
  .ch-root *, .ch-root *::before, .ch-root *::after { animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
  .ch-root .ch-scr-ecg path { animation: none !important; stroke-dashoffset: 0; }
}

/* Calder Health: multi-specialty clinic, Seattle */
.ch-root > .ch-frame {
  --white: #ffffff;
  --mist: #f4f5f7;
  --ink: #0e1116;
  --slate: #5b6472;
  --line: #e4e7ec;
  --lilac: #ddd3ea;
  --sage: #d3e4dd;
  --peach: #f5dfcf;
  --teal: #0f5f5c;
  --teal-soft: color-mix(in srgb, var(--teal) 11%, #fff);
  --amber: #c8743a;
  --cream: #fff4e8;
  --gut: clamp(16px, 3.9cqi, 56px);
  --max: 1328px;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --sans: "Figtree", system-ui, sans-serif;
  --mono: "Geist Mono", ui-monospace, monospace;
}
.ch-root > .ch-frame { background: var(--white); }
/* the nav sits above the scroller, outside the old body: it takes the body's type itself */
.ch-root .ch-ov { font-family: var(--sans); color: var(--ink); font-size: 17px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
.ch-root .ch-scroll { font-family: var(--sans); color: var(--ink); font-size: 17px; line-height: 1.5; background: var(--white); }
.ch-root .ch-wrap { width: 100%; max-width: calc(var(--max) + 2 * var(--gut)); margin: 0 auto; padding: 0 var(--gut); }
.ch-root .ch-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.ch-root .ch-skip { position: absolute; left: 16px; top: -60px; z-index: 100; background: var(--ink); color: #fff; padding: 10px 16px; border-radius: 999px; }
.ch-root .ch-skip:focus { top: 12px; }
.ch-root .ch-ic { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.ch-root :focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; }

.ch-root .ch-eyebrow { font-family: var(--mono); font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--slate); margin-bottom: 18px; }
.ch-root .ch-h2 { font-size: clamp(34px, 4.1cqi, 60px); line-height: 1.02; letter-spacing: -0.035em; font-weight: 500; text-wrap: balance; }
.ch-root .ch-lede { font-size: clamp(17px, 1.25cqi, 19px); color: var(--slate); max-width: 560px; margin-top: 20px; text-wrap: pretty; }
.ch-root .ch-sec { padding: clamp(56px, 5.6cqi, 80px) 0; }
.ch-root .ch-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; margin-bottom: clamp(32px, 3.6cqi, 52px); }
.ch-root .ch-sec-head .ch-h2 { max-width: 760px; }
.ch-root .ch-sec-btns { display: flex; gap: 10px; flex-wrap: wrap; flex: none; }

/* buttons */
.ch-root .ch-btn { display: inline-flex; align-items: center; gap: 10px; height: 54px; padding: 0 26px; border-radius: 999px; font-size: 16px; font-weight: 600; letter-spacing: -0.005em; white-space: nowrap; transition: transform .35s var(--ease), background-color .3s, box-shadow .35s var(--ease), color .3s; }
.ch-root .ch-btn:hover { transform: translateY(-2px); }
.ch-root .ch-btn-sm { height: 42px; padding: 0 20px; font-size: 15px; }
.ch-root .ch-btn-ink { background: var(--ink); color: #fff; box-shadow: 0 10px 24px -12px rgba(14, 17, 22, .6); }
.ch-root .ch-btn-ink:hover { background: #222831; }
.ch-root .ch-btn-white { background: #fff; color: var(--ink); box-shadow: 0 10px 30px -14px rgba(14, 17, 22, .35); }
.ch-root .ch-btn-line { border: 1.5px solid var(--ink); color: var(--ink); }
.ch-root .ch-btn-line:hover { background: var(--ink); color: #fff; }
.ch-root .ch-btn-cream { background: var(--cream); color: #3a1c08; }
.ch-root .ch-btn-ghost { border: 1.5px solid rgba(255, 244, 232, .55); color: var(--cream); }
.ch-root .ch-btn-ghost:hover { background: rgba(255, 244, 232, .12); }

.ch-root .ch-live { width: 8px; height: 8px; border-radius: 50%; background: #1f9d6b; display: inline-block; position: relative; flex: none; }
.ch-root .ch-live::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid #1f9d6b; animation: ch-ping 2s var(--ease) infinite; }
@keyframes ch-ping { from { transform: scale(.5); opacity: 1; } to { transform: scale(1.8); opacity: 0; } }

/* NAV ======================================================================================================== */
.ch-root .ch-nav { position: absolute; top: 0; left: 0; right: 0; z-index: 50; padding: 14px var(--gut); transition: padding .5s var(--ease); animation: ch-navIn 1.1s .5s var(--ease) both; }
@keyframes ch-navIn { from { transform: translateY(-110%); opacity: 0; } }
.ch-root .ch-nav-in { max-width: var(--max); margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 62px; padding: 0 10px 0 22px; border-radius: 999px; background: rgba(255, 255, 255, .42); border: 1px solid rgba(255, 255, 255, .7); backdrop-filter: blur(18px) saturate(1.3); -webkit-backdrop-filter: blur(18px) saturate(1.3); transition: background-color .5s, box-shadow .5s; }
.ch-root .ch-nav.ch-is-scrolled { padding-top: 10px; }
.ch-root .ch-nav.ch-is-scrolled .ch-nav-in { background: rgba(255, 255, 255, .86); box-shadow: 0 12px 40px -18px rgba(14, 17, 22, .28); border-color: var(--line); }
.ch-root .ch-logo { display: inline-flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 700; letter-spacing: -0.03em; }
.ch-root .ch-logo b { font-weight: 400; margin-left: 4px; }
.ch-root .ch-logo-mark { width: 26px; height: 26px; flex: none; fill: var(--teal); }
.ch-root .ch-nav-links { display: flex; gap: 30px; font-size: 15.5px; font-weight: 500; }
.ch-root .ch-nav-links a { opacity: .8; transition: opacity .2s; }
.ch-root .ch-nav-links a:hover { opacity: 1; }
.ch-root .ch-nav-cta { display: flex; align-items: center; gap: 18px; }
.ch-root .ch-nav-phone { font-size: 15px; font-weight: 600; }

/* HERO ======================================================================================================= */
.ch-root .ch-hero { position: relative; height: calc(var(--design-h, 100svh) * 1); min-height: 720px; max-height: 1000px; overflow: hidden; background: #e9e3ea; }
.ch-root .ch-hero-media { position: absolute; inset: 0; }
.ch-root .ch-hero-shift { position: absolute; inset: 0; }
.ch-root .ch-hero-img { width: 100%; height: 100%; object-fit: cover; object-position: 62% 30%; animation: ch-settle 2s var(--ease) both; transform-origin: 62% 40%; }
@keyframes ch-settle { from { transform: scale(1.16); filter: blur(10px); } to { transform: scale(1); filter: blur(0); } }
.ch-root .ch-hero-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(240, 236, 242, .55) 0%, rgba(240, 236, 242, .15) 34%, rgba(240, 236, 242, 0) 50%), linear-gradient(0deg, rgba(233, 228, 236, .55) 0%, rgba(233, 228, 236, 0) 22%); pointer-events: none; }
.ch-root .ch-hero-in { position: relative; z-index: 2; height: 100%; max-width: calc(var(--max) + 2 * var(--gut)); margin: 0 auto; padding: 0 var(--gut); }
.ch-root .ch-hero-copy { position: absolute; left: var(--gut); top: clamp(118px, calc(var(--design-h, 100svh) * 0.155), 160px); }
.ch-root .ch-hero-top { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; }
.ch-root .ch-hero-top .ch-eyebrow { margin: 0; color: #3b4250; }
.ch-root .ch-hero-title { font-size: clamp(48px, 7.7cqi, 114px); line-height: .86; letter-spacing: -0.05em; font-weight: 500; text-transform: uppercase; margin-bottom: clamp(28px, 3.4cqi, 44px); }
.ch-root .ch-hl { display: block; white-space: nowrap; }
.ch-root .ch-pill-img { display: inline-block; width: 1.62em; height: .74em; border-radius: 999px; overflow: hidden; vertical-align: .02em; margin-right: .03em; box-shadow: 0 10px 30px -12px rgba(14, 17, 22, .4); }
.ch-root .ch-pill-img img { width: 100%; height: 100%; object-position: 22% 30%; transform: scale(2.1); transform-origin: 4% 30%; }
.ch-root .ch-hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
.ch-root .ch-hero-stats { position: absolute; right: var(--gut); top: clamp(132px, calc(var(--design-h, 100svh) * 0.17), 176px); display: grid; gap: clamp(18px, calc(var(--design-h, 100svh) * 0.026), 30px); text-align: right; margin: 0; }
.ch-root .ch-hero-stats div { display: flex; flex-direction: column; align-items: flex-end; }
.ch-root .ch-hero-stats dt { font-size: clamp(34px, 3.4cqi, 50px); font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.ch-root .ch-hero-stats dd { margin: 6px 0 0; font-size: 15px; color: #2a303a; font-weight: 500; }
.ch-root .ch-hero-foot { position: absolute; left: var(--gut); right: var(--gut); bottom: clamp(28px, calc(var(--design-h, 100svh) * 0.045), 48px); display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; pointer-events: none; }
.ch-root .ch-hero-foot > * { pointer-events: auto; }
.ch-root .ch-hero-foot p:first-child { max-width: 440px; font-size: 17px; line-height: 1.5; color: #1d222b; }
.ch-root .ch-open-now { display: inline-flex; align-items: center; gap: 10px; padding: 8px 15px 8px 14px; border-radius: 999px; background: rgba(255, 255, 255, .62); border: 1px solid rgba(255, 255, 255, .8); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 15px; font-weight: 600; }

/* callouts (dot + drawn leader line + glass label) */
.ch-root .ch-callouts { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.ch-root .ch-callout { position: absolute; left: 0; top: 0; transform: translate(var(--x, 0px), var(--y, 0px)); }
.ch-root .ch-c-dot { position: absolute; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgba(255, 255, 255, .45), 0 0 22px 6px rgba(255, 255, 255, .85); animation: ch-dotIn .7s var(--ease) both; animation-delay: var(--d, 1.5s); }
.ch-root .ch-c-dot::after { content: ""; position: absolute; inset: -10px; border-radius: 50%; border: 1.5px solid rgba(255, 255, 255, .95); animation: ch-ring 2.4s var(--ease) infinite; animation-delay: var(--d, 1.5s); }
@keyframes ch-dotIn { from { transform: scale(0); opacity: 0; } }
@keyframes ch-ring { 0% { transform: scale(.4); opacity: 0; } 20% { opacity: 1; } 100% { transform: scale(1.9); opacity: 0; } }
.ch-root .ch-c-line { position: absolute; left: 0; top: 0; width: 1px; height: 1px; max-width: none; overflow: visible; }
.ch-root .ch-c-line polyline { fill: none; stroke: #fff; stroke-width: 1.6; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ch-draw .9s var(--ease) forwards; animation-delay: calc(var(--d, 1.5s) + .25s); filter: drop-shadow(0 0 1.5px rgba(14, 17, 22, .55)); }
@keyframes ch-draw { to { stroke-dashoffset: 0; } }
.ch-root .ch-c-label { position: absolute; left: var(--lx, 0px); top: var(--ly, 0px); transform: translate(0, -50%); display: flex; flex-direction: column; gap: 3px; padding: 11px 16px 12px; border-radius: 16px; background: rgba(255, 255, 255, .66); border: 1px solid rgba(255, 255, 255, .85); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 12px 30px -16px rgba(14, 17, 22, .35); font-size: 17px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; animation: ch-labelIn .9s var(--ease) both; animation-delay: calc(var(--d, 1.5s) + .7s); }
.ch-root .ch-callout[data-side="left"] .ch-c-label { transform: translate(-100%, -50%); }
.ch-root .ch-callout[data-side="up"] .ch-c-label { transform: translate(-50%, -100%); }
.ch-root .ch-callout[data-side="down"] .ch-c-label { transform: translate(-50%, 0); }
.ch-root .ch-c-k { font-family: var(--mono); font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--teal); font-weight: 500; }
@keyframes ch-labelIn { from { opacity: 0; filter: blur(8px); margin-top: 12px; } }

/* CAROUSEL =================================================================================================== */
.ch-root .ch-cards-sec { padding-bottom: clamp(40px, 4cqi, 56px); }
.ch-root .ch-car-ctrl { display: flex; align-items: center; gap: 10px; flex: none; }
.ch-root .ch-car-count { font-family: var(--mono); font-size: 14px; color: var(--slate); margin-right: 14px; letter-spacing: .04em; }
.ch-root .ch-car-count span:first-child { color: var(--ink); }
.ch-root .ch-oval { width: 60px; height: 80px; border-radius: 999px; border: 1.5px solid var(--line); display: grid; place-items: center; transition: background-color .3s, border-color .3s, color .3s; }
.ch-root .ch-oval:hover { background: var(--ink); color: #fff; border-color: var(--ink); }
.ch-root .ch-car { overflow: hidden; padding-left: max(var(--gut), calc((100cqi - var(--max)) / 2)); }
.ch-root .ch-car-track { display: flex; gap: 16px; width: max-content; will-change: transform; }
.ch-root .ch-card { position: relative; width: clamp(260px, 23.6cqi, 336px); aspect-ratio: 336 / 360; border-radius: 22px; overflow: hidden; flex: none; background: var(--mist); }
.ch-root .ch-card img { position: absolute; inset: 0; width: 100%; height: 100%; transition: transform 1.2s var(--ease); }
.ch-root .ch-card:hover img { transform: scale(1.04); }
.ch-root .ch-card-cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 70px 22px 22px; color: #fff; }
.ch-root .ch-card-cap::before { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(15, 66, 74, .92) 0%, rgba(32, 84, 110, .62) 48%, rgba(60, 100, 130, 0) 100%); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); -webkit-mask-image: linear-gradient(0deg, #000 55%, transparent); mask-image: linear-gradient(0deg, #000 55%, transparent); }
.ch-root .ch-card-cap > * { position: relative; }
.ch-root .ch-card-cap h3 { font-size: 21px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 4px; }
.ch-root .ch-card-cap p { font-size: 16px; line-height: 1.4; opacity: .92; }
.ch-root .ch-car-bar { margin-top: 28px; height: 2px; background: var(--line); border-radius: 2px; overflow: hidden; }
.ch-root .ch-car-bar span { display: block; height: 100%; width: 100%; background: var(--teal); transform: scaleX(0); transform-origin: 0 50%; }

/* SPECIALTIES ================================================================================================ */
.ch-root .ch-spec-sec { padding-top: clamp(40px, 4cqi, 56px); }
.ch-root .ch-spec-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.ch-root .ch-spec { width: 100%; height: 100%; text-align: left; display: grid; grid-template-columns: 54px 1fr; align-items: start; gap: 8px 16px; padding: 18px 20px; border-radius: 22px; background: var(--mist); border: 1px solid transparent; transition: background-color .35s, border-color .35s, transform .45s var(--ease), box-shadow .45s var(--ease); }
.ch-root .ch-spec:hover { background: #fff; border-color: var(--line); transform: translateY(-4px); box-shadow: 0 20px 40px -26px rgba(14, 17, 22, .35); }
.ch-root .ch-spec-ic { width: 54px; height: 54px; border-radius: 16px; display: grid; place-items: center; grid-row: span 2; }
.ch-root .ch-spec-ic svg { width: 30px; height: 30px; fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.ch-root .ch-t-sage { background: var(--sage); } .ch-root .ch-t-peach { background: var(--peach); } .ch-root .ch-t-lilac { background: var(--lilac); }
.ch-root .ch-spec-t { display: flex; flex-direction: column; gap: 4px; }
.ch-root .ch-spec-t b { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
.ch-root .ch-spec-t span { font-size: 16px; color: var(--slate); }
.ch-root .ch-spec-n { grid-column: 2; justify-self: start; white-space: nowrap; display: inline-flex; align-items: center; gap: 7px; font-family: var(--mono); font-size: 12.5px; letter-spacing: .03em; color: var(--teal); background: #fff; padding: 6px 11px; border-radius: 999px; }
.ch-root .ch-spec-n::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #1f9d6b; }
.ch-root .ch-spec:hover .ch-spec-n { background: var(--teal-soft); }

/* WIDGET ===================================================================================================== */
.ch-root .ch-book-sec { background: var(--mist); height: calc(calc(var(--design-h, 100svh) * 1) + 170px); min-height: 980px; }
.ch-root .ch-book-stick { position: sticky; top: max(70px, calc(calc(var(--design-h, 100svh) * 1) - 800px)); padding-top: 28px; }
.ch-root .ch-book-stick .ch-sec-head { margin-bottom: 24px; align-items: flex-end; }
.ch-root .ch-book-stick .ch-h2 { max-width: none; }
.ch-root .ch-book-stick .ch-eyebrow { margin-bottom: 12px; }
.ch-root .ch-lede-r { margin: 0; max-width: 380px; text-align: right; }
.ch-root .ch-app { position: relative; display: grid; grid-template-columns: 1.78fr 1fr; gap: 22px; padding: 22px; border-radius: 32px; background: #fff; border: 1px solid var(--line); box-shadow: 0 40px 80px -50px rgba(14, 17, 22, .35); }
.ch-root .ch-app-l { display: flex; flex-direction: column; gap: 16px; min-width: 0; padding: 6px 4px 4px 6px; }
.ch-root .ch-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.ch-root .ch-chip { height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 14.5px; white-space: nowrap; font-weight: 500; background: #fff; transition: background-color .3s, color .3s, border-color .3s, transform .2s; }
.ch-root .ch-chip:hover { border-color: var(--ink); }
.ch-root .ch-chip[aria-pressed="true"] { background: var(--ink); color: #fff; border-color: var(--ink); }
.ch-root .ch-chip.ch-is-press, .ch-root .ch-doc.ch-is-press, .ch-root .ch-seg button.ch-is-press, .ch-root .ch-slot.ch-is-press, .ch-root .ch-bk.ch-is-press { transform: scale(.95); }
.ch-root .ch-search { position: relative; display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 18px; border-radius: 999px; background: var(--mist); border: 1px solid var(--line); transition: border-color .3s, background-color .3s; }
.ch-root .ch-search:focus-within, .ch-root .ch-search.ch-is-typing { border-color: var(--teal); background: #fff; }
.ch-root .ch-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; font-size: 17px; height: 100%; }
.ch-root .ch-search input::placeholder { color: #7b8492; }
.ch-root .ch-search input::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; }
.ch-root .ch-search-n { font-family: var(--mono); font-size: 12.5px; color: var(--slate); white-space: nowrap; }
.ch-root .ch-docs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-content: start; height: 334px; overflow: hidden; }
.ch-root .ch-doc { width: 100%; display: grid; grid-template-columns: 46px 1fr auto; gap: 2px 12px; align-items: center; text-align: left; padding: 13px 14px; border-radius: 18px; border: 1px solid var(--line); background: #fff; transition: border-color .3s, background-color .3s, box-shadow .3s, transform .2s; animation: ch-docIn .5s var(--ease) both; }
@keyframes ch-docIn { from { opacity: 0; transform: translateY(10px); } }
.ch-root .ch-doc:hover { border-color: #c9ced6; }
.ch-root .ch-doc[aria-pressed="true"] { border-color: var(--teal); background: var(--teal-soft); box-shadow: inset 0 0 0 1px var(--teal); }
.ch-root .ch-av { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; font-weight: 600; font-size: 16px; letter-spacing: .01em; color: var(--ink); background: var(--lilac); grid-row: span 2; }
.ch-root .ch-av-sage { background: var(--sage); } .ch-root .ch-av-peach { background: var(--peach); } .ch-root .ch-av-lilac { background: var(--lilac); } .ch-root .ch-av-mist { background: #e6e9ee; }
.ch-root .ch-doc-n { font-size: 16.5px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.2; }
.ch-root .ch-doc-m { font-size: 14px; color: var(--slate); line-height: 1.35; }
.ch-root .ch-doc-m b { color: var(--ink); font-weight: 600; }
.ch-root .ch-doc-next { grid-column: 3; grid-row: 1; }
.ch-root .ch-doc-m { grid-column: 2 / 4; }
.ch-root .ch-doc-next { justify-self: end; font-family: var(--mono); font-size: 12px; color: var(--teal); background: var(--teal-soft); padding: 4px 9px; border-radius: 999px; white-space: nowrap; }
.ch-root .ch-doc[aria-pressed="true"] .ch-doc-next { background: #fff; }
.ch-root .ch-docs-empty { grid-column: 1 / -1; padding: 40px 10px; text-align: center; color: var(--slate); }
.ch-root .ch-app-r { border-radius: 24px; background: var(--mist); padding: 20px 22px; display: flex; flex-direction: column; min-height: 100%; position: relative; overflow: hidden; }
.ch-root .ch-pane { display: flex; flex-direction: column; gap: 14px; height: 100%; }
.ch-root .ch-pane-in { animation: ch-paneIn .6s var(--ease) both; }
@keyframes ch-paneIn { from { opacity: 0; transform: translateY(14px); } }
.ch-root .ch-empty { margin: auto; text-align: center; max-width: 280px; color: var(--slate); display: flex; flex-direction: column; align-items: center; gap: 14px; }
.ch-root .ch-empty .ch-ic { width: 46px; height: 46px; stroke-width: 1.2; color: var(--teal); }
.ch-root .ch-empty b { color: var(--ink); font-size: 19px; font-weight: 600; }
.ch-root .ch-p-head { display: flex; align-items: center; gap: 14px; }
.ch-root .ch-p-head .ch-av { width: 54px; height: 54px; font-size: 17px; }
.ch-root .ch-p-head b { display: block; font-size: 20px; letter-spacing: -0.02em; }
.ch-root .ch-p-head span { font-size: 15px; color: var(--slate); }
.ch-root .ch-seg { display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: #e7e9ed; }
.ch-root .ch-seg button { height: 42px; border-radius: 999px; font-size: 15px; font-weight: 600; color: var(--slate); display: flex; align-items: center; justify-content: center; gap: 8px; transition: background-color .35s, color .35s, box-shadow .35s, transform .2s; }
.ch-root .ch-seg button[aria-pressed="true"] { background: #fff; color: var(--ink); box-shadow: 0 4px 12px -6px rgba(14, 17, 22, .3); }
.ch-root .ch-days { display: flex; gap: 22px; border-bottom: 1px solid var(--line); }
.ch-root .ch-days button { padding: 4px 0 10px; font-size: 15.5px; font-weight: 600; color: var(--slate); border-bottom: 2px solid transparent; margin-bottom: -1px; transition: color .3s, border-color .3s; }
.ch-root .ch-days button[aria-pressed="true"] { color: var(--ink); border-color: var(--ink); }
.ch-root .ch-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.ch-root .ch-slot { height: 44px; border-radius: 12px; background: #fff; border: 1px solid var(--line); font-size: 15px; font-weight: 600; transition: background-color .3s, color .3s, border-color .3s, transform .2s; }
.ch-root .ch-slot:hover:not(:disabled) { border-color: var(--ink); }
.ch-root .ch-slot:disabled { color: #8a929e; text-decoration: line-through; background: transparent; cursor: not-allowed; }
.ch-root .ch-slot[aria-pressed="true"] { background: var(--ink); color: #fff; border-color: var(--ink); }
.ch-root .ch-p-loc { display: flex; gap: 10px; align-items: flex-start; font-size: 15px; color: var(--slate); line-height: 1.4; }
.ch-root .ch-p-loc .ch-ic { color: var(--teal); margin-top: 1px; }
.ch-root .ch-bk { margin-top: auto; height: 54px; border-radius: 999px; background: var(--ink); color: #fff; font-size: 16px; font-weight: 600; transition: opacity .3s, transform .2s, background-color .3s; }
.ch-root .ch-bk:disabled { opacity: .35; cursor: not-allowed; }
.ch-root .ch-conf { display: flex; flex-direction: column; gap: 14px; height: 100%; animation: ch-paneIn .7s var(--ease) both; }
.ch-root .ch-conf-badge { display: flex; align-items: center; gap: 12px; }
.ch-root .ch-conf-badge .ch-tick { width: 46px; height: 46px; border-radius: 50%; background: var(--teal); color: #fff; display: grid; place-items: center; animation: ch-pop .6s var(--ease) both; }
.ch-root .ch-conf-badge .ch-tick .ch-ic { width: 24px; height: 24px; stroke-width: 2.2; }
@keyframes ch-pop { from { transform: scale(.3); opacity: 0; } }
.ch-root .ch-conf-badge span { font-family: var(--mono); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--teal); }
.ch-root .ch-conf h3 { font-size: clamp(30px, 2.6cqi, 38px); font-weight: 500; letter-spacing: -0.035em; line-height: 1.05; }
.ch-root .ch-conf dl { margin: 0; background: #fff; border-radius: 18px; padding: 4px 18px; }
.ch-root .ch-conf dl div { display: grid; grid-template-columns: 70px 1fr; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); font-size: 15.5px; }
.ch-root .ch-conf dl div:last-child { border: 0; }
.ch-root .ch-conf dt { color: var(--slate); }
.ch-root .ch-conf dd { margin: 0; font-weight: 500; }
.ch-root .ch-conf-btns { margin-top: auto; display: flex; gap: 10px; }
.ch-root .ch-conf-btns .ch-bk { margin: 0; flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
.ch-root .ch-conf-btns .ch-alt { height: 54px; padding: 0 22px; border-radius: 999px; border: 1.5px solid var(--line); font-weight: 600; background: #fff; }
.ch-root .ch-toast { position: absolute; bottom: 28px; left: 30px; z-index: 5; display: flex; align-items: center; gap: 10px; padding: 10px 18px 10px 10px; border-radius: 999px; background: var(--ink); color: #fff; font-size: 15px; font-weight: 600; opacity: 0; transform: translateY(12px) scale(.96); transition: opacity .5s var(--ease), transform .6s var(--ease); pointer-events: none; box-shadow: 0 18px 40px -16px rgba(14, 17, 22, .6); }
.ch-root .ch-toast.ch-is-on { opacity: 1; transform: none; }
.ch-root .ch-toast-ic { width: 28px; height: 28px; border-radius: 50%; background: #2fb889; display: grid; place-items: center; }
.ch-root .ch-toast-ic .ch-ic { width: 16px; height: 16px; stroke-width: 2.4; }
.ch-root .ch-cursor { position: absolute; left: 0; top: 0; z-index: 6; width: 30px; height: 30px; pointer-events: none; opacity: 0; transition: opacity .4s; }
.ch-root .ch-cursor svg { width: 100%; height: 100%; fill: var(--ink); stroke: #fff; stroke-width: 1.5; stroke-linejoin: round; filter: drop-shadow(0 4px 6px rgba(14, 17, 22, .3)); transition: transform .15s; transform-origin: 20% 15%; }
.ch-root .ch-cursor.ch-is-on { opacity: 1; }
.ch-root .ch-cursor.ch-is-down svg { transform: scale(.82); }

/* PINNED FIRST VISIT ========================================================================================= */
.ch-root .ch-visit { position: relative; height: calc(var(--design-h, 100svh) * 1.65); background: #fff; }
.ch-root .ch-visit-end { position: absolute; left: 0; bottom: 0; width: 1px; height: 0; }
.ch-root .ch-visit-pin { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); display: flex; align-items: center; overflow: hidden; }
.ch-root .ch-visit-in { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5cqi, 80px); align-items: center; padding-top: 50px; }
.ch-root .ch-visit-l .ch-h2 { max-width: 560px; margin-bottom: clamp(26px, calc(var(--design-h, 100svh) * 0.04), 44px); }
.ch-root .ch-steps-wrap { position: relative; }
.ch-root .ch-steps { display: flex; flex-direction: column; gap: clamp(14px, calc(var(--design-h, 100svh) * 0.024), 26px); }
.ch-root .ch-step { display: grid; grid-template-columns: 52px 1fr; gap: 16px; opacity: .34; transition: opacity .6s var(--ease); }
.ch-root .ch-step.ch-is-on { opacity: 1; }
.ch-root .ch-step-n { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-family: var(--mono); font-size: 12.5px; background: #fff; border: 1.5px solid var(--line); position: relative; z-index: 1; transition: background-color .5s, color .5s, border-color .5s; }
.ch-root .ch-step.ch-is-on .ch-step-n, .ch-root .ch-step.ch-is-done .ch-step-n { background: var(--teal); color: #fff; border-color: var(--teal); }
.ch-root .ch-step.ch-is-done { opacity: .6; }
.ch-root .ch-step h3 { font-size: clamp(20px, 1.7cqi, 24px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; margin-top: 2px; }
.ch-root .ch-step p { font-size: 17px; color: var(--slate); max-width: 440px; margin-top: 4px; }
.ch-root .ch-steps-rail { position: absolute; left: 16px; top: 8px; bottom: 30px; width: 2px; background: var(--line); border-radius: 2px; }
.ch-root .ch-steps-fill { position: absolute; left: 0; top: 0; width: 100%; height: 100%; transform: scaleY(var(--pin, 0)); transform-origin: 50% 0; background: var(--teal); border-radius: 2px; }
.ch-root .ch-visit-r { position: relative; display: grid; place-items: center; height: min(700px, calc(var(--design-h, 100svh) * 0.8)); }
.ch-root .ch-blob { position: absolute; border-radius: 50%; filter: blur(40px); }
.ch-root .ch-b1 { width: 70%; aspect-ratio: 1; background: var(--lilac); left: 4%; top: 6%; transform: translateY(calc(var(--pin, 0) * -60px)); }
.ch-root .ch-b2 { width: 62%; aspect-ratio: 1; background: var(--sage); right: 2%; bottom: 0; transform: translateY(calc(var(--pin, 0) * 60px)); }
.ch-root .ch-phone { position: relative; width: 310px; height: min(630px, calc(var(--design-h, 100svh) * 0.74)); border-radius: 50px; background: var(--ink); padding: 11px; box-shadow: 0 50px 90px -40px rgba(14, 17, 22, .55), inset 0 0 0 1.5px #2c323c; transform: rotate(calc(-4deg + var(--pin, 0) * 6deg)); }
.ch-root .ch-phone-notch { position: absolute; top: 20px; left: 50%; width: 96px; height: 28px; margin-left: -48px; border-radius: 20px; background: var(--ink); z-index: 3; }
.ch-root .ch-phone-bar { position: absolute; top: 11px; left: 11px; right: 11px; height: 50px; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding: 6px 30px 0; font-size: 14px; font-weight: 600; }
.ch-root .ch-pb-r { display: flex; gap: 3px; align-items: flex-end; }
.ch-root .ch-pb-r i { width: 4px; background: var(--ink); border-radius: 1px; }
.ch-root .ch-pb-r i:nth-child(1) { height: 6px; } .ch-root .ch-pb-r i:nth-child(2) { height: 9px; } .ch-root .ch-pb-r i:nth-child(3) { height: 12px; }
.ch-root .ch-screens { position: relative; width: 100%; height: 100%; border-radius: 40px; background: #fff; overflow: hidden; }
.ch-root .ch-scr { position: absolute; inset: 0; padding: 70px 20px 22px; display: flex; flex-direction: column; gap: 14px; opacity: 0; transform: translateY(30px) scale(.97); transition: opacity .6s var(--ease), transform .8s var(--ease); }
.ch-root .ch-scr.ch-is-on { opacity: 1; transform: none; }
.ch-root .ch-scr.ch-is-past { transform: translateY(-30px) scale(.97); }
.ch-root .ch-scr-k { font-family: var(--mono); font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--teal); }
.ch-root .ch-scr-h { font-size: 26px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; margin-top: -6px; }
.ch-root .ch-scr-doc { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 16px; background: var(--mist); }
.ch-root .ch-scr-doc .ch-av { width: 42px; height: 42px; font-size: 14px; }
.ch-root .ch-scr-doc b { display: block; font-size: 15px; }
.ch-root .ch-scr-doc span { font-size: 13px; color: var(--slate); }
.ch-root .ch-scr-week { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.ch-root .ch-scr-week span { display: flex; flex-direction: column; align-items: center; padding: 8px 0; border-radius: 12px; font-size: 12px; color: var(--slate); background: var(--mist); }
.ch-root .ch-scr-week b { font-size: 17px; color: var(--ink); }
.ch-root .ch-scr-week .ch-on { background: var(--ink); color: #c9ced6; }
.ch-root .ch-scr-week .ch-on b { color: #fff; }
.ch-root .ch-scr-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.ch-root .ch-scr-slots span { text-align: center; padding: 9px 0; border-radius: 10px; border: 1px solid var(--line); font-size: 14px; font-weight: 600; }
.ch-root .ch-scr-slots .ch-off { color: #a0a7b2; text-decoration: line-through; }
.ch-root .ch-scr-slots .ch-on { background: var(--teal); border-color: var(--teal); color: #fff; }
.ch-root .ch-scr-btn { margin-top: auto; text-align: center; padding: 15px; border-radius: 999px; background: var(--ink); color: #fff; font-weight: 600; font-size: 15px; }
.ch-root .ch-scr-qr { width: 150px; height: 150px; margin: 4px auto 0; display: grid; grid-template-columns: repeat(15, 1fr); gap: 1px; padding: 12px; border-radius: 18px; background: var(--mist); }
.ch-root .ch-scr-qr i { background: var(--ink); border-radius: 1.5px; }
.ch-root .ch-scr-qr i.ch-o { background: transparent; }
.ch-root .ch-scr-room { text-align: center; }
.ch-root .ch-scr-room b { display: block; font-size: 30px; letter-spacing: -0.03em; }
.ch-root .ch-scr-room span { font-size: 14px; color: var(--slate); }
.ch-root .ch-scr-list { display: grid; gap: 8px; margin-top: auto; }
.ch-root .ch-scr-list li { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 14px; background: var(--teal-soft); font-size: 14.5px; font-weight: 600; }
.ch-root .ch-scr-list-plain { margin-top: 0; }
.ch-root .ch-scr-btn-s { margin-top: 0; padding: 13px; }
.ch-root .ch-scr-list .ch-ic { width: 18px; height: 18px; color: var(--teal); stroke-width: 2.2; }
.ch-root .ch-scr-vitals { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.ch-root .ch-scr-vitals div { padding: 14px; border-radius: 16px; background: var(--mist); }
.ch-root .ch-scr-vitals span { display: block; font-size: 12px; color: var(--slate); }
.ch-root .ch-scr-vitals b { font-size: 21px; letter-spacing: -0.02em; }
.ch-root .ch-scr-ecg { height: 96px; border-radius: 16px; background: var(--ink); padding: 14px 10px; overflow: hidden; }
.ch-root .ch-scr-ecg svg { width: 100%; height: 100%; }
.ch-root .ch-scr-ecg path { fill: none; stroke: #6fe0b8; stroke-width: 2; stroke-linejoin: round; stroke-dasharray: 520; stroke-dashoffset: 520; animation: ch-ecg 2.6s linear infinite; }
@keyframes ch-ecg { to { stroke-dashoffset: -520; } }
.ch-root .ch-scr-note { font-size: 14px; line-height: 1.45; color: var(--slate); padding: 12px 14px; border-radius: 14px; background: var(--mist); margin-top: auto; }
.ch-root .ch-scr-res { display: grid; gap: 8px; }
.ch-root .ch-scr-res li { display: grid; grid-template-columns: 1fr auto; gap: 8px 10px; padding: 12px 14px; border-radius: 14px; background: var(--mist); font-size: 14px; }
.ch-root .ch-scr-res b { font-weight: 600; }
.ch-root .ch-scr-res i { grid-column: 1 / -1; height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--peach) 0 20%, var(--sage) 20% 70%, var(--peach) 70%); position: relative; }
.ch-root .ch-scr-res i::after { content: ""; position: absolute; top: -3px; left: calc(var(--x) * 100%); width: 12px; height: 12px; border-radius: 50%; background: var(--teal); border: 2px solid #fff; margin-left: -6px; }
.ch-root .ch-scr-res i.ch-lo::after { background: #b0582a; }

/* WELLBEING (warm amber) ===================================================================================== */
.ch-root .ch-well { position: relative; min-height: 0; color: var(--cream); background: #3a1c0a; overflow: hidden; display: flex; }
.ch-root .ch-well-media { position: absolute; inset: 0; }
.ch-root .ch-well-media img { object-position: 70% 35%; }
.ch-root .ch-well-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(46, 21, 6, .92) 0%, rgba(74, 34, 10, .72) 36%, rgba(200, 116, 58, 0) 66%), linear-gradient(0deg, rgba(46, 21, 6, .55), rgba(46, 21, 6, 0) 40%); }
.ch-root .ch-well-in { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 40px; padding-top: clamp(64px, 6.5cqi, 96px); padding-bottom: clamp(36px, 3.4cqi, 48px); }
.ch-root .ch-tag { display: inline-flex; align-items: center; gap: 10px; padding: 8px 14px; border-radius: 10px; border: 1px solid rgba(255, 244, 232, .4); font-family: var(--mono); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 26px; }
.ch-root .ch-tag .ch-ic { width: 18px; height: 18px; color: #f0b27f; }
.ch-root .ch-well-h { font-size: clamp(40px, 4.6cqi, 68px); max-width: 720px; color: #fff4e8; }
.ch-root .ch-well-p { font-size: clamp(17px, 1.3cqi, 19px); max-width: 520px; margin: 20px 0 28px; color: rgba(255, 244, 232, .86); }
.ch-root .ch-well-badges { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 44px; }
.ch-root .ch-well-badges li { display: flex; gap: 12px; align-items: flex-start; padding: 14px 18px 14px 14px; border-radius: 16px; background: rgba(255, 236, 214, .1); border: 1px solid rgba(255, 236, 214, .26); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.ch-root .ch-well-badges .ch-ic { color: #f0b27f; margin-top: 2px; }
.ch-root .ch-well-badges b { display: block; font-size: 16px; }
.ch-root .ch-well-badges span { font-size: 15px; color: rgba(255, 244, 232, .78); }
.ch-root .ch-feel { width: 430px; padding: 22px; border-radius: 22px; background: rgba(60, 28, 8, .38); border: 1px solid rgba(255, 236, 214, .32); backdrop-filter: blur(20px) saturate(1.2); -webkit-backdrop-filter: blur(20px) saturate(1.2); box-shadow: 0 30px 60px -30px rgba(0, 0, 0, .5); }
.ch-root .ch-feel-q { font-size: 20px; font-weight: 600; letter-spacing: -0.015em; margin-bottom: 14px; }
.ch-root .ch-feel-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ch-root .ch-feel-chips button { height: 38px; padding: 0 14px 0 12px; border-radius: 10px; font-size: 15px; font-weight: 500; color: var(--cream); background: rgba(255, 236, 214, .12); border: 1px solid rgba(255, 236, 214, .24); display: inline-flex; align-items: center; gap: 6px; transition: background-color .35s, color .35s, transform .2s; }
.ch-root .ch-feel-chips button::before { content: "+"; font-weight: 400; opacity: .8; }
.ch-root .ch-feel-chips button:hover { background: rgba(255, 236, 214, .22); }
.ch-root .ch-feel-chips button[aria-pressed="true"] { background: var(--cream); color: #3a1c08; }
.ch-root .ch-feel-chips button[aria-pressed="true"]::before { content: "✓"; }
.ch-root .ch-feel-a { margin-top: 14px; padding: 12px 14px; border-radius: 12px; border: 1px solid rgba(255, 236, 214, .28); font-size: 16px; font-style: italic; color: rgba(255, 244, 232, .92); min-height: 50px; }
.ch-root .ch-feel-a.ch-is-new { animation: ch-paneIn .6s var(--ease) both; }

/* ARC + STATS ================================================================================================ */
.ch-root .ch-arc-sec { --rt: 300px; --cw: 136px; --ch: 164px; --R: calc(var(--rt) + var(--ch) + 30px); --c: calc(var(--R) + 40px); --k: min(1, calc(var(--p, 0) * 2.8)); position: relative; overflow: hidden; padding-top: calc(var(--c) - var(--rt) + 56px); padding-bottom: clamp(48px, 4.5cqi, 64px); background: #fff; }
.ch-root .ch-arc-stage { position: absolute; left: 0; right: 0; top: 0; height: var(--c); pointer-events: none; }
.ch-root .ch-ticks { position: absolute; left: 50%; width: calc(var(--rt) / .48); top: calc(var(--c) - var(--rt) / .48 * .5); transform: translateX(-50%); overflow: visible; }
.ch-root .ch-ticks line { stroke: #cfd4db; stroke-width: 2; stroke-linecap: round; transition: stroke .4s; }
.ch-root .ch-ticks line.ch-on { stroke: var(--teal); }
.ch-root .ch-arc-cards { position: absolute; left: 50%; top: calc(var(--c) - var(--R)); }
.ch-root .ch-ac { position: absolute; left: calc(var(--cw) / -2); top: 0; width: var(--cw); height: var(--ch); border-radius: 22px; overflow: hidden; transform-origin: 50% var(--R); transform: rotate(calc(var(--i) * 24deg * var(--k))); box-shadow: 0 24px 40px -24px rgba(14, 17, 22, .45); border: 4px solid #fff; background: var(--mist); }
.ch-root .ch-ac img { width: 100%; height: 100%; transform: rotate(calc(var(--i) * -6deg * var(--k))) scale(1.12); }
.ch-root .ch-ac:nth-child(1), .ch-root .ch-ac:nth-child(5) { z-index: 1; } .ch-root .ch-ac:nth-child(2), .ch-root .ch-ac:nth-child(4) { z-index: 2; } .ch-root .ch-ac:nth-child(3) { z-index: 3; }
.ch-root .ch-arc-copy { position: relative; text-align: center; max-width: 640px; margin: 0 auto; padding: 0 var(--gut); display: flex; flex-direction: column; align-items: center; }
.ch-root .ch-tag-line { color: var(--ink); border-color: var(--line); margin-bottom: 18px; }
.ch-root .ch-arc-copy .ch-lede { margin-left: auto; margin-right: auto; margin-top: 16px; }
.ch-root .ch-arc-copy .ch-h2 { font-size: clamp(32px, 3.5cqi, 50px); }
.ch-root .ch-stats { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: clamp(36px, 3.4cqi, 48px); }
.ch-root .ch-stats div { text-align: center; padding: 6px 16px; border-left: 1px solid var(--line); }
.ch-root .ch-stats div:first-child { border-left: 0; }
.ch-root .ch-stats dt { font-size: clamp(40px, 4.2cqi, 62px); font-weight: 500; letter-spacing: -0.045em; line-height: 1; }
.ch-root .ch-stats dd { margin: 10px 0 0; font-size: 16px; color: var(--slate); }

/* INSURANCE MARQUEE ========================================================================================== */
.ch-root .ch-ins { display: flex; align-items: center; gap: 32px; padding: 30px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--mist); }
.ch-root .ch-ins-k { flex: none; padding-left: max(var(--gut), calc((100cqi - var(--max)) / 2)); font-family: var(--mono); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--slate); }
.ch-root .ch-ins-view { flex: 1; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.ch-root .ch-ins-row { display: flex; }
.ch-root .ch-ins-row li { display: flex; align-items: center; gap: 28px; padding-right: 28px; font-size: clamp(22px, 2cqi, 30px); font-weight: 500; letter-spacing: -0.025em; white-space: nowrap; color: #2a303a; }
.ch-root .ch-ins-row li::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--teal); opacity: .6; }

/* TESTIMONIALS =============================================================================================== */
.ch-root .ch-rating { display: flex; align-items: center; gap: 10px; font-size: 16px; color: var(--slate); flex: none; }
.ch-root .ch-rating b { font-size: 22px; color: var(--ink); }
.ch-root .ch-stars { display: flex; gap: 2px; }
.ch-root .ch-stars svg { width: 20px; height: 20px; fill: var(--teal); }
.ch-root .ch-quotes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.ch-root .ch-q { display: flex; flex-direction: column; justify-content: space-between; gap: 28px; padding: 26px 28px; border-radius: 26px; min-height: 220px; }
.ch-root .ch-q blockquote { margin: 0; font-size: clamp(19px, 1.55cqi, 23px); line-height: 1.38; letter-spacing: -0.015em; font-weight: 500; text-wrap: pretty; }
.ch-root .ch-q-who { display: flex; align-items: center; gap: 12px; }
.ch-root .ch-q-who .ch-av { width: 46px; height: 46px; background: rgba(255, 255, 255, .7); font-size: 15px; grid-row: auto; }
.ch-root .ch-q-who b { display: block; font-size: 16px; }
.ch-root .ch-q-who span span, .ch-root .ch-q-who > span:last-child { font-size: 15px; color: #3d4450; }

/* LOCATIONS ================================================================================================== */
.ch-root .ch-loc-sec { padding-top: 0; }
.ch-root .ch-quotes-sec { padding-top: clamp(48px, 4.6cqi, 64px); }
.ch-root .ch-loc-in { display: grid; grid-template-columns: 1fr 1.3fr; gap: clamp(32px, 5cqi, 80px); align-items: start; }
.ch-root .ch-loc-l .ch-h2 { max-width: 480px; }
.ch-root .ch-hours { margin: 28px 0 0; border-top: 1px solid var(--line); }
.ch-root .ch-hours div { display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 17px; }
.ch-root .ch-hours dt { color: var(--slate); }
.ch-root .ch-hours dd { margin: 0; font-weight: 600; text-align: right; }
.ch-root .ch-map { position: relative; height: 200px; border-radius: 24px; overflow: hidden; background: var(--mist); }
.ch-root .ch-map svg { width: 100%; height: 100%; }
.ch-root .ch-map .ch-water { fill: var(--sage); }
.ch-root .ch-map .ch-streets path { fill: none; stroke: #fff; stroke-width: 5; }
.ch-root .ch-pin { position: absolute; left: var(--x); top: var(--y); transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; }
.ch-root .ch-pin::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: var(--slate); border: 3px solid #fff; box-shadow: 0 4px 10px rgba(14, 17, 22, .25); transition: background-color .3s, transform .4s var(--ease); }
.ch-root .ch-pin span { white-space: nowrap; font-size: 14px; font-weight: 600; background: #fff; padding: 5px 10px; border-radius: 999px; box-shadow: 0 6px 16px -8px rgba(14, 17, 22, .3); }
.ch-root .ch-pin.ch-is-on::before { background: var(--teal); transform: scale(1.35); box-shadow: 0 0 0 8px color-mix(in srgb, var(--teal) 18%, transparent); }
.ch-root .ch-locs { display: grid; gap: 8px; margin-top: 12px; }
.ch-root .ch-loc { width: 100%; display: grid; grid-template-columns: 1fr auto; gap: 2px 16px; text-align: left; padding: 13px 20px; border-radius: 18px; border: 1px solid var(--line); background: #fff; transition: border-color .3s, background-color .3s; }
.ch-root .ch-loc:hover { border-color: #c4cad3; }
.ch-root .ch-loc.ch-is-on { border-color: var(--teal); background: var(--teal-soft); }
.ch-root .ch-loc-n { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
.ch-root .ch-loc-n em { font-style: normal; font-weight: 400; color: var(--slate); font-size: 15px; margin-left: 6px; }
.ch-root .ch-loc-a { grid-column: 1; font-size: 15.5px; color: var(--slate); }
.ch-root .ch-loc-s { grid-column: 2; grid-row: 1 / span 2; align-self: center; display: inline-flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; color: #17714f; }

/* FOOTER ===================================================================================================== */
.ch-root .ch-foot { background: var(--ink); color: #fff; padding: clamp(56px, 5.5cqi, 80px) 0 28px; }
.ch-root .ch-foot-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; padding-bottom: clamp(36px, 4cqi, 52px); border-bottom: 1px solid #262c35; }
.ch-root .ch-nw { white-space: nowrap; }
.ch-root .ch-foot-h { text-wrap: balance; font-size: clamp(38px, 4.4cqi, 64px); font-weight: 500; letter-spacing: -0.045em; line-height: 1; max-width: 900px; }
.ch-root .ch-foot .ch-btn-ghost { color: #fff; border-color: #3a414c; }
.ch-root .ch-foot-mid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 32px; align-items: center; padding: 32px 0; }
.ch-root .ch-foot-links { display: flex; flex-wrap: wrap; gap: 8px 26px; justify-content: center; font-size: 16px; color: #d6dae0; }
.ch-root .ch-foot-links a:hover, .ch-root .ch-foot address a:hover { color: #fff; }
.ch-root .ch-foot address { font-style: normal; text-align: right; font-size: 15px; line-height: 1.6; color: #b4bbc5; }
.ch-root .ch-foot-brand p { margin-top: 8px; color: #b4bbc5; font-size: 16px; }
.ch-root .ch-logo-light .ch-logo-mark { fill: #7fd1c4; fill: oklch(from var(--teal) 0.8 calc(c * 1.4) h); }
.ch-root .ch-foot-bot { display: flex; justify-content: space-between; gap: 16px; padding-top: 24px; border-top: 1px solid #262c35; font-size: 14px; color: #9aa3b0; }

/* RESPONSIVE ================================================================================================= */
@container (max-width: 1180px) {
  .ch-root .ch-nav-links { gap: 20px; }
  .ch-root .ch-nav-phone { display: none; }
  .ch-root .ch-spec-grid { grid-template-columns: repeat(2, 1fr); }
  .ch-root .ch-app { grid-template-columns: 1fr; }
  .ch-root .ch-docs { height: auto; min-height: 398px; }
  .ch-root .ch-app-r { min-height: 520px; }
  .ch-root .ch-feel { width: 380px; }
}
@container (max-width: 900px) {
  .ch-root .ch-scroll { font-size: 16px; }
  .ch-root .ch-nav-links { display: none; }
  .ch-root .ch-nav-in { height: 56px; padding: 0 8px 0 16px; }
  .ch-root .ch-sec-head { flex-direction: column; align-items: flex-start; }
  .ch-root .ch-lede-r { text-align: left; }

  .ch-root .ch-hero { height: auto; max-height: none; min-height: 0; display: flex; flex-direction: column; padding-bottom: 28px; background: linear-gradient(170deg, #efe9f1 0%, #e6edf0 50%, #f1e6e6 100%); }
  .ch-root .ch-hero-in { display: contents; }
  .ch-root .ch-hero-copy { position: relative; left: 0; top: 0; order: 1; padding: 108px var(--gut) 0; }
  .ch-root .ch-hero-title { font-size: clamp(42px, 12.6cqi, 92px); }
  .ch-root .ch-hero-media { position: relative; order: 2; height: clamp(420px, 123cqi, 620px); margin: 28px var(--gut) 0; border-radius: 28px; overflow: hidden; }
  .ch-root .ch-hero-media::after { background: linear-gradient(0deg, rgba(14, 17, 22, .12), rgba(14, 17, 22, 0) 30%); }
  .ch-root .ch-hero-img { object-position: 58% 30%; }
  .ch-root .ch-hero-stats { position: relative; order: 3; right: 0; top: 0; grid-template-columns: 1fr 1fr; gap: 22px 16px; text-align: left; padding: 30px var(--gut) 0; }
  .ch-root .ch-hero-stats div { align-items: flex-start; }
  .ch-root .ch-hero-stats dt { font-size: 40px; }
  .ch-root .ch-hero-foot { position: relative; order: 4; left: 0; right: 0; bottom: 0; flex-direction: column; align-items: flex-start; padding: 24px var(--gut) 0; }
  .ch-root .ch-c-label { font-size: 15px; padding: 8px 12px 9px; border-radius: 12px; }
  .ch-root .ch-c-k { font-size: 12px; }

  .ch-root .ch-oval { width: 52px; height: 64px; }
  .ch-root .ch-spec { padding: 18px; gap: 14px; }
  .ch-root .ch-spec-t b { font-size: 19px; }
  .ch-root .ch-book-sec { height: auto; min-height: 0; padding: 64px 0; }
  .ch-root .ch-book-stick { position: static; padding-top: 0; }
  .ch-root .ch-docs { grid-template-columns: 1fr; height: auto; min-height: 0; }
  .ch-root .ch-app-r { min-height: 0; }

  .ch-root .ch-visit { height: calc(var(--design-h, 100svh) * 3); }
  .ch-root .ch-visit-in { grid-template-columns: 1fr; gap: 18px; padding-top: 70px; align-content: center; }
  .ch-root .ch-visit-l .ch-h2 { font-size: 30px; margin-bottom: 18px; }
  .ch-root .ch-visit-l .ch-eyebrow { margin-bottom: 10px; }
  .ch-root .ch-steps { gap: 0; }
  .ch-root .ch-step { display: none; grid-template-columns: 44px 1fr; }
  .ch-root .ch-step.ch-is-on { display: grid; animation: ch-paneIn .6s var(--ease) both; }
  .ch-root .ch-step p { font-size: 16px; }
  .ch-root .ch-steps-rail { display: none; }
  .ch-root .ch-steps-wrap::before { content: ""; position: absolute; left: 0; right: 0; bottom: -14px; height: 3px; border-radius: 3px; background: var(--line); }
  .ch-root .ch-steps-wrap::after { content: ""; position: absolute; left: 0; bottom: -14px; height: 3px; border-radius: 3px; width: 100%; transform: scaleX(var(--pin, 0)); transform-origin: 0 50%; background: var(--teal); }
  .ch-root .ch-visit-r { height: auto; padding-top: 14px; }
  .ch-root .ch-phone { width: 232px; height: min(450px, calc(var(--design-h, 100svh) * 0.5)); border-radius: 40px; padding: 9px; }
  .ch-root .ch-screens { border-radius: 32px; }
  .ch-root .ch-scr { padding: 58px 15px 16px; gap: 10px; }
  .ch-root .ch-scr-h { font-size: 21px; }
  .ch-root .ch-scr-qr { width: 120px; height: 120px; padding: 9px; }
  .ch-root .ch-scr-room b { font-size: 24px; }
  .ch-root .ch-scr-ecg { height: 70px; }
  .ch-root .ch-phone-notch { top: 16px; width: 78px; height: 22px; margin-left: -39px; }
  .ch-root .ch-phone-bar { top: 9px; padding: 4px 24px 0; font-size: 13px; }

  .ch-root .ch-well { min-height: 0; }
  .ch-root .ch-well-media::after { background: linear-gradient(180deg, rgba(46, 21, 6, .9) 0%, rgba(74, 34, 10, .78) 50%, rgba(46, 21, 6, .9) 100%); }
  .ch-root .ch-well-in { grid-template-columns: 1fr; grid-template-rows: auto; gap: 28px; }
  .ch-root .ch-feel { width: 100%; }

  .ch-root .ch-arc-sec { --rt: 150px; --cw: 92px; --ch: 116px; }
  .ch-root .ch-ac { border-radius: 14px; border-width: 3px; transform: rotate(calc(var(--i) * 22deg * var(--k))); }
  .ch-root .ch-stats { grid-template-columns: 1fr 1fr; gap: 28px 0; }
  .ch-root .ch-stats div:nth-child(3) { border-left: 0; }

  .ch-root .ch-ins { flex-direction: column; align-items: stretch; gap: 14px; padding: 22px 0; }
  .ch-root .ch-ins-k { padding-left: var(--gut); }

  .ch-root .ch-quotes { grid-template-columns: 1fr; }
  .ch-root .ch-q { min-height: 0; padding: 24px; gap: 24px; }

  .ch-root .ch-loc-in { grid-template-columns: 1fr; }
  .ch-root .ch-map { height: 200px; }
  .ch-root .ch-loc-n em { display: block; margin: 2px 0 0; }

  .ch-root .ch-foot-top { flex-direction: column; align-items: flex-start; }
  .ch-root .ch-foot-mid { grid-template-columns: 1fr; gap: 22px; }
  .ch-root .ch-foot-links { justify-content: flex-start; }
  .ch-root .ch-foot address { text-align: left; }
  .ch-root .ch-foot-bot { flex-direction: column; }
}
@container (max-width: 520px) {
  .ch-root .ch-nav-cta .ch-btn { padding: 0 16px; font-size: 14px; height: 40px; }
  .ch-root .ch-btn { height: 52px; padding: 0 22px; font-size: 15.5px; }
  .ch-root .ch-spec-grid { grid-template-columns: 1fr; gap: 10px; }
  .ch-root .ch-spec { flex-direction: row; align-items: center; flex-wrap: wrap; }
  .ch-root .ch-spec-ic { width: 50px; height: 50px; }
  .ch-root .ch-spec-n { margin-top: 0; }
  .ch-root .ch-spec-t { flex: 1; min-width: 180px; }
  .ch-root .ch-app { padding: 12px; border-radius: 24px; }
  .ch-root .ch-app-r { padding: 18px; }
  .ch-root .ch-chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin: 0 -6px; padding: 0 6px; }
  .ch-root .ch-chip { flex: none; }
  .ch-root .ch-search-n { display: none; }
  .ch-root .ch-slots { grid-template-columns: repeat(3, 1fr); }
  .ch-root .ch-toast { right: 12px; left: 12px; justify-content: center; }
  .ch-root .ch-card { width: 76cqi; }
  .ch-root .ch-car-count { display: none; }
}
@container (min-width: 901px) {
 @media (max-height: 760px) {
  .ch-root .ch-step p { font-size: 16px; }
  .ch-root .ch-phone { height: min(580px, calc(var(--design-h, 100svh) * 0.76)); } }
}

.ch-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.ch-root>.ch-frame{position:absolute;inset:0;overflow:hidden}
.ch-root>.ch-frame>.ch-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.ch-root>.ch-frame>.ch-scroll::-webkit-scrollbar{display:none}
.ch-root.ch-flow{height:auto;overflow:visible}
.ch-root.ch-flow>.ch-frame{position:relative;inset:auto;overflow:visible}
.ch-root.ch-flow>.ch-frame>.ch-scroll{position:static;overflow:visible}
.ch-root.ch-flow .ch-ov{position:fixed}`;
