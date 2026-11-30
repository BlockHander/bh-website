"use client";
// Construct Design · voltline. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=voltline

/**
 * VOLTLINE · website (an industry template: the whole page, scrolling in its own box)
 *
 * The homepage of Voltline Electric, a crew of licensed master electricians in Austin, Texas, for homeowners
 * and small businesses who need an electrician today or want a fixed price before they book one. Night blue
 * and arc orange, condensed capitals, and documentary photographs of the crew at work under tungsten light.
 * The hero is a photo of an electrician that settles out of a dark zoom, the headline "Power, done right."
 * and a glass "Send a request" card: tick the jobs, give a name and a phone number, and it answers with a
 * callback promise and a reference. Three promises sit under it (licensed masters, same-day call-outs,
 * lifetime warranty).
 *
 * Then, in order: seven services in a grid with "from" prices (emergency call-outs on solid orange); four
 * counters (18 years, 6,400 jobs, 40 minute call-out, 99.2% first-visit pass rate); a pinned four-step
 * "From call to switched on" timeline whose rail fills as you scroll; the EV estimator; five recent jobs on
 * a track that slides sideways with the scroll; a marquee of certifications; a 4.9 review score with three
 * reviews; an orange "Outage? We're 40 minutes away." panel with a live dispatch ticker; the footer. A glowing
 * orange circuit runs down the left margin, crosses the page twice and lights a node at every section.
 *
 * The EV estimator is the widget: home type, main panel, distance from panel to parking spot and charger, and
 * a single-line diagram where the charger walks away from the panel as the cable grows, current pulsing
 * along it. It prices the job as a range, gives the install time, says whether the panel can take it (or
 * needs a load module or a 200A upgrade), and opens an itemised quote. Its demo, the first time it scrolls
 * in: a cursor picks House, then 150A, drags the run to 45 ft, picks the 48A charger (the panel check turns
 * orange: upgrade needed) and opens the itemised quote. Any touch stops it.
 *
 * Fonts, from Google Fonts in the CSS: Archivo (variable width; display at 62 to 75% width, weight 800 to
 * 900) and DM Mono for labels.
 *
 *   <Voltline />
 *   <Voltline flow tour={false} />
 *   <Voltline accent="#2f6bff" autoplay={false} />
 *
 * Props
 *   accent    the page's accent colour                          "#ff5a1f"
 *   images    where its pictures live                           "/design/websites/voltline/"
 *   autoplay  the EV estimator demos itself when it scrolls in  true
 *   tour      in a library card, it scrolls itself section by section   true
 *   flow      a real page: the window scrolls, not its own box   false
 *   sound     a soft tick on every press                         true
 *
 * Keys: the request chips are checkboxes and the estimator is radios and a range, so Tab, Space and the
 * arrow keys work everywhere. Reduced motion: every reveal, count and headline is shown finished, the
 * estimator does not demo itself, the cable and the ticker stand still, and nothing moves by itself.
 */
import { useEffect, useRef, type CSSProperties } from "react";

