"use client";
// Construct Design · ostra. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ostra

/**
 * OSTRA · website hero
 *
 * The first screen of an online store for rare and archive designer pieces.
 * A close, warm, low-key portrait fills the screen: her eyes at the top edge,
 * one tungsten light from the front left, rust and chocolate tones. In front
 * of her, across the lower two thirds, the name OSTRA in a heavy condensed
 * vermilion runs edge to edge, and a white handwritten word lies across it
 * at an angle. A tiny white line sits above the name and one below it; the
 * nav is four small words and a mark.
 *
 * The signature: the handwritten word writes itself, left to right like a
 * pen (the tails under the line follow a beat behind), holds, fades, and the
 * next word writes: Archive, Unworn, Signed, Rare. The name's letters rise
 * out of a mask once, then breathe very slightly; the portrait pushes in
 * slowly and a soft warm light crosses her every few seconds; the pointer
 * parts the portrait and the name a little. Click the name or "Shop the
 * edit" and a piece goes in the bag: the count pops and the hand writes
 * "Yours".
 *
 * One file, React only, no canvas. Typefaces from Google Fonts (loaded in
 * the CSS): Anton for the name, Hurricane for the hand, Inter Tight for the
 * small type. The name is fitted to the width in JS once its font is in.
 *
 *   <Ostra />
 *   <Ostra words={["Vintage", "Kept", "Found"]} red="#1f3fd6" onAdd={(n) => cart.set(n)} />
 *
 * Props
 *   brand     the giant name                                  "OSTRA"
 *   words     what the hand writes, in turn                   ["Archive", "Unworn", "Signed", "Rare"]
 *   added     what the hand writes after an add               "Yours"
 *   portrait  the photograph                                  "/design/websites/ostra/portrait.webp"
 *   red       the colour of the name                          "#e0392b"
 *   angle     the slant of the handwriting, degrees           -11
 *   bag       items already in the bag                        4
 *   sound     a soft pop when a piece goes in the bag         true
 *   autoplay  adds a piece by itself now and then, silently   true
 *   onAdd     called with the new count
 *
 * Fills its container's width; height is var(--design-h, 100svh), never
 * under 640px. On a narrow container (phone) the portrait is recropped to
 * her face, the name stays edge to edge and grows taller, and the small
 * lines stack under it.
 * Keyboard: every nav item and "Shop the edit" is a real button or link.
 * Self-play pauses for six seconds after any touch; everything pauses off
 * screen and in a hidden tab.
 * Reduced motion: one finished frame (the first word written, the letters
 * in place, no push, no light, no parallax); adding still works.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  brand?: string;
  words?: string[];
  added?: string;
  portrait?: string;
  red?: string;
  angle?: number;
  bag?: number;
  sound?: boolean;
  autoplay?: boolean;
  onAdd?: (count: number) => void;
};

/* the hand: text in a 1000×380 box, 250 units tall, sitting on y = 250 */
const VB_W = 1000, VB_H = 380, FS = 250, BASE = 250;
const WRITE = 1400, HOLD = 2500, FADE = 480, LAG = 210;
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ sound
   A soft pop for the bag, made in the browser. Silent when `sound` is false,
   under <html data-cd-mute="1">, and until the visitor has touched the page. */
function usePop(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      ([[620, 980, 0.05, 0.045, 0], [1900, 1500, 0.018, 0.02, 0.012]] as const).forEach(([f, to, d, g, at]) => {
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t + at);
        amp.gain.exponentialRampToValueAtTime(g, t + at + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + at + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t + at);
        o.frequency.exponentialRampToValueAtTime(to, t + at + d);
        o.connect(amp);
        o.start(t + at);
        o.stop(t + at + d + 0.01);
      });
    } catch {
      /* sound is a nicety */
    }
  }, [on]);
}

