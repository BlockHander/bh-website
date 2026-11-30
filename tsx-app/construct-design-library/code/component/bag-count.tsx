"use client";
// Construct Design · bag-count. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bag-count

/**
 * BAG COUNT
 *
 * The right side of a fashion store's nav: "Sign in", "Wishlist", "Bag (4)",
 * small and white, and a piece you can add. Press Add to bag and a tiny copy
 * of the photograph flies up in an arc into the word Bag, the count rolls
 * over to the next number and pops in red, then settles white. Point at Bag
 * (or Tab to it) and a mini bag drops under it: the last pieces with their
 * pictures, how many more, the total, and Checkout.
 *
 * Left alone it plays by itself, silently: a piece flies in, the bag opens
 * for a moment, closes, and the count rolls back. It stops the moment a
 * pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BagCount items={cart.items} product={featured} onAdd={(p) => cart.add(p)} onCheckout={go} />
 *
 * Props
 *   items       what is already in the bag: { name, detail, price, image? }[]   four pieces
 *               (the preview shows the last two with a picture, then "and N more")
 *   product     the piece the Add button adds                 Top-handle bag, €1,240
 *   currency    prefix for money                              "€"
 *   tone        the colour of the pop and of Checkout         "#e0392b"
 *   sound       a soft pop when a piece lands                 true
 *   autoplay    plays itself while nobody is on it            true
 *   onAdd       called with the product when it lands
 *   onCheckout  called when Checkout is pressed
 *
 * Demo: a piece you add leaves the bag again after about four seconds (the
 * count rolls back) so the next visitor can try; remove the timeout in
 * `land` to keep it.
 * Keyboard: Tab to Add to bag and press Enter; Tab to Bag to open the
 * preview, Esc closes it. Reduced motion: no flight, the count changes
 * without rolling, the preview appears without a drop.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Item = { name: string; detail: string; price: number; image?: string };
type Props = {
  items?: Item[];
  product?: Item;
  currency?: string;
  tone?: string;
  sound?: boolean;
  autoplay?: boolean;
  onAdd?: (item: Item) => void;
  onCheckout?: () => void;
};

const PIC = "/design/components/bag-count";
const ITEMS: Item[] = [
  { name: "Penny loafers", detail: "Brown suede · IT 41", price: 390, image: `${PIC}/loafer.webp` },
  { name: "Silk twill scarf", detail: "Rust · 90 × 90 cm", price: 260, image: `${PIC}/scarf.webp` },
  { name: "Wool overcoat", detail: "Camel · IT 48", price: 880 },
  { name: "Leather belt", detail: "Black · 85 cm", price: 180 },
];
const PRODUCT: Item = { name: "Top-handle bag", detail: "Black calf · 1990s", price: 1240, image: `${PIC}/bag.webp` };
const money = (n: number, c: string) => `${c}${n.toLocaleString("en-US")}`;

/* ------------------------------------------------------------------ sound
   A soft pop when a piece lands, made in the browser. Silent when `sound` is
   false, under <html data-cd-mute="1">, and until the visitor has touched
   the page. The AudioContext is created on first use. */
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
      ([[520, 880, 0.05, 0.045, 0], [1760, 1400, 0.02, 0.018, 0.014]] as const).forEach(([f, to, d, g, at]) => {
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t + at);
        amp.gain.exponentialRampToValueAtTime(g, t + at + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + at + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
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

export default function BagCount({
  items = ITEMS,
  product = PRODUCT,
  currency = "€",
  tone = "#e0392b",
  sound = true,
  autoplay = true,
  onAdd,
  onCheckout,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLImageElement>(null);
  const bagWord = useRef<HTMLSpanElement>(null);
  const [inBag, setInBag] = useState<Item[]>(items);
  const [dir, setDir] = useState<"up" | "down">("up");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const pop = usePop(sound);
  const timers = useRef<number[]>([]);
  const lastTouch = useRef(-1e9);
  const flying = useRef(false);

  useEffect(() => setInBag(items), [items]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const land = useCallback((user: boolean) => {
    setDir("up");
    setInBag((b) => [product, ...b]);
    if (user) { pop(); onAdd?.(product); }
    const w = bagWord.current;
    w?.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 380, easing: "cubic-bezier(.3,1.5,.5,1)" });
    // demo: the piece leaves the bag again so the next visitor can try
    later(() => { setDir("down"); setInBag((b) => (b[0] === product ? b.slice(1) : b)); setBusy(false); flying.current = false; }, user ? 4200 : 4600);
  }, [product, pop, onAdd]);

  const add = useCallback((user: boolean) => {
    const el = root.current, t = thumb.current, w = bagWord.current;
    if (!el || !t || !w || flying.current) return;
    flying.current = true;
    setBusy(true);
    if (user) lastTouch.current = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !t.animate) { land(user); return; }
    // the flight, in the root's own pixels (the root may be shown scaled)
    const rr = el.getBoundingClientRect(), k = rr.width / el.offsetWidth || 1;
    const a = t.getBoundingClientRect(), b = w.getBoundingClientRect();
    const sx = (a.left - rr.left) / k, sy = (a.top - rr.top) / k, size = a.width / k;
    const ex = (b.left - rr.left) / k + b.width / k / 2 - size / 2, ey = (b.top - rr.top) / k + b.height / k / 2 - size / 2;
    const fly = document.createElement("img");
    fly.src = t.currentSrc || t.src; fly.alt = ""; fly.className = "bgc-fly";
    fly.style.left = `${Math.round(sx)}px`; fly.style.top = `${Math.round(sy)}px`; fly.style.width = fly.style.height = `${Math.round(size)}px`;
    el.appendChild(fly);
    const dx = ex - sx, dy = ey - sy, lift = Math.min(-40, dy * 0.35);
    const anim = fly.animate(
      [
        { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1, offset: 0 },
        { transform: `translate(${(dx * 0.45).toFixed(1)}px, ${(dy * 0.55 + lift).toFixed(1)}px) scale(.62) rotate(-8deg)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(.16) rotate(4deg)`, opacity: 0.2, offset: 1 },
      ],
      { duration: 700, easing: "cubic-bezier(.45,.05,.35,1)" },
    );
    anim.onfinish = () => { fly.remove(); land(user); };
  }, [land]);

  /* self-play: a piece flies in, the bag opens for a moment, closes, rolls back */
  useEffect(() => {
    if (!autoplay) return;
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(el);
    const tick = window.setInterval(() => {
      if (!seen || document.hidden || reduced.matches || flying.current) return;
      if (performance.now() - lastTouch.current < 6000 || el.matches(":hover, :focus-within")) return;
      add(false);
      later(() => { if (performance.now() - lastTouch.current > 6000) setOpen(true); }, 1100);
      later(() => { if (performance.now() - lastTouch.current > 6000) setOpen(false); }, 3500);
    }, 7600);
    return () => { clearInterval(tick); io.disconnect(); };
  }, [autoplay, add]);

  /* a new colour is shown at once: the bag opens on Checkout and a piece flies in
     to pop the count (silent, no onAdd: nobody pressed) */
  const shownTone = useRef(tone);
  useEffect(() => {
    if (shownTone.current === tone) return;
    shownTone.current = tone;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (performance.now() - lastTouch.current < 6000) return;
    setOpen(true);
    add(false);
    later(() => { if (performance.now() - lastTouch.current > 6000) setOpen(false); }, 2600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone]);

  const touch = () => { lastTouch.current = performance.now(); };
  const count = inBag.length;
  const total = inBag.reduce((s, i) => s + i.price, 0);
  const shown = inBag.filter((i) => i.image).slice(0, 2);
  const more = count - shown.length;

  return (
    <div
      ref={root}
      className="bgc-root"
      style={{ "--tone": tone } as CSSProperties}
      onPointerDown={touch}
      onPointerMove={(e) => { if (e.pointerType === "mouse") touch(); }}
      onKeyDown={(e) => { touch(); if (e.key === "Escape") setOpen(false); }}
    >
      <style>{css}</style>
      <nav className="bgc-nav" aria-label="Account">
        <a href="#" onClick={(e) => e.preventDefault()}>Sign in</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Wishlist</a>
        <div
          className="bgc-bagwrap"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
          onFocus={() => setOpen(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
        >
          <a href="#" className="bgc-bag" aria-expanded={open} aria-label={`Bag, ${count} pieces`} onClick={(e) => { e.preventDefault(); setOpen((o) => !o); }}>
            <span ref={bagWord} className="bgc-word">Bag</span>
            <span className="bgc-paren">(</span>
            <span className="bgc-win" aria-hidden>
              <span key={count} className={`bgc-num bgc-${dir}`}>{count}</span>
            </span>
            <span className="bgc-paren">)</span>
          </a>
          <div className="bgc-drop" data-open={open ? "1" : "0"} role="region" aria-label="Bag preview" aria-hidden={!open}>
            <div className="bgc-head"><span>Your bag</span><span>{count} pieces</span></div>
            <ul>
              {shown.map((it, i) => (
                <li key={it.name + i} className={i === 0 && it === product ? "bgc-new" : undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt="" draggable={false} />
                  <span className="bgc-txt"><b>{it.name}</b><small>{it.detail}</small></span>
                  <span className="bgc-price">{money(it.price, currency)}</span>
                </li>
              ))}
            </ul>
            {more > 0 && <p className="bgc-more">and {more} more {more === 1 ? "piece" : "pieces"}</p>}
            <div className="bgc-total"><span>Total</span><b>{money(total, currency)}</b></div>
            <button type="button" className="bgc-check" tabIndex={open ? 0 : -1} onClick={() => onCheckout?.()}>Checkout</button>
          </div>
        </div>
      </nav>

      <div className="bgc-item">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={thumb} src={product.image} alt={product.name} draggable={false} />
        <div className="bgc-info">
          <b>{product.name}</b>
          <small>{product.detail}</small>
          <span>{money(product.price, currency)}</span>
        </div>
        <button type="button" className="bgc-add" disabled={busy} onClick={() => add(true)}>
          {busy ? "In your bag" : "Add to bag"}
        </button>
      </div>
      <p className="bgc-sr" aria-live="polite">{`${count} pieces in your bag`}</p>
    </div>
  );
}

const css = `
.bgc-root { position: relative; width: min(100%, 400px); height: 256px; color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased; }
.bgc-root *, .bgc-root *::before, .bgc-root *::after { box-sizing: border-box; }
.bgc-sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.bgc-root::before { content: ""; position: absolute; left: 0; right: 0; top: 44px; height: 1px; background: rgba(255,255,255,.12); }
.bgc-nav { position: absolute; right: 0; top: 12px; display: flex; align-items: center; gap: 26px; font-size: 13.5px; font-weight: 500; letter-spacing: -.005em; z-index: 2; }
.bgc-nav a { color: #fff; text-decoration: none; border-radius: 3px; }
.bgc-nav > a:hover { text-decoration: underline; text-underline-offset: 3px; }
.bgc-nav a:focus-visible, .bgc-add:focus-visible, .bgc-check:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.bgc-bagwrap { position: relative; }
.bgc-bag { display: inline-flex; align-items: baseline; font-variant-numeric: tabular-nums; }
.bgc-word { display: inline-block; margin-right: .26em; transform-origin: 50% 70%; }
.bgc-win { display: inline-block; position: relative; overflow: hidden; height: 1.2em; line-height: 1.2em; vertical-align: bottom; padding: 0 .02em; }
.bgc-num { display: block; }
.bgc-up { animation: bgc-up .56s cubic-bezier(.3,1.45,.5,1) both; }
.bgc-down { animation: bgc-down .42s cubic-bezier(.2,.8,.3,1) both; }
@keyframes bgc-up { 0% { transform: translateY(100%); color: var(--tone); } 40% { transform: translateY(-8%) scale(1.3); color: var(--tone); } 70% { color: var(--tone); } 100% { transform: none; color: #fff; } }
@keyframes bgc-down { from { transform: translateY(-100%); } to { transform: none; } }

.bgc-drop { position: absolute; right: -4px; top: calc(100% + 13px); width: 256px; padding: 12px 12px 12px; border-radius: 6px; background: #140804; border: 1px solid rgba(255,255,255,.1);
  box-shadow: 0 24px 48px -20px rgba(0,0,0,.7), 0 2px 6px rgba(0,0,0,.3); transform-origin: 92% 0; font-weight: 400;
  opacity: 0; visibility: hidden; transform: translateY(-8px) scale(.97); transition: opacity .16s ease-out, transform .18s ease-in, visibility 0s .18s; }
.bgc-drop[data-open="1"] { opacity: 1; visibility: visible; transform: none; transition: opacity .2s ease-out, transform .42s cubic-bezier(.3,1.35,.5,1), visibility 0s; }
.bgc-drop::before { content: ""; position: absolute; right: 22px; top: -5px; width: 9px; height: 9px; background: #140804; border-left: 1px solid rgba(255,255,255,.1); border-top: 1px solid rgba(255,255,255,.1); transform: rotate(45deg); }
.bgc-head { display: flex; justify-content: space-between; margin-bottom: 9px; font-size: 10.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: rgba(255,255,255,.6); }
.bgc-drop ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
.bgc-drop li { display: grid; grid-template-columns: 36px 1fr auto; gap: 10px; align-items: center; }
.bgc-drop li img { width: 36px; height: 36px; border-radius: 3px; object-fit: cover; display: block; }
.bgc-new { animation: bgc-row .5s cubic-bezier(.3,1.3,.5,1) both; }
@keyframes bgc-row { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.bgc-txt { display: grid; min-width: 0; }
.bgc-txt b { font-size: 12.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bgc-txt small { font-size: 11px; color: rgba(255,255,255,.55); white-space: nowrap; }
.bgc-price { font-size: 12.5px; font-variant-numeric: tabular-nums; }
.bgc-more { margin: 7px 0 0 46px; font-size: 11px; color: rgba(255,255,255,.55); }
.bgc-total { display: flex; justify-content: space-between; align-items: baseline; margin: 9px 0 9px; padding-top: 9px; border-top: 1px solid rgba(255,255,255,.1); font-size: 12px; color: rgba(255,255,255,.7); }
.bgc-total b { font-size: 15px; font-weight: 600; color: #fff; font-variant-numeric: tabular-nums; }
.bgc-check { width: 100%; height: 34px; border: 0; border-radius: 3px; background: var(--tone); color: #fff; font: inherit; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; transition: transform .15s, filter .15s; }
.bgc-check:hover { filter: brightness(1.08); }
.bgc-check:active { transform: scale(.97); }

.bgc-item { position: absolute; left: 0; bottom: 6px; right: 0; display: grid; grid-template-columns: 68px 1fr auto; gap: 14px; align-items: center; }
.bgc-item > img { width: 68px; height: 68px; border-radius: 3px; object-fit: cover; display: block; }
.bgc-info { display: grid; gap: 2px; min-width: 0; }
.bgc-info b { font-size: 14px; font-weight: 500; }
.bgc-info small { font-size: 12px; color: rgba(255,255,255,.55); }
.bgc-info span { margin-top: 4px; font-size: 13px; font-variant-numeric: tabular-nums; }
.bgc-add { height: 38px; padding: 0 16px; border: 1px solid rgba(255,255,255,.85); border-radius: 3px; background: none; color: #fff; font: inherit; font-size: 11.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; cursor: pointer;
  white-space: nowrap; transition: background .18s, color .18s, transform .15s, border-color .18s; }
.bgc-add:hover:not(:disabled) { background: #fff; color: #140804; }
.bgc-add:active:not(:disabled) { transform: scale(.97); }
.bgc-add:disabled { cursor: default; border-color: rgba(255,255,255,.25); color: rgba(255,255,255,.6); }
.bgc-fly { position: absolute; z-index: 5; border-radius: 3px; object-fit: cover; pointer-events: none; box-shadow: 0 10px 20px -8px rgba(0,0,0,.6); }
@media (prefers-reduced-motion: reduce) {
  .bgc-up, .bgc-down, .bgc-new { animation: none; }
  .bgc-drop, .bgc-drop[data-open="1"] { transition: opacity .01s, visibility 0s; transform: none; }
}
`;