export type VoltlineProps = {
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
    if (el.classList.contains("vl-is-split")) return;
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
            word.className = "vl-kw";
            for (const u of mode === "chars" ? Array.from(tok) : [tok]) {
              let outer: HTMLElement = word;
              if (mode === "chars") {
                outer = document.createElement("span");
                outer.className = "vl-kc";
                word.appendChild(outer);
              }
              const inner = document.createElement("span");
              inner.className = "vl-kwi";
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
    el.classList.add("vl-is-split");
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
    for (const h of headers) h.classList.toggle("vl-is-scrolled", env.sy() > 40);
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
  const clamp = Kit.clamp;
  const money = (n?: any) => "$" + Math.round(n).toLocaleString("en-US");
  const round10 = (n?: any) => Math.round(n / 10) * 10;

  /* ---------------------------------------------------------------- hero intro: the photo settles out of a zoom, the strip follows */
  const still = env.mq("(prefers-reduced-motion: reduce)").matches;
  const media = $(".vl-hero__media");
  const stripLis = $$(".vl-strip li");
  if (still) { media.style.transform = "none"; media.style.filter = "none"; stripLis.forEach((li?: any) => (li.style.opacity = 1)); }
  else {
    Kit.tween(2300, (k?: any) => { media.style.transform = k >= 1 ? "none" : `scale(${(1.16 - 0.16 * k).toFixed(4)})`; media.style.filter = k >= 1 ? "none" : `brightness(${(0.25 + 0.75 * k).toFixed(3)})`; }, Kit.ease.out);
    stripLis.forEach((li?: any, i?: any) => Kit.wait(1150 + i * 110).then(() => Kit.tween(1000, (k?: any) => { li.style.opacity = Math.min(1, k * 1.6); li.style.transform = `translate3d(0, ${((1 - k) * 34).toFixed(1)}px, 0)`; }, Kit.ease.expo)));
  }

  /* ---------------------------------------------------------------- hero request form */
  const req = $("#vl-request");
  const reqErr = $(".vl-req__err", req);
  const phoneIn = req.elements.phone;
  phoneIn.addEventListener("input", () => {
    const d = phoneIn.value.replace(/\D/g, "").slice(0, 10);
    phoneIn.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
    phoneIn.classList.remove("vl-is-bad");
  });
  req.elements.name.addEventListener("input", () => req.elements.name.classList.remove("vl-is-bad"));
  req.addEventListener("submit", (e?: any) => {
    e.preventDefault();
    const svcs = $$("input[name=svc]:checked", req).map((i?: any) => i.value);
    const name = req.elements.name.value.trim();
    const digits = phoneIn.value.replace(/\D/g, "");
    let msg = "";
    if (!svcs.length) msg = "Pick at least one service.";
    else if (name.length < 2) { msg = "Tell us your name."; req.elements.name.classList.add("vl-is-bad"); req.elements.name.focus(); }
    else if (digits.length < 10) { msg = "We need a 10-digit phone number to call you back."; phoneIn.classList.add("vl-is-bad"); phoneIn.focus(); }
    reqErr.textContent = msg;
    if (msg) return;
    const first = name.split(/\s+/)[0];
    const lc = (t?: any) => t.toLowerCase().replace(/^ev /, "EV ");
    const what = svcs.length > 1 ? svcs.slice(0, -1).map(lc).join(", ") + " and " + lc(svcs.at(-1)) : lc(svcs[0]);
    $(".vl-req__msg", req).textContent = svcs.includes("Emergency")
      ? `${first}, a master electrician is calling ${phoneIn.value} now. If you smell burning, switch off the main breaker.`
      : `Thanks, ${first}. A master electrician will call ${phoneIn.value} within 15 minutes about your ${what}.`;
    $(".vl-req__ref", req).textContent = `Ref VL-R${4000 + (digits.split("").reduce((a?: any, b?: any) => a + +b, 0) * 37) % 6000} · logged ${svcs.length} service${svcs.length > 1 ? "s" : ""}`;
    $(".vl-req__body", req).hidden = true;
    $(".vl-req__done", req).hidden = false;
    req.classList.add("vl-is-sent");
  });
  $(".vl-req__again", req).addEventListener("click", () => {
    req.reset();
    $(".vl-req__body", req).hidden = false;
    $(".vl-req__done", req).hidden = true;
    req.classList.remove("vl-is-sent");
    reqErr.textContent = "";
  });

  /* ---------------------------------------------------------------- the live current */
  const main = $("#vl-main");
  const svg = $(".vl-circuit");
  const track = $(".vl-circuit__track", svg);
  const live = $(".vl-circuit__live", svg);
  const head = $(".vl-circuit__head", svg);
  const nodesG = $(".vl-circuit__nodes", svg);
  let segs: any = [], total = 0, nodes: any = [], lastSig = "", lastDraw = "";
  const R = 200; // scroll px spent drawing each horizontal run
  const C = 18; // chamfer

  function buildCircuit() {
    if (getComputedStyle(svg).display === "none") { segs = []; return; }
    const mr = env.rect(main);
    const W = main.clientWidth;
    const wrap = $(".vl-services .vl-wrap");
    const wl = env.rect(wrap).left + parseFloat(getComputedStyle(wrap).paddingLeft);
    const gL = Math.round(wl / 2), gR = W - gL;
    const y = (el?: any, f: any = 0.5) => { const r = env.rect(el); return r.top - mr.top + r.height * f; };
    const pts: any = [];
    const nodeYs: any = [];
    let g = gL;
    const strip = $(".vl-strip");
    pts.push({ x: g, y: y(strip, 0) });
    nodeYs.push(pts[0]);
    const cross = (yy?: any, to?: any) => {
      const dir = to > g ? 1 : -1;
      pts.push({ x: g, y: yy - C }, { x: g + dir * C, y: yy }, { x: to - dir * C, y: yy }, { x: to, y: yy + C });
      g = to;
    };
    const node = (el?: any) => { const p: any = { x: g, y: y(el) }; pts.push(p); nodeYs.push(p); };
    node($(".vl-services .vl-label"));
    node($(".vl-stats .vl-label"));
    cross(y($(".vl-process"), 0), gR);
    node($(".vl-process .vl-label"));
    node($(".vl-est .vl-label"));
    cross(y($(".vl-projects"), 0) + 30, gL);
    node($(".vl-projects .vl-label"));
    node($(".vl-certs .vl-label"));
    node($(".vl-reviews .vl-label"));
    const end: any = { x: g, y: y($(".vl-sos"), 0) - 60 };
    pts.push(end);
    nodeYs.push(end);

    segs = []; total = 0;
    let d = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < 0.5) continue;
      segs.push({ a, b, len, at: total, horiz: Math.abs(b.y - a.y) < 0.5 });
      total += len;
      d += `L${b.x} ${b.y}`;
    }
    // Rebuilt every 800ms to follow late layout shifts, but only repainted when the route really moved: the glowing
    // path spans the whole page, and repainting it for nothing cost a dropped frame each time.
    if (pts.some((p?: any) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return;
    const sig = `${d}|${W}|${main.offsetHeight}`;
    if (sig === lastSig) return;
    lastSig = sig;
    lastDraw = "";
    track.setAttribute("d", d);
    live.setAttribute("d", d);
    live.style.strokeDasharray = `${total} ${total}`;
    nodesG.innerHTML = "";
    nodes = nodeYs.map((p?: any) => {
      const s = segs.find((s?: any) => s.b === p) || segs[0];
      const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", String(p.x)); c.setAttribute("cy", String(p.y)); c.setAttribute("r", "5.5");
      nodesG.appendChild(c);
      return { c, at: s.b === p ? s.at + s.len : 0 };
    });
    svg.setAttribute("viewBox", `0 0 ${W} ${main.offsetHeight}`);
  }

  function drawCircuit() {
    if (!segs.length) return;
    const mr = env.rect(main);
    const Y = -mr.top + env.vh() * 0.84;
    let drawn = 0, sh = 0, hp = segs[0].a;
    for (const s of segs) {
      const f = s.horiz ? clamp((Y - sh - s.a.y) / R) : clamp((Y - sh - s.a.y) / (s.b.y - s.a.y));
      if (s.horiz) sh += R;
      drawn = s.at + f * s.len;
      hp = { x: s.a.x + (s.b.x - s.a.x) * f, y: s.a.y + (s.b.y - s.a.y) * f };
      if (f < 1) break;
    }
    // A card still laying out (no height yet) measures nothing: draw on the next frame instead of writing NaN.
    if (!Number.isFinite(drawn) || !Number.isFinite(hp.x) || !Number.isFinite(hp.y)) return;
    const key = `${drawn.toFixed(1)}|${hp.x.toFixed(1)}|${hp.y.toFixed(1)}`;
    if (key === lastDraw) return;
    lastDraw = key;
    live.style.strokeDashoffset = (total - drawn).toFixed(1);
    head.setAttribute("cx", hp.x.toFixed(1));
    head.setAttribute("cy", hp.y.toFixed(1));
    head.style.opacity = drawn > 2 && drawn < total - 1 ? 1 : 0;
    for (const n of nodes) n.c.classList.toggle("vl-on", drawn >= n.at - 1);
  }
  buildCircuit();
  env.on("resize", buildCircuit);
  document.fonts && document.fonts.ready.then(buildCircuit);
  Kit.every(800, buildCircuit);
  Kit.loop(drawCircuit);

  /* ---------------------------------------------------------------- pinned process */
  const proc = $(".vl-process");
  const railNodes = $$(".vl-rail__node", proc);
  const steps = $$(".vl-step", proc);
  const count = $(".vl-process__count b", proc);
  let lastStep = -1;
  Kit.loop(() => {
    const r = env.rect(proc);
    if (r.bottom < -50 || r.top > env.vh() + 50) return;
    const pin = clamp(-r.top / Math.max(1, r.height - env.vh()));
    const fill = clamp((pin - 0.04) / 0.82);
    proc.style.setProperty("--fill", fill.toFixed(4));
    const cur = Math.min(3, Math.floor(fill * 3 + 0.02));
    if (cur !== lastStep) {
      lastStep = cur;
      railNodes.forEach((n?: any, i?: any) => { n.classList.toggle("vl-on", i <= cur); n.classList.toggle("vl-now", i === cur); });
      steps.forEach((s?: any, i?: any) => { s.classList.toggle("vl-on", i <= cur); s.classList.toggle("vl-now", i === cur); });
      count.textContent = "0" + (cur + 1);
    }
  });

  /* ---------------------------------------------------------------- EV estimator */
  const est = $(".vl-est");
  const ctl = $(".vl-est__ctl", est);
  const range = $("#vl-dist");
  const distOut = $(".vl-dist__out b", est);
  const cable = $(".vl-cable", est), pulse = $(".vl-cable__pulse", est);
  const evG = $(".vl-ev", est), evLbl = $(".vl-ev__lbl", est);
  const dimR = $(".vl-dim__r", est), dimL = $(".vl-dim__l", est), dimT = $(".vl-dim__t", est);
  const spLbl = $(".vl-sp__lbl", est);
  const spec = $(".vl-schem__spec", est);
  const priceEl = $(".vl-ro__price", est), timeEl = $(".vl-ro__time", est), time2 = $(".vl-ro__time2", est);
  const chk = $(".vl-panelchk", est), chkT = $(".vl-pc__t", est), chkD = $(".vl-pc__d", est);
  const sheet = $(".vl-sheet", est), sheetLines = $(".vl-sheet__lines", est), sheetTotal = $(".vl-sheet__total b", est);
  const HOME: any = { house: { add: 0, label: "House" }, town: { add: 220, label: "Townhouse · firewall penetration" }, condo: { add: 480, label: "Condo · HOA paperwork & garage run" } };
  let speed = 40, lastStatus = "";

  function quote() {
    const v = Object.fromEntries(new FormData(ctl) as any) as any;
    const ft = +range.value, amp = +v.amp, panel = +v.panel, home = v.home;
    const base = amp === 48 ? 1040 : 890, perFt = amp === 48 ? 14 : 11, permit = 185;
    let status = "ok", extra = 0, extraLabel = "";
    if (panel === 100 && amp === 40) { status = "caution"; extra = 420; extraLabel = "Load-management module"; }
    else if (panel < 200 && amp === 48) { status = "warn"; extra = 2650; extraLabel = "Panel upgrade to 200A"; }
    const total = base + ft * perFt + HOME[home].add + permit + extra;
    const lo = round10(total * 0.93), hi = round10(total * 1.1);
    let hours = Math.round((2.5 + ft / 25 + (home === "condo" ? 1.5 : home === "town" ? 0.5 : 0)) * 2) / 2;
    return { ft, amp, panel, home, base, perFt, permit, status, extra, extraLabel, total, lo, hi, hours };
  }

  function render() {
    const q = quote();
    distOut.textContent = q.ft;
    range.style.setProperty("--v", ((q.ft - 5) / 95) * 100 + "%");
    // schematic: the charger walks away from the panel as the run grows
    const cx = 170 + ((q.ft - 5) / 95) * 160;
    const d = `M112 120H130V186H${cx.toFixed(1)}V122`;
    cable.setAttribute("d", d); pulse.setAttribute("d", d);
    evG.setAttribute("transform", `translate(${(cx - 300).toFixed(1)} 0)`);
    dimL.setAttribute("x2", cx.toFixed(1)); dimR.setAttribute("x1", cx.toFixed(1)); dimR.setAttribute("x2", cx.toFixed(1));
    dimT.setAttribute("x", ((112 + cx) / 2).toFixed(1));
    dimT.textContent = `${q.ft} FT`;
    evLbl.textContent = `${q.amp}A`;
    spLbl.textContent = `${q.panel}A`;
    spec.textContent = `${q.amp === 48 ? "60A" : "50A"} 2-pole · ${q.amp === 48 ? "6" : "8"} AWG Cu · ${q.ft} ft`;
    speed = q.amp === 48 ? 70 : 44;
    priceEl.textContent = `${money(q.lo)}–${money(q.hi).slice(1)}`;
    if (q.status === "warn") { timeEl.textContent = "2 days"; time2.textContent = "Incl. utility reconnect"; }
    else { timeEl.textContent = `${q.hours} h`; time2.textContent = "Same day install"; }
    chk.classList.toggle("vl-is-warn", q.status === "warn");
    chk.classList.toggle("vl-is-caution", q.status === "caution");
    est.classList.toggle("vl-is-warn", q.status === "warn");
    if (q.status === "ok") { chkT.textContent = "Your panel can take it."; chkD.textContent = `${q.panel}A service has the headroom for a ${q.amp === 48 ? 60 : 50}A circuit.`; }
    else if (q.status === "caution") { chkT.textContent = "Tight, but no upgrade."; chkD.textContent = "We add a $420 load-management module so the charger backs off when your AC runs."; }
    else { chkT.textContent = "Panel upgrade needed."; chkD.textContent = `A ${q.panel}A panel can’t carry a 60A charger circuit on top of your load. Upgrade to 200A: +$2,650.`; }
    if (q.status !== lastStatus) { if (lastStatus) { chk.classList.remove("vl-flash"); void chk.offsetWidth; chk.classList.add("vl-flash"); } lastStatus = q.status; }
    // itemised sheet
    const lines = [
      [`Level 2 · ${q.amp}A charger circuit & mount`, money(q.base)],
      [`Cable run · ${q.ft} ft @ $${q.perFt}/ft`, money(q.ft * q.perFt)],
      ...(HOME[q.home].add ? [[HOME[q.home].label, money(HOME[q.home].add)]] : []),
      ["Permit & City of Austin inspection", money(q.permit)],
      ...(q.extra ? [[q.extraLabel, money(q.extra), true]] : []),
    ];
    sheetLines.innerHTML = lines.map(([a, b, w]: any = {}) => `<li${w ? ' class="vl-warn"' : ""}><span>${a}</span><span>${b}</span></li>`).join("");
    sheetTotal.textContent = `${money(q.lo)}–${money(q.hi).slice(1)}`;
  }
  ctl.addEventListener("input", render);
  ctl.addEventListener("change", render);
  render();
  let pulseOff = 0;
  Kit.loop((t?: any, dt?: any) => {
    if (still || !Kit.visible(est)) return;
    pulseOff -= (dt / 1000) * speed;
    pulse.style.strokeDashoffset = pulseOff.toFixed(1);
  });
  const go = $(".vl-est__go", est);
  const goTxt = go.firstChild;
  const showSheet = (on?: any) => { sheet.hidden = !on; goTxt.textContent = on ? "Back to diagram " : "Show itemised quote "; };
  go.addEventListener("click", () => { render(); showSheet(sheet.hidden); });
  $(".vl-sheet__back", est).addEventListener("click", () => showSheet(false));

  /* self-demo: plays once when the estimator comes into view, stops the moment a visitor touches it */
  const grid = $(".vl-est__grid", est);
  const cursor = $(".vl-cursor", est);
  let demo = "idle", cx0 = 0, cy0 = 0;
  const stop = () => { if (demo === "run") { demo = "stopped"; cursor.classList.remove("vl-is-on"); } };
  ["pointerdown", "keydown", "wheel"].forEach((ev?: any) => grid.addEventListener(ev, (e?: any) => { if (e.isTrusted) stop(); }, { passive: true }));
  const at = (el?: any, fx: any = 0.5, fy: any = 0.5) => { const g = env.rect(grid), r = env.rect(el); return { x: r.left - g.left + r.width * fx, y: r.top - g.top + r.height * fy }; };
  const place = (x?: any, y?: any) => { cx0 = x; cy0 = y; cursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
  const move = async (p?: any, ms: any = 560) => { const sx = cx0, sy = cy0; await Kit.tween(ms, (k?: any) => demo === "run" && place(sx + (p.x - sx) * k, sy + (p.y - sy) * k), Kit.ease.inOut); };
  const click = async (label?: any) => {
    if (demo !== "run") return;
    cursor.classList.remove("vl-is-click"); void cursor.offsetWidth; cursor.classList.add("vl-is-click");
    label.classList.add("vl-is-press");
    const input = label.querySelector("input");
    if (input) { input.checked = true; input.dispatchEvent(new Event("change", { bubbles: true })); }
    else label.click();
    await Kit.wait(160);
    label.classList.remove("vl-is-press");
  };
  const thumbAt = (v?: any) => { const g = env.rect(grid), r = env.rect(range); return { x: r.left - g.left + 12 + ((v - 5) / 95) * (r.width - 24), y: r.top - g.top + r.height / 2 }; };
  const pick = (name?: any, val?: any) => $(`input[name=${name}][value="${val}"]`, ctl).parentElement;

  async function runDemo() {
    demo = "run";
    const s = at(ctl, 0.75, 0.05);
    place(s.x, s.y);
    cursor.classList.add("vl-is-on");
    await Kit.wait(300);
    const steps = [
      async () => { await move(at(pick("home", "house"))); await click(pick("home", "house")); await Kit.wait(280); },
      async () => { await move(at(pick("panel", "150"))); await click(pick("panel", "150")); await Kit.wait(280); },
      async () => {
        const v0 = +range.value;
        await move(thumbAt(v0));
        cursor.classList.remove("vl-is-click"); void cursor.offsetWidth; cursor.classList.add("vl-is-click");
        await Kit.tween(1300, (k?: any) => { if (demo !== "run") return; const v = Math.round(v0 + (45 - v0) * k); range.value = v; const p = thumbAt(v); place(p.x, p.y); range.dispatchEvent(new Event("input", { bubbles: true })); }, Kit.ease.inOut);
        await Kit.wait(300);
      },
      async () => { await move(at(pick("amp", "48"), 0.5, 0.4)); await click(pick("amp", "48")); await Kit.wait(1100); },
      async () => { await move(at(go, 0.62, 0.5), 640); await click(go); await Kit.wait(1000); },
    ];
    for (const st of steps) { if (demo !== "run") return; await st(); }
    cursor.classList.remove("vl-is-on");
    demo = "done";
  }
  // autoplay={false} (and reduced motion) never starts it; the estimator still works by hand
  Kit.loop(() => {
    if (!autoplay || demo !== "idle") return;
    const r = env.rect(grid);
    if (r.top < env.vh() * 0.6 && r.bottom > env.vh() * 0.3) runDemo();
  });

  /* ---------------------------------------------------------------- projects: a horizontal track tied to scroll */
  const projects = $(".vl-projects");
  const projTrack = $(".vl-track", projects);
  const projWrap = $(".vl-track-wrap", projects);
  Kit.loop(() => {
    const r = env.rect(projects), H = env.vh();
    if (r.bottom < 0 || r.top > H) return;
    const k = clamp((H - r.top) / (H + r.height));
    const e = Kit.ease.inOut(clamp((k - 0.18) / 0.62));
    const pad = parseFloat(getComputedStyle(projWrap).paddingLeft) * 2;
    const max = Math.max(0, projTrack.scrollWidth - (projWrap.clientWidth - pad));
    projTrack.style.transform = `translate3d(${(-e * max).toFixed(1)}px, 0, 0)`;
  });

  /* ---------------------------------------------------------------- live dispatch ticker */
  const eta = $(".vl-dispatch__eta"), trucks = $(".vl-dispatch__trucks");
  const ETA = [18, 16, 14, 21, 19, 17], TR = [4, 4, 5, 5, 4, 3];
  if (!still) Kit.every(2400, (i?: any) => { eta.textContent = ETA[(i + 1) % ETA.length]; trucks.textContent = TR[(i + 1) % TR.length]; }, $(".vl-sos"));

}

/* ================================================================ the design */
export default function Voltline({
  accent = "#ff5a1f",
  images = "/design/websites/voltline/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
}: VoltlineProps) {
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
    frame.classList.add("vl-kit");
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
      const y = to ? Math.max(0, from + kit.env.rect(to).top - 8) : href === "#" || href === "#vl-top" ? 0 : from;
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
    <div ref={rootRef} className={`vl-root${flow ? " vl-flow" : ""}`}>
      <style>{CSS}</style>
      {/* keyed: the script splits headlines and clones marquees, so a new setting gets a fresh page */}
      <div key={`${flow}|${images}|${autoplay}`} ref={frameRef} className="vl-frame" style={{ "--orange": accent } as CSSProperties}>
          <header className="vl-nav vl-ov" data-header="">
            <div className="vl-nav__in vl-wrap">
              <a className="vl-logo" href="#vl-top" aria-label="Voltline Electric, home" data-r="up" data-dist="-18" data-d="500">
                <svg className="vl-logo__mark" viewBox="0 0 32 32" aria-hidden="true">
                  <rect x="1" y="1" width="30" height="30" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M18.5 4 8 18h7l-2 10L24 13h-7.2z" style={{ fill: "var(--orange)" }} />
                </svg>
                {" "}
                <span className="vl-logo__word">Voltline<span>Electric</span></span>
              </a>
              <nav className="vl-nav__links" aria-label="Main" data-r="up" data-dist="-18" data-d="600">
                <a href="#vl-services">Services</a>
                {" "}
                <a href="#vl-process">Process</a>
                {" "}
                <a href="#vl-estimator">EV quote</a>
                {" "}
                <a href="#vl-projects">Projects</a>
                {" "}
                <a href="#vl-reviews">Reviews</a>
              </nav>
              <div className="vl-nav__cta" data-r="up" data-dist="-18" data-d="700">
                <a className="vl-nav__phone" href="tel:+15125550148"><span className="vl-live" aria-hidden="true" />(512) 555-0148</a>
                {" "}
                <a className="vl-btn vl-btn--orange vl-btn--sm" href="#vl-request">Book a call-out</a>
              </div>
            </div>
          </header>
        <div ref={scrollRef} className="vl-scroll" data-design-scroll="">
            <main id="vl-main">
              {/* HERO */}
              <section className="vl-hero" id="vl-top" aria-labelledby="vl-hero-title" data-stop="0">
                <div className="vl-hero__media vl-no-overflow-check">
                  <img src={img("portrait.webp")} alt="A Voltline electrician reading a voltage tester under a bare bulb in a basement utility room" data-px="0.08" />
                </div>
                <div className="vl-hero__shade" aria-hidden="true" />
                <div className="vl-hero__in vl-wrap">
                  <div className="vl-hero__copy">
                    <p className="vl-crew" data-r="up" data-d="900">
                      <span className="vl-crew__faces" aria-hidden="true">
                        <img src={img("hero.webp")} alt="" style={{ objectPosition: "76% 26%" }} />
                        {" "}
                        <img src={img("ev.webp")} alt="" style={{ objectPosition: "34% 33%" }} />
                        {" "}
                        <img src={img("lighting.webp")} alt="" style={{ objectPosition: "58% 23%" }} />
                        {" "}
                        <b>+11</b>
                      </span>
                      {" "}
                      <span className="vl-crew__txt">14 master electricians<br /><span className="vl-mono">TECL #31884 · Austin, TX</span></span>
                    </p>
                    <h1 className="vl-hero__title vl-display" id="vl-hero-title" data-split="chars" data-d="200" data-stagger="34">
                      <span>Power,</span>
                      <br />
                      <span>Done</span>
                      <br />
                      <span>Right<em>.</em></span>
                    </h1>
                    <div className="vl-hero__ctas" data-r="up" data-d="1150">
                      <a className="vl-btn vl-btn--orange" href="#vl-estimator">Price an EV charger{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></a>
                      {" "}
                      <a className="vl-btn vl-btn--line" href="tel:+15125550148">Call 24/7</a>
                    </div>
                  </div>
                  <form className="vl-req" id="vl-request" noValidate aria-labelledby="vl-req-title" data-r="right" data-dist="60" data-d="700">
                    <div className="vl-req__body">
                      <div className="vl-req__head">
                        <h2 id="vl-req-title">Send a request</h2>
                        <span className="vl-mono vl-req__sla"><span className="vl-live" aria-hidden="true" />15-min callback</span>
                      </div>
                      <fieldset className="vl-chips">
                        <legend>What do you need?</legend>
                        <label>
                          <input type="checkbox" name="svc" value="Panel upgrade" />
                          <span>Panel upgrade</span>
                        </label>
                        {" "}
                        <label>
                          <input type="checkbox" name="svc" value="EV charger" defaultChecked />
                          <span>EV charger</span>
                        </label>
                        {" "}
                        <label>
                          <input type="checkbox" name="svc" value="Rewiring" />
                          <span>Rewiring</span>
                        </label>
                        {" "}
                        <label>
                          <input type="checkbox" name="svc" value="Lighting" />
                          <span>Lighting</span>
                        </label>
                        {" "}
                        <label>
                          <input type="checkbox" name="svc" value="Generator" />
                          <span>Generator</span>
                        </label>
                        {" "}
                        <label className="vl-chip--sos">
                          <input type="checkbox" name="svc" value="Emergency" />
                          <span>Emergency</span>
                        </label>
                      </fieldset>
                      <div className="vl-req__row">
                        <label className="vl-field">
                          <span>Name</span>
                          <input name="name" autoComplete="name" placeholder="Jordan Avila" required />
                        </label>
                        {" "}
                        <label className="vl-field">
                          <span>Phone</span>
                          <input name="phone" type="tel" autoComplete="tel" placeholder="(512) 000-0000" required />
                        </label>
                      </div>
                      <p className="vl-req__err" role="alert" aria-live="assertive" />
                      <button className="vl-btn vl-btn--orange vl-btn--block" type="submit">Send request{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
                    </div>
                    <div className="vl-req__done" aria-live="polite" hidden>
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="22" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="2" />
                        <path d="m14 24.5 7 7 13-15" fill="none" stroke="#fff" strokeWidth="3" />
                      </svg>
                      <h2>Request received</h2>
                      <p className="vl-req__msg" />
                      <p className="vl-mono vl-req__ref" />
                      <button type="button" className="vl-btn vl-btn--line vl-btn--sm vl-req__again">Send another</button>
                    </div>
                  </form>
                </div>
                <ol className="vl-strip vl-wrap" aria-label="Why Voltline">
                  <li>
                    <span className="vl-mono">#1</span>
                    <b>Licensed masters</b>
                    <span>Every job led by a Texas master electrician.</span>
                  </li>
                  <li>
                    <span className="vl-mono">#2</span>
                    <b>Same-day call-outs</b>
                    <span>On site in 40 minutes on average, 24/7.</span>
                  </li>
                  <li>
                    <span className="vl-mono">#3</span>
                    <b>Lifetime warranty</b>
                    <span>On every circuit we put our name to.</span>
                  </li>
                </ol>
              </section>
              {/* the live current: one routed line drawn down the page */}
              <svg className="vl-circuit" aria-hidden="true">
                <path className="vl-circuit__track" />
                <path className="vl-circuit__live" />
                <g className="vl-circuit__nodes" />
                <circle className="vl-circuit__head" r="5" />
              </svg>
              {/* SERVICES */}
              <section className="vl-services vl-sec" id="vl-services" aria-labelledby="vl-svc-title" data-stop="0">
                <div className="vl-wrap">
                  <div className="vl-sec__head">
                    <p className="vl-label" data-node="" data-r="fade"><span>01</span>{" "}Services</p>
                    <h2 className="vl-display vl-h2" id="vl-svc-title" data-split="words">Every circuit,<br />from meter to switch.</h2>
                    <p className="vl-sec__lede" data-r="up" data-d="250">Residential and light commercial. One crew, one fixed price, one master electrician signing off the work.</p>
                  </div>
                  <div className="vl-svc-grid">
                    <article className="vl-svc vl-svc--photo vl-svc--wide vl-tk" data-r="up">
                      <div className="vl-svc__img vl-pic">
                        <img src={img("hands.webp")} alt="Weathered hands tightening a breaker in a residential panel" data-zoom="1.16" style={{ objectPosition: "50% 40%" }} />
                      </div>
                      <div className="vl-svc__txt">
                        <span className="vl-mono vl-svc__no">S–01</span>
                        <h3>Panel upgrades</h3>
                        <p>100A to 200A service, Federal Pacific and Zinsco replacements, Austin Energy disconnect handled.</p>
                        <span className="vl-mono vl-svc__price">from $2,450</span>
                      </div>
                    </article>
                    <article className="vl-svc vl-tk vl-diag" data-r="up" data-d="100">
                      <span className="vl-mono vl-svc__no">S–02</span>
                      {" "}
                      <svg className="vl-svc__ico" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M4 14h12l6 10h22M4 34h18l6-10" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="44" cy="24" r="3" style={{ fill: "var(--orange)" }} />
                      </svg>
                      <h3>Rewiring</h3>
                      <p>Knob-and-tube and aluminum branch circuits out, copper in. Whole-home or room by room.</p>
                      <span className="vl-mono vl-svc__price">from $7,800</span>
                    </article>
                    <article className="vl-svc vl-tk" data-r="up" data-d="200">
                      <span className="vl-mono vl-svc__no">S–03</span>
                      {" "}
                      <svg className="vl-svc__ico" viewBox="0 0 48 48" aria-hidden="true">
                        <rect x="8" y="6" width="32" height="36" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M15 18h18M15 25h18M15 32h10" stroke="currentColor" strokeWidth="2" />
                        <path d="m29 32 3 3 6-7" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="2.4" />
                      </svg>
                      <h3>Inspections</h3>
                      <p>Pre-purchase, insurance and code-compliance reports with thermal imaging. Written up the same day.</p>
                      <span className="vl-mono vl-svc__price">from $189</span>
                    </article>
                    <article className="vl-svc vl-svc--photo vl-tk" data-r="up">
                      <div className="vl-svc__img vl-pic">
                        <img src={img("ev.webp")} alt="Electrician installing a wall-mounted EV charger in a garage" data-zoom="1.16" style={{ objectPosition: "40% 40%" }} />
                      </div>
                      <div className="vl-svc__txt">
                        <span className="vl-mono vl-svc__no">S–04</span>
                        <h3>EV chargers</h3>
                        <p>Level 2, 40A or 48A, any brand. Permit and inspection included.</p>
                        <span className="vl-mono vl-svc__price">from $1,290</span>
                      </div>
                    </article>
                    <article className="vl-svc vl-svc--photo vl-tk" data-r="up" data-d="100">
                      <div className="vl-svc__img vl-pic">
                        <img src={img("lighting.webp")} alt="Electrician on a ladder fitting a pendant light over a kitchen island at dusk" data-zoom="1.16" style={{ objectPosition: "55% 35%" }} />
                      </div>
                      <div className="vl-svc__txt">
                        <span className="vl-mono vl-svc__no">S–05</span>
                        <h3>Lighting design</h3>
                        <p>Recessed, pendant and landscape lighting, planned in layers with smart dimming.</p>
                        <span className="vl-mono vl-svc__price">from $640</span>
                      </div>
                    </article>
                    <article className="vl-svc vl-tk vl-diag" data-r="up" data-d="200">
                      <span className="vl-mono vl-svc__no">S–06</span>
                      {" "}
                      <svg className="vl-svc__ico" viewBox="0 0 48 48" aria-hidden="true">
                        <rect x="5" y="14" width="38" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 14V9h24v5M11 26h8M29 22l-4 6h6l-4 6" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="15" cy="32" r="1.8" style={{ fill: "var(--orange)" }} />
                      </svg>
                      <h3>Generators</h3>
                      <p>Standby generators and transfer switches sized to your load. Ready for the next ice storm.</p>
                      <span className="vl-mono vl-svc__price">from $9,400</span>
                    </article>
                    <article className="vl-svc vl-svc--sos vl-tk" data-r="up" data-d="300">
                      <span className="vl-mono vl-svc__no">S–07 · 24/7</span>
                      <h3>Emergency<br />call-outs</h3>
                      <p>Sparking outlets, burning smell, half the house dark. A master electrician answers, day or night.</p>
                      <a className="vl-svc__call" href="tel:+15125550148">(512) 555-0148</a>
                    </article>
                  </div>
                </div>
              </section>
              {/* STATS */}
              <section className="vl-stats vl-sec" aria-labelledby="vl-stats-title" data-stop="0">
                <div className="vl-wrap">
                  <p className="vl-label" data-node="" data-r="fade"><span>02</span>{" "}By the numbers</p>
                  <h2 className="vl-sr" id="vl-stats-title">Voltline by the numbers</h2>
                  <dl className="vl-stats__row">
                    <div data-r="up">
                      <dt className="vl-mono">In business</dt>
                      <dd>
                        <b data-count="18">18</b>
                        <i>yrs</i>
                      </dd>
                      <p>Founded in East Austin in 2008.</p>
                    </div>
                    <div data-r="up" data-d="100">
                      <dt className="vl-mono">Jobs completed</dt>
                      <dd>
                        <b data-count="6400">6,400</b>
                        <i>+</i>
                      </dd>
                      <p>Homes, shops, clinics and restaurants.</p>
                    </div>
                    <div data-r="up" data-d="200">
                      <dt className="vl-mono">Average call-out</dt>
                      <dd>
                        <b data-count="40">40</b>
                        <i>min</i>
                      </dd>
                      <p>From your call to our van in the drive.</p>
                    </div>
                    <div data-r="up" data-d="300">
                      <dt className="vl-mono">First-visit pass rate</dt>
                      <dd>
                        <b data-count="99.2" data-dec="1">99.2</b>
                        <i>%</i>
                      </dd>
                      <p>City of Austin electrical inspections.</p>
                    </div>
                  </dl>
                </div>
              </section>
              {/* PROCESS (pinned) */}
              <section className="vl-process" id="vl-process" data-progress="" aria-labelledby="vl-proc-title" data-stop="0">
                <div className="vl-process__stick">
                  <div className="vl-wrap vl-process__in">
                    <div className="vl-process__head">
                      <div>
                        <p className="vl-label" data-node="" data-r="fade"><span>03</span>{" "}How a call-out runs</p>
                        <h2 className="vl-display vl-h2" id="vl-proc-title" data-split="words">From call<br />to switched on.</h2>
                      </div>
                      <div className="vl-process__count" aria-hidden="true">
                        <b className="vl-display">01</b>
                        <span className="vl-mono">/ 04</span>
                      </div>
                    </div>
                    <div className="vl-rail" aria-hidden="true">
                      <div className="vl-rail__track" />
                      <div className="vl-rail__fill" />
                      <span className="vl-rail__node" style={{ "--x": "0" } as CSSProperties} />
                      {" "}
                      <span className="vl-rail__node" style={{ "--x": ".3333" } as CSSProperties} />
                      {" "}
                      <span className="vl-rail__node" style={{ "--x": ".6667" } as CSSProperties} />
                      {" "}
                      <span className="vl-rail__node" style={{ "--x": "1" } as CSSProperties} />
                    </div>
                    <ol className="vl-steps">
                      <li className="vl-step">
                        <span className="vl-mono vl-step__t">T+00:00 · Call</span>
                        <h3>You call. A master answers.</h3>
                        <p>No call centre and no voicemail. We triage on the phone and tell you if it’s safe to wait.</p>
                      </li>
                      <li className="vl-step">
                        <span className="vl-mono vl-step__t">T+00:40 · On site</span>
                        <h3>Diagnose and quote.</h3>
                        <p>Thermal camera, load test, then a written fixed price before a single screw turns.</p>
                      </li>
                      <li className="vl-step">
                        <span className="vl-mono vl-step__t">T+02:30 · Fixed</span>
                        <h3>Done to code.</h3>
                        <p>Wired to NEC 2023, permits pulled, and your home left cleaner than we found it.</p>
                      </li>
                      <li className="vl-step">
                        <span className="vl-mono vl-step__t">T+03:10 · Live</span>
                        <h3>Switched on, signed off.</h3>
                        <p>Every circuit tested and photographed. Your warranty lands in your inbox that night.</p>
                      </li>
                    </ol>
                  </div>
                </div>
              </section>
              {/* ESTIMATOR */}
              <section className="vl-est vl-sec" id="vl-estimator" aria-labelledby="vl-est-title" data-stop="0">
                <div className="vl-wrap">
                  <div className="vl-sec__head vl-sec__head--row">
                    <div>
                      <p className="vl-label" data-node="" data-r="fade"><span>04</span>{" "}EV estimator</p>
                      <h2 className="vl-display vl-h2" id="vl-est-title" data-split="words">EV charger quote<br />in 30 seconds.</h2>
                    </div>
                    <p className="vl-sec__lede" data-r="up" data-d="200">Four answers and you have a real price range, the install time and whether your panel can take it. The same numbers our estimators use.</p>
                  </div>
                  <div className="vl-est__grid" data-r="up" data-d="150">
                    <form className="vl-est__ctl vl-tk" aria-label="EV charger details">
                      <fieldset className="vl-seg" data-key="home">
                        <legend className="vl-mono">01 · Home type</legend>
                        <label>
                          <input type="radio" name="home" value="house" />
                          <span>House</span>
                        </label>
                        {" "}
                        <label>
                          <input type="radio" name="home" value="town" defaultChecked />
                          <span>Townhouse</span>
                        </label>
                        {" "}
                        <label>
                          <input type="radio" name="home" value="condo" />
                          <span>Condo</span>
                        </label>
                      </fieldset>
                      <fieldset className="vl-seg" data-key="panel">
                        <legend className="vl-mono">02 · Main panel</legend>
                        <label>
                          <input type="radio" name="panel" value="100" />
                          <span>100A</span>
                        </label>
                        {" "}
                        <label>
                          <input type="radio" name="panel" value="150" />
                          <span>150A</span>
                        </label>
                        {" "}
                        <label>
                          <input type="radio" name="panel" value="200" defaultChecked />
                          <span>200A</span>
                        </label>
                      </fieldset>
                      <div className="vl-dist">
                        <label className="vl-mono" htmlFor="vl-dist">03 · Panel to parking spot</label>
                        <div className="vl-dist__row">
                          <input id="vl-dist" type="range" min="5" max="100" step="1" aria-describedby="vl-dist-out" defaultValue="18" />
                          {" "}
                          <output id="vl-dist-out" className="vl-dist__out" htmlFor="vl-dist"><b>18</b>{" "}ft</output>
                        </div>
                        <div className="vl-dist__scale vl-mono" aria-hidden="true">
                          <span>5 ft</span>
                          <span>50</span>
                          <span>100 ft</span>
                        </div>
                      </div>
                      <fieldset className="vl-seg vl-seg--2" data-key="amp">
                        <legend className="vl-mono">04 · Charger</legend>
                        <label>
                          <input type="radio" name="amp" value="40" defaultChecked />
                          <span>Level 2 · 40A<small>9.6 kW · ~30 mi/hr</small></span>
                        </label>
                        {" "}
                        <label>
                          <input type="radio" name="amp" value="48" />
                          <span>Level 2 · 48A<small>11.5 kW · ~37 mi/hr</small></span>
                        </label>
                      </fieldset>
                      <div className="vl-incl">
                        <p className="vl-mono">Every install includes</p>
                        <ul>
                          <li>Load calculation on your panel</li>
                          <li>Permit and City of Austin inspection</li>
                          <li>Labelled breaker and photos of the run</li>
                          <li>Lifetime workmanship warranty</li>
                        </ul>
                      </div>
                    </form>
                    <div className="vl-est__out vl-tk">
                      <div className="vl-schem">
                        <div className="vl-schem__top vl-mono">
                          <span>Single-line diagram</span>
                          <span className="vl-schem__spec" />
                        </div>
                        <svg className="vl-schem__svg" viewBox="0 0 600 236" role="img" aria-label="Diagram of the cable run from your panel to the charger">
                          <defs>
                            <pattern id="vl-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                              <path d="M0 0v8" stroke="rgba(255,255,255,.14)" strokeWidth="2" />
                            </pattern>
                          </defs>
                          <rect x="0" y="196" width="600" height="10" fill="url(#vl-hatch)" />
                          <line x1="0" y1="196" x2="600" y2="196" stroke="rgba(255,255,255,.3)" />
                          {/* panel */}
                          <g className="vl-sp">
                            <rect className="vl-sp__box" x="28" y="34" width="84" height="132" rx="2" />
                            <g className="vl-sp__brk">
                              <rect x="40" y="48" width="26" height="9" />
                              <rect x="74" y="48" width="26" height="9" />
                              <rect x="40" y="63" width="26" height="9" />
                              <rect x="74" y="63" width="26" height="9" />
                              <rect x="40" y="78" width="26" height="9" />
                              <rect x="74" y="78" width="26" height="9" />
                              <rect x="40" y="93" width="26" height="9" />
                              <rect x="74" y="93" width="26" height="9" />
                              <rect x="40" y="108" width="26" height="9" />
                            </g>
                            <rect className="vl-sp__new" x="74" y="108" width="26" height="24" />
                            <text className="vl-sp__lbl" x="70" y="156" textAnchor="middle">200A</text>
                            <g className="vl-sp__warn">
                              <path d="M70 6 84 28H56z" />
                              <text x="70" y="25" textAnchor="middle">!</text>
                            </g>
                          </g>
                          {/* cable */}
                          <path className="vl-cable" d="M112 120H130V186H300V120" />
                          <path className="vl-cable__pulse" d="M112 120H130V186H300V120" />
                          {/* dimension */}
                          <g className="vl-dim">
                            <line className="vl-dim__l" x1="112" y1="222" x2="300" y2="222" />
                            <line x1="112" y1="214" x2="112" y2="230" />
                            <line className="vl-dim__r" x1="300" y1="214" x2="300" y2="230" />
                            <text className="vl-dim__t" x="206" y="216" textAnchor="middle">18 FT</text>
                          </g>
                          {/* charger + car, moved as a group */}
                          <g className="vl-ev">
                            <rect className="vl-ev__box" x="284" y="76" width="32" height="46" rx="5" />
                            <circle cx="300" cy="94" r="7" className="vl-ev__ring" />
                            <path className="vl-ev__lead" d="M308 122c6 40 40 40 54 18" />
                            <path className="vl-ev__car" d="M352 182h-6c-3 0-5-2-5-5v-18c0-6 3-10 9-12l22-6 22-20c5-4 10-6 17-6h52c8 0 14 3 19 8l18 20 16 4c7 2 10 6 10 12v18c0 3-2 5-5 5h-8" />
                            <circle cx="380" cy="182" r="14" className="vl-ev__wheel" />
                            <circle cx="508" cy="182" r="14" className="vl-ev__wheel" />
                            <path className="vl-ev__glass" d="M394 138l18-16c4-3 8-4 13-4h26v20zM459 118h20c5 0 9 2 12 5l14 15h-46z" />
                            <text className="vl-ev__lbl" x="300" y="64" textAnchor="middle">40A</text>
                          </g>
                        </svg>
                        <div className="vl-sheet" aria-live="polite" hidden>
                          <div className="vl-sheet__head">
                            <span className="vl-mono">Quote{" "}<b className="vl-sheet__ref">VL-2611</b>{" "}· valid 30 days</span>
                            <button type="button" className="vl-mono vl-sheet__back">Back to diagram</button>
                          </div>
                          <ul className="vl-sheet__lines" />
                          <div className="vl-sheet__total">
                            <div>
                              <span>Estimated total</span>
                              <b />
                            </div>
                            <a className="vl-btn vl-btn--orange vl-btn--sm" href="#vl-request">Book this install</a>
                          </div>
                        </div>
                      </div>
                      <div className="vl-readout">
                        <div className="vl-ro">
                          <span className="vl-mono">Price range</span>
                          <b className="vl-ro__price vl-display">$1,420–$1,720</b>
                        </div>
                        <div className="vl-ro">
                          <span className="vl-mono">Install time</span>
                          <b className="vl-ro__time vl-display">4 h</b>
                          <small className="vl-ro__time2">Same day</small>
                        </div>
                      </div>
                      <div className="vl-panelchk" role="status">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path className="vl-pc__ok" d="m5 12.5 4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
                          <path className="vl-pc__warn" d="M12 3 22 20H2zM12 10v4.5M12 16.6v.4" fill="none" stroke="currentColor" strokeWidth="2.2" />
                        </svg>
                        <p>
                          <b className="vl-pc__t">Your panel can take it.</b>
                          {" "}
                          <span className="vl-pc__d">200A service has the headroom for this circuit.</span>
                        </p>
                      </div>
                      <button type="button" className="vl-btn vl-btn--orange vl-btn--block vl-est__go">Show itemised quote{" "}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
                    </div>
                    <div className="vl-cursor" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 2.5v17l4.6-4.3 3 6.8 3-1.3-3-6.6H18z" fill="#fff" stroke="#0a0e13" strokeWidth="1.4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </section>
              {/* PROJECTS */}
              <section className="vl-projects vl-sec" id="vl-projects" aria-labelledby="vl-proj-title" data-stop="0">
                <div className="vl-wrap">
                  <div className="vl-sec__head vl-sec__head--row">
                    <div>
                      <p className="vl-label" data-node="" data-r="fade"><span>05</span>{" "}Recent work</p>
                      <h2 className="vl-display vl-h2" id="vl-proj-title" data-split="words">Wired across<br />Austin.</h2>
                    </div>
                    <p className="vl-sec__lede" data-r="up" data-d="200">From a 400A commercial service in Mueller to one pendant over a Tarrytown island. Same standard either way.</p>
                  </div>
                </div>
                <div className="vl-track-wrap vl-no-overflow-check">
                  <ul className="vl-track">
                    <li className="vl-proj vl-tk">
                      <div className="vl-proj__img vl-pic">
                        <img src={img("hero.webp")} alt="Electrician terminating cables in a commercial distribution cabinet" style={{ objectPosition: "40% 50%" }} />
                      </div>
                      <div className="vl-proj__cap">
                        <span className="vl-mono">2026 · Commercial · 78723</span>
                        <h3>Mueller studio building</h3>
                        <p>400A service, 38 circuits, 2 sub-panels</p>
                      </div>
                    </li>
                    <li className="vl-proj vl-tk">
                      <div className="vl-proj__img vl-pic">
                        <img src={img("lighting.webp")} alt="New pendant light being fitted over a kitchen island" style={{ objectPosition: "50% 40%" }} />
                      </div>
                      <div className="vl-proj__cap">
                        <span className="vl-mono">2026 · Lighting · 78703</span>
                        <h3>Tarrytown kitchen</h3>
                        <p>22 recessed, 3 pendants, scene dimming</p>
                      </div>
                    </li>
                    <li className="vl-proj vl-tk">
                      <div className="vl-proj__img vl-pic">
                        <img src={img("ev.webp")} alt="A wall EV charger installed in a garage with a car plugged in" style={{ objectPosition: "62% 50%" }} />
                      </div>
                      <div className="vl-proj__cap">
                        <span className="vl-mono">2025 · EV · 78739</span>
                        <h3>Circle C garage</h3>
                        <p>Dual 48A chargers, load-shared, 62 ft run</p>
                      </div>
                    </li>
                    <li className="vl-proj vl-tk">
                      <div className="vl-proj__img vl-pic">
                        <img src={img("hands.webp")} alt="Hands tightening a breaker in a residential panel" style={{ objectPosition: "40% 50%" }} />
                      </div>
                      <div className="vl-proj__cap">
                        <span className="vl-mono">2025 · Panel · 78751</span>
                        <h3>Hyde Park bungalow</h3>
                        <p>FPE panel out, 200A in, one day</p>
                      </div>
                    </li>
                    <li className="vl-proj vl-tk">
                      <div className="vl-proj__img vl-pic">
                        <img src={img("portrait.webp")} alt="Voltline electrician reading a voltage tester in a basement utility room" style={{ objectPosition: "70% 40%" }} />
                      </div>
                      <div className="vl-proj__cap">
                        <span className="vl-mono">2025 · Commercial · 78702</span>
                        <h3>East Sixth restaurant</h3>
                        <p>Kitchen re-feed overnight, open by 11am</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </section>
              {/* CERTIFICATIONS */}
              <section className="vl-certs" aria-labelledby="vl-cert-title" data-stop="0">
                <div className="vl-wrap vl-certs__head">
                  <p className="vl-label" data-node="" data-r="fade"><span>06</span>{" "}Licensed &amp; certified</p>
                  <h2 className="vl-certs__title" id="vl-cert-title" data-r="up">Certified on everything we install.</h2>
                </div>
                <div className="vl-certs__band">
                  <ul className="vl-certs__row" data-marquee="46">
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="1.8" /></svg>Texas Master Electrician</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 14h6l-1 8 8-12h-6z" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>AmpCore Certified</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7v5l3 3" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="1.8" /></svg>Halvard Power · Platinum</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 9h4M12 9v6" style={{ stroke: "var(--orange)" }} strokeWidth="1.8" /></svg>VoltCrest EV Pro</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M5 7l2 2M19 7l-2 2M7 15a5 5 0 1 1 10 0v3H7z" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>Meridian Lighting</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M6 20V9l6-5 6 5v11" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 20v-6h4v6" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="1.6" /></svg>Lonestar Safety Council</li>
                    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" fill="none" style={{ stroke: "var(--orange)" }} strokeWidth="1.8" /></svg>Northgate Breakers</li>
                  </ul>
                </div>
              </section>
              {/* REVIEWS */}
              <section className="vl-reviews vl-sec" id="vl-reviews" aria-labelledby="vl-rev-title" data-stop="0">
                <div className="vl-wrap">
                  <div className="vl-reviews__grid">
                    <div className="vl-reviews__score">
                      <p className="vl-label" data-node="" data-r="fade"><span>07</span>{" "}Reviews</p>
                      <h2 className="vl-display vl-reviews__big" id="vl-rev-title">
                        <span data-count="4.9" data-dec="1">4.9</span>
                        <small>/5</small>
                      </h2>
                      <div className="vl-stars" role="img" aria-label="5 out of 5 stars" data-r="fade" data-d="200">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <p className="vl-reviews__sub" data-r="up" data-d="250">From{" "}<b data-count="1180">1,180</b>{" "}verified Austin reviews. We answer every one.</p>
                    </div>
                    <div className="vl-quotes">
                      <figure className="vl-quote vl-tk" data-r="up">
                        <blockquote>“Our 1962 house still had a Federal Pacific panel. They swapped it for 200A in a day, handled Austin Energy, and the inspector signed off on the first visit.”</blockquote>
                        <figcaption>
                          <b>Marisol T.</b>
                          <span className="vl-mono">Allandale · Panel upgrade</span>
                        </figcaption>
                      </figure>
                      <figure className="vl-quote vl-tk" data-r="up" data-d="120">
                        <blockquote>“Power died at 11 pm with a newborn in the house. Someone picked up on the second ring and Ray was in our driveway 35 minutes later.”</blockquote>
                        <figcaption>
                          <b>Ben &amp; Priya K.</b>
                          <span className="vl-mono">Mueller · 24/7 call-out</span>
                        </figcaption>
                      </figure>
                      <figure className="vl-quote vl-tk" data-r="up" data-d="240">
                        <blockquote>“The 48A charger came in at the price they quoted, to the dollar. Clean conduit, labelled breaker, photos of everything.”</blockquote>
                        <figcaption>
                          <b>Owen R.</b>
                          <span className="vl-mono">Circle C · EV charger</span>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                </div>
              </section>
              {/* CTA BAND */}
              <section className="vl-sos" aria-labelledby="vl-sos-title" data-stop="0">
                <div className="vl-wrap vl-sos__in">
                  <div>
                    <p className="vl-mono vl-sos__k" data-node-end="" data-r="fade">24/7 · 365 · Travis, Williamson &amp; Hays</p>
                    <h2 className="vl-display vl-sos__title" id="vl-sos-title" data-split="words">Outage?<br />We’re 40<br />minutes away.</h2>
                  </div>
                  <div className="vl-dispatch" data-r="up" data-d="250">
                    <p className="vl-mono vl-dispatch__k"><span className="vl-live vl-live--dark" aria-hidden="true" />Live dispatch</p>
                    <p className="vl-dispatch__row">
                      <span>Trucks on the road</span>
                      <b className="vl-dispatch__trucks">4</b>
                    </p>
                    <p className="vl-dispatch__row">
                      <span>Next free electrician</span>
                      <b><span className="vl-dispatch__eta">18</span>{" "}min</b>
                    </p>
                    <a className="vl-btn vl-btn--night vl-btn--block" href="tel:+15125550148">Call (512) 555-0148</a>
                  </div>
                </div>
              </section>
            </main>
            <footer className="vl-foot" data-stop="0">
              <div className="vl-wrap">
                <div className="vl-foot__grid">
                  <div className="vl-foot__brand">
                    <a className="vl-logo" href="#vl-top" aria-label="Voltline Electric, back to top">
                      <svg className="vl-logo__mark" viewBox="0 0 32 32" aria-hidden="true">
                        <rect x="1" y="1" width="30" height="30" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M18.5 4 8 18h7l-2 10L24 13h-7.2z" style={{ fill: "var(--orange)" }} />
                      </svg>
                      <span className="vl-logo__word">Voltline<span>Electric</span></span>
                    </a>
                    <p>Licensed master electricians serving Austin and Central Texas since 2008.</p>
                  </div>
                  <div>
                    <h3 className="vl-mono">Visit</h3>
                    <p>2210 E Cesar Chavez St<br />Austin, TX 78702</p>
                  </div>
                  <div>
                    <h3 className="vl-mono">Hours</h3>
                    <p>Office Mon–Sat, 7am–7pm<br />Emergencies 24/7</p>
                  </div>
                  <div>
                    <h3 className="vl-mono">Contact</h3>
                    <p>
                      <a href="tel:+15125550148">(512) 555-0148</a>
                      <br />
                      <a href="mailto:hello@voltline.example">hello@voltline.example</a>
                    </p>
                  </div>
                </div>
                <p className="vl-foot__word vl-display" aria-hidden="true" data-r="clip" data-dur="1400">Voltline Electric</p>
                <div className="vl-foot__base vl-mono">
                  <span>© 2026 Voltline Electric LLC</span>
                  <span>TECL #31884 · Insured to $2M</span>
                  <span>Austin, Texas</span>
                </div>
              </div>
            </footer>
        </div>
      </div>
    </div>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,300..900;1,62..125,300..900&family=DM+Mono:wght@400;500&display=swap");
/* Kit base: a small reset plus what the motion runtime needs. Each template brings its own design on top. */
.vl-root *, .vl-root *::before, .vl-root *::after { box-sizing: border-box; }
.vl-root > .vl-frame { -webkit-text-size-adjust: 100%; scroll-behavior: auto; }
.vl-root .vl-scroll { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; }
.vl-root img, .vl-root video, .vl-root svg { display: block; max-width: 100%; }
.vl-root img { object-fit: cover; }
.vl-root button, .vl-root input, .vl-root select, .vl-root textarea { font: inherit; color: inherit; }
.vl-root button { cursor: pointer; border: 0; background: none; padding: 0; }
.vl-root a { color: inherit; text-decoration: none; }
.vl-root h1, .vl-root h2, .vl-root h3, .vl-root h4, .vl-root p, .vl-root figure, .vl-root ul, .vl-root ol { margin: 0; padding: 0; }
.vl-root ul, .vl-root ol { list-style: none; }
.vl-root :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

/* split headlines: every word rises out of its own mask */
.vl-root .vl-kw { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.vl-root .vl-kc { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.vl-root .vl-kwi { display: inline-block; will-change: transform; }

/* image frames for parallax / zoom: the frame clips, the image moves */
.vl-root .vl-pic { position: relative; overflow: hidden; }
.vl-root .vl-pic > img { width: 100%; height: 100%; }
.vl-root .vl-pic > img[data-px] { height: 118%; margin-top: -9%; }

@media (prefers-reduced-motion: reduce) {
  .vl-root [data-marquee] { transform: none !important; }
}

/* Voltline Electric: bold, precise, safety-first. */
.vl-root > .vl-frame {
  --night: #0a0e13;
  --steel: #141b23;
  --panel: #1c252f;
  --line: rgba(255, 255, 255, 0.12);
  --line2: rgba(255, 255, 255, 0.22);
  --white: #fff;
  --muted: rgba(255, 255, 255, 0.7);
  --orange: #ff5a1f;
  --amber: #ffb54a;
  --pad: clamp(20px, 5cqi, 72px);
  --gut: calc(var(--pad) / 2);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --sans: "Archivo", system-ui, sans-serif;
  --mono: "DM Mono", ui-monospace, monospace;
}

.vl-root > .vl-frame { background: var(--night); }
.vl-root .vl-scroll { background: var(--night); color: var(--white); font-family: var(--sans); font-size: 17px; line-height: 1.55; font-stretch: 100%; }
/* the nav sits above the scroller, outside the body: it takes the body's type and colour itself */
.vl-root .vl-ov { color: var(--white); font-family: var(--sans); font-size: 17px; line-height: 1.55; font-stretch: 100%; -webkit-font-smoothing: antialiased; }
.vl-root ::selection { background: var(--orange); color: var(--night); }
.vl-root .vl-wrap { width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 var(--pad); }
.vl-root .vl-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.vl-root .vl-skip { position: absolute; left: 12px; top: -60px; z-index: 100; background: var(--orange); color: var(--night); padding: 10px 14px; font-weight: 700; }
.vl-root .vl-skip:focus { top: 12px; }
.vl-root :focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; }

.vl-root .vl-mono { font-family: var(--mono); font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 400; }
.vl-root .vl-display { font-family: var(--sans); font-weight: 800; font-stretch: 72%; text-transform: uppercase; line-height: 0.88; letter-spacing: -0.005em; }
.vl-root .vl-h2 { font-size: clamp(44px, 5.6cqi, 84px); }

/* live dot */
.vl-root .vl-live { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--amber); box-shadow: 0 0 0 0 rgba(255, 181, 74, 0.6); animation: vl-live 1.8s ease-out infinite; flex: none; }
.vl-root .vl-live--dark { background: var(--night); box-shadow: 0 0 0 0 rgba(10, 14, 19, 0.5); animation-name: vl-liveDark; }
@keyframes vl-live { 0% { box-shadow: 0 0 0 0 rgba(255, 181, 74, 0.55); } 80%, 100% { box-shadow: 0 0 0 9px rgba(255, 181, 74, 0); } }
@keyframes vl-liveDark { 0% { box-shadow: 0 0 0 0 rgba(10, 14, 19, 0.45); } 80%, 100% { box-shadow: 0 0 0 9px rgba(10, 14, 19, 0); } }

/* buttons */
.vl-root .vl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 54px; padding: 0 26px; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; border-radius: 2px; transition: background 0.25s, color 0.25s, transform 0.25s var(--ease), box-shadow 0.25s; white-space: nowrap; }
.vl-root .vl-btn svg { width: 18px; height: 18px; transition: transform 0.3s var(--ease); }
.vl-root .vl-btn:hover svg { transform: translateX(4px); }
.vl-root .vl-btn--orange { background: var(--orange); color: var(--night); }
.vl-root .vl-btn--orange:hover { background: color-mix(in srgb, var(--orange) 88%, #fff); box-shadow: 0 10px 30px -10px color-mix(in srgb, var(--orange) 70%, transparent); }
.vl-root .vl-btn--line { border: 1px solid rgba(255, 255, 255, 0.45); color: var(--white); }
.vl-root .vl-btn--line:hover { background: #fff; color: var(--night); }
.vl-root .vl-btn--night { background: var(--night); color: #fff; }
.vl-root .vl-btn--night:hover { background: var(--steel); }
.vl-root .vl-btn--sm { height: 42px; padding: 0 18px; font-size: 15px; }
.vl-root .vl-btn--block { width: 100%; }
.vl-root .vl-btn.vl-is-press { transform: scale(0.96); }

/* logo */
.vl-root .vl-logo { display: inline-flex; align-items: center; gap: 12px; color: #fff; }
.vl-root .vl-logo__mark { width: 32px; height: 32px; }
.vl-root .vl-logo__word { font-weight: 800; font-stretch: 80%; text-transform: uppercase; font-size: 22px; letter-spacing: 0.02em; line-height: 1; display: flex; flex-direction: column; }
.vl-root .vl-logo__word span { font-family: var(--mono); font-weight: 400; font-size: 11px; letter-spacing: 0.32em; color: var(--muted); margin-top: 4px; font-stretch: 100%; }

/* NAV */
.vl-root .vl-nav { position: absolute; inset: 0 0 auto 0; z-index: 50; transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s; border-bottom: 1px solid transparent; }
.vl-root .vl-nav.vl-is-scrolled { background: rgba(10, 14, 19, 0.82); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-color: var(--line); }
.vl-root .vl-nav__in { display: flex; align-items: center; justify-content: space-between; height: 76px; gap: 24px; }
.vl-root .vl-nav__links { display: flex; gap: 32px; font-size: 15px; font-weight: 500; }
.vl-root .vl-nav__links a { position: relative; color: rgba(255, 255, 255, 0.82); }
.vl-root .vl-nav__links a::after { content: ""; position: absolute; left: 0; right: 0; bottom: -6px; height: 1px; background: var(--orange); transform: scaleX(0); transform-origin: left; transition: transform 0.35s var(--ease); }
.vl-root .vl-nav__links a:hover { color: #fff; }
.vl-root .vl-nav__links a:hover::after { transform: none; }
.vl-root .vl-nav__cta { display: flex; align-items: center; gap: 22px; }
.vl-root .vl-nav__phone { display: inline-flex; align-items: center; gap: 10px; font-family: var(--mono); font-size: 14px; letter-spacing: 0.04em; }

/* HERO */
.vl-root .vl-hero { position: relative; height: clamp(700px, calc(var(--design-h, 100svh) * 1), 940px); display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; isolation: isolate; }
.vl-root .vl-hero__media { position: absolute; inset: 0; z-index: -2; overflow: hidden; transform-origin: 62% 40%; }
.vl-root .vl-kit .vl-hero__media { transform: scale(1.16); filter: brightness(0.25); }
.vl-root .vl-kit .vl-strip li { opacity: 0; }
.vl-root .vl-hero__media img { position: absolute; top: -5%; left: -11%; width: 120%; height: 110%; max-width: none; object-fit: cover; object-position: 50% 35%; }
.vl-root .vl-hero__shade { position: absolute; inset: 0; z-index: -1; background:
  linear-gradient(90deg, rgba(10, 14, 19, 0.92) 0%, rgba(10, 14, 19, 0.55) 34%, rgba(10, 14, 19, 0) 56%, rgba(10, 14, 19, 0) 70%, rgba(10, 14, 19, 0.6) 100%),
  linear-gradient(0deg, rgba(10, 14, 19, 0.95) 0%, rgba(10, 14, 19, 0.2) 30%, rgba(10, 14, 19, 0) 50%),
  linear-gradient(180deg, rgba(10, 14, 19, 0.6) 0%, rgba(10, 14, 19, 0) 18%); }
.vl-root .vl-hero__in { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; padding-top: 96px; }
.vl-root .vl-hero__copy { max-width: 600px; }
.vl-root .vl-crew { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; font-size: 15px; line-height: 1.35; font-weight: 600; }
.vl-root .vl-crew .vl-mono { font-size: 12px; color: var(--muted); font-weight: 400; }
.vl-root .vl-crew__faces { display: flex; }
.vl-root .vl-crew__faces img, .vl-root .vl-crew__faces b { width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--night); margin-left: -10px; object-fit: cover; }
.vl-root .vl-crew__faces img:first-child { margin-left: 0; }
.vl-root .vl-crew__faces b { display: grid; place-items: center; background: var(--orange); color: var(--night); font-size: 13px; font-weight: 800; }
.vl-root .vl-hero__title { font-size: clamp(76px, min(12.4cqi, calc(var(--design-h, 100svh) * 0.185)), 184px); line-height: 0.83; margin-left: -0.04em; }
.vl-root .vl-hero__title em { font-style: normal; color: var(--orange); }
.vl-root .vl-hero__lede { margin-top: 28px; max-width: 470px; font-size: 18px; color: rgba(255, 255, 255, 0.82); }
.vl-root .vl-hero__ctas { display: flex; gap: 14px; margin-top: 30px; flex-wrap: wrap; }
.vl-root .vl-hero__ctas .vl-btn--line { backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); background: rgba(10, 14, 19, 0.25); }

/* glass request form */
.vl-root .vl-req { position: relative; width: 372px; flex: none; margin-bottom: 4px; border-radius: 18px; padding: 24px; color: #fff;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.06));
  backdrop-filter: blur(22px) saturate(1.4); -webkit-backdrop-filter: blur(22px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.26); box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.25); }
.vl-root .vl-req__head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; white-space: nowrap; }
.vl-root .vl-req h2 { font-size: 23px; font-weight: 700; letter-spacing: -0.01em; }
.vl-root .vl-req__sla { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: rgba(255, 255, 255, 0.85); }
.vl-root .vl-chips { border: 0; padding: 0; margin: 0 0 18px; display: flex; flex-wrap: wrap; gap: 8px; }
.vl-root .vl-chips legend { font-size: 14px; color: rgba(255, 255, 255, 0.8); margin-bottom: 10px; padding: 0; }
.vl-root .vl-chips label { position: relative; cursor: pointer; }
.vl-root .vl-chips input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
.vl-root .vl-chips span { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 99px; font-size: 14px; font-weight: 600; background: rgba(10, 14, 19, 0.35); border: 1px solid rgba(255, 255, 255, 0.22); transition: background 0.25s, color 0.25s, border-color 0.25s; }
.vl-root .vl-chips input:checked + span { background: #fff; color: var(--night); border-color: #fff; }
.vl-root .vl-chips .vl-chip--sos input:checked + span { background: var(--orange); border-color: var(--orange); }
.vl-root .vl-chips input:focus-visible + span { outline: 2px solid var(--amber); outline-offset: 2px; }
.vl-root .vl-chips label:hover span { border-color: rgba(255, 255, 255, 0.6); }
.vl-root .vl-req__row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.vl-root .vl-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: rgba(255, 255, 255, 0.8); min-width: 0; }
.vl-root .vl-field input { width: 100%; height: 48px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.24); background: rgba(10, 14, 19, 0.42); padding: 0 14px; font-size: 16px; color: #fff; outline: none; transition: border-color 0.25s, background 0.25s; min-width: 0; }
.vl-root .vl-field input::placeholder { color: rgba(255, 255, 255, 0.45); }
.vl-root .vl-field input:focus { border-color: var(--amber); background: rgba(10, 14, 19, 0.6); }
.vl-root .vl-field input.vl-is-bad { border-color: var(--orange); }
.vl-root .vl-req__err { min-height: 22px; margin: 6px 0 4px; font-size: 14px; color: #ffb08f; }
.vl-root .vl-req__done { text-align: left; padding: 8px 0 0; }
.vl-root .vl-req__done svg { width: 52px; height: 52px; margin-bottom: 16px; }
.vl-root .vl-req__done h2 { font-size: 28px; }
.vl-root .vl-req__msg { margin-top: 8px; color: rgba(255, 255, 255, 0.86); }
.vl-root .vl-req__ref { margin: 14px 0 18px; color: var(--amber); }
.vl-root .vl-req.vl-is-sent .vl-req__done { animation: vl-fadeUp 0.7s var(--ease) both; }
@keyframes vl-fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

/* numbered strip */
.vl-root .vl-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 44px; padding-bottom: 30px; }
.vl-root .vl-strip li { display: grid; grid-template-columns: auto 1fr; column-gap: 14px; row-gap: 2px; padding: 20px 28px 0 0; border-top: 1px solid rgba(255, 255, 255, 0.24); position: relative; }
.vl-root .vl-strip li::before { content: ""; position: absolute; left: 0; top: -1px; width: 40px; height: 2px; background: var(--orange); }
.vl-root .vl-strip li + li { padding-left: 28px; border-left: 1px solid var(--line); }
.vl-root .vl-strip li + li::before { left: 28px; }
.vl-root .vl-strip .vl-mono { grid-row: span 2; color: var(--orange); font-size: 14px; padding-top: 4px; }
.vl-root .vl-strip b { font-size: 20px; font-weight: 800; font-stretch: 80%; text-transform: uppercase; letter-spacing: 0.02em; }
.vl-root .vl-strip span:last-child { font-size: 16px; color: var(--muted); }

/* the live current */
.vl-root main { position: relative; }
.vl-root .vl-circuit { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; z-index: 4; overflow: visible; }
.vl-root .vl-circuit path { fill: none; stroke-linejoin: round; }
.vl-root .vl-circuit__track { stroke: rgba(255, 255, 255, 0.1); stroke-width: 1.5; }
.vl-root .vl-circuit__live { stroke: var(--orange); stroke-width: 2; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--orange) 70%, transparent)); }
.vl-root .vl-circuit__head { fill: var(--amber); filter: drop-shadow(0 0 8px rgba(255, 181, 74, 0.95)); }
.vl-root .vl-circuit__nodes circle { fill: var(--night); stroke: rgba(255, 255, 255, 0.3); stroke-width: 1.5; transition: fill 0.4s, stroke 0.4s; }
.vl-root .vl-circuit__nodes circle.vl-on { fill: var(--orange); stroke: var(--amber); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--orange) 90%, transparent)); }

