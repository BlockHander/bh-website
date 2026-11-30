"use client";
// Construct Design · harlow-vane. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=harlow-vane

/**
 * HARLOW & VANE · website (an industry template: a law firm's whole homepage, scrolling in its own box)
 *
 * The homepage of Harlow & Vane LLP, an independent Boston firm of forty-six lawyers that litigates and closes
 * deals for founder-led companies and the families behind them. It is written for the person who has just been
 * served, sued or offered a deal and needs to know, in one visit, who these lawyers are, whether they win, and how
 * to get a partner on the phone. Oxblood, cream and a high-contrast didone that carries the page.
 *
 * In order: a hero where a dark card opens out of a slit over a grey courthouse, the name "Harlow & Vane" rises
 * word by word at the foot of the card and, as you scroll, the card grows to full bleed. The firm (a statement,
 * two short columns, four counted figures). Practices on oxblood: a five-row accordion table (number, practice,
 * lead partner, headcount), each row opening to what it does and its tags. A pinned two-tone scene: "We try
 * cases. We close deals." slides in opposite directions while three photo strips drift past at different
 * speeds, and wherever a strip covers the type the words turn cream. The managing partner: a portrait with a
 * slow parallax, her quote and credentials. The record: four result cards. Insights: three article rows. Then
 * the consultation, and a footer with the name set across the full width.
 *
 * The widget is the consultation request: type of matter (chips), a time-sensitive switch, a 280-character
 * description, the next ten weekdays with half-hour slots (some taken), name, email and phone with real
 * validation, and a confirmation with a reference number and a real .ics "Add to calendar". When it scrolls into
 * view it demos itself once: a cursor picks Commercial litigation, flips the switch, types the matter, picks a
 * day and a free slot, autofills the contact fields and submits, landing on "Thank you, Daniel." Any press or
 * key inside the widget stops the demo and hands it over.
 *
 * Fonts, from Google Fonts (loaded in the CSS): Bodoni Moda with its optical-size axis (display type, figures,
 * the form's dates) and Inter Tight (text, labels, the form).
 *
 *   <HarlowVane />
 *   <HarlowVane accent="#2f4a7a" tour={false} />
 *   <HarlowVane flow tour={false} autoplay={false} />
 *
 * Props
 *   accent    the page's accent colour                          "#8e3a3a"
 *   images    where its pictures live                           "/design/websites/harlow-vane/"
 *   autoplay  the booking widget demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: every practice row, chip, day, slot and the switch is a button; Tab walks the form and Enter submits it.
 * Reduced motion: every reveal, count and headline is shown finished, the hero and the scene stand still, and the
 * widget waits for a visitor instead of demoing itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type HarlowVaneProps = {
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
    if (el.classList.contains("hv-is-split")) return;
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
            word.className = "hv-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "hv-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "hv-kwi";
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
    el.classList.add("hv-is-split");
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
    for (const h of headers) h.classList.toggle("hv-is-scrolled", env.sy() > 40);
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
  // Reduced motion: the page is shown finished (the kit shows every reveal done; the scene's lines stand in place).
  const still = env.mq("(prefers-reduced-motion: reduce)").matches;

  const $ = (s?: any, r: any = frame) => r.querySelector(s);
  const $$ = (s?: any, r: any = frame) => [...r.querySelectorAll(s)];

  /* ---------------------------------------------------------------- frame-driven timeline */
  // steps: [{ dur, start(), tick(p), end() }]; returns a handle with stop()
  function timeline(steps?: any, onDone?: any) {
    const tl: any = { steps, i: 0, next: null, live: true, stop() { this.live = false; } };
    Kit.loop((t?: any) => {
      if (!tl.live) return;
      while (tl.i < tl.steps.length) {
        const s = tl.steps[tl.i];
        if (s.t0 === undefined) { s.t0 = tl.next ?? t; s.start && s.start(); }
        const p = s.dur ? Math.min(1, (t - s.t0) / s.dur) : 1;
        s.tick && s.tick(p);
        if (p < 1) return;
        s.end && s.end();
        tl.next = s.t0 + (s.dur || 0);
        tl.i++;
        if (!tl.live) return;
      }
      tl.live = false;
      onDone && onDone();
    });
    return tl;
  }

  /* ---------------------------------------------------------------- hero intro
   * The CSS keyframes start on the first frame (not at parse time), so the intro plays from its first frame in
   * the browser and under the recorder's virtual clock alike. */
  let introAt: any = null;
  Kit.loop((t?: any) => {
    if (introAt === null) { introAt = t; frame.classList.add("hv-is-in"); }
    else if (introAt !== -1 && t - introAt > 2300) { introAt = -1; $(".hv-hero-est").classList.add("hv-is-done"); }
  });

  /* ---------------------------------------------------------------- slim bar after the hero */
  const bar = $("#hv-bar");
  const hero = $(".hv-hero");
  Kit.loop(() => bar.classList.toggle("hv-is-on", env.sy() > hero.offsetHeight - 70));

  /* ---------------------------------------------------------------- practices accordion */
  const rows = $$(".hv-acc-btn");
  const setOpen = (btn?: any, open?: any) => {
    btn.setAttribute("aria-expanded", String(open));
    $("#" + btn.getAttribute("aria-controls")).classList.toggle("hv-is-open", open);
  };
  rows.forEach((btn?: any) => btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    rows.forEach((b?: any) => setOpen(b, false));
    setOpen(btn, open);
  }));

  /* ---------------------------------------------------------------- the two-tone scene */
  const scene = $("#hv-scene");
  const base = $(".hv-scene-pin > .hv-two");
  const strips = $$(".hv-strip");
  if (still) scene.style.setProperty("--rise", "0");
  else Kit.onReveal(scene, () => Kit.tween(1300, (p?: any) => scene.style.setProperty("--rise", (1 - p).toFixed(4)), Kit.ease.quint));
  Kit.loop(() => {
    if (!Kit.visible(scene)) return;
    const hb = env.rect(base);
    for (const s of strips) {
      const sb = env.rect(s);
      s.querySelector(".hv-ghost").style.transform = `translate3d(${(hb.left - sb.left).toFixed(2)}px, ${(hb.top - sb.top).toFixed(2)}px, 0)`;
    }
  });

  /* ---------------------------------------------------------------- consultation widget */
  const cw = $("#hv-cw");
  const form = $("#hv-cw-form");
  const chips = $$(".hv-chip", form);
  const sw = $("#hv-urgent");
  const desc = $("#hv-desc");
  const count = $("#hv-count");
  const daysEl = $("#hv-days");
  const slotsEl = $("#hv-slots");
  const fName = $("#hv-f-name"), fEmail = $("#hv-f-email"), fPhone = $("#hv-f-phone");
  const done = $("#hv-cw-done");
  const submit = $("#hv-submit");
  const cursor = $("#hv-cursor");
  const state: any = { matter: null, urgent: false, day: null, slot: null };

  const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const TIMES = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "1:00", "1:30", "2:00", "2:30", "3:00", "3:30"];
  const PM = (si?: any) => si >= 6;

  // the next ten weekdays (calendar arithmetic only, not timing)
  const days: any = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 !== 0) days.push(new Date(d)); }
  // slots already taken: a fixed pattern per day so the diary looks lived-in
  const taken = (di?: any, si?: any) => ((di * 7 + si * 5 + (di % 3) * si) % 11) < 4 || (di === 0 && si < 4);

  days.forEach((day?: any, i?: any) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hv-day";
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", `${DOW[day.getDay()]} ${day.getDate()} ${MON[day.getMonth()]}`);
    b.innerHTML = `<small>${DOW[day.getDay()].slice(0, 3)}</small><b>${day.getDate()}</b><small>${MON[day.getMonth()].slice(0, 3)}</small>`;
    b.addEventListener("click", () => pickDay(i));
    daysEl.appendChild(b);
  });
  TIMES.forEach((t?: any, si?: any) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hv-slot";
    b.innerHTML = `${t}<small>${PM(si) ? "pm" : "am"}</small>`;
    b.addEventListener("click", () => pickSlot(si));
    slotsEl.appendChild(b);
  });
  const dayBtns = $$(".hv-day", daysEl);
  const slotBtns = $$(".hv-slot", slotsEl);
  function paintSlots() {
    slotBtns.forEach((b?: any, si?: any) => {
      const busy = taken(state.day, si);
      b.disabled = busy;
      b.setAttribute("aria-pressed", String(state.slot === si));
      b.setAttribute("aria-label", `${TIMES[si]} ${PM(si) ? "pm" : "am"}${busy ? ", taken" : ""}`);
    });
  }
  function pickDay(i?: any) {
    state.day = i;
    if (state.slot !== null && taken(i, state.slot)) state.slot = null;
    dayBtns.forEach((b?: any, j?: any) => b.setAttribute("aria-pressed", String(j === i)));
    paintSlots();
    $("#hv-err-slot").textContent = "";
  }
  function pickSlot(si?: any) {
    state.slot = si;
    slotBtns.forEach((b?: any, j?: any) => b.setAttribute("aria-pressed", String(j === si)));
    $("#hv-err-slot").textContent = "";
  }
  function pickMatter(chip?: any) {
    state.matter = chip.dataset.v;
    chips.forEach((c?: any) => c.setAttribute("aria-pressed", String(c === chip)));
    $("#hv-err-matter").textContent = "";
  }
  function setUrgent(on?: any) {
    state.urgent = on;
    sw.setAttribute("aria-checked", String(on));
    sw.querySelector(".hv-sw-txt").textContent = on ? "Yes" : "No";
    sw.closest(".hv-urgent").classList.toggle("hv-is-on", on);
  }
  chips.forEach((c?: any) => c.addEventListener("click", () => pickMatter(c)));
  sw.addEventListener("click", () => setUrgent(!state.urgent));
  const updCount = () => { count.textContent = `${desc.value.length} / 280`; };
  desc.addEventListener("input", updCount);
  pickDay(0);

  // validation
  const fieldErr = (input?: any, id?: any, msg?: any) => { $(id).textContent = msg; input.closest(".hv-field").classList.toggle("hv-bad", !!msg); input.setAttribute("aria-invalid", msg ? "true" : "false"); return !msg; };
  const vName = () => fieldErr(fName, "#hv-err-name", fName.value.trim().length < 2 ? "Please give your full name." : "");
  const vEmail = () => fieldErr(fEmail, "#hv-err-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim()) ? "" : "Please enter a valid email address.");
  const vPhone = () => { const n = fPhone.value.replace(/\D/g, "").length; return fieldErr(fPhone, "#hv-err-phone", fPhone.value.trim() && (n < 10 || n > 15) ? "Include the area code, e.g. (617) 555-0123." : ""); };
  const checks: any = { "hv-f-name": vName, "hv-f-email": vEmail, "hv-f-phone": vPhone };
  [fName, fEmail, fPhone].forEach((i?: any) => {
    i.addEventListener("blur", () => (i.value || i === fPhone) && checks[i.id]());
    i.addEventListener("input", () => { i.classList.remove("hv-is-auto"); if (i.closest(".hv-field").classList.contains("hv-bad")) checks[i.id](); });
  });

  const slotText = () => {
    const day = days[state.day];
    const [h, m] = TIMES[state.slot].split(":").map(Number);
    const end = m === 30 ? `${h === 12 ? 1 : h + 1}:00` : `${h}:30`;
    return `${DOW[day.getDay()]} ${day.getDate()} ${MON[day.getMonth()]}, ${TIMES[state.slot]} to ${end} ${PM(state.slot) ? "pm" : "am"}`;
  };
  const refFor = () => {
    let h = 7;
    for (const ch of fName.value + fEmail.value + state.day + "-" + state.slot + state.matter) h = (h * 31 + ch.charCodeAt(0)) % 8999;
    const day = days[state.day];
    return `HV-${String(day.getFullYear()).slice(2)}${String(day.getMonth() + 1).padStart(2, "0")}-${1000 + h}`;
  };

  function validate(focus?: any) {
    let ok = true;
    if (!state.matter) { $("#hv-err-matter").textContent = "Choose the kind of matter."; ok = false; }
    if (state.day === null || state.slot === null) { $("#hv-err-slot").textContent = "Pick a time on the day you prefer."; ok = false; }
    ok = vName() && ok; ok = vEmail() && ok; ok = vPhone() && ok;
    if (!ok && focus) {
      const first = form.querySelector('[aria-invalid="true"]');
      if (first) {
        // focus without moving the host page; bring the field into the design's own view
        first.focus({ preventScroll: true });
        const r = env.rect(first);
        if (r.top < 90 || r.bottom > env.vh()) env.scrollTo(env.sy() + r.top - 160);
      }
    }
    return ok;
  }
  const busy = (on?: any) => { submit.classList.toggle("hv-is-busy", on); submit.querySelector(".hv-btn-t").textContent = on ? "Sending securely…" : "Request consultation"; };
  function confirm(focus?: any) {
    $("#hv-d-name").textContent = fName.value.trim().split(/\s+/)[0];
    $("#hv-d-ref").textContent = refFor();
    $("#hv-d-matter").textContent = state.matter;
    $("#hv-d-slot").textContent = slotText() + ", by phone";
    $("#hv-d-urgent").textContent = state.urgent ? "Time-sensitive: a partner calls within two hours" : "Standard: a reply the same business day";
    busy(false);
    done.style.minHeight = env.vw() > 720 ? form.offsetHeight + "px" : ""; // keep the page height steady
    form.hidden = true;
    done.hidden = false;
    if (focus) done.focus({ preventScroll: true });
  }
  form.addEventListener("submit", (e?: any) => {
    e.preventDefault();
    if (!validate(true)) return;
    busy(true);
    env.timeout(() => confirm(true), 650);
  });

  function reset() {
    form.reset();
    Object.assign(state, { matter: null, urgent: false, slot: null });
    chips.forEach((c?: any) => c.setAttribute("aria-pressed", "false"));
    setUrgent(false);
    pickDay(0);
    updCount();
    $$(".hv-err", form).forEach((e?: any) => (e.textContent = ""));
    $$(".hv-field", form).forEach((f?: any) => f.classList.remove("hv-bad"));
    $$("input", form).forEach((i?: any) => { i.classList.remove("hv-is-auto"); i.removeAttribute("aria-invalid"); });
    done.hidden = true;
    form.hidden = false;
  }
  $("#hv-again").addEventListener("click", () => { reset(); chips[0].focus({ preventScroll: true }); });

  // "Add to calendar": a real .ics file built in the browser
  $("#hv-ics").addEventListener("click", () => {
    if (state.day === null || state.slot === null) return;
    const day = days[state.day];
    let [h, m] = TIMES[state.slot].split(":").map(Number);
    if (PM(state.slot)) h += 12;
    const pad = (n?: any) => String(n).padStart(2, "0");
    const ymd = `${day.getFullYear()}${pad(day.getMonth() + 1)}${pad(day.getDate())}`;
    const eh = m === 30 ? h + 1 : h, em = m === 30 ? 0 : 30;
    const ref = $("#hv-d-ref").textContent;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Harlow & Vane//Consultation//EN", "BEGIN:VEVENT",
      `UID:${ref}@harlowvane.com`, `DTSTAMP:${ymd}T000000Z`,
      `DTSTART;TZID=America/New_York:${ymd}T${pad(h)}${pad(m)}00`, `DTEND;TZID=America/New_York:${ymd}T${pad(eh)}${pad(em)}00`,
      "SUMMARY:Consultation with Harlow & Vane", "LOCATION:By phone",
      `DESCRIPTION:Reference ${ref}. A partner will call you.`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "harlow-vane-consultation.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------------------------------------------------------------- self-demo */
  let demo: any = null;
  const stopDemo = (e?: any) => { if (e.isTrusted && demo && demo.live) { demo.stop(); cursor.classList.remove("hv-is-on"); busy(false); } };
  cw.addEventListener("pointerdown", stopDemo, true);
  cw.addEventListener("keydown", stopDemo, true);

  let cx = 0, cy = 0;
  const place = (x?: any, y?: any) => { cx = x; cy = y; cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
  const rel = (el?: any, fx: any = 0.5, fy: any = 0.6) => { const r = env.rect(el), c = env.rect(cw); return [r.left - c.left + r.width * fx, r.top - c.top + r.height * fy]; };
  const move = (getEl?: any, dur: any = 380, fx?: any, fy?: any) => {
    let sx: any, sy: any, tx: any, ty: any;
    return { dur, start() { sx = cx; sy = cy; [tx, ty] = rel(getEl(), fx, fy); }, tick(p?: any) { const e = Kit.ease.inOut(p); place(sx + (tx - sx) * e, sy + (ty - sy) * e); } };
  };
  const press = (getEl?: any, act?: any) => ({
    dur: 150,
    start() { cursor.classList.remove("hv-is-click"); void cursor.offsetWidth; cursor.classList.add("hv-is-click"); getEl().classList.add("hv-is-press"); },
    end() { getEl().classList.remove("hv-is-press"); act(); },
  });
  const pause = (dur?: any) => ({ dur });
  const type = (input?: any, text?: any, cps: any = 50) => ({
    dur: (text.length / cps) * 1000,
    start() { input.value = ""; },
    tick(p?: any) { const n = Math.round(p * text.length); if (input.value.length !== n) { input.value = text.slice(0, n); input.dispatchEvent(new Event("input", { bubbles: true })); } },
  });

  function runDemo() {
    if (demo || form.hidden) return;
    const di = 2;
    const si = TIMES.findIndex((_?: any, i?: any) => i >= 3 && !taken(di, i));
    demo = timeline([
      { dur: 0, start() { const c = env.rect(cw); place(c.width * 0.7, c.height * 0.42); cursor.classList.add("hv-is-on"); } },
      pause(150),
      move(() => chips[0], 380),
      press(() => chips[0], () => pickMatter(chips[0])),
      move(() => sw, 360, 0.3),
      press(() => sw, () => setUrgent(true)),
      move(() => desc, 340, 0.25, 0.35),
      press(() => desc, () => {}),
      type(desc, "Our supplier cut us off and is holding $2.4M of receivables.", 46),
      move(() => dayBtns[di], 380),
      press(() => dayBtns[di], () => pickDay(di)),
      move(() => slotBtns[si], 320),
      press(() => slotBtns[si], () => pickSlot(si)),
      move(() => fName, 360, 0.3),
      press(() => fName, () => {
        fName.value = "Daniel Mercer"; fEmail.value = "d.mercer@northfieldsupply.com"; fPhone.value = "(617) 555-0193";
        [fName, fEmail, fPhone].forEach((i?: any) => i.classList.add("hv-is-auto"));
      }),
      pause(220),
      move(() => submit, 380, 0.4),
      press(() => submit, () => { if (validate(false)) busy(true); }),
      { dur: 0, start() { cursor.classList.remove("hv-is-on"); } },
      pause(600),
      { dur: 0, start() { if (submit.classList.contains("hv-is-busy")) confirm(false); } },
    ], () => cursor.classList.remove("hv-is-on"));
  }
  // The demo fills the form once when it scrolls in; with autoplay off (or reduced motion) it waits for a visitor.
  if (autoplay) Kit.onReveal(cw, () => env.timeout(runDemo, 200));

}

/* ================================================================ the design */
export default function HarlowVane({
  accent = "#8e3a3a",
  images = "/design/websites/harlow-vane/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: HarlowVaneProps) {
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
    frame.classList.add("hv-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#hv-top" ? 0 : from;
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
    <div ref={rootRef} className={`hv-root${flow ? " hv-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="hv-frame" style={{ "--acc": accent } as CSSProperties}>
          <div className="hv-bar hv-ov" id="hv-bar">
            <a className="hv-bar-brand" href="#hv-top">Harlow{" "}<em>&amp;</em>{" "}Vane</a>
            <nav className="hv-bar-links" aria-label="Sections">
              <a href="#hv-practices">Practices</a>
              <a href="#hv-record">Results</a>
              <a href="#hv-people">People</a>
              <a href="#hv-insights">Insights</a>
            </nav>
            <a className="hv-bar-cta" href="#hv-consult">Consultation</a>
          </div>
        <div ref={scrollRef} className="hv-scroll" data-design-scroll="">
            {/* slim bar that slides in once the hero has been scrolled away */}
            <header className="hv-hero" id="hv-top" data-progress="">
              <div className="hv-hero-pin hv-no-overflow-check">
                <div className="hv-hero-bg">
                  <img src={img("court.webp")} alt="" />
                </div>
                <p className="hv-hero-est">Est. 1987{" \u00a0·\u00a0 "}141 State Street, Boston</p>
                <div className="hv-hero-card">
                  <img className="hv-hero-photo" src={img("hero.webp")} alt="A partner in a pinstripe suit holds a fountain pen over a client file" />
                  <div className="hv-hero-shade" />
                  <nav className="hv-hero-nav" aria-label="Primary" data-r="fade" data-d="950" data-dur="900">
                    <a className="hv-mono" href="#hv-top" aria-label="Harlow & Vane, home">H<em>&amp;</em>V</a>
                    <div className="hv-hero-links">
                      <a href="#hv-practices">Practices</a>
                      <a href="#hv-record">Results</a>
                      <a href="#hv-people">People</a>
                      <a href="#hv-insights">Insights</a>
                    </div>
                    <a className="hv-hero-tel" href="tel:+16175550140">(617) 555-0140</a>
                  </nav>
                  <div className="hv-hero-foot">
                    <div className="hv-hero-body">
                      <p className="hv-hero-lede" data-r="up" data-d="1050" data-dist="20">An independent Boston firm for companies, families and the people who run them: in court, at the closing table and across generations.</p>
                      <a className="hv-pill" href="#hv-consult" data-r="up" data-d="1150" data-dist="20">Request a consultation{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></a>
                    </div>
                    <h1 className="hv-hero-name" data-split="words" data-d="380" data-stagger="110" data-dur="1200">
                      <span className="hv-ln">Harlow{" "}<em>&amp;</em></span>
                      {" "}
                      <span className="hv-ln">Vane</span>
                    </h1>
                  </div>
                </div>
              </div>
            </header>
            <main id="hv-main">
              {/* the firm */}
              <section className="hv-firm" id="hv-firm" aria-labelledby="hv-firm-h" data-stop="0">
                <div className="hv-wrap hv-grid">
                  <p className="hv-side" data-r="fade">The firm</p>
                  <div className="hv-firm-main">
                    <h2 className="hv-h-xl" id="hv-firm-h" data-split="words" data-stagger="60">Thirty-nine years of{" "}<em>quiet, decisive</em>{" "}counsel.</h2>
                    <p className="hv-lead" data-r="up" data-d="250">Harlow &amp; Vane opened on State Street in 1987, founded by two trial lawyers who believed a firm should be small enough to know every client and strong enough to take any of them to verdict. Forty-six lawyers later, it still is.</p>
                    <div className="hv-firm-cols" data-r="up" data-d="400">
                      <p>We act for founder-led and family-owned companies, their boards and the families behind them. Most of our clients came to us through another client, and most stay for decades.</p>
                      <p>Every matter is led by a partner who answers the phone. We tell you early what a case is worth and what a deal will cost, and we put both in writing.</p>
                    </div>
                  </div>
                </div>
                <div className="hv-wrap">
                  <ul className="hv-stats">
                    <li data-r="up" data-d="0">
                      <span className="hv-stat-n" data-count="39">39</span>
                      <span className="hv-stat-l">Years on State Street</span>
                    </li>
                    <li data-r="up" data-d="120">
                      <span className="hv-stat-n" data-count="46">46</span>
                      <span className="hv-stat-l">Lawyers, nineteen of them partners</span>
                    </li>
                    <li data-r="up" data-d="240">
                      <span className="hv-stat-n" data-count="1.2" data-dec="1" data-prefix="$" data-suffix="B">$1.2B</span>
                      <span className="hv-stat-l">Recovered for clients since 2010</span>
                    </li>
                    <li data-r="up" data-d="360">
                      <span className="hv-stat-n" data-count="87" data-suffix="%">87%</span>
                      <span className="hv-stat-l">Of matters resolved before trial</span>
                    </li>
                  </ul>
                </div>
              </section>
              {/* practices: the accordion table */}
              <section className="hv-prac" id="hv-practices" aria-labelledby="hv-prac-h" data-stop="0">
                <div className="hv-wrap hv-grid">
                  <p className="hv-side hv-side--dark" data-r="fade">Practices</p>
                  <div className="hv-prac-head">
                    <h2 className="hv-h-xl hv-h-xl--light" id="hv-prac-h" data-split="words">Five practices.{" "}<em>One bench.</em></h2>
                    <p className="hv-prac-intro" data-r="up" data-d="200">Litigators sit in on the deals; deal lawyers have stood in front of juries. Open a practice to see who leads it and the work it does every week.</p>
                  </div>
                </div>
                <div className="hv-wrap">
                  <div className="hv-acc" id="hv-acc">
                    <div className="hv-acc-cols" aria-hidden="true">
                      <span>No.</span>
                      <span>Practice</span>
                      <span>Lead partner</span>
                      <span>Lawyers</span>
                      <span />
                    </div>
                    <div className="hv-acc-row" data-r="up" data-d="0">
                      <h3>
                        <button className="hv-acc-btn" type="button" aria-expanded="true" aria-controls="hv-p1" id="hv-b1">
                          <span className="hv-acc-n">01</span>
                          <span className="hv-acc-name">Commercial litigation</span>
                          <span className="hv-acc-lead">Thomas Ashby</span>
                          <span className="hv-acc-size">14</span>
                          <span className="hv-acc-tog" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </button>
                      </h3>
                      <div className="hv-acc-panel hv-is-open" id="hv-p1" role="region" aria-labelledby="hv-b1">
                        <div className="hv-acc-in">
                          <div className="hv-acc-body">
                            <p>Contract, partnership and shareholder disputes, trade-secret and non-compete actions, and class-action defense. We try cases in the Business Litigation Session of the Suffolk Superior Court and in federal court across New England, and we tell clients early when a case is better settled.</p>
                            <ul className="hv-tags">
                              <li>Shareholder disputes</li>
                              <li>Trade secrets</li>
                              <li>Class-action defense</li>
                              <li>Arbitration</li>
                            </ul>
                            <a className="hv-more" href="#hv-consult">Discuss a dispute{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hv-acc-row" data-r="up" data-d="90">
                      <h3>
                        <button className="hv-acc-btn" type="button" aria-expanded="false" aria-controls="hv-p2" id="hv-b2">
                          <span className="hv-acc-n">02</span>
                          <span className="hv-acc-name">Corporate &amp; M&amp;A</span>
                          <span className="hv-acc-lead">Priya Raman</span>
                          <span className="hv-acc-size">11</span>
                          <span className="hv-acc-tog" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </button>
                      </h3>
                      <div className="hv-acc-panel" id="hv-p2" role="region" aria-labelledby="hv-b2">
                        <div className="hv-acc-in">
                          <div className="hv-acc-body">
                            <p>Sales of founder- and family-owned companies, private-equity add-ons, financings and the governance work in between. Most of our deals sit between $20 million and $400 million, where a partner still drafts the purchase agreement.</p>
                            <ul className="hv-tags">
                              <li>Sell-side M&amp;A</li>
                              <li>Private equity</li>
                              <li>Growth financing</li>
                              <li>Board governance</li>
                            </ul>
                            <a className="hv-more" href="#hv-consult">Discuss a transaction{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hv-acc-row" data-r="up" data-d="180">
                      <h3>
                        <button className="hv-acc-btn" type="button" aria-expanded="false" aria-controls="hv-p3" id="hv-b3">
                          <span className="hv-acc-n">03</span>
                          <span className="hv-acc-name">Real estate</span>
                          <span className="hv-acc-lead">Daniel Okafor</span>
                          <span className="hv-acc-size">8</span>
                          <span className="hv-acc-tog" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </button>
                      </h3>
                      <div className="hv-acc-panel" id="hv-p3" role="region" aria-labelledby="hv-b3">
                        <div className="hv-acc-in">
                          <div className="hv-acc-body">
                            <p>Acquisition, financing, leasing and permitting for owners, developers and lenders, from Back Bay brownstones to mixed-use projects on the waterfront.</p>
                            <ul className="hv-tags">
                              <li>Development &amp; permitting</li>
                              <li>Commercial leasing</li>
                              <li>Construction lending</li>
                              <li>Zoning appeals</li>
                            </ul>
                            <a className="hv-more" href="#hv-consult">Discuss a property{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hv-acc-row" data-r="up" data-d="270">
                      <h3>
                        <button className="hv-acc-btn" type="button" aria-expanded="false" aria-controls="hv-p4" id="hv-b4">
                          <span className="hv-acc-n">04</span>
                          <span className="hv-acc-name">Private clients &amp; estates</span>
                          <span className="hv-acc-lead">Helen Marsh</span>
                          <span className="hv-acc-size">7</span>
                          <span className="hv-acc-tog" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </button>
                      </h3>
                      <div className="hv-acc-panel" id="hv-p4" role="region" aria-labelledby="hv-b4">
                        <div className="hv-acc-in">
                          <div className="hv-acc-body">
                            <p>Estate plans, trusts and succession for families who own businesses, property and collections, and the fiduciary litigation that sometimes follows.</p>
                            <ul className="hv-tags">
                              <li>Trusts &amp; estates</li>
                              <li>Business succession</li>
                              <li>Probate</li>
                              <li>Fiduciary disputes</li>
                            </ul>
                            <a className="hv-more" href="#hv-consult">Discuss a family matter{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hv-acc-row" data-r="up" data-d="360">
                      <h3>
                        <button className="hv-acc-btn" type="button" aria-expanded="false" aria-controls="hv-p5" id="hv-b5">
                          <span className="hv-acc-n">05</span>
                          <span className="hv-acc-name">Employment</span>
                          <span className="hv-acc-lead">Julian Reyes</span>
                          <span className="hv-acc-size">6</span>
                          <span className="hv-acc-tog" aria-hidden="true">
                            <i />
                            <i />
                          </span>
                        </button>
                      </h3>
                      <div className="hv-acc-panel" id="hv-p5" role="region" aria-labelledby="hv-b5">
                        <div className="hv-acc-in">
                          <div className="hv-acc-body">
                            <p>Counsel to employers on executive agreements, internal investigations and restrictive covenants, and defense of the claims that reach the MCAD and the courts.</p>
                            <ul className="hv-tags">
                              <li>Executive agreements</li>
                              <li>Investigations</li>
                              <li>Restrictive covenants</li>
                              <li>Discrimination defense</li>
                            </ul>
                            <a className="hv-more" href="#hv-consult">Discuss an employment issue{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/* pinned scene: two-tone headline over three strips */}
              <section className="hv-scene" id="hv-scene" data-progress="" aria-labelledby="hv-scene-h" data-stop="0">
                <div className="hv-scene-pin">
                  <p className="hv-side hv-scene-side">Two disciplines, one firm</p>
                  <h2 className="hv-two" id="hv-scene-h">
                    <span className="hv-tl hv-l1">
                      <span className="hv-tli"><span className="hv-kern">W</span>e try{" "}<em>cases.</em></span>
                    </span>
                    <span className="hv-tl hv-l2">
                      <span className="hv-tli"><span className="hv-kern">W</span>e close{" "}<em>deals.</em></span>
                    </span>
                  </h2>
                  <div className="hv-strips">
                    <figure className="hv-strip hv-s1" data-r="clip" data-d="0" data-dur="1200">
                      <img src={img("library.webp")} alt="A marble bust in the firm's library, shelves of leather-bound reports behind it" />
                      <div className="hv-ghost" aria-hidden="true">
                        <p className="hv-two">
                          <span className="hv-tl hv-l1">
                            <span className="hv-tli"><span className="hv-kern">W</span>e try{" "}<em>cases.</em></span>
                          </span>
                          <span className="hv-tl hv-l2">
                            <span className="hv-tli"><span className="hv-kern">W</span>e close{" "}<em>deals.</em></span>
                          </span>
                        </p>
                      </div>
                      <figcaption>The library, ninth floor</figcaption>
                    </figure>
                    <figure className="hv-strip hv-s2" data-r="clip" data-d="140" data-dur="1200">
                      <img src={img("team.webp")} alt="Three lawyers talking in a glass corridor" />
                      <div className="hv-ghost" aria-hidden="true">
                        <p className="hv-two">
                          <span className="hv-tl hv-l1">
                            <span className="hv-tli"><span className="hv-kern">W</span>e try{" "}<em>cases.</em></span>
                          </span>
                          <span className="hv-tl hv-l2">
                            <span className="hv-tli"><span className="hv-kern">W</span>e close{" "}<em>deals.</em></span>
                          </span>
                        </p>
                      </div>
                      <figcaption>Corporate floor, State Street</figcaption>
                    </figure>
                    <figure className="hv-strip hv-s3" data-r="clip" data-d="280" data-dur="1200">
                      <img src={img("court.webp")} alt="Corinthian columns of a courthouse portico" />
                      <div className="hv-ghost" aria-hidden="true">
                        <p className="hv-two">
                          <span className="hv-tl hv-l1">
                            <span className="hv-tli"><span className="hv-kern">W</span>e try{" "}<em>cases.</em></span>
                          </span>
                          <span className="hv-tl hv-l2">
                            <span className="hv-tli"><span className="hv-kern">W</span>e close{" "}<em>deals.</em></span>
                          </span>
                        </p>
                      </div>
                      <figcaption>In court, every week</figcaption>
                    </figure>
                  </div>
                  <p className="hv-scene-copy" data-r="up" data-d="500">A dispute often begins inside a contract, and a good contract is written by someone who has seen one fail in court. A matter moves between our floors without ever changing hands.</p>
                </div>
              </section>
              {/* partner */}
              <section className="hv-partner" id="hv-people" aria-labelledby="hv-partner-h" data-stop="0">
                <div className="hv-wrap hv-partner-grid">
                  <div className="hv-imgframe hv-partner-photo" data-r="clip" data-dur="1300">
                    <img src={img("partner.webp")} alt="Catherine Vane, founding and managing partner, in the State Street lobby" data-px="-0.08" />
                  </div>
                  <div className="hv-partner-copy">
                    <p className="hv-side hv-side--dark" data-r="fade">Managing partner</p>
                    <blockquote className="hv-quote">
                      <p id="hv-partner-h" data-split="words" data-stagger="45">“<span className="hv-kern">W</span>e prepare every matter as if it will go to trial.{" "}<em>That is usually why it doesn’t.”</em></p>
                    </blockquote>
                    <p className="hv-who" data-r="up" data-d="350"><strong>Catherine Vane</strong>{" "}Founding &amp; managing partner</p>
                    <dl className="hv-creds" data-r="up" data-d="480">
                      <div>
                        <dt>Admitted</dt>
                        <dd>Massachusetts, New York, U.S. Court of Appeals for the First Circuit</dd>
                      </div>
                      <div>
                        <dt>Practice</dt>
                        <dd>Commercial trials, board and shareholder disputes</dd>
                      </div>
                      <div>
                        <dt>At the firm</dt>
                        <dd>Co-founded Harlow &amp; Vane in 1987; has tried 61 cases to verdict</dd>
                      </div>
                    </dl>
                    <a className="hv-more hv-more--light" href="#hv-consult" data-r="up" data-d="560">Meet all nineteen partners{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                  </div>
                </div>
              </section>
              {/* results */}
              <section className="hv-record" id="hv-record" aria-labelledby="hv-record-h" data-stop="0">
                <div className="hv-wrap hv-grid">
                  <p className="hv-side" data-r="fade">Selected results</p>
                  <div className="hv-record-head">
                    <h2 className="hv-h-xl" id="hv-record-h" data-split="words">The record,{" "}<em>plainly stated.</em></h2>
                  </div>
                </div>
                <div className="hv-wrap">
                  <ol className="hv-cards">
                    <li className="hv-card" data-r="up" data-d="0">
                      <span className="hv-card-i">01</span>
                      <p className="hv-card-big">$48.5M</p>
                      <p className="hv-card-t">Jury verdict for a medical-device maker against a former distributor for breach of contract and misappropriation.</p>
                      <p className="hv-card-m">Commercial litigation · 2025</p>
                    </li>
                    <li className="hv-card" data-r="up" data-d="110">
                      <span className="hv-card-i">02</span>
                      <p className="hv-card-big">$310M</p>
                      <p className="hv-card-t">Sale of a third-generation family logistics group to a strategic buyer, signed to closed in 71 days.</p>
                      <p className="hv-card-m">Corporate &amp; M&amp;A · 2024</p>
                    </li>
                    <li className="hv-card" data-r="up" data-d="220">
                      <span className="hv-card-i">03</span>
                      <p className="hv-card-big">
                        <em>Dismissed</em>
                      </p>
                      <p className="hv-card-t">Putative wage class action against a regional hospital network, dismissed with prejudice at summary judgment.</p>
                      <p className="hv-card-m">Employment · 2025</p>
                    </li>
                    <li className="hv-card" data-r="up" data-d="330">
                      <span className="hv-card-i">04</span>
                      <p className="hv-card-big">212 homes</p>
                      <p className="hv-card-t">Permitting and $96M in construction financing for a mixed-use building on the Fort Point Channel.</p>
                      <p className="hv-card-m">Real estate · 2023</p>
                    </li>
                  </ol>
                  <p className="hv-disclaim">Prior results do not guarantee a similar outcome.</p>
                </div>
              </section>
              {/* insights */}
              <section className="hv-insights" id="hv-insights" aria-labelledby="hv-ins-h" data-stop="0">
                <div className="hv-wrap hv-grid">
                  <p className="hv-side" data-r="fade">Insights</p>
                  <div className="hv-ins-main">
                    <h2 className="hv-h-md" id="hv-ins-h" data-r="up">Notes from the ninth floor</h2>
                    <ul className="hv-ins">
                      <li data-r="up" data-d="80">
                        <a href="#hv-insights">
                          <span className="hv-ins-d">Nov 2026</span>
                          <span className="hv-ins-c">Corporate &amp; M&amp;A</span>
                          <span className="hv-ins-t">Earn-outs: who actually gets paid, and when</span>
                          <span className="hv-ins-r">8 min</span>
                        </a>
                      </li>
                      <li data-r="up" data-d="160">
                        <a href="#hv-insights">
                          <span className="hv-ins-d">Oct 2026</span>
                          <span className="hv-ins-c">Commercial litigation</span>
                          <span className="hv-ins-t">Before you sue a supplier: the first thirty days</span>
                          <span className="hv-ins-r">6 min</span>
                        </a>
                      </li>
                      <li data-r="up" data-d="240">
                        <a href="#hv-insights">
                          <span className="hv-ins-d">Sep 2026</span>
                          <span className="hv-ins-c">Private clients</span>
                          <span className="hv-ins-t">Keeping the family company in the family</span>
                          <span className="hv-ins-r">7 min</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
              {/* the widget */}
              <section className="hv-consult" id="hv-consult" aria-labelledby="hv-consult-h" data-stop="0">
                <div className="hv-wrap hv-consult-grid">
                  <div className="hv-consult-copy">
                    <p className="hv-side" data-r="fade">Consultation</p>
                    <h2 className="hv-h-xl" id="hv-consult-h" data-split="words">Tell us what is{" "}<em>at stake.</em></h2>
                    <p className="hv-consult-p" data-r="up" data-d="200">A partner reads every request the same business day. First consultations last thirty minutes, by phone or at State Street, and carry no fee.</p>
                    <ol className="hv-steps" data-r="up" data-d="320">
                      <li><span>01</span>Conflict check, same day</li>
                      <li><span>02</span>A thirty-minute call with a partner</li>
                      <li><span>03</span>Engagement letter and a written fee estimate</li>
                    </ol>
                    <p className="hv-urgent-line" data-r="up" data-d="420">Already a client with an emergency?{" "}<a href="tel:+16175550140">(617) 555-0140</a>, answered day and night.</p>
                  </div>
                  <div className="hv-cw" id="hv-cw" data-r="up" data-d="100" data-dist="30">
                    <div className="hv-cw-head">
                      <p className="hv-cw-title">Request a confidential consultation</p>
                      <p className="hv-cw-secure"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4.5" y="9" width="11" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>Private &amp; encrypted</p>
                    </div>
                    <form className="hv-cw-form" id="hv-cw-form" noValidate>
                      <fieldset className="hv-cw-block">
                        <legend className="hv-lbl"><span className="hv-n">01</span>Type of matter</legend>
                        <div className="hv-chips" id="hv-chips">
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Commercial litigation">Commercial litigation</button>
                          {" "}
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Corporate & M&A">Corporate &amp; M&amp;A</button>
                          {" "}
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Real estate">Real estate</button>
                          {" "}
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Private clients & estates">Private clients</button>
                          {" "}
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Employment">Employment</button>
                          {" "}
                          <button type="button" className="hv-chip" aria-pressed="false" data-v="Something else">Other</button>
                        </div>
                        <p className="hv-err" id="hv-err-matter" />
                      </fieldset>
                      <div className="hv-cw-two">
                        <div className="hv-cw-col">
                          <div className="hv-urgent">
                            <div>
                              <p className="hv-lbl" id="hv-urg-l">Is this time-sensitive?</p>
                              <p className="hv-hint" id="hv-urg-h">A hearing, deadline or closing within 14 days.</p>
                            </div>
                            <button type="button" className="hv-switch" id="hv-urgent" role="switch" aria-checked="false" aria-labelledby="hv-urg-l" aria-describedby="hv-urg-h">
                              <span className="hv-knob" />
                              <span className="hv-sw-txt" aria-hidden="true">No</span>
                            </button>
                          </div>
                          <label className="hv-field hv-field--area">
                            <span className="hv-lbl"><span className="hv-n">02</span>What has happened, in a sentence or two</span>
                            {" "}
                            <textarea id="hv-desc" rows={3} maxLength={280} placeholder="No names or documents yet, please." />
                            {" "}
                            <span className="hv-count" id="hv-count" aria-live="polite">0 / 280</span>
                          </label>
                        </div>
                        <div className="hv-cw-col hv-cw-contact">
                          <label className="hv-field">
                            <span className="hv-lbl">Full name</span>
                            <input id="hv-f-name" type="text" autoComplete="name" />
                            <span className="hv-err" id="hv-err-name" />
                          </label>
                          {" "}
                          <label className="hv-field">
                            <span className="hv-lbl">Email</span>
                            <input id="hv-f-email" type="email" autoComplete="email" inputMode="email" />
                            <span className="hv-err" id="hv-err-email" />
                          </label>
                          {" "}
                          <label className="hv-field">
                            <span className="hv-lbl">Phone{" "}<i>(optional)</i></span>
                            <input id="hv-f-phone" type="tel" autoComplete="tel" inputMode="tel" />
                            <span className="hv-err" id="hv-err-phone" />
                          </label>
                        </div>
                      </div>
                      <fieldset className="hv-cw-block">
                        <legend className="hv-lbl"><span className="hv-n">03</span>Choose a thirty-minute call{" "}<span className="hv-tz">Boston time</span></legend>
                        <div className="hv-days" id="hv-days" />
                        <div className="hv-slots" id="hv-slots" />
                        <p className="hv-err" id="hv-err-slot" />
                      </fieldset>
                      <div className="hv-cw-foot">
                        <p className="hv-conflict">
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M10 2.5 3.5 5v4.6c0 4 2.8 6.9 6.5 7.9 3.7-1 6.5-3.9 6.5-7.9V5L10 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                            <path d="m7 10 2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                          <span><strong>Conflict check first.</strong>{" "}We confirm we are free to act for you before we discuss details. Please do not send documents yet.</span>
                        </p>
                        <button type="submit" className="hv-btn" id="hv-submit">
                          <span className="hv-btn-t">Request consultation</span>
                          <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                        </button>
                      </div>
                    </form>
                    <div className="hv-cw-done" id="hv-cw-done" hidden tabIndex={-1}>
                      <svg className="hv-seal" viewBox="0 0 64 64" aria-hidden="true">
                        <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        <path d="m20 33 8 8 16-17" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <p className="hv-done-k">Request received</p>
                      <p className="hv-done-h">Thank you,{" "}<span id="hv-d-name">Daniel</span>.</p>
                      <dl className="hv-done-list">
                        <div>
                          <dt>Reference</dt>
                          <dd id="hv-d-ref" className="hv-ref">HV-2611-0000</dd>
                        </div>
                        <div>
                          <dt>Matter</dt>
                          <dd id="hv-d-matter">Commercial litigation</dd>
                        </div>
                        <div>
                          <dt>Your call</dt>
                          <dd id="hv-d-slot">Wednesday 2 December, 10:30 to 11:00</dd>
                        </div>
                        <div>
                          <dt>Priority</dt>
                          <dd id="hv-d-urgent">Standard</dd>
                        </div>
                        <div>
                          <dt>Conflict check</dt>
                          <dd><span className="hv-dot-live" />Under way. A partner will confirm by email before 5 pm.</dd>
                        </div>
                      </dl>
                      <div className="hv-done-btns">
                        <button type="button" className="hv-btn hv-btn--ghost" id="hv-ics">Add to calendar</button>
                        {" "}
                        <button type="button" className="hv-btn" id="hv-again">Start another request</button>
                      </div>
                    </div>
                    <div className="hv-cursor" id="hv-cursor" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 3l14 8.2-6.1 1.3L10 18.6 5 3Z" fill="#191414" stroke="#fbf8f2" strokeWidth="1.4" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </section>
            </main>
            <footer className="hv-foot" data-stop="0">
              <div className="hv-wrap hv-foot-top">
                <div className="hv-foot-col">
                  <p className="hv-foot-k">Office</p>
                  <p>141 State Street, Ninth Floor<br />Boston, Massachusetts 02109</p>
                </div>
                <div className="hv-foot-col">
                  <p className="hv-foot-k">Contact</p>
                  <p>
                    <a href="tel:+16175550140">(617) 555-0140</a>
                    <br />
                    <a href="mailto:counsel@harlowvane.com">counsel@harlowvane.com</a>
                  </p>
                </div>
                <div className="hv-foot-col">
                  <p className="hv-foot-k">Hours</p>
                  <p>Monday to Friday, 8 am to 6:30 pm<br />Clients reach a partner at any hour</p>
                </div>
                <div className="hv-foot-col">
                  <p className="hv-foot-k">Firm</p>
                  <p><a href="#hv-practices">Practices</a>{" "}·{" "}<a href="#hv-people">People</a>{" "}·{" "}<a href="#hv-insights">Insights</a><br /><a href="#hv-consult">Request a consultation</a></p>
                </div>
              </div>
              <p className="hv-foot-mark" aria-hidden="true" data-split="words" data-stagger="120">Harlow{" "}<em>&amp;</em>{" "}Vane</p>
              <div className="hv-wrap hv-foot-legal">
                <p>© 2026 Harlow &amp; Vane LLP. Attorney advertising.</p>
                <p>Contacting us does not create an attorney-client relationship.</p>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Inter+Tight:ital,wght@0,300..800;1,300..800&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.hv-root *, .hv-root *::before, .hv-root *::after { box-sizing: border-box; }
.hv-root > .hv-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.hv-root .hv-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.hv-root img, .hv-root video, .hv-root svg { display: block; max-width: 100%; }
.hv-root img { object-fit: cover; }
.hv-root button, .hv-root input, .hv-root select, .hv-root textarea { font: inherit; color: inherit; }
.hv-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.hv-root a { color: inherit; text-decoration: none; }
.hv-root h1, .hv-root h2, .hv-root h3, .hv-root h4, .hv-root p, .hv-root figure, .hv-root ul, .hv-root ol { margin: 0; padding: 0; }
.hv-root ul, .hv-root ol { list-style: none; }
.hv-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.hv-root .hv-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.hv-root .hv-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.hv-root .hv-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.hv-root .hv-imgframe { position: relative; overflow: hidden; }
.hv-root .hv-imgframe > img { width: 100%; height: 100%; }
.hv-root .hv-imgframe > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .hv-root [data-marquee] { transform: none !important; }
  /* every keyframe lands on its last frame at once, nothing loops */
  .hv-root *, .hv-root *::before, .hv-root *::after { animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}

/* Harlow & Vane: oxblood, cream and a didone that carries the page */
.hv-root > .hv-frame {
  --ox: #2a0e10;
  --bd: #5e1f22;
  --acc: #8e3a3a;
  --cream: #f6f1e7;
  --paper: #fbf8f2;
  --ink: #191414;
  --stone: #8b817a;
  --stone-d: #675d56;
  --line: rgba(25, 20, 20, 0.16);
  --line-l: rgba(246, 241, 231, 0.18);
  --serif: "Bodoni Moda", "Didot", "Bodoni 72", Georgia, serif;
  --sans: "Inter Tight", "Helvetica Neue", Arial, sans-serif;
  --pad: clamp(16px, 4cqi, 64px);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --sec: clamp(68px, 7.2cqi, 108px);
}

.hv-root > .hv-frame { background: var(--ox); }
.hv-root .hv-scroll { background: var(--paper); color: var(--ink); font-family: var(--sans); font-size: 17px; line-height: 1.55; }
/* the slim bar sits above the scroller, so it takes the body's type here */
.hv-root .hv-ov { color: var(--ink); font-family: var(--sans); font-size: 17px; line-height: 1.55; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
.hv-root em { font-style: italic; }
.hv-root ::selection { background: var(--acc); color: var(--cream); }

.hv-root .hv-skip { position: absolute; left: 12px; top: -60px; z-index: 100; background: var(--cream); color: var(--ink); padding: 10px 14px; }
.hv-root .hv-skip:focus { top: 12px; }

.hv-root .hv-wrap { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 var(--pad); }
.hv-root .hv-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; }

/* the small "● Label" beside each section */
.hv-root .hv-side { grid-column: 1 / 4; font-size: 14px; letter-spacing: 0.01em; color: var(--stone-d); display: flex; align-items: center; gap: 10px; height: max-content; padding-top: 0.9em; }
.hv-root .hv-side::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--acc); flex: none; }
.hv-root .hv-side--dark { color: rgba(246, 241, 231, 0.72); }
.hv-root .hv-side--dark::before { background: #c46a62; }

.hv-root .hv-h-xl { font-family: var(--serif); font-weight: 400; font-size: clamp(42px, 5.5cqi, 88px); line-height: 1.02; letter-spacing: -0.018em; color: var(--bd); }
.hv-root .hv-h-xl em { color: var(--acc); }
.hv-root .hv-h-xl--light { color: var(--cream); }
.hv-root .hv-h-xl--light em { color: #e2a99f; }
.hv-root .hv-h-md { font-family: var(--serif); font-weight: 400; font-size: clamp(32px, 3.3cqi, 50px); line-height: 1.05; letter-spacing: -0.01em; color: var(--bd); }

.hv-root .hv-more { display: inline-flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 500; color: var(--cream); border-bottom: 1px solid currentColor; padding-bottom: 3px; width: max-content; }
.hv-root .hv-more svg { width: 18px; height: 18px; transition: transform 0.5s var(--ease); }
.hv-root .hv-more:hover svg { transform: translateX(4px); }

/* ---------------------------------------------------------------- slim bar */
.hv-root .hv-bar { position: absolute; z-index: 50; top: 0; left: 0; right: 0; height: 58px; display: flex; align-items: center; gap: 32px; padding: 0 var(--pad); background: rgba(42, 14, 16, 0.94); color: var(--cream); backdrop-filter: blur(10px); transform: translateY(-101%); transition: transform 0.8s var(--ease); }
.hv-root .hv-bar.hv-is-on { transform: none; }
.hv-root .hv-bar-brand { font-family: var(--serif); font-size: 23px; letter-spacing: -0.01em; }
.hv-root .hv-bar-brand em { color: #e2a99f; }
.hv-root .hv-bar-links { display: flex; gap: 28px; margin-left: auto; font-size: 15px; }
.hv-root .hv-bar-links a { opacity: 0.82; transition: opacity 0.3s; }
.hv-root .hv-bar-links a:hover { opacity: 1; }
.hv-root .hv-bar-cta { font-size: 15px; font-weight: 500; background: var(--cream); color: var(--ox); padding: 8px 16px; border-radius: 999px; }

/* ---------------------------------------------------------------- hero */
.hv-root .hv-hero { --pin: 0; position: relative; height: calc(var(--design-h, 100svh) * 1.32); background: var(--ink); color: var(--cream);
  --ct: calc(var(--design-h, 100svh) * 0.17); --cx: 4cqi; --cb: calc(var(--design-h, 100svh) * 0.07); }
.hv-root .hv-hero-pin { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); overflow: hidden; }
.hv-root .hv-hero-bg { position: absolute; inset: 0; transform: scale(calc(1 + var(--pin) * 0.1)); }
.hv-root .hv-hero-bg img { width: 100%; height: 100%; object-position: 28% 30%; filter: grayscale(1) contrast(1.06) brightness(0.98); transform: scale(1.16); }
.hv-root .hv-is-in .hv-hero-bg img { animation: hv-bgIn 2.2s var(--ease) both; }
@keyframes hv-bgIn { from { transform: scale(1.16); filter: grayscale(1) brightness(0.7) contrast(1.06); } to { transform: scale(1); } }
.hv-root .hv-hero-est { position: absolute; top: calc(var(--ct) * 0.5 - 10px); right: var(--cx); font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink); font-weight: 500; opacity: 0; }
.hv-root .hv-is-in .hv-hero-est { animation: hv-fadeIn 1.2s 0.9s var(--ease) both; }
.hv-root .hv-hero-est.hv-is-done { opacity: calc(1 - var(--pin) * 3); animation: none; }
@keyframes hv-fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

.hv-root .hv-hero-card { position: absolute; overflow: hidden; background: #120e10;
  top: calc(var(--ct) * (1 - var(--pin))); bottom: calc(var(--cb) * (1 - var(--pin)));
  left: calc(var(--cx) * (1 - var(--pin))); right: calc(var(--cx) * (1 - var(--pin)));
  display: flex; flex-direction: column; justify-content: space-between;
  clip-path: inset(48% 0 48% 0); box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.6); }
.hv-root .hv-is-in .hv-hero-card { animation: hv-cardIn 1.3s 0.1s var(--ease) both; }
@keyframes hv-cardIn { from { clip-path: inset(48% 0 48% 0); } to { clip-path: inset(0 0 0 0); } }
.hv-root .hv-hero-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-position: 62% 42%; transform: scale(1.24); filter: saturate(0.85) contrast(1.04); }
.hv-root .hv-is-in .hv-hero-photo { animation: hv-photoIn 2s 0.1s var(--ease) both; }
@keyframes hv-photoIn { from { transform: scale(1.24); } to { transform: scale(1.02); } }
.hv-root .hv-hero-shade { position: absolute; inset: 0; background:
  linear-gradient(to top, rgba(14, 9, 10, 0.86) 0%, rgba(14, 9, 10, 0.35) 42%, rgba(14, 9, 10, 0.05) 62%, rgba(14, 9, 10, 0.45) 100%),
  linear-gradient(to right, rgba(14, 9, 10, 0.55), rgba(14, 9, 10, 0) 55%); }

.hv-root .hv-hero-nav { position: relative; z-index: 2; display: flex; align-items: center; gap: 40px; padding: clamp(18px, calc(var(--design-h, 100svh) * 0.034), 34px) clamp(20px, 4cqi, 60px) 0; font-size: 15px; }
.hv-root .hv-mono { font-family: var(--serif); font-size: 26px; letter-spacing: -0.02em; }
.hv-root .hv-mono em { color: #e2a99f; }
.hv-root .hv-hero-links { display: flex; gap: 30px; }
.hv-root .hv-hero-links a, .hv-root .hv-hero-tel { opacity: 0.86; transition: opacity 0.3s; }
.hv-root .hv-hero-links a:hover, .hv-root .hv-hero-tel:hover { opacity: 1; }
.hv-root .hv-hero-tel { margin-left: auto; font-variant-numeric: tabular-nums; }

.hv-root .hv-hero-foot { position: relative; z-index: 2; padding: 0 clamp(20px, 4cqi, 60px) clamp(8px, calc(var(--design-h, 100svh) * 0.022), 26px); }
.hv-root .hv-hero-body { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; margin-bottom: clamp(4px, calc(var(--design-h, 100svh) * 0.01), 14px); }
.hv-root .hv-hero-lede { max-width: 400px; font-size: 17px; line-height: 1.5; color: rgba(246, 241, 231, 0.92); }
.hv-root .hv-pill { display: inline-flex; align-items: center; gap: 12px; padding: 13px 24px; border: 1px solid rgba(246, 241, 231, 0.7); border-radius: 999px; font-family: var(--serif); font-size: 21px; color: var(--cream); white-space: nowrap; transition: background 0.4s var(--ease), color 0.4s var(--ease); }
.hv-root .hv-pill svg { width: 20px; height: 20px; }
.hv-root .hv-pill:hover { background: var(--cream); color: var(--ox); }
.hv-root .hv-hero-name { font-family: var(--serif); font-weight: 400; font-size: clamp(64px, 12.9cqi, 232px); line-height: 0.92; letter-spacing: -0.025em; white-space: nowrap; margin-left: -0.04em; }
.hv-root .hv-hero-name em { font-style: italic; color: #e9b8ad; }

/* ---------------------------------------------------------------- the firm */
.hv-root .hv-firm { position: relative; z-index: 2; background: var(--paper); padding: var(--sec) 0 calc(var(--sec) * 0.7); }
.hv-root .hv-firm-main { grid-column: 4 / 13; }
.hv-root .hv-firm .hv-h-xl { max-width: 20ch; }
.hv-root .hv-lead { margin-top: 36px; max-width: 780px; font-size: clamp(19px, 1.65cqi, 24px); line-height: 1.45; color: var(--ink); }
.hv-root .hv-firm-cols { margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; gap: 32px; max-width: 780px; color: #3d3533; }
.hv-root .hv-stats { margin-top: clamp(48px, 5cqi, 72px); display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); }
.hv-root .hv-stats li { padding: 28px 24px 0 0; border-right: 1px solid var(--line); margin-right: 24px; }
.hv-root .hv-stats li:last-child { border-right: 0; margin-right: 0; }
.hv-root .hv-stat-n, .hv-root .hv-card-big, .hv-root .hv-day b, .hv-root .hv-ref { font-variation-settings: "opsz" 18; }
.hv-root .hv-stat-n { display: block; font-family: var(--serif); font-size: clamp(56px, 6.4cqi, 104px); line-height: 1; letter-spacing: -0.03em; color: var(--bd); font-variant-numeric: lining-nums tabular-nums; }
.hv-root .hv-stat-l { display: block; margin-top: 14px; font-size: 16px; color: var(--stone-d); max-width: 22ch; }

/* ---------------------------------------------------------------- practices */
.hv-root .hv-prac { position: relative; z-index: 2; background: var(--ox); color: var(--cream); padding: var(--sec) 0; }
.hv-root .hv-prac-head { grid-column: 4 / 13; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; align-items: end; }
.hv-root .hv-prac-intro { color: rgba(246, 241, 231, 0.78); max-width: 40ch; }
.hv-root .hv-acc { margin-top: clamp(48px, 5cqi, 76px); }
.hv-root .hv-acc-cols, .hv-root .hv-acc-btn { display: grid; grid-template-columns: 90px minmax(0, 1.7fr) minmax(0, 1fr) 110px 36px; align-items: center; column-gap: 24px; }
.hv-root .hv-acc-cols { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(246, 241, 231, 0.6); padding-bottom: 14px; border-bottom: 1px solid var(--line-l); }
.hv-root .hv-acc-row { border-bottom: 1px solid var(--line-l); }
.hv-root .hv-acc-row h3 { font: inherit; }
.hv-root .hv-acc-btn { width: 100%; text-align: left; padding: 18px 0; color: var(--cream); }
.hv-root .hv-acc-n { font-size: 15px; color: rgba(246, 241, 231, 0.6); font-variant-numeric: tabular-nums; }
.hv-root .hv-acc-name { font-family: var(--serif); font-size: clamp(26px, 2.5cqi, 38px); line-height: 1.1; letter-spacing: -0.01em; transition: transform 0.6s var(--ease), color 0.4s; }
.hv-root .hv-acc-lead, .hv-root .hv-acc-size { font-size: 16px; color: rgba(246, 241, 231, 0.8); }
.hv-root .hv-acc-tog { position: relative; width: 32px; height: 32px; background: var(--acc); justify-self: end; transition: background 0.4s; }
.hv-root .hv-acc-tog i { position: absolute; left: 50%; top: 50%; width: 12px; height: 1.5px; background: var(--cream); transform: translate(-50%, -50%); transition: transform 0.6s var(--ease); }
.hv-root .hv-acc-tog i + i { transform: translate(-50%, -50%) rotate(90deg); }
.hv-root .hv-acc-btn:hover .hv-acc-name { transform: translateX(8px); }
.hv-root .hv-acc-btn:hover .hv-acc-tog { background: #a94a46; }
.hv-root .hv-acc-btn[aria-expanded="true"] .hv-acc-tog i + i { transform: translate(-50%, -50%) rotate(0deg); }
.hv-root .hv-acc-btn[aria-expanded="true"] .hv-acc-name { color: #f2c6bb; }
.hv-root .hv-acc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.9s var(--ease); }
.hv-root .hv-acc-panel.hv-is-open { grid-template-rows: 1fr; }
.hv-root .hv-acc-in { overflow: hidden; min-height: 0; }
.hv-root .hv-acc-body { display: grid; grid-template-columns: 90px minmax(0, 1.7fr) minmax(0, 1fr) 110px 36px; column-gap: 24px; padding: 0 0 30px; opacity: 0; transform: translateY(-8px); transition: opacity 0.6s, transform 0.8s var(--ease); }
.hv-root .hv-acc-panel.hv-is-open .hv-acc-body { opacity: 1; transform: none; transition-delay: 0.15s; }
.hv-root .hv-acc-body p { grid-column: 2; color: rgba(246, 241, 231, 0.84); max-width: 58ch; }
.hv-root .hv-acc-body .hv-tags { grid-column: 3 / 6; display: flex; flex-wrap: wrap; gap: 8px; align-content: start; }
.hv-root .hv-acc-body .hv-more { grid-column: 2; margin-top: 20px; }
.hv-root .hv-tags li { font-size: 14px; padding: 6px 12px; border: 1px solid rgba(246, 241, 231, 0.28); border-radius: 999px; color: rgba(246, 241, 231, 0.9); }

/* ---------------------------------------------------------------- scene */
.hv-root .hv-scene { --pin: 0; position: relative; height: calc(var(--design-h, 100svh) * 1.45); background: var(--cream); }
.hv-root .hv-scene-pin { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); overflow: hidden; }
.hv-root .hv-scene-side { position: absolute; top: clamp(70px, calc(var(--design-h, 100svh) * 0.12), 120px); left: var(--pad); }
.hv-root .hv-two { position: absolute; z-index: 1; left: var(--pad); top: calc(var(--design-h, 100svh) * 0.3); font-family: var(--serif); font-weight: 400; font-size: clamp(52px, 9.4cqi, 150px); line-height: 0.98; letter-spacing: -0.03em; color: var(--ink); white-space: nowrap; margin: 0; }
.hv-root .hv-two em { color: var(--acc); }
.hv-root .hv-tl { display: block; clip-path: inset(-0.3em -100cqi 0 -100cqi); padding-bottom: 0.1em; margin-bottom: -0.1em; }
.hv-root .hv-kern { margin-right: -0.1em; }
.hv-root .hv-tli { display: inline-block; transform: translate3d(var(--tx, 0), calc(var(--rise, 1) * 105%), 0); }
.hv-root .hv-l1 .hv-tli { --tx: calc((var(--pin) - 0.25) * 11cqi); }
.hv-root .hv-l2 .hv-tli { --tx: calc((0.7 - var(--pin)) * 11cqi); }
.hv-root .hv-scene-pin .hv-two .hv-tli { transition: none; }
.hv-root .hv-strips { position: absolute; z-index: 2; top: 0; bottom: 0; right: var(--pad); width: min(56cqi, 820px); display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(10px, 1.6cqi, 24px); pointer-events: none; }
.hv-root .hv-strip { position: relative; overflow: hidden; align-self: start; background: #2b2220; }
.hv-root .hv-strip img { width: 100%; height: 100%; filter: sepia(0.28) contrast(1.04); }
.hv-root .hv-s1 { height: calc(var(--design-h, 100svh) * 0.66); margin-top: calc(var(--design-h, 100svh) * 0.22); transform: translateY(calc((0.5 - var(--pin)) * calc(var(--design-h, 100svh) * 0.26))); }
.hv-root .hv-s2 { height: calc(var(--design-h, 100svh) * 0.72); margin-top: calc(var(--design-h, 100svh) * 0.12); transform: translateY(calc((0.5 - var(--pin)) * calc(var(--design-h, 100svh) * 0.44))); }
.hv-root .hv-s3 { height: calc(var(--design-h, 100svh) * 0.64); margin-top: calc(var(--design-h, 100svh) * 0.26); transform: translateY(calc((0.5 - var(--pin)) * calc(var(--design-h, 100svh) * 0.32))); }
.hv-root .hv-s1 img { object-position: 30% 50%; }
.hv-root .hv-s2 img { object-position: 50% 40%; filter: sepia(0.3) contrast(1.06) brightness(0.74); }
.hv-root .hv-s3 img { object-position: 36% 60%; filter: sepia(0.4) contrast(1.1) brightness(0.68); }
.hv-root .hv-strip figcaption { position: absolute; left: 14px; right: 14px; bottom: 12px; z-index: 3; font-size: 13px; color: var(--cream); letter-spacing: 0.02em; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5); }
.hv-root .hv-strip::after { content: ""; position: absolute; inset: 0; z-index: 1; background: linear-gradient(to top, rgba(20, 12, 12, 0.62), rgba(20, 12, 12, 0.2) 35%, rgba(20, 12, 12, 0.2)); }
.hv-root .hv-ghost { position: absolute; left: 0; top: 0; z-index: 2; pointer-events: none; will-change: transform; }
.hv-root .hv-ghost .hv-two { position: static; color: #fbf6ee; text-shadow: 0 2px 24px rgba(20, 10, 10, 0.35); }
.hv-root .hv-ghost .hv-two em { color: #f0c4b8; }
.hv-root .hv-scene-copy { position: absolute; z-index: 3; left: var(--pad); bottom: clamp(48px, calc(var(--design-h, 100svh) * 0.09), 96px); max-width: 420px; font-size: 18px; color: #3d3533; }

/* ---------------------------------------------------------------- partner */
.hv-root .hv-partner { position: relative; z-index: 2; background: var(--bd); color: var(--cream); padding: var(--sec) 0; }
.hv-root .hv-partner-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; align-items: center; }
.hv-root .hv-partner-photo { grid-column: 1 / 6; aspect-ratio: 5 / 6; max-height: calc(var(--design-h, 100svh) * 0.72); }
.hv-root .hv-partner-photo img { object-position: 50% 20%; filter: sepia(0.18) contrast(1.03); }
.hv-root .hv-partner-copy { grid-column: 7 / 13; }
.hv-root .hv-partner-copy .hv-side { padding-top: 0; }
.hv-root .hv-quote { margin: 30px 0 0; font-family: var(--serif); font-size: clamp(32px, 3.4cqi, 54px); line-height: 1.1; letter-spacing: -0.015em; }
.hv-root .hv-quote em { color: #efbfb3; }
.hv-root .hv-who { margin-top: 32px; font-size: 16px; color: rgba(246, 241, 231, 0.78); }
.hv-root .hv-who strong { display: block; font-family: var(--serif); font-weight: 400; font-size: 27px; color: var(--cream); margin-bottom: 2px; }
.hv-root .hv-creds { margin: 30px 0 36px; border-top: 1px solid var(--line-l); }
.hv-root .hv-creds div { display: grid; grid-template-columns: 130px 1fr; gap: 20px; padding: 14px 0; border-bottom: 1px solid var(--line-l); font-size: 16px; }
.hv-root .hv-creds dt { color: rgba(246, 241, 231, 0.62); font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; padding-top: 3px; }
.hv-root .hv-creds dd { margin: 0; color: rgba(246, 241, 231, 0.92); }

/* ---------------------------------------------------------------- record */
.hv-root .hv-record { position: relative; z-index: 2; background: var(--paper); padding: var(--sec) 0 calc(var(--sec) * 0.5); }
.hv-root .hv-record-head { grid-column: 4 / 13; }
.hv-root .hv-cards { margin-top: clamp(44px, 4.6cqi, 70px); display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.hv-root .hv-card { position: relative; background: #f1eadd; padding: 22px 24px 26px; min-height: 300px; display: flex; flex-direction: column; transition: background 0.5s var(--ease); }
.hv-root .hv-card:hover { background: #ece2d1; }
.hv-root .hv-card-i { font-size: 14px; color: var(--stone-d); font-variant-numeric: tabular-nums; }
.hv-root .hv-card-big { margin-top: auto; font-family: var(--serif); font-size: clamp(42px, 3.9cqi, 62px); line-height: 1; letter-spacing: -0.025em; color: var(--bd); }
.hv-root .hv-card-big em { color: var(--acc); }
.hv-root .hv-card-t { margin-top: 16px; font-size: 16px; line-height: 1.45; color: #3d3533; }
.hv-root .hv-card-m { margin-top: 18px; padding-top: 12px; border-top: 1px solid var(--line); font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--acc); }
.hv-root .hv-disclaim { margin-top: 18px; font-size: 13px; color: var(--stone-d); }

/* ---------------------------------------------------------------- insights */
.hv-root .hv-insights { position: relative; z-index: 2; background: var(--paper); padding: calc(var(--sec) * 0.45) 0 calc(var(--sec) * 0.85); }
.hv-root .hv-ins-main { grid-column: 4 / 13; }
.hv-root .hv-ins { margin-top: 26px; border-top: 1px solid var(--line); }
.hv-root .hv-ins li { border-bottom: 1px solid var(--line); }
.hv-root .hv-ins a { display: grid; grid-template-columns: 100px 200px minmax(0, 1fr) 70px; gap: 24px; align-items: baseline; padding: 18px 0; transition: color 0.3s; }
.hv-root .hv-ins-d, .hv-root .hv-ins-r { font-size: 14px; color: var(--stone-d); font-variant-numeric: tabular-nums; }
.hv-root .hv-ins-r { text-align: right; }
.hv-root .hv-ins-c { font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--acc); }
.hv-root .hv-ins-t { font-family: var(--serif); font-size: clamp(21px, 1.8cqi, 27px); line-height: 1.2; color: var(--ink); background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size 0.6s var(--ease); }
.hv-root .hv-ins a:hover .hv-ins-t { background-size: 100% 1px; }

/* ---------------------------------------------------------------- consult + widget */
.hv-root .hv-consult { position: relative; z-index: 2; background: var(--cream); padding: var(--sec) 0; border-top: 1px solid var(--line); }
.hv-root .hv-consult-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; align-items: start; }
.hv-root .hv-consult-copy { grid-column: 1 / 5; position: sticky; top: 90px; padding-right: 24px; }
.hv-root .hv-consult-copy .hv-side { padding-top: 0; margin-bottom: 26px; }
.hv-root .hv-consult-copy .hv-h-xl { font-size: clamp(42px, 4.6cqi, 74px); }
.hv-root .hv-consult-p { margin-top: 26px; color: #3d3533; max-width: 38ch; }
.hv-root .hv-steps { margin-top: 30px; border-top: 1px solid var(--line); }
.hv-root .hv-steps li { display: flex; gap: 16px; align-items: baseline; padding: 13px 0; border-bottom: 1px solid var(--line); font-size: 16px; }
.hv-root .hv-steps span { font-size: 13px; color: var(--acc); font-variant-numeric: tabular-nums; }
.hv-root .hv-urgent-line { margin-top: 24px; font-size: 16px; color: var(--stone-d); }
.hv-root .hv-urgent-line a { color: var(--bd); font-weight: 600; border-bottom: 1px solid currentColor; }

.hv-root .hv-cw { grid-column: 5 / 13; position: relative; background: var(--paper); border: 1px solid var(--line); box-shadow: 0 30px 60px -40px rgba(42, 14, 16, 0.45); }
.hv-root .hv-cw-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 28px; background: var(--ox); color: var(--cream); }
.hv-root .hv-cw-title { font-family: var(--serif); font-size: clamp(20px, 1.7cqi, 24px); }
.hv-root .hv-cw-secure { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(246, 241, 231, 0.78); white-space: nowrap; }
.hv-root .hv-cw-secure svg { width: 17px; height: 17px; }
.hv-root .hv-cw-form { padding: 20px 28px 22px; }
.hv-root .hv-cw-block { border: 0; margin: 0; padding: 0; min-width: 0; }
.hv-root .hv-cw-block + .hv-cw-two, .hv-root .hv-cw-two + .hv-cw-block { margin-top: 18px; }
.hv-root .hv-lbl { display: flex; align-items: baseline; gap: 10px; padding: 0; font-size: 14px; font-weight: 600; color: var(--ink); margin-bottom: 10px; }
.hv-root .hv-lbl i { font-style: normal; font-weight: 400; color: var(--stone-d); }
.hv-root .hv-n { font-size: 12px; font-weight: 500; color: var(--acc); font-variant-numeric: tabular-nums; }
.hv-root .hv-tz { margin-left: auto; font-size: 13px; font-weight: 400; color: var(--stone-d); }
.hv-root .hv-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.hv-root .hv-chip { font-size: 15px; padding: 8px 16px; border: 1px solid rgba(25, 20, 20, 0.22); border-radius: 999px; background: transparent; color: var(--ink); transition: background 0.35s var(--ease), color 0.35s, border-color 0.35s, transform 0.2s; }
.hv-root .hv-chip:hover { border-color: var(--acc); }
.hv-root .hv-chip[aria-pressed="true"] { background: var(--bd); border-color: var(--bd); color: var(--cream); }
.hv-root .hv-is-press { transform: scale(0.95); }

.hv-root .hv-cw-two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.hv-root .hv-urgent { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 10px 14px; background: #f3ece0; margin-bottom: 12px; transition: background 0.4s; }
.hv-root .hv-urgent .hv-lbl { margin: 0; }
.hv-root .hv-hint { font-size: 13px; color: var(--stone-d); margin-top: 2px; }
.hv-root .hv-urgent.hv-is-on { background: #f4e1da; }
.hv-root .hv-switch { position: relative; flex: none; width: 64px; height: 32px; border-radius: 999px; background: #d9cfc1; transition: background 0.4s var(--ease); }
.hv-root .hv-switch .hv-knob { position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); transition: transform 0.5s var(--ease); }
.hv-root .hv-sw-txt { position: absolute; right: 9px; top: 50%; transform: translateY(-50%); font-size: 12px; font-weight: 600; color: var(--ink); }
.hv-root .hv-switch[aria-checked="true"] { background: var(--acc); }
.hv-root .hv-switch[aria-checked="true"] .hv-knob { transform: translateX(32px); }
.hv-root .hv-switch[aria-checked="true"] .hv-sw-txt { right: auto; left: 10px; color: var(--cream); }

.hv-root .hv-field { display: block; position: relative; }
.hv-root .hv-field + .hv-field { margin-top: 8px; }
.hv-root .hv-field .hv-lbl { margin-bottom: 6px; }
.hv-root .hv-field input, .hv-root .hv-field textarea { display: block; width: 100%; border: 1px solid rgba(25, 20, 20, 0.22); background: #fff; padding: 8px 12px; font-size: 16px; border-radius: 0; outline: none; transition: border-color 0.3s, box-shadow 0.3s, background 0.6s; }
.hv-root .hv-field textarea { resize: none; line-height: 1.45; height: 88px; }
.hv-root .hv-field input:focus, .hv-root .hv-field textarea:focus { border-color: var(--bd); box-shadow: 0 0 0 3px rgba(142, 58, 58, 0.16); }
.hv-root .hv-field input.hv-is-auto { background: #f8ecd9; }
.hv-root .hv-field.hv-bad input { border-color: #a3302a; }
.hv-root .hv-count { position: absolute; right: 10px; bottom: 8px; font-size: 12px; color: var(--stone-d); font-variant-numeric: tabular-nums; }
.hv-root .hv-err { font-size: 13px; color: #a3302a; min-height: 0; }
.hv-root .hv-err:empty { display: none; }
.hv-root .hv-cw-block .hv-err { margin-top: 8px; }
.hv-root .hv-field .hv-err { display: block; margin-top: 4px; }
.hv-root .hv-field .hv-err:empty { display: none; }

.hv-root .hv-days { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 6px; }
.hv-root .hv-day { display: flex; flex-direction: column; align-items: center; padding: 6px 0 7px; border: 1px solid rgba(25, 20, 20, 0.18); background: transparent; line-height: 1.15; transition: background 0.35s var(--ease), color 0.35s, border-color 0.35s, transform 0.2s; }
.hv-root .hv-day b { font-family: var(--serif); font-weight: 400; font-size: 22px; letter-spacing: -0.02em; }
.hv-root .hv-day small { font-size: 12px; color: var(--stone-d); text-transform: uppercase; letter-spacing: 0.06em; transition: color 0.35s; }
.hv-root .hv-day:hover { border-color: var(--acc); }
.hv-root .hv-day[aria-pressed="true"] { background: var(--ox); border-color: var(--ox); color: var(--cream); }
.hv-root .hv-day[aria-pressed="true"] small { color: rgba(246, 241, 231, 0.75); }
.hv-root .hv-slots { margin-top: 8px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 5px; }
.hv-root .hv-slot { display: flex; flex-direction: column; align-items: center; line-height: 1.15; padding: 7px 0 6px; font-size: 15px; font-variant-numeric: tabular-nums; border: 1px solid rgba(25, 20, 20, 0.18); background: #fff; transition: background 0.35s var(--ease), color 0.35s, border-color 0.35s, transform 0.2s; }
.hv-root .hv-slot:hover:not(:disabled) { border-color: var(--acc); }
.hv-root .hv-slot small { font-size: 12px; color: var(--stone-d); transition: color 0.35s; }
.hv-root .hv-slot[aria-pressed="true"] small { color: rgba(255, 255, 255, 0.85); }
.hv-root .hv-slot:disabled small { color: inherit; }
.hv-root .hv-slot:disabled { cursor: not-allowed; background: transparent; color: #a69c95; text-decoration: line-through; border-style: dashed; }
.hv-root .hv-slot[aria-pressed="true"] { background: var(--acc); border-color: var(--acc); color: #fff; }

.hv-root .hv-cw-foot { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.hv-root .hv-conflict { display: flex; gap: 10px; font-size: 14px; line-height: 1.45; color: #4a413e; max-width: 46ch; }
.hv-root .hv-conflict svg { flex: none; width: 20px; height: 20px; color: var(--acc); margin-top: 1px; }
.hv-root .hv-conflict strong { color: var(--ink); }
.hv-root .hv-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; flex: none; padding: 14px 22px; background: var(--bd); color: var(--cream); font-size: 16px; font-weight: 500; transition: background 0.35s var(--ease), transform 0.2s; }
.hv-root .hv-btn svg { width: 18px; height: 18px; transition: transform 0.5s var(--ease); }
.hv-root .hv-btn:hover { background: var(--ox); }
.hv-root .hv-btn:hover svg { transform: translateX(4px); }
.hv-root .hv-btn.hv-is-busy { background: var(--ox); }
.hv-root .hv-btn--ghost { background: transparent; color: var(--bd); border: 1px solid var(--bd); }
.hv-root .hv-btn--ghost:hover { background: var(--bd); color: var(--cream); }

.hv-root .hv-cw-done { padding: 36px 40px; display: flex; flex-direction: column; justify-content: center; }
.hv-root .hv-cw-done .hv-seal, .hv-root .hv-cw-done .hv-done-btns { flex: none; }
.hv-root .hv-cw-done[hidden] { display: none; }
.hv-root .hv-cw-done:not([hidden]) { animation: hv-doneIn 0.9s var(--ease) both; }
@keyframes hv-doneIn { from { opacity: 0; transform: translateY(16px); } }
.hv-root .hv-seal { width: 60px; height: 60px; color: var(--acc); }
.hv-root .hv-seal circle { stroke-dasharray: 183; stroke-dashoffset: 183; animation: hv-draw 1.1s 0.1s var(--ease) forwards; }
.hv-root .hv-seal path { stroke-dasharray: 40; stroke-dashoffset: 40; animation: hv-draw 0.7s 0.6s var(--ease) forwards; }
@keyframes hv-draw { to { stroke-dashoffset: 0; } }
.hv-root .hv-done-k { margin-top: 20px; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--acc); font-weight: 600; }
.hv-root .hv-done-h { margin-top: 6px; font-family: var(--serif); font-size: clamp(36px, 3.4cqi, 52px); line-height: 1.05; color: var(--bd); letter-spacing: -0.015em; }
.hv-root .hv-done-list { margin: 26px 0 30px; border-top: 1px solid var(--line); }
.hv-root .hv-done-list div { display: grid; grid-template-columns: 150px 1fr; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--line); font-size: 16px; }
.hv-root .hv-done-list dt { font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--stone-d); padding-top: 2px; }
.hv-root .hv-done-list dd { margin: 0; }
.hv-root .hv-ref { font-family: var(--serif); font-size: 22px; letter-spacing: 0.04em; color: var(--bd); line-height: 1.1; }
.hv-root .hv-dot-live { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #b5852f; margin-right: 10px; vertical-align: 1px; animation: hv-blink 1.4s ease-in-out infinite; }
@keyframes hv-blink { 50% { opacity: 0.3; } }
.hv-root .hv-done-btns { display: flex; gap: 12px; flex-wrap: wrap; }

.hv-root .hv-cursor { position: absolute; z-index: 20; left: 0; top: 0; width: 26px; height: 26px; pointer-events: none; opacity: 0; transition: opacity 0.4s; filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.3)); }
.hv-root .hv-cursor.hv-is-on { opacity: 1; }
.hv-root .hv-cursor svg { width: 100%; height: 100%; }
.hv-root .hv-cursor::after { content: ""; position: absolute; left: 2px; top: 0; width: 30px; height: 30px; margin: -15px 0 0 -13px; border-radius: 50%; border: 2px solid var(--acc); opacity: 0; transform: scale(0.3); }
.hv-root .hv-cursor.hv-is-click::after { animation: hv-ping 0.55s var(--ease); }
@keyframes hv-ping { 0% { opacity: 0.9; transform: scale(0.3); } 100% { opacity: 0; transform: scale(1.4); } }

/* ---------------------------------------------------------------- footer */
.hv-root .hv-foot { position: relative; z-index: 2; background: var(--ox); color: var(--cream); padding: clamp(56px, 5.5cqi, 84px) 0 26px; overflow: hidden; }
.hv-root .hv-foot-top { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; font-size: 16px; color: rgba(246, 241, 231, 0.86); }
.hv-root .hv-foot-k { font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(246, 241, 231, 0.58); margin-bottom: 10px; }
.hv-root .hv-foot a { border-bottom: 1px solid transparent; transition: border-color 0.3s; }
.hv-root .hv-foot a:hover { border-color: currentColor; }
.hv-root .hv-foot-mark { margin-top: clamp(40px, 5cqi, 76px); text-align: center; font-family: var(--serif); font-size: clamp(60px, 13.6cqi, 240px); line-height: 0.9; letter-spacing: -0.03em; white-space: nowrap; color: var(--cream); }
.hv-root .hv-foot-mark em { color: #d98e83; }
.hv-root .hv-foot-legal { margin-top: 26px; padding-top: 18px; border-top: 1px solid var(--line-l); display: flex; justify-content: space-between; gap: 16px; font-size: 13px; color: rgba(246, 241, 231, 0.62); }

/* ---------------------------------------------------------------- responsive */
@container (max-width: 1100px) {
  .hv-root .hv-hero-links { display: none; }
  .hv-root .hv-acc-cols, .hv-root .hv-acc-btn, .hv-root .hv-acc-body { grid-template-columns: 60px minmax(0, 1.6fr) minmax(0, 1fr) 70px 34px; column-gap: 16px; }
  .hv-root .hv-cards { grid-template-columns: repeat(2, 1fr); }
  .hv-root .hv-slots { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .hv-root .hv-card { min-height: 280px; }
  .hv-root .hv-consult-copy { grid-column: 1 / 13; position: static; margin-bottom: 40px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; }
  .hv-root .hv-consult-copy .hv-side, .hv-root .hv-consult-copy .hv-h-xl { grid-column: 1 / 3; }
  .hv-root .hv-cw { grid-column: 1 / 13; }
  .hv-root .hv-bar-links { display: none; }
  .hv-root .hv-bar-cta { margin-left: auto; }
}

@container (max-width: 720px) {
  .hv-root .hv-scroll { font-size: 16px; }
  .hv-root .hv-grid { display: block; }
  .hv-root .hv-side { margin-bottom: 18px; padding-top: 0; }
  .hv-root .hv-h-xl { font-size: clamp(38px, 10.4cqi, 52px); }
  .hv-root .hv-bar { height: 54px; }
  .hv-root .hv-bar-brand { font-size: 21px; }

  .hv-root .hv-hero { height: calc(var(--design-h, 100svh) * 1.32); --ct: calc(var(--design-h, 100svh) * 0.15); --cx: 12px; --cb: calc(var(--design-h, 100svh) * 0.03); }
  .hv-root .hv-hero-est { top: calc(var(--design-h, 100svh) * 0.06); left: 16px; right: auto; font-size: 12px; letter-spacing: 0.1em; }
  .hv-root .hv-hero-nav { gap: 16px; padding: 18px 18px 0; }
  .hv-root .hv-hero-tel { font-size: 15px; }
  .hv-root .hv-hero-foot { padding: 0 18px 14px; }
  .hv-root .hv-hero-body { flex-direction: column; align-items: flex-start; gap: 18px; margin-bottom: 16px; }
  .hv-root .hv-hero-lede { font-size: 16px; }
  .hv-root .hv-pill { font-size: 19px; padding: 11px 20px; }
  .hv-root .hv-hero-name { font-size: 20cqi; line-height: 0.9; white-space: normal; }
  .hv-root .hv-hero-name .hv-ln { display: block; }
  .hv-root .hv-hero-photo { object-position: 64% 40%; }

  .hv-root .hv-lead { margin-top: 24px; }
  .hv-root .hv-firm-cols { grid-template-columns: 1fr; gap: 16px; }
  .hv-root .hv-stats { grid-template-columns: 1fr 1fr; border-top: 0; margin-top: 44px; }
  .hv-root .hv-stats li { border-right: 0; margin-right: 0; padding: 20px 12px 22px 0; border-top: 1px solid var(--line); }
  .hv-root .hv-stat-n { font-size: 54px; }
  .hv-root .hv-stat-l { font-size: 15px; }

  .hv-root .hv-prac-head { display: block; }
  .hv-root .hv-prac-intro { margin-top: 18px; }
  .hv-root .hv-acc-cols { display: none; }
  .hv-root .hv-acc-btn { grid-template-columns: 34px minmax(0, 1fr) 32px; column-gap: 12px; padding: 18px 0; }
  .hv-root .hv-acc-lead, .hv-root .hv-acc-size { display: none; }
  .hv-root .hv-acc-name { font-size: 25px; }
  .hv-root .hv-acc-body { display: block; padding: 0 0 24px 46px; }
  .hv-root .hv-acc-body .hv-tags { margin-top: 16px; }

  .hv-root .hv-scene { height: calc(var(--design-h, 100svh) * 1.5); }
  .hv-root .hv-scene-side { top: 72px; }
  .hv-root .hv-two { top: calc(var(--design-h, 100svh) * 0.15); font-size: 12.6cqi; }
  .hv-root .hv-l1 .hv-tli { --tx: calc((var(--pin) - 0.2) * 5cqi); }
  .hv-root .hv-l2 .hv-tli { --tx: calc((0.6 - var(--pin)) * 5cqi); }
  .hv-root .hv-strips { left: 16px; right: 16px; width: auto; }
  .hv-root .hv-s1 { height: calc(var(--design-h, 100svh) * 0.48); margin-top: calc(var(--design-h, 100svh) * 0.4); }
  .hv-root .hv-s2 { height: calc(var(--design-h, 100svh) * 0.52); margin-top: calc(var(--design-h, 100svh) * 0.34); }
  .hv-root .hv-s3 { height: calc(var(--design-h, 100svh) * 0.46); margin-top: calc(var(--design-h, 100svh) * 0.44); }
  .hv-root .hv-strip figcaption { font-size: 12px; left: 8px; right: 8px; bottom: 8px; line-height: 1.3; }
  .hv-root .hv-scene-copy { display: none; }

  .hv-root .hv-partner-grid { display: block; }
  .hv-root .hv-partner-photo { aspect-ratio: 4 / 4.4; margin-bottom: 36px; }
  .hv-root .hv-quote { font-size: 32px; margin-top: 18px; }
  .hv-root .hv-creds div { grid-template-columns: 1fr; gap: 4px; }

  .hv-root .hv-cards { grid-template-columns: 1fr; gap: 10px; }
  .hv-root .hv-card { min-height: 0; }
  .hv-root .hv-card-big { margin-top: 28px; }
  .hv-root .hv-ins a { grid-template-columns: 1fr auto; gap: 6px 12px; }
  .hv-root .hv-ins-c { grid-column: 1 / 3; grid-row: 1; }
  .hv-root .hv-ins-d { display: none; }
  .hv-root .hv-ins-t { grid-column: 1; }
  .hv-root .hv-ins-r { grid-column: 2; }

  .hv-root .hv-consult-copy { display: block; }
  .hv-root .hv-consult-copy .hv-h-xl { font-size: 42px; }
  .hv-root .hv-cw-head { padding: 16px 18px; flex-direction: column; align-items: flex-start; gap: 4px; }
  .hv-root .hv-cw-form { padding: 20px 16px 22px; }
  .hv-root .hv-cw-two { grid-template-columns: 1fr; gap: 14px; }
  .hv-root .hv-days { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .hv-root .hv-slots { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .hv-root .hv-cw-foot { flex-direction: column; align-items: stretch; }
  .hv-root .hv-btn { width: 100%; }
  .hv-root .hv-cw-done { padding: 30px 18px; }
  .hv-root .hv-done-list div { grid-template-columns: 1fr; gap: 2px; }
  .hv-root .hv-done-btns .hv-btn { width: 100%; }

  .hv-root .hv-foot-top { grid-template-columns: 1fr 1fr; row-gap: 28px; }
  .hv-root .hv-foot-mark { font-size: 13.4cqi; }
  .hv-root .hv-foot-legal { flex-direction: column; gap: 4px; }
}

.hv-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.hv-root>.hv-frame{position:absolute;inset:0;overflow:hidden}
.hv-root>.hv-frame>.hv-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.hv-root>.hv-frame>.hv-scroll::-webkit-scrollbar{display:none}
.hv-root.hv-flow{height:auto;overflow:visible}
.hv-root.hv-flow>.hv-frame{position:relative;inset:auto;overflow:visible}
.hv-root.hv-flow>.hv-frame>.hv-scroll{position:static;overflow:visible}
.hv-root.hv-flow .hv-ov{position:fixed}`;