export default function Ostra({
  brand = "OSTRA",
  words = ["Archive", "Unworn", "Signed", "Rare"],
  added = "Yours",
  portrait = "/design/websites/ostra/portrait.webp",
  red = "#e0392b",
  angle = -11,
  bag = 4,
  sound = true,
  autoplay = true,
  onAdd,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const letters = useRef<HTMLSpanElement>(null);
  const txt = useRef<SVGTextElement>(null);
  const penA = useRef<SVGPathElement>(null);
  const penB = useRef<SVGPathElement>(null);
  const full = useRef<SVGRectElement>(null);
  const [count, setCount] = useState(bag);
  const [fit, setFit] = useState(0.437);
  const pop = usePop(sound);
  const api = useRef({ add: (_user: boolean) => {}, touch: () => {} });
  const live = useRef({ words, added, autoplay, onAdd });
  live.current = { words, added, autoplay, onAdd };

  useEffect(() => setCount(bag), [bag]);

  /* the name runs edge to edge: measure it once its font is in */
  useEffect(() => {
    const el = root.current, l = letters.current;
    if (!el || !l) return;
    let dead = false;
    const measure = () => {
      if (dead) return;
      const w = el.clientWidth, lw = l.offsetWidth;
      if (!w || !lw) return;
      setFit((f) => r2((f * (w * 0.994)) / lw * 1000) / 1000);
    };
    measure();
    document.fonts?.ready.then(() => { measure(); requestAnimationFrame(measure); });
    document.fonts?.addEventListener?.("loadingdone", measure);
    return () => { dead = true; document.fonts?.removeEventListener?.("loadingdone", measure); };
  }, [brand]);

  useEffect(() => {
    const el = root.current, t = txt.current, a = penA.current, b = penB.current, f = full.current;
    if (!el || !t || !a || !b || !f) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, raf = 0, prev = 0, T = 0;
    let lastTouch = -1e9;
    const ptr = { x: 0, y: 0, on: false }, cam = { x: 0, y: 0 };

    /* ---- the hand ---- */
    let wi = 0, phase: "hold" | "write" | "fade" = "hold", pt = 0, la = 1, lb = 1, cycles = 0, queued: string | null = null;
    const build = (word: string) => {
      t.textContent = word;
      t.style.opacity = "1";
      t.style.transform = "";
      let bx = 260, bw = 480, by = 60, bh = 270;
      try { const bb = t.getBBox(); if (bb.width > 0) { bx = bb.x; bw = bb.width; by = bb.y; bh = bb.height; } } catch { /* not laid out */ }
      const sw = FS * 0.21, step = FS * 0.125;
      const top = by + sw * 0.32, bot = BASE + FS * 0.06;
      // the pen: a tight zigzag from the bottom left, up and down, to the right
      let d = `M${r2(bx - sw * 0.6)} ${r2(bot)}`, x = bx - sw * 0.6, up = true;
      while (x < bx + bw + sw) { x += step; d += ` L${r2(x)} ${r2(up ? top : bot)}`; up = !up; }
      a.setAttribute("d", d);
      a.setAttribute("stroke-width", String(r2(sw)));
      // the tails under the line: one stroke along them, a beat behind
      const deep = Math.max(by + bh, BASE + FS * 0.08);
      b.setAttribute("d", `M${r2(bx - sw)} ${r2((BASE + deep) / 2)} L${r2(bx + bw + sw)} ${r2((BASE + deep) / 2)}`);
      b.setAttribute("stroke-width", String(r2(deep - BASE + FS * 0.14)));
      la = a.getTotalLength() || 1; lb = b.getTotalLength() || 1;
      for (const [p, l] of [[a, la], [b, lb]] as const) { p.style.strokeDasharray = `${r2(l)} ${r2(l + 10)}`; p.style.strokeDashoffset = String(r2(l)); }
      f.style.opacity = "0";
    };
    const ease = (p: number) => p - (Math.sin(2 * Math.PI * p) / (2 * Math.PI)) * 0.55;
    const write = (word: string) => { build(word); phase = "write"; pt = 0; };
    const hand = (dt: number) => {
      pt += dt;
      if (phase === "write") {
        const pa = Math.min(1, pt / WRITE), pb = Math.min(1, Math.max(0, (pt - LAG) / (WRITE * 0.92)));
        a.style.strokeDashoffset = String(r2(la * (1 - ease(pa))));
        b.style.strokeDashoffset = String(r2(lb * (1 - ease(pb))));
        if (pt >= WRITE + LAG) { phase = "hold"; pt = 0; }
      } else if (phase === "hold") {
        if (pt >= HOLD || (queued && pt > 200)) { phase = "fade"; pt = 0; }
      } else {
        const q = Math.min(1, pt / FADE);
        t.style.opacity = String(r2(1 - q));
        t.style.transform = `translateY(${r2(-q * 10)}px)`;
        if (q >= 1) {
          const ws = live.current.words.length ? live.current.words : ["Archive"];
          let next: string;
          if (queued) { next = queued; queued = null; }
          else { wi = (wi + 1) % ws.length; next = ws[wi]; cycles++; }
          write(next);
          // self-play: a piece goes in the bag every third word, silently
          if (live.current.autoplay && cycles > 0 && cycles % 3 === 0 && performance.now() - lastTouch > 6000 && !queued) api.current.add(false);
        }
      }
    };

    const frame = (dt: number, now: number) => {
      T += dt / 1000;
      hand(dt);
      const idle = !ptr.on || now - lastTouch > 6000;
      const gx = ptr.on ? ptr.x : Math.sin(T * 0.21) * 0.35, gy = ptr.on ? ptr.y : Math.sin(T * 0.17 + 1) * 0.25;
      const k = 1 - Math.exp(-dt / (idle && !ptr.on ? 900 : 320));
      cam.x += (gx - cam.x) * k; cam.y += (gy - cam.y) * k;
      el.style.setProperty("--px", cam.x.toFixed(3));
      el.style.setProperty("--py", cam.y.toFixed(3));
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      el.dataset.off = seen && !document.hidden ? "0" : "1";
      if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
    };

    api.current.add = (user: boolean) => {
      if (user) { lastTouch = performance.now(); pop(); }
      setCount((c) => {
        const n = !user && c >= 8 ? bag : c + 1;
        live.current.onAdd?.(n);
        return n;
      });
      if (user && !reduced.matches) { queued = live.current.added; if (phase === "write") { phase = "hold"; pt = 0; } }
    };
    api.current.touch = () => { lastTouch = performance.now(); };

    const move = (e: PointerEvent) => {
      lastTouch = performance.now();
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1; ptr.on = true;
    };
    const leave = () => { ptr.on = false; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
    };
  }, [pop, bag]);

  const add = () => api.current.add(true);
  const chars = brand.split("");

  return (
    <div ref={root} className="osa-root" style={{ "--red": red, "--ang": `${angle}deg`, "--fit": fit } as CSSProperties}>
      <style>{css}</style>

      <div className="osa-pic" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="osa-img" src={portrait} alt="" draggable={false} />
        <i className="osa-sweep" />
        <i className="osa-grade" />
      </div>

      <header className="osa-nav">
        <p className="osa-tag">Archive pieces, checked by hand</p>
        <a className="osa-mark" href="#" aria-label={`${brand} home`} onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 28 22" aria-hidden><path fillRule="evenodd" d="M11 0a11 11 0 1 1 0 22a11 11 0 1 1 0-22ZM14.5 7.2a4.3 4.3 0 1 0 0 8.6a4.3 4.3 0 1 0 0-8.6Z" /><circle cx="25" cy="17.5" r="3" /></svg>
        </a>
        <nav className="osa-links" aria-label="Account">
          <a href="#" onClick={(e) => e.preventDefault()}>Sign in / Register</a>
          <a href="#" className="osa-wish" onClick={(e) => e.preventDefault()}>Wishlist</a>
          <a href="#" className="osa-bag" aria-label={`Bag, ${count} items`} onClick={(e) => e.preventDefault()}>
            Bag (<span className="osa-n" key={count}>{count}</span>)
          </a>
        </nav>
      </header>

      <div className="osa-stage">
        <p className="osa-above">Pre-owned designer fashion, authenticated in Milan</p>
        <h1 className="osa-sr">{brand}: archive designer pieces, checked by hand</h1>
        <div className="osa-word" aria-hidden onClick={add}>
          <span ref={letters} className="osa-letters">
            {chars.map((c, i) => (
              <span key={i} className="osa-l" style={{ "--i": i } as CSSProperties}>
                <i>{c}</i>
              </span>
            ))}
          </span>
          <svg className="osa-script" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden>
            <defs>
              <filter id={`${uid}-soft`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.4" /></filter>
              <mask id={`${uid}-pen`} maskUnits="userSpaceOnUse" x="0" y="0" width={VB_W} height={VB_H}>
                <rect ref={full} width={VB_W} height={VB_H} fill="#fff" />
                <g filter={`url(#${uid}-soft)`} fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
                  <path ref={penA} d="M0 0" />
                  <path ref={penB} d="M0 0" />
                </g>
              </mask>
            </defs>
            <text ref={txt} x={VB_W / 2} y={BASE} textAnchor="middle" fontSize={FS} mask={`url(#${uid}-pen)`}>{words[0] ?? "Archive"}</text>
          </svg>
        </div>
      </div>

      <footer className="osa-foot">
        <button type="button" className="osa-shop" onClick={add}>
          Shop the edit
          <svg viewBox="0 0 12 12" aria-hidden><path d="M2 10L10 2M4 2h6v6" /></svg>
        </button>
        <p className="osa-below">Ships from our atelier in 48 hours to 31 countries</p>
        <p className="osa-drop">Drop 31 · 412 pieces</p>
      </footer>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Hurricane&family=Inter+Tight:wght@400;500;600&display=swap");

.osa-root { --px: 0; --py: 0; --u: calc(100cqw / 1440); position: relative; width: 100%; height: var(--design-h, 100svh); min-height: 640px; overflow: hidden; isolation: isolate;
  container-type: size; background: #2a1209; color: #fff; font-family: "Inter Tight", "Helvetica Neue", Arial, sans-serif; -webkit-font-smoothing: antialiased; }
.osa-root *, .osa-root *::before, .osa-root *::after { box-sizing: border-box; }
.osa-root[data-off="1"] * { animation-play-state: paused !important; }
.osa-sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }

/* the portrait: pushes in slowly from the top, parts from the name under the pointer */
.osa-pic { position: absolute; inset: -2%; translate: calc(var(--px) * -10px) calc(var(--py) * -7px); }
.osa-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0%; display: block;
  transform-origin: 50% 8%; filter: saturate(1.08) contrast(1.04); animation: osa-push 26s ease-in-out infinite alternate; }
@keyframes osa-push { from { transform: scale(1.02); } to { transform: scale(1.085); } }
@keyframes osa-push-p { from { transform: scale(1); } to { transform: scale(1.06); } }
.osa-sweep { position: absolute; inset: -10% -40%; mix-blend-mode: screen; pointer-events: none;
  background: linear-gradient(104deg, transparent 38%, rgba(255,150,80,.12) 45%, rgba(255,196,140,.26) 50%, rgba(255,150,80,.12) 55%, transparent 62%);
  transform: translateX(-70%); animation: osa-sweep 9s cubic-bezier(.45,.05,.4,1) 1.6s infinite; }
@keyframes osa-sweep { 0% { transform: translateX(-70%); } 46%, 100% { transform: translateX(70%); } }
.osa-grade { position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(90% 80% at 46% 22%, transparent 35%, rgba(22,7,2,.55) 100%),
    linear-gradient(180deg, rgba(20,6,2,.35) 0%, transparent 14%, transparent 52%, rgba(26,8,3,.5) 100%); }

/* nav */
.osa-nav { position: absolute; left: 0; right: 0; top: 0; z-index: 3; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: calc(24 * var(--u)) calc(30 * var(--u)) 0;
  font-size: max(11px, calc(14 * var(--u))); font-weight: 500; letter-spacing: -.005em; }
.osa-tag { margin: 0; }
.osa-mark { display: block; color: #fff; width: max(24px, calc(30 * var(--u))); }
.osa-mark svg { display: block; width: 100%; fill: currentColor; }
.osa-links { display: flex; justify-content: flex-end; gap: calc(44 * var(--u)); }
.osa-links a, .osa-mark { color: #fff; text-decoration: none; border-radius: 3px; }
.osa-links a:hover { text-decoration: underline; text-underline-offset: 3px; }
.osa-links a:focus-visible, .osa-mark:focus-visible, .osa-shop:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
.osa-bag { font-variant-numeric: tabular-nums; white-space: nowrap; }
.osa-n { display: inline-block; animation: osa-pop .52s cubic-bezier(.3,1.5,.5,1); }
@keyframes osa-pop { 0% { transform: translateY(70%) scale(.6); opacity: 0; color: var(--red); } 45% { transform: translateY(-12%) scale(1.45); opacity: 1; color: var(--red); } 100% { transform: none; color: #fff; } }

/* the name, the hand and the two lines */
.osa-stage { position: absolute; left: 0; right: 0; bottom: calc(58 * var(--u) + 1.5cqh); z-index: 2; translate: calc(var(--px) * 8px) calc(var(--py) * 6px); }
.osa-above, .osa-below, .osa-drop { margin: 0; font-size: max(10px, calc(13 * var(--u))); font-weight: 500; letter-spacing: .02em; text-transform: uppercase; line-height: 1.2; }
.osa-above { text-align: center; margin-bottom: calc(-6 * var(--u)); position: relative; z-index: 1; }
.osa-word { position: relative; display: flex; justify-content: center; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.osa-letters { display: inline-flex; white-space: nowrap; font-family: Anton, Impact, "Arial Narrow", sans-serif; font-weight: 400; font-size: calc(var(--fit) * 100cqw);
  line-height: 1; letter-spacing: -.004em; color: var(--red); margin-bottom: -.15em; }
.osa-l { display: block; overflow: hidden; padding: .02em 0 0; margin: -.02em 0 0; height: 1.12em; transform-origin: 50% 100%; clip-path: inset(0 -2px);
  animation: osa-breathe 5.5s ease-in-out infinite alternate; animation-delay: calc(1.4s + var(--i) * -.18s); }
.osa-l i { display: block; font-style: normal; animation: osa-rise 1.05s cubic-bezier(.2,.9,.25,1) both; animation-delay: calc(.12s + var(--i) * .075s); }
@keyframes osa-rise { from { transform: translateY(108%); } to { transform: none; } }
@keyframes osa-breathe { from { transform: scaleY(1); } to { transform: scaleY(1.009); } }
.osa-script { position: absolute; left: 50%; top: 50%; width: 84cqw; aspect-ratio: 1000 / 380; height: auto; overflow: visible; pointer-events: none;
  transform: translate(-47%, -49%) rotate(var(--ang)); }
.osa-script text { font-family: Hurricane, "Brush Script MT", cursive; fill: #fff; stroke: #fff; stroke-width: 3.2px; stroke-linejoin: round; paint-order: stroke; }
.osa-word:active .osa-letters { transform: scale(.995); }

.osa-foot { position: absolute; left: calc(30 * var(--u)); right: calc(30 * var(--u)); bottom: calc(24 * var(--u) + .4cqh); z-index: 3; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }
.osa-below { text-align: center; }
.osa-drop { text-align: right; opacity: .8; font-variant-numeric: tabular-nums; }
.osa-shop { justify-self: start; display: inline-flex; align-items: center; gap: 8px; padding: 6px 0; border: 0; border-bottom: 1px solid rgba(255,255,255,.8); background: none; color: #fff; cursor: pointer;
  font: 600 max(10.5px, calc(13 * var(--u))) / 1 "Inter Tight", sans-serif; letter-spacing: .02em; text-transform: uppercase; transition: gap .25s cubic-bezier(.3,1.4,.5,1); }
.osa-shop:hover { gap: 12px; }
.osa-shop:active { transform: scale(.97); }
.osa-shop svg { width: 10px; height: 10px; fill: none; stroke: currentColor; stroke-width: 1.6; }

/* phone: her face fills the top, the name grows taller, the lines stack */
@container (max-width: 640px) {
  .osa-root { --u: calc(100cqw / 390); }
  .osa-img { top: 6%; height: 94%; object-position: 50% 0%; transform-origin: 50% 0%; animation-name: osa-push-p;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 44px); mask-image: linear-gradient(180deg, transparent 0, #000 44px); }
  .osa-nav { padding: 18px 16px 0; font-size: 11px; }
  .osa-tag { max-width: 110px; line-height: 1.25; }
  .osa-links { gap: 14px; }
  .osa-links a:first-child, .osa-wish { display: none; }
  .osa-mark { width: 24px; }
  .osa-stage { bottom: 86px; translate: 0 calc(var(--py) * 5px); }
  .osa-above { font-size: 9.5px; margin-bottom: 4px; padding: 0 24px; }
  .osa-word { padding-top: calc(var(--fit) * 100cqw * .47); }
  .osa-letters { transform: scaleY(1.42); transform-origin: 50% 100%; }
  .osa-word:active .osa-letters { transform: scaleY(1.42) scale(.99); }
  .osa-script { width: 98cqw; transform: translate(-48%, -66%) rotate(var(--ang)); }
  .osa-foot { left: 16px; right: 16px; bottom: 20px; grid-template-columns: 1fr 1fr; row-gap: 18px; }
  .osa-below { grid-column: 1 / -1; grid-row: 1; font-size: 9.5px; }
  .osa-shop { font-size: 11px; }
  .osa-drop { font-size: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .osa-img, .osa-sweep, .osa-l, .osa-l i, .osa-n { animation: none !important; }
  .osa-sweep { display: none; }
  .osa-pic, .osa-stage { translate: none; }
}
`;
