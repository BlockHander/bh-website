"use client";
// Construct Design · stage-cards. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stage-cards

/**
 * STAGE CARDS
 *
 * Three cards dealt in a loose hand: a warm white one leaning left, a red
 * one upright on top, an oxblood one leaning right. Each is one answer to
 * one question ("which one is you?"). Point at one, or pick it, and it
 * straightens, lifts out of the hand, and opens: its line of text and a
 * "Start here" appear, while the other two fall back into shadow. Left alone,
 * the hand shows each card in turn.
 *
 *   <StageCards onPick={(i) => setStage(i)} />
 *   <StageCards accent="#1f5eff" items={[{ title: ["Solo", "founder"], line: "…" }, …]} />
 *
 * Props
 *   items     three cards: a two-line title and one sentence          three stages of a company
 *   accent    the colour of the middle card                           "#d81e16"
 *   tilt      how far the outer cards lean, in degrees                12
 *   go        the words that appear on the chosen card                "Start here"
 *   value     the chosen card, if you control it (0, 1, 2 or -1)
 *   autoplay  shows each card in turn when nobody is near             true
 *   sound     a tiny tick when a card is picked                       true
 *   onPick    called with the index of the card that was picked
 *
 * Size: 392 x 268 by default; scales down with its box (everything is sized
 * from the deck's own width).
 * Keyboard: each card is a button (Tab, Enter / Space); Left and Right move
 * between them.
 * Reduced motion: the cards change state without travelling.
 * The pick is kept for 6 s, then the hand goes back to showing itself (remove
 * `autoplay` to keep it).
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Item = { title: [string, string]; line: string };
type Props = {
  items?: [Item, Item, Item];
  accent?: string;
  tilt?: number;
  go?: string;
  value?: number;
  autoplay?: boolean;
  sound?: boolean;
  onPick?: (index: number) => void;
};

const ITEMS: [Item, Item, Item] = [
  { title: ["Just an idea,", "not yet a thing"], line: "A hunch, a deck, maybe a name. We give it a face and a first version people can touch." },
  { title: ["It works,", "now it grows"], line: "People are buying. Now it has to look like the company you are becoming." },
  { title: ["One sharp", "problem"], line: "You know exactly what is broken. You need a team that can step in on Monday." },
];

const ICONS = [
  <path key="0" d="M3 15.5 8.2 10l3.2 3.2L18 6.4M13.6 6.4H18v4.4" />,
  <path key="1" d="M10.5 3.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2ZM5.6 11.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2ZM15.4 11.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Z" />,
  <path key="2" d="M4 17 13.4 7.6M15.6 2.8v3M14.1 4.3h3M17.6 9.4v2.4M16.4 10.6h2.4M9.6 3.4v2M8.6 4.4h2" />,
];

export default function StageCards({ items = ITEMS, accent = "#d81e16", tilt = 12, go = "Start here", value, autoplay = true, sound = true, onPick }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(-1);
  const chosen = value ?? own;
  const hold = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ sound, autoplay });
  live.current = { sound, autoplay };

  const tick = () => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current = audio.current || new AC());
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(760, t + 0.04);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound is fine */
    }
  };

  /* the hand shows itself: each card in turn, then all three at rest */
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, step = 0;
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => { seen = e.isIntersecting; }) : null;
    io?.observe(el);
    const t = setInterval(() => {
      if (!seen || document.hidden || reduced.matches || performance.now() < hold.current) return;
      step = (step + 1) % 4;
      setOwn(step === 0 ? -1 : step - 1);
    }, 1250);
    return () => {
      clearInterval(t);
      io?.disconnect();
    };
  }, [autoplay]);
  useEffect(() => () => { audio.current?.close().catch(() => {}); }, []);

  const point = (i: number) => {
    hold.current = performance.now() + 6000;
    setOwn(i);
  };
  const pick = (i: number) => {
    point(i);
    tick();
    onPick?.(i);
  };
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = Math.max(0, Math.min(2, (chosen < 0 ? (e.key === "ArrowRight" ? -1 : 3) : chosen) + (e.key === "ArrowRight" ? 1 : -1)));
    point(next);
    root.current?.querySelectorAll<HTMLButtonElement>(".stg-card")[next]?.focus();
  };

  return (
    <div ref={root} className="stg-root" role="group" aria-label="Which one is you" onKeyDown={keys} style={{ "--stg-accent": accent, "--stg-tilt": `${Math.max(0, Math.min(20, tilt))}deg` } as CSSProperties}>
      <style>{css}</style>
      {items.map((it, i) => (
        <button
          type="button"
          key={i}
          className={`stg-card stg-card-${i}${chosen === i ? " stg-on" : chosen >= 0 ? " stg-dim" : ""}`}
          aria-pressed={chosen === i}
          onPointerEnter={(e) => e.pointerType === "mouse" && point(i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && point(-1)}
          onFocus={() => point(i)}
          onClick={() => pick(i)}
        >
          <svg className="stg-ic" viewBox="0 0 21 21" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[i]}
          </svg>
          <span className="stg-t">
            {it.title[0]}
            <br />
            {it.title[1]}
          </span>
          <span className="stg-more">
            <span className="stg-l">{it.line}</span>
            <span className="stg-go">
              {go}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 6h7M6.5 3l3 3-3 3" />
              </svg>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

const css = `
.stg-root{container-type:inline-size;position:relative;width:min(392px,100%);aspect-ratio:392/268;font-family:inherit;font-size:14px;line-height:1.2;font-weight:400;-webkit-font-smoothing:antialiased}
.stg-root,.stg-root *,.stg-root *::before,.stg-root *::after{box-sizing:border-box}
.stg-root svg{display:block;max-width:none}
.stg-card{position:absolute;top:11.5cqi;width:31.600cqi;height:46cqi;margin:0;padding:3.4cqi 3.1cqi 3cqi;border:0;border-radius:1.5cqi;display:flex;flex-direction:column;text-align:left;font:inherit;appearance:none;-webkit-appearance:none;cursor:pointer;-webkit-tap-highlight-color:transparent;
  transform:translate3d(var(--x),var(--y),0) rotate(var(--rot));will-change:transform;
  transition:transform .7s cubic-bezier(.22,1.15,.36,1),filter .5s ease,box-shadow .5s ease}
.stg-card-0{left:1cqi;--x:0cqi;--y:2.6cqi;--rot:calc(var(--stg-tilt)*-1);z-index:1;background:linear-gradient(160deg,#fff6ea,#f6dccb 62%,#e6bda8);color:#3a0a08;box-shadow:0 5cqi 8cqi -4cqi rgba(0,0,0,.75),0 0 6cqi -2cqi rgba(255,200,170,.35),0 0 0 1px rgba(255,255,255,.6) inset}
.stg-card-1{left:33.200cqi;--x:0cqi;--y:0cqi;--rot:0deg;z-index:2;color:#ffeee8;
  background:linear-gradient(180deg,color-mix(in srgb,var(--stg-accent) 92%,#fff) 0%,var(--stg-accent) 40%,color-mix(in srgb,var(--stg-accent) 48%,#000) 100%);
  box-shadow:0 5cqi 9cqi -4cqi color-mix(in srgb,var(--stg-accent) 60%,transparent),0 0 0 1px rgba(255,255,255,.2) inset}
.stg-card-2{left:66.800cqi;--x:0cqi;--y:1.8cqi;--rot:calc(var(--stg-tilt)*.75);z-index:1;background:radial-gradient(120% 70% at 100% 0%,color-mix(in srgb,var(--stg-accent) 34%,transparent),transparent 62%),linear-gradient(170deg,color-mix(in srgb,var(--stg-accent) 26%,#0a0202),color-mix(in srgb,var(--stg-accent) 10%,#0a0202) 72%);color:#f3ddd6;box-shadow:0 5cqi 8cqi -4cqi rgba(0,0,0,.8),0 0 0 1px rgba(255,150,130,.16) inset}
.stg-card.stg-on{transform:translate3d(var(--x),calc(var(--y) - 5cqi),0) rotate(0deg) scale(1.06);z-index:3}
.stg-card.stg-dim{filter:brightness(.6) saturate(.8)}
.stg-card:active{transition-duration:.15s;transform:translate3d(var(--x),calc(var(--y) - 4cqi),0) rotate(0deg) scale(1.03)}
.stg-card:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.stg-ic{width:3.6cqi;height:3.6cqi;flex:none;opacity:.75}
.stg-t{display:block;margin-top:auto;font-size:3.4cqi;line-height:1.14;letter-spacing:-.03em;transform:translate3d(0,-9cqi,0);transition:transform .6s cubic-bezier(.22,1.1,.36,1)}
.stg-card.stg-on .stg-t{transform:translate3d(0,-19.500cqi,0)}
.stg-more{position:absolute;left:3.1cqi;right:3.1cqi;bottom:3cqi;display:block;opacity:0;transform:translate3d(0,2cqi,0);transition:opacity .3s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.stg-card.stg-on .stg-more{opacity:1;transform:none;transition-delay:.1s}
.stg-l{display:block;font-size:2.15cqi;line-height:1.38;opacity:.82}
.stg-go{display:inline-flex;align-items:center;gap:.9cqi;margin-top:1.8cqi;font-size:2.3cqi;font-weight:600}
.stg-go svg{width:2.3cqi;height:2.3cqi;transition:transform .3s ease}
.stg-card.stg-on:hover .stg-go svg{transform:translateX(.6cqi)}
@media (prefers-reduced-motion:reduce){
  .stg-card,.stg-t,.stg-more,.stg-go svg{transition:none}
}
`;
