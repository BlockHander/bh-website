"use client";
// Construct Design · ondo. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ondo

/**
 * ONDO · website hero
 *
 * The first screen of a social club for live music: live sets, lessons and
 * local gigs. It is drawn like a presentation board: a near-black app window
 * with faint grid lines sits framed on a cool grey ground, with tiny caps
 * labels above it, corner ticks around it and three short paragraphs below.
 * Inside the window: a quiet nav, "Live Channels (5)" with today's date, and
 * a rail of tall rounded cards that runs off both edges: portraits shot on
 * saturated single-colour paper (orange, cobalt, acid green) and dark
 * discussion cards with an avatar stack and a Join pill.
 *
 * The rail glides. The card in the centre is the live one: it rises and grows,
 * its LIVE dot pulses, its follower count ticks up, its caption sits under the
 * photo in white and grey, and the glow at the top of the window takes its
 * colour. Every few seconds the next card slides to the centre and goes live.
 * Drag the rail (it snaps to the nearest card and carries your speed), click
 * a side card to bring it in, hover a card to lift it. The Join pill on the
 * live card goes "Joining…" then "You're in" (and resets after a moment, a
 * demo nicety); on a discussion card it turns into "Joined ✓" with the
 * count one higher.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Ondo />
 *   <Ondo ground="#5d6470" interval={6} />
 *
 * Props
 *   brand     the product name (mark label, aria)               "Ondo"
 *   cta       the white nav pill                                "Open App"
 *   ground    the grey board around the window                  "#787a87"
 *   interval  seconds between self-play steps                   4.5
 *   orange    the orange portrait                               "/design/websites/ondo/orange.webp"
 *   blue      the cobalt portrait                               "/design/websites/ondo/blue.webp"
 *   green     the acid-green portrait (stickers on her face)    "/design/websites/ondo/green.webp"
 *   sound     a soft tick as a card lands, a pop on Join        true
 *   onJoin    called with the channel's title when Join is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the board's labels drop
 * away, the window fills the screen and the rail becomes a snap carousel with
 * the live card centred and its neighbours peeking in; captions are sized by
 * the width.
 * Self-play: with nobody there, the rail steps on its own every `interval`
 * seconds; any pointer, touch or key pauses it for 6 s. It stops off screen
 * and in a hidden tab.
 * Reduced motion: no self-play, no ticking, no pulse; cards jump into place.
 * Keyboard: Tab to the rail, ← / → bring the next card in, Home / End jump,
 * Enter joins the live channel. The new live channel is announced.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
} from "react";

type Props = {
  brand?: string;
  cta?: string;
  ground?: string;
  interval?: number;
  orange?: string;
  blue?: string;
  green?: string;
  sound?: boolean;
  onJoin?: (title: string) => void;
};

type Channel = {
  kind: "photo" | "talk";
  img?: "orange" | "blue" | "green";
  crop?: string; // object-position of the portrait
  tone: string; // the paper colour, lent to the window's glow when live
  tag: string; // small caps tag at rest
  title: [string, string]; // two lines at rest
  place: string; // letterspaced caps line
  live: [string, string]; // caption under the photo when live (white, grey)
  followers: number;
};

const CHANNELS: Channel[] = [
  {
    kind: "photo",
    img: "blue",
    crop: "50% 24%",
    tone: "#2147e8",
    tag: "Live set",
    title: ["Saturday", "Sunrise Session"],
    place: "Pier 9",
    live: ["Ines Barra, vinyl", "until the sun is up"],
    followers: 1_184_310,
  },
  {
    kind: "talk",
    tone: "#a97d79",
    tag: "Groups and forums",
    title: ["How Sampling", "Built House"],
    place: "Discussion",
    live: ["How Sampling", "Built House"],
    followers: 3_912_448,
  },
  {
    kind: "photo",
    img: "orange",
    crop: "50% 62%",
    tone: "#ff5a0a",
    tag: "Lessons",
    title: ["Every Tuesday", "Beatmatching 101"],
    place: "Studio 4",
    live: ["Kofi Adu, lessons", "for first-time DJs"],
    followers: 2_904_118,
  },
  {
    kind: "photo",
    img: "green",
    crop: "50% 36%",
    tone: "#8fe01c",
    tag: "Concert tickets",
    title: ["14 June", "Rooftop Session"],
    place: "Canal Works",
    live: ["Noor Sethi, live", "from the rooftop"],
    followers: 1_612_905,
  },
  {
    kind: "talk",
    tone: "#8d8aa0",
    tag: "Groups and forums",
    title: ["Vinyl or USB:", "the Long Debate"],
    place: "Discussion",
    live: ["Vinyl or USB:", "the Long Debate"],
    followers: 846_201,
  },
];
const N = CHANNELS.length;
const START = 2; // the orange card is live on the first frame
const IDLE_MS = 6000; // self-play waits this long after the visitor's last touch
const SPAN = 3; // cards rendered on each side of the centre

const mod = (i: number) => ((i % N) + N) % N;
const compact = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}m` : `${(n / 1e3).toFixed(1)}k`);
const full = (n: number) => n.toLocaleString("en-US");

/* Sound: a tiny synthesized tick or pop, made in the browser.
   Silent when `sound` is false, when <html data-cd-mute="1">, and until the
   visitor has interacted. Delete this hook and its calls to make it silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&display=swap");
.ond-root{container-type:inline-size;position:relative;width:100%;height:var(--design-h,100svh);min-height:640px;overflow:hidden;isolation:isolate;
  background:var(--ond-ground);color:#f4f4f6;font-family:"Inter Tight","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.ond-win{--ond-cw:24.4cqi;--ond-gap:1.1cqi;--ond-step:calc(var(--ond-cw) + var(--ond-gap));--ond-hr:62;--ond-hl:76;--ond-cap:12;--ond-bot:8;
  --ond-ease:cubic-bezier(.22,1,.36,1);--ond-spring:cubic-bezier(.3,1.32,.5,1)}
.ond-root *{box-sizing:border-box}
:where(.ond-root button){font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ond-root :focus-visible{outline:2px solid #fff;outline-offset:3px;border-radius:999px}
.ond-board{position:absolute;inset:0;pointer-events:none}
.ond-board svg{position:absolute;inset:0;width:100%;height:100%}
.ond-lab{position:absolute;top:9.4%;font-size:10.5px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:rgba(246,246,250,.86);white-space:nowrap}
.ond-lab b{font-weight:300;opacity:.7;margin:0 .7em}
.ond-l1{left:6%}.ond-l2{left:31.2%}.ond-l3{right:6.4%}
.ond-foot{position:absolute;top:89.6%;font-size:10.5px;line-height:1.28;color:rgba(246,246,250,.84);font-weight:400}
.ond-f1{left:6%;width:min(250px,22cqi)}.ond-f2{left:45.2%;width:92px;text-align:center}.ond-f3{left:69.6%;width:min(240px,22cqi)}
.ond-tick{position:absolute;width:11px;height:11px;border:0 solid rgba(246,246,250,.7)}
.ond-tk1{left:calc(6.8cqi - 7px);top:calc(17.5% - 7px);border-left-width:1px;border-top-width:1px}
.ond-tk2{right:calc(6.8cqi - 7px);top:calc(17.5% - 7px);border-right-width:1px;border-top-width:1px}
.ond-tk3{left:calc(6.8cqi - 7px);bottom:calc(17.5% - 7px);border-left-width:1px;border-bottom-width:1px}
.ond-tk4{right:calc(6.8cqi - 7px);bottom:calc(17.5% - 7px);border-right-width:1px;border-bottom-width:1px}

.ond-win{position:absolute;left:6.8cqi;right:6.8cqi;top:17.5%;bottom:17.5%;background:#111113;overflow:hidden;border-radius:2px;
  box-shadow:0 40px 80px -40px rgba(10,12,20,.55),0 0 0 1px rgba(0,0,0,.25)}
.ond-grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(255,255,255,.034) 1px,transparent 1px),linear-gradient(to bottom,transparent calc(12.6% - 1px),rgba(255,255,255,.05) calc(12.6% - 1px),rgba(255,255,255,.05) 12.6%,transparent 12.6%);
  background-size:calc(100% / 8) 100%,100% 100%;background-position:-1px 0,0 0}
.ond-glow{position:absolute;left:58%;top:-38%;width:46%;height:86%;border-radius:50%;background-color:var(--ond-glow,#ff5a0a);opacity:.42;filter:blur(40px);
  -webkit-mask-image:radial-gradient(closest-side,#000 0%,rgba(0,0,0,.5) 50%,transparent 100%);mask-image:radial-gradient(closest-side,#000 0%,rgba(0,0,0,.5) 50%,transparent 100%);
  transition:background-color 1.4s ease;pointer-events:none}

.ond-nav{position:absolute;left:0;right:0;top:0;height:12.6%;min-height:52px;display:flex;align-items:center;padding:0 2.2cqi;gap:16px;z-index:3}
.ond-mark{text-decoration:none;display:flex;align-items:center;gap:9px;color:#fff;font-size:14px;font-weight:500;letter-spacing:-.01em}
.ond-mark svg{width:22px;height:22px}
.ond-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;font-size:12.5px;color:rgba(255,255,255,.86)}
.ond-links a{color:inherit;text-decoration:none;padding:7px 11px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.ond-links a:hover{color:#fff}
.ond-links .ond-on{background:rgba(255,255,255,.12);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.ond-chev{width:8px;height:8px;opacity:.7}
.ond-right{margin-left:auto;display:flex;align-items:center;gap:14px}
.ond-cta{text-decoration:none;background:#fff !important;color:#101012 !important;font-size:12.5px !important;font-weight:500;padding:8px 15px !important;border-radius:999px !important;
  box-shadow:0 6px 18px -8px rgba(255,255,255,.4);transition:transform .2s var(--ond-ease)}
.ond-cta:active{transform:scale(.97)}
.ond-ico{width:18px;height:18px;color:rgba(255,255,255,.85)}
.ond-ava{width:26px;height:26px;border-radius:50%;object-fit:cover;object-position:56% 26%;display:block;box-shadow:0 0 0 1.5px rgba(255,255,255,.18)}

.ond-head{position:absolute;left:2.2cqi;top:19%;z-index:2}
.ond-h1{display:flex;align-items:center;gap:10px;margin:0;font-size:max(15px,1.3cqi);font-weight:400;letter-spacing:-.015em;color:#fff;line-height:1}
.ond-rec{width:9px;height:9px;border-radius:50%;background:#ff3d2e;box-shadow:0 0 0 3px rgba(255,61,46,.22)}
.ond-date{margin:8px 0 0;font-size:11.5px;color:rgba(255,255,255,.5);font-weight:400}
.ond-tools{position:absolute;right:2.2cqi;top:21.2%;display:flex;align-items:center;gap:8px;z-index:2}
.ond-thumb{width:20px;height:20px;border-radius:6px;object-fit:cover;object-position:50% 60%}
.ond-pill{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 12px;border-radius:999px;font-size:11.5px;color:rgba(255,255,255,.88);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.ond-round{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.ond-round svg{width:13px;height:13px}

.ond-rail{position:absolute;left:0;right:0;top:14%;bottom:0;touch-action:pan-y;cursor:grab;outline:none;z-index:1}
.ond-rail.ond-drag{cursor:grabbing}
.ond-rail:focus-visible{outline:none;border-radius:0;box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)}
.ond-track{position:absolute;left:50%;top:0;bottom:0;width:0;transform:translate3d(calc(var(--ond-p) * var(--ond-step) * -1 - var(--ond-cw) / 2),0,0);will-change:transform}
.ond-meas{position:absolute;width:var(--ond-step);height:0;visibility:hidden}
.ond-card{position:absolute;bottom:calc(var(--ond-bot) * 1% * 100 / 86);left:calc(var(--i) * var(--ond-step));width:var(--ond-cw);height:calc(var(--ond-hr) * 1% * 100 / 86);
  transition:height .8s var(--ond-spring);-webkit-user-select:none;user-select:none}
.ond-card.ond-live{height:calc(var(--ond-hl) * 1% * 100 / 86)}
.ond-lift{position:absolute;inset:0;transition:transform .45s var(--ond-spring)}
.ond-card:not(.ond-live):hover .ond-lift{transform:translateY(-10px)}
.ond-card.ond-live:hover .ond-lift{transform:translateY(-6px)}
.ond-face{position:absolute;left:0;right:0;top:0;bottom:0;border-radius:16px;overflow:hidden;background:#1a1a1c;
  transition:bottom .8s var(--ond-spring),box-shadow .45s var(--ond-ease);box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.ond-live .ond-face{bottom:calc(var(--ond-cap) / var(--ond-hl) * 100%)}
.ond-card:hover .ond-face{box-shadow:0 0 0 1px rgba(255,255,255,.1),0 30px 50px -24px rgba(0,0,0,.9)}
.ond-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;transform:scale(1.04);transition:transform 1.2s var(--ond-ease)}
.ond-live .ond-ph{transform:scale(1)}
.ond-shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.18) 0%,transparent 22%,transparent 46%,rgba(0,0,0,.62) 100%);transition:opacity .6s ease}
.ond-live .ond-shade{opacity:.35}

.ond-top{position:absolute;left:14px;right:14px;top:14px;display:flex;justify-content:space-between;align-items:center;gap:8px}
.ond-tile{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:rgba(14,14,16,.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.ond-tile svg{width:15px;height:15px}
.ond-glass{display:inline-flex;align-items:center;gap:6px;height:27px;padding:0 11px;border-radius:999px;font-size:11.5px;font-weight:400;white-space:nowrap;
  background:rgba(14,14,16,.4);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-variant-numeric:tabular-nums}
.ond-livetag{letter-spacing:.14em;font-size:10.5px;font-weight:500;padding:0 11px 0 7px}
.ond-ldot{position:relative;width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #fff;display:grid;place-items:center}
.ond-ldot::after{content:"";width:6px;height:6px;border-radius:50%;background:#ff3d2e}
.ond-ldot::before{content:"";position:absolute;inset:-1px;border-radius:50%;box-shadow:0 0 0 0 rgba(255,61,46,.6);animation:ond-pulse 1.6s ease-out infinite}
@keyframes ond-pulse{0%{box-shadow:0 0 0 0 rgba(255,61,46,.55)}100%{box-shadow:0 0 0 9px rgba(255,61,46,0)}}
.ond-swap{position:relative;display:grid}
.ond-top>.ond-swap:last-child{justify-items:end}
.ond-swap>*{grid-area:1/1;transition:opacity .4s ease,transform .5s var(--ond-ease)}
.ond-card:not(.ond-live) .ond-is-live,.ond-live .ond-is-rest{opacity:0;transform:translateY(4px);pointer-events:none}

.ond-over{position:absolute;left:16px;right:16px;bottom:16px;transition:opacity .45s ease,transform .6s var(--ond-ease)}
.ond-live .ond-over{opacity:0;transform:translateY(10px);pointer-events:none}
.ond-tag{display:inline-block;font-size:9.5px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;padding:5px 8px;border-radius:6px;background:rgba(14,14,16,.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.ond-ttl{margin:10px 0 0;font-size:max(17px,1.86cqi);font-weight:400;line-height:1.04;letter-spacing:-.03em;color:#fff}
.ond-row{display:flex;align-items:center;justify-content:space-between;margin-top:12px;gap:8px}
.ond-place{display:inline-flex;align-items:center;gap:8px;font-size:9.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:rgba(255,255,255,.82)}
.ond-ring{width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor;opacity:.8}
.ond-join{display:inline-flex;align-items:center;gap:6px;height:27px;padding:0 12px;border-radius:999px;font-size:11.5px;white-space:nowrap;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);background:rgba(14,14,16,.22);transition:background .25s ease,color .25s ease,transform .2s var(--ond-ease)}
.ond-join:hover{background:rgba(255,255,255,.16)}
.ond-join:active{transform:scale(.96)}
.ond-join svg{width:8px;height:8px}
.ond-join[data-s="busy"]{background:rgba(255,255,255,.14)}
.ond-join[data-s="done"]{background:#fff;color:#101012;box-shadow:none}
.ond-spin{width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,255,255,.3);border-top-color:#fff;animation:ond-spin .7s linear infinite}
@keyframes ond-spin{to{transform:rotate(360deg)}}
.ond-ljoin{position:absolute;right:14px;bottom:14px;transition:opacity .45s ease .15s,transform .6s var(--ond-ease) .15s}
.ond-card:not(.ond-live) .ond-ljoin{opacity:0;transform:translateY(8px);pointer-events:none;transition-delay:0s}
.ond-vert{position:absolute;right:5px;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;font-size:7.5px;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.62);transition:opacity .4s}
.ond-live .ond-vert{opacity:0}

.ond-cap{position:absolute;left:0;right:0;bottom:0;height:calc(var(--ond-cap) / var(--ond-hl) * 100%);display:flex;flex-direction:column;justify-content:flex-end;
  font-size:max(18px,1.88cqi);line-height:1.08;letter-spacing:-.03em;font-weight:400;opacity:0;transform:translateY(-14px);transition:opacity .35s ease,transform .6s var(--ond-ease);pointer-events:none}
.ond-live .ond-cap{opacity:1;transform:none;transition-delay:.2s,.15s}
.ond-cap span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ond-cap span+span{color:rgba(255,255,255,.42);font-weight:300}

.ond-talk .ond-face{background:#19191b;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.ond-talk .ond-face::before{content:"";position:absolute;left:-30%;top:-40%;width:90%;height:70%;border-radius:50%;background:var(--ond-tone);opacity:0;filter:blur(50px);transition:opacity 1s ease}
.ond-talk.ond-live .ond-face{bottom:0}
.ond-talk.ond-live .ond-face::before{opacity:.22}
.ond-tbody{position:absolute;left:20px;right:20px;bottom:18px}
.ond-ftag{font-size:9.5px;font-weight:500;letter-spacing:.05em;text-transform:uppercase;padding:6px 10px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.24);color:rgba(255,255,255,.86)}
.ond-stack{display:flex;margin-bottom:22px}
.ond-stack img{width:30px;height:30px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #19191b;margin-right:-9px}
.ond-ttalk{margin:14px 0 22px;font-size:max(17px,1.86cqi);font-weight:400;line-height:1.06;letter-spacing:-.03em}
.ond-meta{display:flex;align-items:center;gap:8px}
.ond-fol{display:inline-flex;align-items:center;height:27px;padding:0 11px;border-radius:999px;background:rgba(255,255,255,.1);font-size:11.5px;color:rgba(255,255,255,.8);font-variant-numeric:tabular-nums;white-space:nowrap}
.ond-dots{display:none}
.ond-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

@container (max-width:1100px){
  .ond-links a:not(.ond-on){display:none}
  .ond-l2{display:none}
}
@container (max-width:900px){
  .ond-win{--ond-cw:30cqi;--ond-gap:1.6cqi}
  .ond-foot{display:none}
  .ond-ttl,.ond-ttalk,.ond-cap{font-size:max(17px,2.4cqi)}
}
@container (max-width:640px){
  .ond-win{--ond-cw:64cqi;--ond-gap:3cqi;--ond-hr:55;--ond-hl:65;--ond-cap:9.5;--ond-bot:12}
  .ond-lab,.ond-foot,.ond-tick,.ond-links,.ond-tools .ond-pill,.ond-ico{display:none}
  .ond-win{left:10px;right:10px;top:10px;bottom:10px;border-radius:24px}
  .ond-card{bottom:calc(var(--ond-bot) * 1%);height:calc(var(--ond-hr) * 1%)}
  .ond-card.ond-live{height:calc(var(--ond-hl) * 1%)}
  .ond-nav{height:auto;min-height:0;top:18px;padding:0 18px}
  .ond-grid{background-size:25% 100%,100% 100%;background-image:linear-gradient(to right,rgba(255,255,255,.034) 1px,transparent 1px)}
  .ond-head{left:20px;top:11%}
  .ond-h1{font-size:6.2cqi}
  .ond-date{font-size:12.5px}
  .ond-tools{right:20px;top:11.6%}
  .ond-rail{top:0}
  .ond-glow{left:34%;top:-24%;width:90%;height:50%}
  .ond-ttl,.ond-ttalk{font-size:6.6cqi}
  .ond-cap{font-size:6.4cqi}
  .ond-dots{display:flex;position:absolute;left:0;right:0;bottom:5.6%;justify-content:center;gap:6px;z-index:2;pointer-events:none}
  .ond-dots i{width:6px;height:6px;border-radius:999px;background:rgba(255,255,255,.26);transition:width .5s var(--ond-spring),background .3s}
  .ond-dots i.ond-dot-on{width:22px;background:#fff}
}
@media (prefers-reduced-motion:reduce){
  .ond-card,.ond-face,.ond-lift,.ond-ph,.ond-cap,.ond-over,.ond-swap>*,.ond-ljoin,.ond-glow,.ond-dots i{transition:none !important}
  .ond-ldot::before,.ond-spin{animation:none}
}
`;

const Chev = ({ c = "ond-chev" }: { c?: string }) => (
  <svg className={c} viewBox="0 0 8 8" aria-hidden="true">
    <path d="M1.5 3l2.5 2.5L6.5 3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 8 8" aria-hidden="true">
    <path d="M3 1.5L5.5 4 3 6.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Ondo({
  brand = "Ondo",
  cta = "Open App",
  ground = "#787a87",
  interval = 4.5,
  orange = "/design/websites/ondo/orange.webp",
  blue = "/design/websites/ondo/blue.webp",
  green = "/design/websites/ondo/green.webp",
  sound = true,
  onJoin,
}: Props) {
  const imgs = { orange, blue, green };
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const meas = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(START); // absolute index of the centre card
  const [extra, setExtra] = useState<number[]>(() => CHANNELS.map(() => 0)); // followers gained while live
  const [joined, setJoined] = useState<boolean[]>(() => CHANNELS.map(() => false));
  const [joining, setJoining] = useState<{ i: number; s: "busy" | "done" } | null>(null);
  const [dragging, setDragging] = useState(false);
  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;
  const onJoinRef = useRef(onJoin);
  onJoinRef.current = onJoin;

  /* the rail's physics, all in card units */
  const S = useRef({ pos: START, vel: 0, target: START, user: false, lastInput: -1e9, visible: true, reduced: false, raf: 0, last: 0, live: START });
  const kick = useRef<() => void>(() => {});
  const drag = useRef({ on: false, armed: false, id: -1, x0: 0, p0: 0, lx: 0, lt: 0, v: 0, moved: false });
  const timers = useRef<number[]>([]);

  const go = useCallback((target: number, user: boolean) => {
    const s = S.current;
    s.target = Math.round(target);
    s.user = user;
    if (user) s.lastInput = performance.now();
    if (s.reduced) {
      s.pos = s.target;
      s.vel = 0;
    }
    kick.current();
  }, []);

  const touch = useCallback(() => {
    S.current.lastInput = performance.now();
  }, []);

  /* the loop: spring the rail toward its target, write --ond-p, flip the live card at the half-way point */
  useEffect(() => {
    const s = S.current;
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reduced = mq.matches;
    const onMq = () => (s.reduced = mq.matches);
    mq.addEventListener?.("change", onMq);

    const frame = (now: number) => {
      const dt = Math.min(0.034, (now - (s.last || now)) / 1000);
      s.last = now;
      if (!drag.current.on) {
        const k = 74;
        const c = 13.5; // a hair under critical: lands with a small overshoot
        const a = k * (s.target - s.pos) - c * s.vel;
        s.vel += a * dt;
        s.pos += s.vel * dt;
        if (Math.abs(s.target - s.pos) < 0.0006 && Math.abs(s.vel) < 0.004) {
          s.pos = s.target;
          s.vel = 0;
        }
      }
      tr.style.setProperty("--ond-p", s.pos.toFixed(4));
      const c = Math.round(s.pos);
      if (c !== s.live) {
        s.live = c;
        setLive(c);
        if (s.user) blipRef.current({ f: 1500, to: 980, d: 0.028, g: 0.026, type: "triangle" });
      }
      const moving = drag.current.on || s.pos !== s.target;
      if (moving && s.visible) s.raf = requestAnimationFrame(frame);
      else s.raf = 0;
    };
    kick.current = () => {
      if (!s.raf && s.visible) {
        s.last = 0;
        s.raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([x]) => {
      s.visible = !!x?.isIntersecting;
      if (s.visible) kick.current();
    });
    io.observe(el);
    kick.current();
    return () => {
      io.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      mq.removeEventListener?.("change", onMq);
    };
  }, []);

  /* self-play: step to the next card every `interval` seconds while nobody is there */
  useEffect(() => {
    const s = S.current;
    const id = window.setInterval(() => {
      if (s.reduced || !s.visible || document.hidden || drag.current.on) return;
      if (performance.now() - s.lastInput < IDLE_MS) return;
      go(s.target + 1, false);
    }, Math.max(2, interval) * 1000);
    return () => window.clearInterval(id);
  }, [interval, go]);

  /* the live card's follower count ticks up */
  useEffect(() => {
    const s = S.current;
    let seed = 7;
    const id = window.setInterval(() => {
      if (s.reduced || !s.visible || document.hidden) return;
      seed = (seed * 16807) % 2147483647;
      const n = 1 + (seed % 9);
      const idx = mod(s.live);
      setExtra((e) => e.map((v, j) => (j === idx ? v + n : v)));
    }, 820);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  /* drag */
  const step = () => meas.current?.offsetWidth || 360;
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    touch();
    const d = drag.current;
    d.armed = true;
    d.on = false;
    d.moved = false;
    d.id = e.pointerId;
    d.x0 = e.clientX;
    d.lx = e.clientX;
    d.lt = performance.now();
    d.p0 = S.current.pos;
    d.v = 0;
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    touch();
    const d = drag.current;
    if (!d.armed || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x0;
    if (!d.on) {
      if (Math.abs(dx) < 6) return;
      d.on = true;
      d.moved = true;
      d.x0 = e.clientX;
      d.p0 = S.current.pos;
      S.current.vel = 0;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* fine */
      }
      kick.current();
      return;
    }
    const st = step();
    const now = performance.now();
    const p = d.p0 - (e.clientX - d.x0) / st;
    const dtm = Math.max(1, now - d.lt);
    d.v = d.v * 0.6 + ((-(e.clientX - d.lx) / st) * 1000 / dtm) * 0.4;
    d.lx = e.clientX;
    d.lt = now;
    S.current.pos = p;
    S.current.user = true;
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (e.pointerId !== d.id) return;
    d.armed = false;
    if (!d.on) return;
    d.on = false;
    setDragging(false);
    const s = S.current;
    s.vel = d.v;
    const proj = s.pos + Math.max(-2.2, Math.min(2.2, d.v * 0.2));
    go(proj, true);
  };
  const onClickCapture = (e: RMouseEvent) => {
    if (drag.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      drag.current.moved = false;
    }
  };

  const join = (abs: number, e?: RMouseEvent) => {
    e?.stopPropagation();
    touch();
    const idx = mod(abs);
    const ch = CHANNELS[idx]!;
    if (abs !== S.current.target) {
      go(abs, true);
      return;
    }
    if (ch.kind === "talk") {
      setJoined((j) => j.map((v, k) => (k === idx ? !v : v)));
      blip({ f: joined[idx] ? 700 : 880, to: joined[idx] ? 520 : 1320, d: 0.05, g: 0.034 });
      if (!joined[idx]) onJoinRef.current?.(ch.title.join(" "));
      return;
    }
    if (joining) return;
    setJoining({ i: abs, s: "busy" });
    blip({ f: 620, to: 760, d: 0.03, g: 0.02 });
    timers.current.push(
      window.setTimeout(() => {
        setJoining({ i: abs, s: "done" });
        blipRef.current({ f: 880, to: 1320, d: 0.05, g: 0.034 });
        blipRef.current({ f: 1320, to: 1760, d: 0.04, g: 0.022, at: 0.06 });
        onJoinRef.current?.(ch.live.join(" "));
      }, 780),
      // demo nicety: the "You're in" state resets so the next visitor can try it
      window.setTimeout(() => setJoining(null), 3000),
    );
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const s = S.current;
    touch();
    if (e.key === "ArrowRight") go(s.target + 1, true);
    else if (e.key === "ArrowLeft") go(s.target - 1, true);
    else if (e.key === "Home") go(s.target - mod(s.target), true);
    else if (e.key === "End") go(s.target - mod(s.target) + N - 1, true);
    else if (e.key === "Enter" || e.key === " ") join(s.target);
    else return;
    e.preventDefault();
  };

  const liveIdx = mod(live);
  const liveCh = CHANNELS[liveIdx]!;
  const slots: number[] = [];
  for (let i = live - SPAN; i <= live + SPAN; i++) slots.push(i);
  const faces = [imgs.blue, imgs.orange, imgs.green];
  const faceCrop = ["56% 26%", "50% 60%", "50% 34%"];

  return (
    <div
      ref={root}
      className="ond-root"
      style={{ "--ond-ground": ground, "--ond-glow": liveCh.tone } as CSSProperties}
      onPointerMove={touch}
      onPointerDown={touch}
    >
      <style>{css}</style>

      {/* the board: labels, ticks, faint arcs, three paragraphs */}
      <div className="ond-board" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path d="M-40 640 C 220 560, 420 760, 760 905" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M60 -20 C 160 110, 120 260, -30 330" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M1180 905 C 1250 820, 1390 800, 1470 830" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="ond-lab ond-l1">
          |<b />A social club for live music
        </span>
        <span className="ond-lab ond-l2">
          Sets, lessons, local gigs<b />|
        </span>
        <span className="ond-lab ond-l3">Season 03</span>
        <i className="ond-tick ond-tk1" />
        <i className="ond-tick ond-tk2" />
        <i className="ond-tick ond-tk3" />
        <i className="ond-tick ond-tk4" />
        <p className="ond-foot ond-f1">
          Somewhere in your city someone is playing right now. Ondo puts the sets, the lessons and the small rooms in one place, so you hear them while they happen.
        </p>
        <p className="ond-foot ond-f2">filmed the way it sounds in the room</p>
        <p className="ond-foot ond-f3">Ask the DJ, join the forum, buy the ticket. Artists keep 80% of every membership that follows them.</p>
      </div>

      <div className="ond-win">
        <div className="ond-grid" aria-hidden="true" />
        <div className="ond-glow" aria-hidden="true" />

        <nav className="ond-nav" aria-label={brand}>
          <a className="ond-mark" href="#" aria-label={`${brand} home`} onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 22 22" aria-hidden="true">
              <circle cx="11" cy="11" r="2.6" fill="#fff" />
              <path d="M6.2 6.2a6.8 6.8 0 0 0 0 9.6M15.8 6.2a6.8 6.8 0 0 1 0 9.6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M3 3a11.3 11.3 0 0 0 0 16M19 3a11.3 11.3 0 0 1 0 16" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".5" />
            </svg>
          </a>
          <div className="ond-links">
            <a href="#" onClick={(e) => e.preventDefault()}>Social Club</a>
            <a href="#" className="ond-on" aria-current="page" onClick={(e) => e.preventDefault()}>
              Live now <Chev />
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>Lessons</a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Pricing <Chev />
            </a>
          </div>
          <div className="ond-right">
            <a className="ond-cta" href="#" onClick={(e) => e.preventDefault()}>
              {cta}
            </a>
            <svg className="ond-ico" viewBox="0 0 18 18" aria-hidden="true">
              <rect x="1.5" y="4.5" width="10.5" height="9" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M12 8l4-2.4v6.8L12 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <svg className="ond-ico" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="9" cy="3.8" r="1.3" fill="currentColor" />
              <circle cx="9" cy="9" r="1.3" fill="currentColor" />
              <circle cx="9" cy="14.2" r="1.3" fill="currentColor" />
            </svg>
            <img className="ond-ava" src={imgs.blue} alt="Your profile" draggable={false} />
          </div>
        </nav>

        <div className="ond-head">
          <h1 className="ond-h1">
            <span className="ond-rec" aria-hidden="true" />
            Live Channels ({N})
          </h1>
          <p className="ond-date">Saturday, 14 June</p>
        </div>
        <div className="ond-tools">
          <span className="ond-pill">
            <img className="ond-thumb" src={imgs.orange} alt="" draggable={false} />
            Live channels <Chev />
          </span>
          <button className="ond-round" type="button" aria-label="Search channels" onClick={touch}>
            <svg viewBox="0 0 13 13" aria-hidden="true">
              <circle cx="5.6" cy="5.6" r="4" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <path d="M8.6 8.6l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          className={`ond-rail${dragging ? " ond-drag" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Live channels. Left and right arrows change channel, Enter joins."
          tabIndex={0}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClickCapture={onClickCapture}
          onKeyDown={onKey}
        >
          <div ref={track} className="ond-track" style={{ "--ond-p": START } as CSSProperties}>
            <div ref={meas} className="ond-meas" aria-hidden="true" />
            {slots.map((i) => {
              const idx = mod(i);
              const ch = CHANNELS[idx]!;
              const isLive = i === live;
              const count = ch.followers + extra[idx]! + (joined[idx] ? 1 : 0);
              const js = joining && joining.i === i ? joining.s : null;
              const cls = `ond-card${ch.kind === "talk" ? " ond-talk" : ""}${isLive ? " ond-live" : ""}`;
              return (
                <div
                  key={i}
                  className={cls}
                  style={{ "--i": i, "--ond-tone": ch.tone } as CSSProperties}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${ch.live.join(" ")}${isLive ? ", live" : ""}`}
                  aria-hidden={Math.abs(i - live) > 1 ? true : undefined}
                  onClick={() => {
                    touch();
                    if (!isLive) go(i, true);
                  }}
                >
                  <div className="ond-lift">
                    <div className="ond-face">
                      {ch.kind === "photo" ? (
                        <>
                          <img className="ond-ph" src={imgs[ch.img!]} alt="" draggable={false} style={{ objectPosition: ch.crop }} />
                          <div className="ond-shade" />
                          <div className="ond-top">
                            <span className="ond-swap">
                              <span className="ond-tile ond-is-rest">
                                <svg viewBox="0 0 15 15" aria-hidden="true">
                                  <rect x="1.5" y="3.5" width="12" height="9" rx="2.2" fill="none" stroke="#fff" strokeWidth="1.3" />
                                  <circle cx="7.5" cy="8" r="2.2" fill="none" stroke="#fff" strokeWidth="1.3" />
                                  <path d="M5 3.5l1-1.6h3l1 1.6" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
                                </svg>
                              </span>
                              <span className="ond-glass ond-livetag ond-is-live">
                                <span className="ond-ldot" />
                                LIVE
                              </span>
                            </span>
                            <span className="ond-swap">
                              <span className="ond-glass ond-is-rest">{compact(count)} Followers</span>
                              <span className="ond-glass ond-is-live">{full(count)} Followers</span>
                            </span>
                          </div>
                          <div className="ond-over">
                            <span className="ond-tag">{ch.tag}</span>
                            <p className="ond-ttl">
                              {ch.title[0]}
                              <br />
                              {ch.title[1]}
                            </p>
                            <div className="ond-row">
                              <span className="ond-place">
                                <i className="ond-ring" />
                                {ch.place}
                              </span>
                              <button className="ond-join" type="button" tabIndex={-1} onClick={(e) => join(i, e)}>
                                Join <Arrow />
                              </button>
                            </div>
                          </div>
                          <span className="ond-vert" aria-hidden="true">
                            Ondo pass · No. {String(1400 + idx * 37).padStart(4, "0")}
                          </span>
                          <button
                            className="ond-join ond-ljoin"
                            type="button"
                            tabIndex={-1}
                            data-s={js ?? "idle"}
                            aria-live="polite"
                            onClick={(e) => join(i, e)}
                          >
                            {js === "busy" ? (
                              <>
                                <span className="ond-spin" aria-hidden="true" />
                                Joining…
                              </>
                            ) : js === "done" ? (
                              <>You&rsquo;re in ✓</>
                            ) : (
                              <>
                                Join live <Arrow />
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="ond-top" style={{ left: 20, right: 20, top: 18 }}>
                            <span className="ond-swap">
                              <svg className="ond-is-rest" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                                <circle cx="9" cy="9" r="7.4" fill="none" stroke="#fff" strokeWidth="1.4" />
                                <path d="M9 1.6a7.4 7.4 0 0 1 0 14.8z" fill="#fff" />
                              </svg>
                              <span className="ond-glass ond-livetag ond-is-live">
                                <span className="ond-ldot" />
                                LIVE
                              </span>
                            </span>
                            <span className="ond-ftag">{ch.tag}</span>
                          </div>
                          <div className="ond-tbody">
                            <div className="ond-stack" aria-hidden="true">
                              {[0, 1, 2].map((k) => {
                                const f = (k + idx) % 3;
                                return <img key={k} src={faces[f]} alt="" draggable={false} style={{ objectPosition: faceCrop[f] }} />;
                              })}
                            </div>
                            <span className="ond-place">
                              <i className="ond-ring" />
                              {ch.place}
                            </span>
                            <p className="ond-ttalk">
                              {ch.title[0]}
                              <br />
                              {ch.title[1]}
                            </p>
                            <div className="ond-meta">
                              <span className="ond-fol">{isLive ? full(count) : compact(count)} Followers</span>
                              <button
                                className="ond-join"
                                type="button"
                                tabIndex={-1}
                                data-s={joined[idx] ? "done" : "idle"}
                                aria-pressed={joined[idx]}
                                onClick={(e) => join(i, e)}
                              >
                                {joined[idx] ? (
                                  <>Joined ✓</>
                                ) : (
                                  <>
                                    Join <Arrow />
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    {ch.kind === "photo" && (
                      <div className="ond-cap" aria-hidden={!isLive}>
                        <span>{ch.live[0]}</span>
                        <span>{ch.live[1]}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ond-dots" aria-hidden="true">
          {CHANNELS.map((_, k) => (
            <i key={k} className={k === liveIdx ? "ond-dot-on" : undefined} />
          ))}
        </div>
        <p className="ond-sr" aria-live="polite">
          Now live: {liveCh.live.join(" ")}
        </p>
      </div>
    </div>
  );
}
