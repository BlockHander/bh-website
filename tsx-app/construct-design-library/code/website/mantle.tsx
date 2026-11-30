"use client";
// Construct Design · mantle. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=mantle

/**
 * MANTLE · website hero
 *
 * The first screen of a series of portrait nights: one sitter, one record,
 * a room with the lights down. A strip of studio portraits runs edge to edge
 * across the middle of the screen; the card in the centre slot stands taller
 * than the rest and drops below the strip. Behind everything, the whole page
 * IS that person: the same photograph, enlarged into a giant dark profile on
 * the colour of the paper they sat in front of.
 *
 * Every few seconds the strip glides by itself: the next portrait slides into
 * the centre slot and lifts with a spring, and the screen turns into them.
 * Their silhouette opens out of the raised card to fill the page, the ground
 * changes to their backdrop (red, cobalt, ochre, green…), the title, the
 * line of facts and the counter roll over to the new night.
 *
 * Drag the strip (it follows the hand and flicks), use the arrow keys, or click
 * a card to go to it. Pointing at a card raises it a little and shows its
 * night. The menu pill drops a menu inside the hero (Escape closes it).
 *
 * One file, React only. The typefaces come from Google Fonts (loaded in the CSS).
 *
 *   <Mantle />
 *   <Mantle interval={5000} cards="l" onCta={() => router.push("/book")} />
 *
 * Props
 *   brand      the wordmark in the top bar                     "Mantle"
 *   nights     the series: title, host, date, hours, city,
 *              ground colour, card photo, background photo    eight nights
 *   line       the one line saying what it is                  "Portrait nights you listen to…"
 *   cta        the primary action                              "Get a place"
 *   interval   ms between the strip's own steps                3500
 *   autoplay   the strip glides by itself                      true
 *   cards      card size: "s" | "m" | "l"                      "m"
 *   sound      a tiny tick on every step you make              true
 *   onCta      called when the primary action is pressed
 *   onBack     called when BACK is pressed
 *   onChange   called with the index of the night in the slot
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the title and facts sit
 * above the strip, the cards are bigger, and the line and action stack under it.
 * The strip pauses off screen, in a hidden tab, with the menu open, and for 6 s
 * after any touch.
 * Reduced motion: no self-play, no glide; steps change the scene at once.
 * Keyboard: Tab to the strip, ← → step through the nights, Home / End jump.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

export type Night = {
  title: string; // two words read best (one per line)
  by: string;
  date: string;
  hours: string;
  city: string;
  ground: string; // the colour of the backdrop paper
  card: string; // the photograph, portrait 2:3
  bg: string; // the same photograph graded to a dark silhouette, 2:3
  edge?: string[]; // the backdrop's colour down the photo's sides, top to bottom (5 stops)
  bx?: number; // nudge of the background picture, % of its width (+ moves right)
  fy?: number; // where the face sits in the card photo, 0 top … 1 bottom
};

type Props = {
  brand?: string;
  nights?: Night[];
  line?: string;
  cta?: string;
  interval?: number;
  autoplay?: boolean;
  cards?: "s" | "m" | "l";
  sound?: boolean;
  onCta?: () => void;
  onBack?: () => void;
  onChange?: (index: number) => void;
};

const P = "/design/websites/mantle/";
const NIGHTS: Night[] = [
  { title: "Salt Season", by: "Half Light Collective", date: "Sat May 08", hours: "9PM–2AM", city: "Lisbon", ground: "#9a0d16", card: P + "card-1.webp", bg: P + "bg-1.webp", bx: 6, edge: ["#7f0c13", "#940d15", "#9a0d16", "#980d15", "#840c12"], fy: 0.3 },
  { title: "Cobalt Hours", by: "North Room", date: "Sat May 22", hours: "8PM–1AM", city: "Rotterdam", ground: "#1131b0", card: P + "card-2.webp", bg: P + "bg-2.webp", bx: -4, edge: ["#0d2696", "#102da9", "#1131b0", "#0f2ca4", "#0d279a"], fy: 0.27 },
  { title: "Low Sun", by: "Ochre Sound", date: "Sat Jun 05", hours: "9PM–3AM", city: "Marseille", ground: "#d0921e", card: P + "card-3.webp", bg: P + "bg-3.webp", bx: -8, edge: ["#bc7f19", "#cb8d1d", "#d0921e", "#cd8e1c", "#bf8118"], fy: 0.25 },
  { title: "Green Rooms", by: "The Quiet Press", date: "Sat Jun 19", hours: "8PM–12AM", city: "Glasgow", ground: "#0d4724", card: P + "card-4.webp", bg: P + "bg-4.webp", bx: -12, edge: ["#0a381d", "#0c4624", "#0d4724", "#0b4222", "#09321b"], fy: 0.24 },
  { title: "Grey Weather", by: "Still House", date: "Sat Jul 03", hours: "9PM–2AM", city: "Copenhagen", ground: "#93979a", card: P + "card-5.webp", bg: P + "bg-5.webp", bx: 2, edge: ["#818589", "#8e9295", "#93979a", "#86898c", "#76797c"], fy: 0.38 },
  { title: "Late Velvet", by: "Half Light Collective", date: "Sat Jul 17", hours: "10PM–3AM", city: "Porto", ground: "#670919", card: P + "card-6.webp", bg: P + "bg-6.webp", bx: -2, edge: ["#530816", "#650a1a", "#670919", "#5a0918", "#520816"], fy: 0.42 },
  { title: "Deep Water", by: "Tidal Radio", date: "Sat Jul 31", hours: "9PM–2AM", city: "Naples", ground: "#0f6261", card: P + "card-7.webp", bg: P + "bg-7.webp", bx: -6, edge: ["#0c504f", "#0f6261", "#0f6261", "#0e5c5b", "#0b4746"], fy: 0.44 },
  { title: "Rose Hour", by: "Soft Focus", date: "Sat Aug 14", hours: "8PM–1AM", city: "Seville", ground: "#c76878", card: P + "card-8.webp", bg: P + "bg-8.webp", bx: 4, edge: ["#bb5e6c", "#c86777", "#c76878", "#c56575", "#b95f6d"], fy: 0.42 },
];

const MENU = ["Nights", "Sitters", "Records", "Visit"];

/* Sound: a tiny synthesized tick, made in the browser.
   Silent when `sound` is false, when <html data-cd-mute="1">, and until the
   visitor has interacted. Delete this hook and its calls to make it silent. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 2600, g = 0.03) => {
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
        const d = 0.04;
        const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
        const n = a.createBufferSource();
        n.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = f;
        bp.Q.value = 3;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(g, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        n.connect(bp).connect(amp).connect(a.destination);
        n.start(t);
        n.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const wrapRel = (k: number, pos: number, n: number) => {
  let r = mod(k - pos, n);
  if (r >= n / 2) r -= n;
  return r;
};
const pad = (v: number) => String(v).padStart(2, "0");

/* One line of text that rolls: the old words leave upward, the new rise in. */
function Roll({ text, old, turn, delay = 0, className }: { text: string; old?: string; turn: number; delay?: number; className?: string }) {
  return (
    <span className={"mnt-roll" + (className ? " " + className : "")}>
      <span key={"i" + turn} className={turn ? "mnt-rin" : undefined} style={{ animationDelay: `${delay}ms` }}>
        {text}
      </span>
      {turn > 0 && old !== undefined && old !== text ? (
        <span key={"o" + turn} className="mnt-rout" aria-hidden="true" style={{ animationDelay: `${delay}ms` }}>
          {old}
        </span>
      ) : null}
    </span>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Archivo:wdth,wght@62..100,700..900&family=Geist+Mono:wght@400;500&display=swap');

.mnt {
  container-type: inline-size;
  position: relative; width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  overflow: hidden; isolation: isolate;
  background-color: var(--g); transition: background-color .9s ease;
  color: #fff; font-family: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
/* the container can't query itself: every size lives on this inner layer */
.mnt-s {
  position: absolute; inset: 0;
  --cw: 15cqi; --ch: calc(var(--cw) * .67); --gap: .42cqi; --top: 50%;
  --mono: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace;
}
.mnt[data-size="s"] .mnt-s { --cw: 11cqi; }
.mnt[data-size="l"] .mnt-s { --cw: 19.5cqi; }

/* the giant person: one layer per night, the new one opens out of the centre card */
.mnt-bg { position: absolute; inset: 0; z-index: 0; background: var(--bgc); overflow: hidden; }
.mnt-bg[data-s="off"] { visibility: hidden; }
.mnt-bg[data-s="prev"] { z-index: 1; }
.mnt-bg[data-s="on"] { z-index: 2; }
.mnt-bgz { position: absolute; inset: 0; }
.mnt-bgi {
  position: absolute; top: -4%; left: 50%; height: 126%; width: auto; aspect-ratio: 2 / 3;
  transform: translateX(calc(-50% + var(--bx, 0%)));
  /* full at the head, the shoulders dissolve into the ground where the photo ends */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 11%, #000 89%, transparent), linear-gradient(180deg, transparent, #000 9%), radial-gradient(ellipse 80% 116% at 50% 22%, #000 72%, transparent 97%);
  -webkit-mask-composite: source-in, source-in;
  mask-image: linear-gradient(90deg, transparent, #000 11%, #000 89%, transparent), linear-gradient(180deg, transparent, #000 9%), radial-gradient(ellipse 80% 116% at 50% 22%, #000 72%, transparent 97%);
  mask-composite: intersect;
  user-select: none; -webkit-user-drag: none; pointer-events: none;
}
.mnt-bg[data-s="on"] .mnt-bgz { animation: mnt-breathe 9s ease-in-out infinite alternate; }
@keyframes mnt-breathe { from { transform: scale(1); } to { transform: scale(1.035) translateY(-.6%); } }
.mnt-shade {
  position: absolute; inset: 0; z-index: 3; pointer-events: none;
  background:
    radial-gradient(120% 95% at 55% 45%, transparent 50%, rgba(0,0,0,.30) 100%),
    linear-gradient(180deg, rgba(0,0,0,.10), transparent 22%, transparent 76%, rgba(0,0,0,.20));
}
.mnt-grain {
  position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: .16; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
}

/* top bar */
.mnt-top {
  position: absolute; z-index: 8; top: clamp(14px, 1.9cqi, 30px); left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: clamp(28px, 4.6cqi, 74px);
}
.mnt-pill {
  appearance: none; border: 0; cursor: pointer; color: #fff;
  display: inline-flex; align-items: center; gap: 6px;
  height: clamp(26px, 2.05cqi, 32px); padding: 0 clamp(10px, .95cqi, 14px); border-radius: 999px;
  font: 500 clamp(10.5px, .84cqi, 12.5px)/1 "Inter Tight", "Helvetica Neue", Arial, sans-serif; letter-spacing: .02em; text-transform: uppercase;
  background: rgba(0,0,0,.2);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.09);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  transition: background .2s ease, transform .18s ease;
}
.mnt-pill:hover { background: rgba(255,255,255,.14); }
.mnt-pill:active { transform: scale(.96); }
.mnt-pill svg { width: 1.05em; height: 1.05em; flex: none; }
.mnt-word {
  font: 800 clamp(17px, 1.45cqi, 23px)/1 "Archivo", "Arial Narrow", "Helvetica Neue", sans-serif;
  font-stretch: 62%; letter-spacing: .01em; text-transform: uppercase; color: #fff; white-space: nowrap;
}
.mnt-menu {
  position: absolute; z-index: 9; top: calc(clamp(14px, 1.9cqi, 30px) + clamp(26px, 2.05cqi, 32px) + 10px); left: 50%;
  width: clamp(220px, 19cqi, 300px); padding: 6px; border-radius: 14px;
  background: rgba(14,10,10,.42); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08), 0 24px 50px -20px rgba(0,0,0,.5);
  -webkit-backdrop-filter: blur(22px) saturate(1.4); backdrop-filter: blur(22px) saturate(1.4);
  transform-origin: 50% 0; transform: translateX(-50%) translateY(-6px) scale(.96); opacity: 0; visibility: hidden;
  transition: transform .18s ease-in, opacity .14s ease-in, visibility 0s .18s;
}
.mnt-menu[data-open] {
  transform: translateX(-50%) translateY(0) scale(1); opacity: 1; visibility: visible;
  transition: transform .42s cubic-bezier(.3,1.35,.5,1), opacity .2s ease, visibility 0s;
}
.mnt-mi {
  display: flex; align-items: baseline; gap: 14px; padding: 11px 12px; border-radius: 9px;
  color: #fff; text-decoration: none; font: 500 clamp(13px, 1.05cqi, 15px)/1 "Inter Tight", Arial, sans-serif; letter-spacing: -.01em;
  transition: background .15s ease;
}
.mnt-mi span { font: 400 10.5px/1 var(--mono); letter-spacing: .04em; opacity: .55; }
.mnt-mi:hover, .mnt-mi:focus-visible { background: rgba(255,255,255,.1); outline: none; }

/* title + facts, sitting on the strip */
.mnt-head { position: absolute; z-index: 6; left: 1.3cqi; bottom: calc(100% - var(--top) + 1.15cqi); margin: 0; }
.mnt-title {
  margin: 0; font-weight: 500; font-size: 5.5cqi; line-height: .9; letter-spacing: -.045em; color: #fff;
}
.mnt-title .mnt-roll { display: block; padding: 0 .04em .07em 0; margin-bottom: -.07em; }
.mnt-meta {
  position: absolute; z-index: 6; left: 0; right: 0; bottom: calc(100% - var(--top) + 1.05cqi);
  font: 400 clamp(10px, .84cqi, 13px)/1 var(--mono); letter-spacing: .03em; text-transform: uppercase; color: rgba(255,255,255,.92);
  pointer-events: none;
}
.mnt-meta > .mnt-roll { position: absolute; bottom: 0; white-space: nowrap; }
.mnt-m1 { left: 26.1cqi; }
.mnt-m2 { left: 73cqi; }
.mnt-m3 { left: 85.4cqi; }
.mnt-m4 { right: 1.2cqi; }

/* clips only top and bottom, so a longer old line is never cut at the side */
.mnt-roll { position: relative; display: inline-block; clip-path: inset(0 -40em 0 -40em); vertical-align: bottom; }
.mnt-roll > span { display: inline-block; }
/* old and new travel together, one line apart, so they never overlap */
.mnt-rin { animation: mnt-in .74s cubic-bezier(.7,0,.16,1) both; }
.mnt-rout { position: absolute; left: 0; top: 0; animation: mnt-out .74s cubic-bezier(.7,0,.16,1) both; }
@keyframes mnt-in { from { transform: translateY(125%); } to { transform: translateY(0); } }
@keyframes mnt-out { from { transform: translateY(0); } to { transform: translateY(-125%); visibility: hidden; } }

/* the strip */
.mnt-strip {
  position: absolute; z-index: 5; left: 0; right: 0; top: var(--top); height: calc(var(--ch) * 2.15);
  touch-action: pan-y; cursor: grab; outline: none;
}
.mnt-strip[data-drag] { cursor: grabbing; }
.mnt-strip:focus-visible .mnt-card[data-c] { box-shadow: 0 0 0 2px #fff; }
.mnt-card {
  --rel: 0; --lift: 0; --hov: 0;
  appearance: none; border: 0; padding: 0; margin: 0; background: rgba(0,0,0,.25); cursor: inherit;
  position: absolute; top: 0; left: 50%; width: var(--cw); height: calc(var(--ch) * 2.15);
  border-radius: 3px; overflow: hidden; outline: none;
  transform: translate3d(calc(var(--rel) * (var(--cw) + var(--gap)) - 50%), calc(var(--hov) * -.55cqi), 0);
  clip-path: inset(0 0 calc(var(--ch) * (1.15 - var(--lift))) 0 round 3px);
  transition: transform 0s;
  will-change: transform, clip-path;
}
.mnt-card img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
  transform: translateY(calc((1 - min(var(--lift), 1)) * var(--fy) * -38%)) scale(calc(1.06 - min(var(--lift), 1) * .06));
  transform-origin: 50% 0;
  user-select: none; -webkit-user-drag: none; pointer-events: none;
  filter: brightness(calc(.92 + var(--hov) * .12));
}
.mnt-tag {
  position: absolute; left: 8px; right: 8px; top: calc(var(--ch) - 8px); transform: translateY(-100%);
  display: flex; justify-content: space-between; gap: 8px;
  font: 400 10px/1.15 var(--mono); letter-spacing: .03em; text-transform: uppercase; color: #fff;
  opacity: var(--hov); transition: opacity .2s ease; pointer-events: none; text-shadow: 0 1px 8px rgba(0,0,0,.5);
}

/* bottom: progress left, line + action right */
.mnt-prog { position: absolute; z-index: 6; left: 1.25cqi; bottom: clamp(14px, 1.45cqi, 26px); width: 21.2cqi; font: 400 clamp(10px, .78cqi, 12px)/1 var(--mono); letter-spacing: .04em; }
.mnt-pn { display: flex; justify-content: space-between; margin-bottom: 9px; }
.mnt-track { position: relative; height: 1px; background: rgba(255,255,255,.32); }
.mnt-thumb {
  position: absolute; left: 0; top: -.5px; height: 2px; width: calc(100% / var(--n)); background: #fff;
  transform: translateX(calc(var(--i) * 100%)); transition: transform .7s cubic-bezier(.3,1.25,.45,1);
}
.mnt-act { position: absolute; z-index: 6; right: 1.25cqi; bottom: clamp(14px, 1.45cqi, 26px); display: flex; align-items: flex-end; gap: 1.6cqi; }
.mnt-line { margin: 0; max-width: 25cqi; font: 400 clamp(12px, .98cqi, 15px)/1.35 "Inter Tight", Arial, sans-serif; letter-spacing: -.005em; color: rgba(255,255,255,.86); text-align: right; text-wrap: balance; }
.mnt-line b { display: block; font: 400 clamp(10px, .78cqi, 12px)/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; color: rgba(255,255,255,.62); margin-bottom: 8px; }
.mnt-cta {
  appearance: none; border: 0; cursor: pointer; flex: none;
  display: inline-flex; align-items: center; gap: 10px;
  height: clamp(40px, 3.2cqi, 50px); padding: 0 clamp(16px, 1.4cqi, 22px); border-radius: 999px;
  background: #fff; color: var(--ink); transition: color .9s ease, transform .2s cubic-bezier(.3,1.4,.5,1);
  font: 600 clamp(13px, 1.02cqi, 16px)/1 "Inter Tight", Arial, sans-serif; letter-spacing: -.01em;
  box-shadow: 0 10px 30px -12px rgba(0,0,0,.45);
}
.mnt-cta svg { width: 14px; height: 14px; }
.mnt-cta:hover { transform: translateY(-1px); }
.mnt-cta:active { transform: scale(.97); }
.mnt-pill:focus-visible, .mnt-cta:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.mnt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* phone */
@container (max-width: 640px) {
  .mnt-s { --cw: 31cqi; --gap: 1cqi; --top: 47%; }
  .mnt[data-size="s"] .mnt-s { --cw: 25cqi; }
  .mnt[data-size="l"] .mnt-s { --cw: 38cqi; }
  .mnt-top { gap: 18px; top: 16px; }
  .mnt-bgi { height: 90%; top: auto; bottom: -1%; transform: translateX(calc(-50% + var(--bx, 0%) * .6)); }
  .mnt-head { left: 5cqi; bottom: calc(100% - var(--top) + 15.5cqi); }
  .mnt-title { font-size: 15.4cqi; }
  .mnt-meta { bottom: calc(100% - var(--top) + 4.2cqi); font-size: 2.75cqi; }
  .mnt-m1 { left: 5cqi; bottom: 5.4cqi !important; }
  .mnt-m2 { left: 5cqi; }
  .mnt-m3 { left: 28cqi; }
  .mnt-m4 { right: 5cqi; }
  .mnt-prog { left: 5cqi; right: 5cqi; width: auto; bottom: 22px; font-size: 2.7cqi; }
  .mnt-act { left: 5cqi; right: 5cqi; bottom: 62px; justify-content: space-between; align-items: flex-end; gap: 14px; }
  .mnt-line { text-align: left; max-width: 52cqi; font-size: 3.35cqi; }
  .mnt-line b { font-size: 2.6cqi; }
  .mnt-cta { height: 46px; font-size: 15px; padding: 0 18px; }
  .mnt-tag { font-size: 2.4cqi; left: 6px; right: 6px; }
  .mnt-menu { width: 70cqi; }
}

@media (prefers-reduced-motion: reduce) {
  .mnt, .mnt-cta { transition: none; }
  .mnt-bg[data-s="on"] .mnt-bgz { animation: none; }
  .mnt-rin, .mnt-rout { animation: none; }
  .mnt-roll > .mnt-rout { display: none; }
  .mnt-thumb { transition: none; }
  .mnt-menu, .mnt-menu[data-open] { transition: opacity .12s linear, visibility 0s; }
}
`;

/* Ink for text on white: the night's ground, pushed darker so it always reads. */
const ink = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6), 16);
  if (!Number.isFinite(n)) return "#111";
  const f = (c: number) => Math.round(c * 0.62).toString(16).padStart(2, "0");
  return "#" + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255);
};

export default function Mantle({
  brand = "Mantle",
  nights = NIGHTS,
  line = "Portrait nights you listen to: one sitter, one record, the room in the dark.",
  cta = "Get a place",
  interval = 3500,
  autoplay = true,
  cards = "m",
  sound = true,
  onCta,
  onBack,
  onChange,
}: Props) {
  const list = nights.length ? nights : NIGHTS;
  const n = list.length;
  const tick = useTick(sound);

  const rootRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const menuBtn = useRef<HTMLButtonElement | null>(null);

  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [turn, setTurn] = useState(0);
  const [menu, setMenu] = useState(false);
  const [drag, setDrag] = useState(false);
  const [say, setSay] = useState("");

  const sim = useRef({ pos: 0, vel: 0, target: 0, lifts: [] as number[], lv: [] as number[], hov: -1, hv: [] as number[] });
  const dragRef = useRef<{ id: number; x0: number; p0: number; lx: number; lt: number; v: number; moved: boolean; captured: boolean } | null>(null);
  const suppressClick = useRef(false);
  const lastTouch = useRef(-1e9);
  const visible = useRef(true);
  const reduced = useRef(false);
  const raf = useRef(0);
  const activeRef = useRef(0);
  const anims = useRef<Animation[]>([]);
  const menuRef = useRef(false);
  menuRef.current = menu;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  /* write the strip from the simulation (no React render per frame) */
  const paint = useCallback(() => {
    const s = sim.current;
    for (let k = 0; k < n; k++) {
      const el = cardRefs.current[k];
      if (!el) continue;
      el.style.setProperty("--rel", String(r3(wrapRel(k, s.pos, n))));
      el.style.setProperty("--lift", String(r3(s.lifts[k] ?? 0)));
      el.style.setProperty("--hov", String(r3(s.hv[k] ?? 0)));
    }
  }, [n]);

  const settleActive = useCallback(() => {
    const idx = mod(Math.round(sim.current.pos), n);
    if (idx !== activeRef.current) {
      setPrev(activeRef.current);
      activeRef.current = idx;
      setActive(idx);
      setTurn((t) => t + 1);
      onChangeRef.current?.(idx);
    }
  }, [n]);

  const loop = useCallback(() => {
    raf.current = 0;
    const s = sim.current;
    const dt = 1 / 60;
    let busy = false;
    if (!dragRef.current) {
      if (reduced.current) {
        s.pos = s.target;
        s.vel = 0;
      } else {
        const a = 140 * (s.target - s.pos) - 21 * s.vel;
        s.vel += a * dt;
        s.pos += s.vel * dt;
        if (Math.abs(s.target - s.pos) < 0.0004 && Math.abs(s.vel) < 0.0004) {
          s.pos = s.target;
          s.vel = 0;
        } else busy = true;
      }
    } else busy = true;
    const centre = mod(Math.round(s.pos), n);
    for (let k = 0; k < n; k++) {
      const rel = wrapRel(k, s.pos, n);
      const want = k === centre && Math.abs(rel) < 0.34 ? 1 : 0;
      const hw = k === s.hov && k !== centre ? 1 : 0;
      if (reduced.current) {
        s.lifts[k] = want;
        s.lv[k] = 0;
        s.hv[k] = hw;
      } else {
        const l = s.lifts[k] ?? 0;
        const v = s.lv[k] ?? 0;
        const acc = 320 * (want - l) - 17 * v;
        s.lv[k] = v + acc * dt;
        s.lifts[k] = l + s.lv[k] * dt;
        if (Math.abs(want - s.lifts[k]) < 0.001 && Math.abs(s.lv[k]) < 0.001) {
          s.lifts[k] = want;
          s.lv[k] = 0;
        } else busy = true;
        const h = s.hv[k] ?? 0;
        s.hv[k] = h + (hw - h) * 0.2;
        if (Math.abs(hw - s.hv[k]) < 0.002) s.hv[k] = hw;
        else busy = true;
      }
    }
    paint();
    settleActive();
    if (busy && visible.current) raf.current = requestAnimationFrame(loop);
  }, [n, paint, settleActive]);

  const kick = useCallback(() => {
    if (!raf.current && typeof window !== "undefined") raf.current = requestAnimationFrame(loop);
  }, [loop]);

  const go = useCallback(
    (target: number, user: boolean) => {
      const s = sim.current;
      if (target === s.target) return;
      s.target = target;
      if (user) {
        lastTouch.current = performance.now();
        tick(2400 + (mod(target, n) % 3) * 180);
        const night = list[mod(target, n)];
        setSay(`${night.title}, ${night.date}, ${night.city}. Night ${mod(target, n) + 1} of ${n}.`);
      }
      kick();
    },
    [kick, tick, list, n],
  );

  /* reduced motion, visibility, start */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => {
      reduced.current = mq.matches;
    };
    set();
    mq.addEventListener("change", set);
    const s = sim.current;
    for (let k = 0; k < n; k++) {
      s.lifts[k] = k === 0 ? 1 : 0;
      s.lv[k] = 0;
      s.hv[k] = 0;
    }
    const el = rootRef.current;
    let io: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) kick();
      });
      io.observe(el);
    }
    return () => {
      mq.removeEventListener("change", set);
      io?.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [n, kick]);

  /* self-play: one step every `interval`, unless someone is here */
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      if (reduced.current || !visible.current || document.hidden || menuRef.current || dragRef.current) return;
      if (performance.now() - lastTouch.current < 6000) return;
      go(sim.current.target + 1, false);
    }, Math.max(1200, interval));
    return () => window.clearInterval(id);
  }, [autoplay, interval, go]);

  /* the scene turns: the new person opens out of the centre card */
  useEffect(() => {
    if (!turn) return;
    anims.current.forEach((a) => a.finish());
    anims.current = [];
    if (reduced.current) return;
    const root = rootRef.current;
    const strip = stripRef.current;
    const layer = bgRefs.current[active];
    const card = cardRefs.current[active];
    if (!root || !strip || !layer || !card || !layer.animate) return;
    const rb = root.getBoundingClientRect();
    const sc = rb.width / (root.offsetWidth || rb.width) || 1;
    const sb = strip.getBoundingClientRect();
    const cw = card.offsetWidth;
    const ch = (card.offsetHeight / 2.15) * 2;
    const W = root.offsetWidth;
    const H = root.offsetHeight;
    const left = r3(W / 2 - cw / 2);
    const top = r3((sb.top - rb.top) / sc);
    const right = r3(W - left - cw);
    const bottom = r3(Math.max(0, H - top - ch));
    const ease = "cubic-bezier(.72,0,.18,1)";
    const a1 = layer.animate(
      [{ clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)` }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }],
      { duration: 1050, easing: ease },
    );
    const z = layer.querySelector<HTMLElement>(".mnt-bgi");
    const a2 = z?.animate([{ scale: "1.16", filter: "brightness(1.5)" }, { scale: "1", filter: "brightness(1)" }], { duration: 1300, easing: "cubic-bezier(.2,.7,.2,1)" });
    anims.current = a2 ? [a1, a2] : [a1];
  }, [active, turn]);

  /* close the menu on Escape or a press outside it */
  useEffect(() => {
    if (!menu) return;
    const root = rootRef.current;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menuBtn.current?.contains(t)) return;
      const panel = root?.querySelector(".mnt-menu");
      if (panel && panel.contains(t)) return;
      setMenu(false);
    };
    root?.addEventListener("pointerdown", down);
    return () => root?.removeEventListener("pointerdown", down);
  }, [menu]);

  const onRootKey = (e: RKeyboardEvent) => {
    if (e.key === "Escape" && menu) {
      setMenu(false);
      menuBtn.current?.focus();
    }
  };

  /* drag */
  const pitch = useRef(200);
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    lastTouch.current = performance.now();
    const el = cardRefs.current[0];
    const root = rootRef.current;
    const gap = root ? root.offsetWidth * (parseFloat(getComputedStyle(root).getPropertyValue("--gap")) || 0.42) / 100 : 6;
    pitch.current = (el?.offsetWidth ?? 200) + gap;
    const rb = root?.getBoundingClientRect();
    const sc = rb && root ? rb.width / (root.offsetWidth || rb.width) || 1 : 1;
    sim.current.hov = -1;
    dragRef.current = { id: e.pointerId, x0: e.clientX / sc, p0: sim.current.pos, lx: e.clientX / sc, lt: performance.now(), v: 0, moved: false, captured: false };
    sim.current.vel = 0;
    sim.current.target = sim.current.pos;
    (dragRef.current as unknown as { sc: number }).sc = sc;
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) {
      if (e.pointerType === "mouse") lastTouch.current = performance.now();
      return;
    }
    if (d.id !== e.pointerId) return;
    const sc = (d as unknown as { sc: number }).sc || 1;
    const x = e.clientX / sc;
    if (!d.moved && Math.abs(x - d.x0) > 5) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        d.captured = true;
      } catch {
        /* fine */
      }
      setDrag(true);
    }
    if (!d.moved) return;
    const now = performance.now();
    const dtm = Math.max(1, now - d.lt);
    d.v = d.v * 0.6 + ((x - d.lx) / dtm) * 0.4;
    d.lx = x;
    d.lt = now;
    sim.current.pos = d.p0 - (x - d.x0) / pitch.current;
    sim.current.target = sim.current.pos;
    lastTouch.current = now;
    kick();
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    setDrag(false);
    if (d.moved) {
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 0);
      const fling = (-d.v * 220) / pitch.current;
      const t = Math.round(sim.current.pos + Math.max(-2.4, Math.min(2.4, fling)));
      sim.current.vel = (-d.v * 1000) / pitch.current * 0.4;
      sim.current.target = sim.current.pos;
      go(t, true);
      if (t === sim.current.target) kick();
    }
    lastTouch.current = performance.now();
  };

  const clickCard = (k: number) => {
    if (suppressClick.current) return;
    const s = sim.current;
    const rel = wrapRel(k, s.target, n);
    if (Math.abs(rel) < 0.01) return;
    go(Math.round(s.target + rel), true);
  };

  const onStripKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    let t: number | null = null;
    if (e.key === "ArrowRight") t = s.target + 1;
    else if (e.key === "ArrowLeft") t = s.target - 1;
    else if (e.key === "Home") t = s.target - mod(s.target, n);
    else if (e.key === "End") t = s.target - mod(s.target, n) + n - 1;
    if (t === null) return;
    e.preventDefault();
    go(t, true);
  };

  const hover = (k: number) => {
    sim.current.hov = k;
    if (k >= 0) lastTouch.current = performance.now();
    kick();
  };

  const cur = list[active];
  const old = list[prev];
  const words = (t: string) => {
    const i = t.indexOf(" ");
    return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 1)];
  };
  const [t1, t2] = words(cur.title);
  const [o1, o2] = words(old.title);

  return (
    <section
      ref={rootRef}
      className="mnt"
      data-size={cards}
      aria-roledescription="carousel"
      aria-label={`${brand}: portrait nights`}
      onKeyDown={onRootKey}
      style={{ "--g": cur.ground, "--ink": ink(cur.ground), "--n": n, "--i": active } as CSSProperties}
    >
      <style>{css}</style>
      <div className="mnt-s">

      {list.map((m, k) => (
        <div
          key={k}
          ref={(el) => {
            bgRefs.current[k] = el;
          }}
          className="mnt-bg"
          data-s={k === active ? "on" : k === prev ? "prev" : "off"}
          style={{ "--bgc": m.edge?.length === 5 ? `linear-gradient(180deg, ${m.edge[0]} 0%, ${m.edge[1]} 27%, ${m.edge[2]} 59%, ${m.edge[3]} 90%, ${m.edge[4]} 118%)` : m.ground } as CSSProperties}
          aria-hidden="true"
        >
          <div className="mnt-bgz">
            <img className="mnt-bgi" src={m.bg} alt="" draggable={false} decoding="async" style={{ "--bx": `${m.bx ?? 0}%` } as CSSProperties} />
          </div>
        </div>
      ))}
      <div className="mnt-shade" aria-hidden="true" />
      <div className="mnt-grain" aria-hidden="true" />

      <nav className="mnt-top" aria-label="Main">
        <button type="button" className="mnt-pill" onClick={() => onBack?.()}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12 12 4.5 4.5M4.5 10.5v-6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
          Back
        </button>
        <span className="mnt-word">{brand}</span>
        <button
          ref={menuBtn}
          type="button"
          className="mnt-pill"
          aria-expanded={menu}
          aria-controls="mnt-menu"
          onClick={() => {
            setMenu((v) => !v);
            lastTouch.current = performance.now();
            tick(1800, 0.025);
          }}
        >
          Menu
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            {menu ? (
              <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.4" />
            )}
          </svg>
        </button>
      </nav>
      <div id="mnt-menu" className="mnt-menu" data-open={menu ? "" : undefined} aria-hidden={!menu}>
        {MENU.map((m, i) => (
          <a key={m} className="mnt-mi" href={`#${m.toLowerCase()}`} tabIndex={menu ? 0 : -1} onClick={(e) => { e.preventDefault(); setMenu(false); }}>
            <span>{pad(i + 1)}</span>
            {m}
          </a>
        ))}
      </div>

      <div className="mnt-head">
        <h1 className="mnt-title" aria-label={cur.title}>
          <Roll text={t1} old={o1} turn={turn} />
          <Roll text={t2} old={o2} turn={turn} delay={70} />
        </h1>
      </div>
      <div className="mnt-meta" aria-label={`By ${cur.by}, ${cur.date}, ${cur.hours}, ${cur.city}`}>
        <Roll className="mnt-m1" text={`By ${cur.by}`} old={`By ${old.by}`} turn={turn} delay={60} />
        <Roll className="mnt-m2" text={cur.date} old={old.date} turn={turn} delay={110} />
        <Roll className="mnt-m3" text={cur.hours} old={old.hours} turn={turn} delay={150} />
        <Roll className="mnt-m4" text={cur.city} old={old.city} turn={turn} delay={190} />
      </div>

      <div
        ref={stripRef}
        className="mnt-strip"
        role="group"
        aria-label="Nights in the series, use the arrow keys"
        tabIndex={0}
        data-drag={drag ? "" : undefined}
        onKeyDown={onStripKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => hover(-1)}
      >
        {list.map((m, k) => {
          const rel = wrapRel(k, 0, n);
          return (
            <button
              key={k}
              ref={(el) => {
                cardRefs.current[k] = el;
              }}
              type="button"
              tabIndex={-1}
              className="mnt-card"
              data-c={k === active ? "" : undefined}
              aria-label={`${m.title}, ${m.date}, ${m.city}`}
              aria-current={k === active ? "true" : undefined}
              onClick={() => clickCard(k)}
              onPointerEnter={(e) => e.pointerType === "mouse" && !dragRef.current && hover(k)}
              style={{ "--rel": r3(rel), "--lift": k === 0 ? 1 : 0, "--fy": m.fy ?? 0.3 } as CSSProperties}
            >
              <img src={m.card} alt="" draggable={false} decoding="async" />
              <span className="mnt-tag" aria-hidden="true">
                <span>{m.title}</span>
                <span>{m.city}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mnt-prog" aria-hidden="true">
        <div className="mnt-pn">
          <Roll text={pad(active + 1)} old={pad(prev + 1)} turn={turn} />
          <span>{pad(n)}</span>
        </div>
        <div className="mnt-track">
          <span className="mnt-thumb" />
        </div>
      </div>

      <div className="mnt-act">
        <p className="mnt-line">
          <b>64 places a night · from €18</b>
          {line}
        </p>
        <button type="button" className="mnt-cta" onClick={() => onCta?.()}>
          {cta}
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      <p className="mnt-sr" aria-live="polite">
        {say}
      </p>
      </div>
    </section>
  );
}