/* sections */
.vl-root .vl-sec { padding: clamp(72px, 7cqi, 104px) 0; position: relative; }
.vl-root .vl-label { display: flex; align-items: center; gap: 12px; font-family: var(--mono); font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255, 255, 255, 0.78); margin-bottom: 22px; }
.vl-root .vl-label span { color: var(--orange); }
.vl-root .vl-label::before { content: ""; width: 28px; height: 1px; background: var(--orange); }
.vl-root .vl-sec__head { margin-bottom: clamp(40px, 5cqi, 64px); }
.vl-root .vl-sec__head .vl-sec__lede { margin-top: 24px; }
.vl-root .vl-sec__head--row { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vl-root .vl-sec__head--row .vl-sec__lede { margin: 0 0 6px; }
.vl-root .vl-sec__lede { max-width: 440px; font-size: 18px; color: var(--muted); }
.vl-root .vl-services .vl-sec__head { display: grid; grid-template-columns: 1fr auto; align-items: end; column-gap: 40px; }
.vl-root .vl-services .vl-sec__head .vl-label { grid-column: 1 / -1; }
.vl-root .vl-services .vl-sec__head .vl-sec__lede { margin: 0 0 6px; }

/* hairline frame + corner ticks */
.vl-root .vl-tk { position: relative; border: 1px solid var(--line); }
.vl-root .vl-tk::after { content: ""; position: absolute; inset: -1px; pointer-events: none; z-index: 3; --t: rgba(255, 255, 255, 0.75); --s: 14px;
  background:
    linear-gradient(var(--t), var(--t)) left top / var(--s) 1px, linear-gradient(var(--t), var(--t)) left top / 1px var(--s),
    linear-gradient(var(--t), var(--t)) right top / var(--s) 1px, linear-gradient(var(--t), var(--t)) right top / 1px var(--s),
    linear-gradient(var(--t), var(--t)) left bottom / var(--s) 1px, linear-gradient(var(--t), var(--t)) left bottom / 1px var(--s),
    linear-gradient(var(--t), var(--t)) right bottom / var(--s) 1px, linear-gradient(var(--t), var(--t)) right bottom / 1px var(--s);
  background-repeat: no-repeat; }
.vl-root .vl-diag::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top right, transparent calc(50% - 0.6px), rgba(255, 255, 255, 0.1) 50%, transparent calc(50% + 0.6px)); }

/* SERVICES */
.vl-root .vl-svc-grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(300px, auto); gap: 16px; }
.vl-root .vl-svc { display: flex; flex-direction: column; padding: 26px; background: var(--steel); transition: background 0.35s, border-color 0.35s; }
.vl-root .vl-svc:hover { background: var(--panel); border-color: var(--line2); }
.vl-root .vl-svc h3 { font-weight: 800; font-stretch: 75%; text-transform: uppercase; font-size: 34px; line-height: 0.95; letter-spacing: 0; margin: 14px 0 10px; }
.vl-root .vl-svc p { font-size: 16px; color: var(--muted); line-height: 1.5; max-width: 34ch; }
.vl-root .vl-svc__no { color: rgba(255, 255, 255, 0.55); font-size: 12px; }
.vl-root .vl-svc__price { margin-top: auto; padding-top: 18px; color: var(--amber); font-size: 13px; }
.vl-root .vl-svc__ico { width: 46px; height: 46px; color: #fff; margin-top: auto; margin-bottom: 4px; }
.vl-root .vl-svc--photo { padding: 0; }
.vl-root .vl-svc--photo .vl-svc__img { height: 168px; flex: none; }
.vl-root .vl-svc--photo .vl-svc__img img { height: 100%; }
.vl-root .vl-svc--photo .vl-svc__txt { padding: 22px 26px 26px; display: flex; flex-direction: column; flex: 1; }
.vl-root .vl-svc--photo h3 { margin-top: 10px; }
.vl-root .vl-svc--wide { grid-column: span 2; flex-direction: row; }
.vl-root .vl-svc--wide .vl-svc__img { width: 50%; height: auto; }
.vl-root .vl-svc--wide .vl-svc__txt { width: 50%; }
.vl-root .vl-svc--sos { background: var(--orange); color: var(--night); border-color: var(--orange); }
.vl-root .vl-svc--sos:hover { background: color-mix(in srgb, var(--orange) 90%, #fff); border-color: color-mix(in srgb, var(--orange) 90%, #fff); }
.vl-root .vl-svc--sos::after { --t: rgba(10, 14, 19, 0.7); }
.vl-root .vl-svc--sos .vl-svc__no, .vl-root .vl-svc--sos p { color: rgba(10, 14, 19, 0.82); }
.vl-root .vl-svc--sos h3 { font-size: 40px; }
.vl-root .vl-svc__call { margin-top: auto; font-weight: 800; font-stretch: 75%; font-size: 30px; letter-spacing: 0.01em; border-top: 1px solid rgba(10, 14, 19, 0.3); padding-top: 14px; }

/* STATS */
.vl-root .vl-stats { padding-top: 0; padding-bottom: clamp(64px, 6cqi, 88px); }
.vl-root .vl-services { padding-bottom: clamp(56px, 5cqi, 72px); }
.vl-root .vl-stats__row { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); margin: 0; }
.vl-root .vl-stats__row > div { padding: 30px 28px 34px; }
.vl-root .vl-stats__row > div + div { border-left: 1px solid var(--line); }
.vl-root .vl-stats__row dt { color: rgba(255, 255, 255, 0.62); font-size: 13px; }
.vl-root .vl-stats__row dd { margin: 14px 0 12px; display: flex; align-items: baseline; gap: 6px; }
.vl-root .vl-stats__row dd b { font-weight: 800; font-stretch: 68%; font-size: clamp(64px, 8.4cqi, 128px); line-height: 0.85; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
.vl-root .vl-stats__row dd i { font-style: normal; font-weight: 800; font-stretch: 75%; font-size: clamp(22px, 2.4cqi, 34px); color: var(--orange); text-transform: uppercase; }
.vl-root .vl-stats__row p { font-size: 16px; color: var(--muted); }

/* PROCESS (pinned) */
.vl-root .vl-process { height: calc(var(--design-h, 100svh) * 1.7); position: relative; background: var(--steel); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.vl-root .vl-process__stick { position: sticky; top: 0; height: calc(var(--design-h, 100svh) * 1); min-height: 640px; display: flex; align-items: center; overflow: hidden; }
.vl-root .vl-process__stick::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 72px 72px; opacity: 0.35; mask-image: radial-gradient(ellipse at 70% 40%, #000 10%, transparent 70%); -webkit-mask-image: radial-gradient(ellipse at 70% 40%, #000 10%, transparent 70%); pointer-events: none; }
.vl-root .vl-process__in { position: relative; padding-top: 50px; }
.vl-root .vl-process__head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vl-root .vl-process__count { display: flex; align-items: flex-end; gap: 12px; }
.vl-root .vl-process__count b { font-size: clamp(110px, 15cqi, 220px); line-height: 0.78; color: transparent; -webkit-text-stroke: 1.5px var(--orange); font-stretch: 65%; }
.vl-root .vl-process__count .vl-mono { font-size: 16px; color: var(--muted); padding-bottom: 6px; }
.vl-root .vl-rail { position: relative; height: 28px; margin: clamp(40px, calc(var(--design-h, 100svh) * 0.06), 72px) 0 clamp(26px, calc(var(--design-h, 100svh) * 0.04), 40px); }
.vl-root .vl-rail__track, .vl-root .vl-rail__fill { position: absolute; left: 0; right: 0; top: 13px; height: 2px; background: rgba(255, 255, 255, 0.16); }
.vl-root .vl-rail__fill { background: var(--orange); transform-origin: left; transform: scaleX(var(--fill, 0)); box-shadow: 0 0 12px color-mix(in srgb, var(--orange) 80%, transparent); }
.vl-root .vl-rail__node { position: absolute; top: 3px; left: calc(var(--x) * 100%); width: 22px; height: 22px; margin-left: -11px; border-radius: 50%; background: var(--steel); border: 2px solid rgba(255, 255, 255, 0.35); transition: background 0.4s, border-color 0.4s, box-shadow 0.4s, transform 0.5s var(--ease); }
.vl-root .vl-rail__node:first-of-type { margin-left: 0; }
.vl-root .vl-rail__node:last-of-type { margin-left: -22px; }
.vl-root .vl-rail__node.vl-on { background: var(--orange); border-color: var(--amber); box-shadow: 0 0 0 6px color-mix(in srgb, var(--orange) 18%, transparent), 0 0 22px color-mix(in srgb, var(--orange) 90%, transparent); }
.vl-root .vl-rail__node.vl-now { transform: scale(1.25); }
.vl-root .vl-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
.vl-root .vl-step { opacity: 0.32; transform: translateY(10px); transition: opacity 0.6s var(--ease), transform 0.6s var(--ease); }
.vl-root .vl-step.vl-on { opacity: 1; transform: none; }
.vl-root .vl-step__t { color: var(--amber); font-size: 13px; }
.vl-root .vl-step h3 { font-weight: 800; font-stretch: 78%; text-transform: uppercase; font-size: clamp(24px, 2.3cqi, 32px); line-height: 0.98; margin: 12px 0 10px; }
.vl-root .vl-step p { color: var(--muted); font-size: 16px; max-width: 30ch; }

/* ESTIMATOR */
.vl-root .vl-est__grid { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 16px; }
.vl-root .vl-est__ctl { background: var(--steel); padding: 30px; display: flex; flex-direction: column; gap: 28px; }
.vl-root .vl-seg { border: 0; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; }
.vl-root .vl-seg legend { color: rgba(255, 255, 255, 0.72); margin-bottom: 12px; padding: 0; font-size: 13px; }
.vl-root .vl-seg label { position: relative; cursor: pointer; }
.vl-root .vl-seg input { position: absolute; opacity: 0; inset: 0; cursor: pointer; margin: 0; }
.vl-root .vl-seg span { display: flex; flex-direction: column; justify-content: center; height: 54px; padding: 0 14px; border: 1px solid var(--line2); margin-left: -1px; font-weight: 700; font-size: 16px; transition: background 0.3s, color 0.3s, border-color 0.3s; }
.vl-root .vl-seg label:first-of-type span { margin-left: 0; }
.vl-root .vl-seg input:checked + span { background: #fff; color: var(--night); border-color: #fff; position: relative; z-index: 1; }
.vl-root .vl-seg input:focus-visible + span { outline: 2px solid var(--amber); outline-offset: 2px; z-index: 2; position: relative; }
.vl-root .vl-seg label:hover span { background: rgba(255, 255, 255, 0.06); }
.vl-root .vl-seg label:hover input:checked + span { background: #fff; }
.vl-root .vl-seg--2 { grid-template-columns: 1fr 1fr; }
.vl-root .vl-seg--2 span { height: 72px; line-height: 1.25; }
.vl-root .vl-seg small { font-family: var(--mono); font-weight: 400; font-size: 12px; letter-spacing: 0.04em; opacity: 0.7; margin-top: 4px; }
.vl-root .vl-seg label.vl-is-press span { transform: scale(0.97); }
.vl-root .vl-dist > label { display: block; color: rgba(255, 255, 255, 0.72); margin-bottom: 8px; }
.vl-root .vl-dist__row { display: flex; align-items: center; gap: 20px; }
.vl-root .vl-dist__out { min-width: 108px; text-align: right; font-weight: 800; font-stretch: 72%; font-size: 22px; text-transform: uppercase; color: var(--muted); }
.vl-root .vl-dist__out b { font-size: 52px; line-height: 1; color: #fff; font-variant-numeric: tabular-nums; }
.vl-root input[type="range"] { -webkit-appearance: none; appearance: none; flex: 1; height: 32px; background: transparent; cursor: pointer; --v: 14%; min-width: 0; }
.vl-root input[type="range"]::-webkit-slider-runnable-track { height: 4px; background: linear-gradient(90deg, var(--orange) var(--v), rgba(255, 255, 255, 0.18) var(--v)); }
.vl-root input[type="range"]::-moz-range-track { height: 4px; background: linear-gradient(90deg, var(--orange) var(--v), rgba(255, 255, 255, 0.18) var(--v)); }
.vl-root input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -10px; border-radius: 2px; background: #fff; border: 5px solid var(--orange); box-shadow: 0 0 0 6px color-mix(in srgb, var(--orange) 18%, transparent); }
.vl-root input[type="range"]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 2px; background: #fff; border: 5px solid var(--orange); }
.vl-root .vl-dist__scale { display: flex; justify-content: space-between; color: rgba(255, 255, 255, 0.5); font-size: 12px; margin-top: 4px; padding-right: 128px; }

.vl-root .vl-est__out { background: var(--steel); padding: 26px 28px 28px; display: flex; flex-direction: column; }
.vl-root .vl-schem { position: relative; border: 1px solid var(--line); background: var(--night); padding: 14px 16px 10px; }
.vl-root .vl-schem__top { display: flex; justify-content: space-between; gap: 12px; color: rgba(255, 255, 255, 0.6); font-size: 12px; }
.vl-root .vl-schem__spec { color: var(--amber); text-align: right; }
.vl-root .vl-schem__svg { width: 100%; height: auto; margin-top: 6px; overflow: visible; }
.vl-root .vl-schem__svg text { font-family: var(--mono); font-size: 14px; letter-spacing: 0.06em; fill: rgba(255, 255, 255, 0.75); }
.vl-root .vl-sp__box { fill: var(--steel); stroke: rgba(255, 255, 255, 0.7); stroke-width: 1.5; transition: stroke 0.4s; }
.vl-root .vl-sp__brk rect { fill: rgba(255, 255, 255, 0.16); }
.vl-root .vl-sp__new { fill: var(--orange); }
.vl-root .vl-sp__warn { opacity: 0; transition: opacity 0.4s; }
.vl-root .vl-sp__warn path { fill: var(--orange); }
.vl-root .vl-sp__warn text { fill: var(--night) !important; font-family: var(--sans) !important; font-weight: 900; font-size: 15px !important; }
.vl-root .vl-est.vl-is-warn .vl-sp__box { stroke: var(--orange); stroke-width: 2.2; }
.vl-root .vl-est.vl-is-warn .vl-sp__warn { opacity: 1; animation: vl-blink 1s steps(2, start) infinite; }
@keyframes vl-blink { 50% { opacity: 0.25; } }
.vl-root .vl-cable { fill: none; stroke: rgba(255, 255, 255, 0.85); stroke-width: 4; stroke-linejoin: round; }
.vl-root .vl-cable__pulse { fill: none; stroke: var(--amber); stroke-width: 4; stroke-dasharray: 3 15; stroke-linecap: round; filter: drop-shadow(0 0 4px rgba(255, 181, 74, 0.9)); }
.vl-root .vl-dim line { stroke: rgba(255, 255, 255, 0.5); stroke-width: 1; }
.vl-root .vl-dim__t { fill: #fff !important; font-size: 15px !important; }
.vl-root .vl-ev__box { fill: #e9edf1; }
.vl-root .vl-ev__ring { fill: none; stroke: var(--orange); stroke-width: 2.5; }
.vl-root .vl-ev__lead { fill: none; stroke: rgba(255, 255, 255, 0.7); stroke-width: 3; }
.vl-root .vl-ev__car { fill: none; stroke: rgba(255, 255, 255, 0.75); stroke-width: 2.5; stroke-linejoin: round; }
.vl-root .vl-ev__glass { fill: rgba(255, 255, 255, 0.1); }
.vl-root .vl-ev__wheel { fill: var(--night); stroke: rgba(255, 255, 255, 0.75); stroke-width: 2.5; }
.vl-root .vl-ev__lbl { fill: var(--amber) !important; }

.vl-root .vl-sheet { position: absolute; inset: -1px; background: var(--night); border: 1px solid var(--orange); padding: 16px 20px 16px; display: flex; flex-direction: column; z-index: 2; }
.vl-root .vl-sheet[hidden] { display: none; }
.vl-root .vl-sheet:not([hidden]) { animation: vl-sheetIn 0.7s var(--ease) both; }
@keyframes vl-sheetIn { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
.vl-root .vl-sheet__head { display: flex; justify-content: space-between; align-items: center; color: var(--muted); padding-bottom: 10px; border-bottom: 1px solid var(--line); }
.vl-root .vl-sheet__head .vl-mono { font-size: 12px; }
.vl-root .vl-sheet__back { color: #fff; border-bottom: 1px solid var(--orange); padding: 2px 0; }
.vl-root .vl-sheet__back:hover { color: var(--amber); }
.vl-root .vl-sheet__head b { color: var(--amber); font-weight: 500; }
.vl-root .vl-sheet__lines { margin: 6px 0 0; }
.vl-root .vl-sheet__lines li { display: flex; justify-content: space-between; gap: 16px; padding: 6px 0; border-bottom: 1px dashed var(--line); font-size: 15px; }
.vl-root .vl-sheet__lines li span:last-child { font-family: var(--mono); font-size: 14px; white-space: nowrap; }
.vl-root .vl-sheet__lines li.vl-warn span:first-child { color: var(--amber); }
.vl-root .vl-sheet__total { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-top: 12px; margin-top: auto; }
.vl-root .vl-sheet__total div { display: flex; flex-direction: column; }
.vl-root .vl-sheet__total span { font-family: var(--mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
.vl-root .vl-sheet__total b { font-weight: 800; font-stretch: 72%; font-size: 36px; line-height: 1; color: var(--orange); }

.vl-root .vl-readout { display: grid; grid-template-columns: 1.5fr 1fr; margin-top: 22px; border-top: 1px solid var(--line); }
.vl-root .vl-ro { padding: 20px 0 10px; display: flex; flex-direction: column; gap: 8px; }
.vl-root .vl-ro + .vl-ro { border-left: 1px solid var(--line); padding-left: 24px; }
.vl-root .vl-ro .vl-mono { color: rgba(255, 255, 255, 0.62); font-size: 12px; }
.vl-root .vl-ro b { font-size: clamp(34px, 3.6cqi, 52px); line-height: 0.9; font-variant-numeric: tabular-nums; }
.vl-root .vl-ro__price { color: #fff; }
.vl-root .vl-ro small { font-family: var(--mono); font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--amber); }
.vl-root .vl-panelchk { display: flex; gap: 14px; align-items: flex-start; margin: 20px 0 22px; padding: 14px 16px; border: 1px solid var(--line); background: rgba(255, 255, 255, 0.03); transition: background 0.4s, border-color 0.4s, color 0.4s; min-height: 76px; }
.vl-root .vl-panelchk svg { width: 24px; height: 24px; flex: none; color: #7be0a4; margin-top: 1px; }
.vl-root .vl-panelchk .vl-pc__warn { display: none; }
.vl-root .vl-panelchk p { font-size: 15px; line-height: 1.45; color: var(--muted); }
.vl-root .vl-panelchk b { color: #fff; }
.vl-root .vl-panelchk.vl-is-caution { border-color: rgba(255, 181, 74, 0.6); }
.vl-root .vl-panelchk.vl-is-caution svg, .vl-root .vl-panelchk.vl-is-warn svg { color: var(--amber); }
.vl-root .vl-panelchk.vl-is-caution .vl-pc__ok, .vl-root .vl-panelchk.vl-is-warn .vl-pc__ok { display: none; }
.vl-root .vl-panelchk.vl-is-caution .vl-pc__warn, .vl-root .vl-panelchk.vl-is-warn .vl-pc__warn { display: block; }
.vl-root .vl-panelchk.vl-is-warn { background: var(--orange); border-color: var(--orange); }
.vl-root .vl-panelchk.vl-is-warn svg, .vl-root .vl-panelchk.vl-is-warn b { color: var(--night); }
.vl-root .vl-panelchk.vl-is-warn p { color: rgba(10, 14, 19, 0.85); }
.vl-root .vl-panelchk.vl-flash { animation: vl-flash 0.7s var(--ease); }
@keyframes vl-flash { from { transform: scale(0.98); filter: brightness(1.4); } to { transform: none; filter: none; } }
.vl-root .vl-est__go { margin-top: auto; }
.vl-root .vl-incl { margin-top: auto; padding-top: 22px; border-top: 1px solid var(--line); }
.vl-root .vl-incl .vl-mono { color: rgba(255, 255, 255, 0.6); font-size: 12px; margin-bottom: 12px; }
.vl-root .vl-incl ul { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; }
.vl-root .vl-incl li { position: relative; padding-left: 22px; font-size: 15px; line-height: 1.4; color: rgba(255, 255, 255, 0.82); }
.vl-root .vl-incl li::before { content: ""; position: absolute; left: 0; top: 5px; width: 10px; height: 6px; border-left: 2px solid var(--orange); border-bottom: 2px solid var(--orange); transform: rotate(-45deg); }

.vl-root .vl-cursor { position: absolute; left: 0; top: 0; width: 28px; height: 28px; z-index: 20; pointer-events: none; opacity: 0; transition: opacity 0.4s; filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5)); }
.vl-root .vl-cursor svg { width: 28px; height: 28px; }
.vl-root .vl-cursor::before { content: ""; position: absolute; left: -12px; top: -12px; width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--amber); opacity: 0; transform: scale(0.4); }
.vl-root .vl-cursor.vl-is-on { opacity: 1; }
.vl-root .vl-cursor.vl-is-click::before { animation: vl-ping 0.55s var(--ease); }
@keyframes vl-ping { 0% { opacity: 1; transform: scale(0.4); } 100% { opacity: 0; transform: scale(1.5); } }

/* PROJECTS */
.vl-root .vl-projects { padding-bottom: clamp(60px, 7cqi, 100px); }
.vl-root .vl-track-wrap { overflow: hidden; padding: 0 var(--pad); }
.vl-root .vl-track { display: flex; gap: 20px; width: max-content; will-change: transform; }
.vl-root .vl-proj { width: clamp(290px, 34cqi, 500px); flex: none; background: var(--steel); }
.vl-root .vl-proj__img { height: clamp(240px, 21cqi, 310px); }
.vl-root .vl-proj__img img { height: 100%; transition: transform 1.2s var(--ease); }
.vl-root .vl-proj:hover .vl-proj__img img { transform: scale(1.04); }
.vl-root .vl-proj__cap { padding: 20px 22px 22px; }
.vl-root .vl-proj__cap .vl-mono { color: var(--amber); font-size: 12px; }
.vl-root .vl-proj__cap h3 { font-weight: 800; font-stretch: 75%; text-transform: uppercase; font-size: 30px; line-height: 1; margin: 10px 0 6px; }
.vl-root .vl-proj__cap p { font-size: 16px; color: var(--muted); }

/* CERTS */
.vl-root .vl-certs { padding: 30px 0 0; }
.vl-root .vl-certs__head { display: flex; justify-content: space-between; align-items: flex-end; gap: 30px; margin-bottom: 28px; }
.vl-root .vl-certs__head .vl-label { margin: 0; }
.vl-root .vl-certs__title { font-weight: 700; font-size: clamp(20px, 2cqi, 26px); letter-spacing: -0.01em; }
.vl-root .vl-certs__band { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); overflow: hidden; padding: 26px 0; }
.vl-root .vl-certs__row li { display: flex; align-items: center; gap: 14px; padding: 0 44px; font-weight: 800; font-stretch: 78%; text-transform: uppercase; font-size: 28px; letter-spacing: 0.01em; color: rgba(255, 255, 255, 0.86); white-space: nowrap; border-right: 1px solid var(--line); }
.vl-root .vl-certs__row svg { width: 30px; height: 30px; color: #fff; }

/* REVIEWS */
.vl-root .vl-reviews__grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 48px; align-items: start; }
.vl-root .vl-reviews__big { font-size: clamp(120px, 13cqi, 196px); line-height: 0.8; display: flex; align-items: flex-start; gap: 8px; }
.vl-root .vl-reviews__big small { font-size: 0.3em; color: var(--orange); margin-top: 0.12em; }
.vl-root .vl-stars { display: flex; gap: 6px; margin: 24px 0 18px; }
.vl-root .vl-stars i { width: 22px; height: 22px; background: var(--orange); clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
.vl-root .vl-reviews__sub { color: var(--muted); max-width: 30ch; }
.vl-root .vl-reviews__sub b { color: #fff; }
.vl-root .vl-quotes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.vl-root .vl-quote { background: var(--steel); padding: 28px 26px; display: flex; flex-direction: column; gap: 28px; justify-content: space-between; }
.vl-root .vl-quote::before { content: "”"; position: absolute; right: 18px; top: 2px; font-weight: 900; font-size: 80px; line-height: 1; color: var(--orange); font-stretch: 80%; }
.vl-root .vl-quote blockquote { margin: 26px 0 0; font-size: 18px; line-height: 1.5; }
.vl-root .vl-quote figcaption { display: flex; flex-direction: column; gap: 4px; padding-top: 16px; border-top: 1px solid var(--line); }
.vl-root .vl-quote figcaption .vl-mono { font-size: 12px; color: rgba(255, 255, 255, 0.62); }

/* CTA BAND */
.vl-root .vl-sos { background: var(--orange); color: var(--night); padding: clamp(64px, 6.5cqi, 96px) 0; position: relative; overflow: hidden; }
.vl-root .vl-sos::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(135deg, rgba(10, 14, 19, 0.06) 0 2px, transparent 2px 22px); pointer-events: none; }
.vl-root .vl-sos__in { position: relative; display: flex; justify-content: space-between; align-items: flex-end; gap: 48px; }
.vl-root .vl-sos__k { font-size: 14px; margin-bottom: 22px; font-weight: 500; }
.vl-root .vl-sos__title { font-size: clamp(54px, 7.6cqi, 120px); line-height: 0.84; }
.vl-root .vl-dispatch { width: 360px; flex: none; background: var(--night); color: #fff; padding: 26px; }
.vl-root .vl-dispatch__k { display: flex; align-items: center; gap: 10px; color: var(--amber); margin-bottom: 14px; }
.vl-root .vl-dispatch__k .vl-live { background: var(--amber); animation-name: vl-live; }
.vl-root .vl-dispatch__row { display: flex; justify-content: space-between; align-items: baseline; padding: 12px 0; border-bottom: 1px solid var(--line); color: var(--muted); }
.vl-root .vl-dispatch__row b { font-weight: 800; font-stretch: 75%; font-size: 30px; color: #fff; font-variant-numeric: tabular-nums; }
.vl-root .vl-dispatch .vl-btn { margin-top: 20px; background: var(--orange); color: var(--night); }

/* FOOTER */
.vl-root .vl-foot { padding: 72px 0 28px; background: var(--night); }
.vl-root .vl-foot__grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; }
.vl-root .vl-foot__brand p { margin-top: 18px; color: var(--muted); max-width: 34ch; }
.vl-root .vl-foot h3 { color: rgba(255, 255, 255, 0.55); font-size: 12px; margin-bottom: 12px; }
.vl-root .vl-foot p { font-size: 16px; }
.vl-root .vl-foot a:hover { color: var(--orange); }
.vl-root .vl-foot .vl-foot__word { font-size: clamp(44px, 12.2cqi, 186px); line-height: 0.8; margin: 56px 0 26px; color: transparent; -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.3); font-stretch: 62%; letter-spacing: 0.01em; text-align: center; white-space: nowrap; }
.vl-root .vl-foot__base { display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; color: rgba(255, 255, 255, 0.55); font-size: 12px; padding-top: 20px; border-top: 1px solid var(--line); }

/* RESPONSIVE */
@container (max-width: 1180px) {
  .vl-root .vl-nav__links { display: none; }
  .vl-root .vl-svc-grid { grid-template-columns: repeat(2, 1fr); }
  .vl-root .vl-est__grid { grid-template-columns: 1fr; }
  .vl-root .vl-quotes { grid-template-columns: 1fr 1fr; }
  .vl-root .vl-quotes .vl-quote:last-child { display: none; }
  .vl-root .vl-reviews__grid { grid-template-columns: 1fr; gap: 24px; }
}
@container (max-width: 900px) {
  .vl-root .vl-hero { height: auto; min-height: 0; }
  .vl-root .vl-hero__media { bottom: auto; height: 640px; }
  .vl-root .vl-hero__media img { left: -40%; width: 160%; top: -12%; height: 112%; object-position: 58% 20%; }
  .vl-root .vl-hero__shade { bottom: auto; height: 640px; background: linear-gradient(0deg, var(--night) 0%, rgba(10, 14, 19, 0.55) 30%, rgba(10, 14, 19, 0) 55%), linear-gradient(180deg, rgba(10, 14, 19, 0.6), transparent 25%); }
  .vl-root .vl-hero__in { flex-direction: column; align-items: stretch; padding-top: 330px; gap: 36px; }
  .vl-root .vl-req { width: 100%; }
  .vl-root .vl-strip { grid-template-columns: 1fr; margin-top: 36px; }
  .vl-root .vl-strip li + li { padding-left: 0; border-left: 0; }
  .vl-root .vl-strip li + li::before { left: 0; }
  .vl-root .vl-strip li { padding: 16px 0 16px; }
  .vl-root .vl-stats__row { grid-template-columns: 1fr 1fr; }
  .vl-root .vl-stats__row > div:nth-child(3) { border-left: 0; }
  .vl-root .vl-stats__row > div:nth-child(n + 3) { border-top: 1px solid var(--line); }
  .vl-root .vl-sec__head--row, .vl-root .vl-services .vl-sec__head { display: block; }
  .vl-root .vl-sec__head--row .vl-sec__lede, .vl-root .vl-services .vl-sec__head .vl-sec__lede { margin-top: 20px; }
  .vl-root .vl-process { height: calc(var(--design-h, 100svh) * 2.2); }
  .vl-root .vl-process__head { align-items: flex-start; }
  .vl-root .vl-steps { grid-template-columns: 1fr 1fr; gap: 22px 18px; }
  .vl-root .vl-sos__in { flex-direction: column; align-items: stretch; }
  .vl-root .vl-dispatch { width: 100%; }
  .vl-root .vl-foot__grid { grid-template-columns: 1fr 1fr; }
  .vl-root .vl-foot__brand { grid-column: 1 / -1; }
  .vl-root .vl-circuit { display: none; }
}
@container (max-width: 640px) {
  .vl-root .vl-scroll { font-size: 16px; }
  .vl-root .vl-nav__phone { display: none; }
  .vl-root .vl-nav__in { height: 64px; }
  .vl-root .vl-logo__word { font-size: 19px; }
  .vl-root .vl-btn--sm { height: 40px; padding: 0 14px; font-size: 14px; }
  .vl-root .vl-hero__title { font-size: clamp(76px, 25cqi, 120px); }
  .vl-root .vl-hero__in { padding-top: 360px; }
  .vl-root .vl-hero__ctas .vl-btn { flex: 1; padding: 0 16px; }
  .vl-root .vl-req { padding: 20px; }
  .vl-root .vl-req__row { grid-template-columns: 1fr; }
  .vl-root .vl-svc-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
  .vl-root .vl-svc { min-height: 0; }
  .vl-root .vl-svc__ico { margin: 16px 0 0; width: 40px; height: 40px; }
  .vl-root .vl-svc__price { padding-top: 14px; }
  .vl-root .vl-svc-grid { gap: 12px; }
  .vl-root .vl-svc--wide { grid-column: auto; flex-direction: column; }
  .vl-root .vl-svc--wide .vl-svc__img, .vl-root .vl-svc--wide .vl-svc__txt { width: 100%; }
  .vl-root .vl-svc--wide .vl-svc__img { height: 190px; }
  .vl-root .vl-stats__row > div { padding: 22px 16px 24px; }
  .vl-root .vl-stats__row dd b { font-size: 60px; }
  .vl-root .vl-process__count { display: none; }
  .vl-root .vl-steps { grid-template-columns: 1fr; gap: 14px; }
  .vl-root .vl-step:not(.vl-now) { display: none; }
  .vl-root .vl-step { opacity: 1; transform: none; }
  .vl-root .vl-est__ctl, .vl-root .vl-est__out { padding: 20px; }
  .vl-root .vl-seg span { padding: 0 10px; font-size: 15px; }
  .vl-root .vl-seg--2 span { height: 80px; }
  .vl-root .vl-dist__out b { font-size: 42px; }
  .vl-root .vl-dist__out { min-width: 88px; }
  .vl-root .vl-dist__scale { padding-right: 108px; }
  .vl-root .vl-readout { grid-template-columns: 1fr; }
  .vl-root .vl-ro + .vl-ro { border-left: 0; padding-left: 0; border-top: 1px solid var(--line); }
  .vl-root .vl-schem__top { flex-direction: column; gap: 4px; }
  .vl-root .vl-schem__spec { text-align: left; }
  .vl-root .vl-sheet { position: relative; inset: auto; margin: 10px -16px -10px; }
  .vl-root .vl-sheet__total { flex-wrap: wrap; }
  .vl-root .vl-quotes { grid-template-columns: 1fr; }
  .vl-root .vl-quotes .vl-quote:last-child { display: flex; }
  .vl-root .vl-certs__head { display: block; }
  .vl-root .vl-certs__title { margin-top: 12px; }
  .vl-root .vl-certs__row li { font-size: 22px; padding: 0 28px; }
  .vl-root .vl-foot__grid { grid-template-columns: 1fr; gap: 26px; }
  .vl-root .vl-foot__base { flex-direction: column; gap: 6px; }
}

.vl-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh)}
.vl-root>.vl-frame{position:absolute;inset:0;overflow:hidden}
.vl-root>.vl-frame>.vl-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.vl-root>.vl-frame>.vl-scroll::-webkit-scrollbar{display:none}
.vl-root.vl-flow{height:auto;overflow:visible}
.vl-root.vl-flow>.vl-frame{position:relative;inset:auto;overflow:visible}
.vl-root.vl-flow>.vl-frame>.vl-scroll{position:static;overflow:visible}
.vl-root.vl-flow .vl-ov{position:fixed}`;
