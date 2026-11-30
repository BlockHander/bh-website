"use client";
// Construct Design · event-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=event-card

/**
 * EVENT CARD
 *
 * One event as one photograph. The picture fills a big rounded card and fades
 * into its own colour, so the title sits on colour and not on a black gradient.
 * A glass chip says when, three faces say who, and a white pill adds it to your
 * calendar: pressed, the pill squeezes into a tick and opens again as a glass
 * pill that says "Added", while the chip's clock spins and its words roll from
 * the hour to how long is left. Press again to undo.
 *
 *   <EventCard />
 *   <EventCard title="Sunday slow run" time="Sun, 9:00" left="In 3 days" tint="#2f3a44" onChange={(added) => save(added)} />
 *
 * Props
 *   title      the event                                        "Long table supper"
 *   text       two lines about it                               "One pot, twelve seats, …"
 *   time       the chip, before                                 "Today, 18:30"
 *   left       the chip, once added                             "In 8 h 49 min"
 *   action     the pill                                         "Add to calendar"
 *   done       the pill, once added                             "Added · Thu 18:30"
 *   going      how many are going (you make one more)           11
 *   tint       the colour the photograph fades into             "#3a4231"
 *   photo      the photograph (its subject in the top third)    "/design/components/event-card/table.webp"
 *   faces      three faces                                      ["/design/components/event-card/face-1.webp", …]
 *   autoplay   show itself when left alone                      true
 *   sound      two notes when added, one when undone            true
 *   onChange   (added: boolean) => void
 *
 * The photograph and faces live in /design/components/event-card/: swap them
 * for your own (any photograph whose subject sits in the top third works).
 * Keyboard: Tab to the pill and the "more" key, Enter or Space to press.
 * Reduced motion: the state changes without the squeeze and nothing plays itself.
 * DEMO: left alone, the card adds and undoes itself every few seconds, in
 * silence; it stops for six seconds after a real press. Pass autoplay={false}
 * in a real product.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  title?: string;
  text?: string;
  time?: string;
  left?: string;
  action?: string;
  done?: string;
  going?: number;
  tint?: string;
  photo?: string;
  faces?: string[];
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (added: boolean) => void;
};

export default function EventCard({
  title = "Long table supper",
  text = "One pot, twelve seats, bring your own bowl. Ines hosts above the Leith bakery.",
  time = "Today, 18:30",
  left = "In 8 h 49 min",
  action = "Add to calendar",
  done = "Added · Thu 18:30",
  going = 11,
  tint = "#3a4231",
  photo = "/design/components/event-card/table.webp",
  faces = ["/design/components/event-card/face-1.webp", "/design/components/event-card/face-2.webp", "/design/components/event-card/face-3.webp"],
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const [state, setState] = useState(0); // 0 untouched · 1 added · 2 undone
  const lastTouch = useRef(-1e9);
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);

  // Tiny synthesized notes. Only ever called from a real press; silent when the page is muted.
  const note = useCallback(
    (tones: [number, number][]) => {
      if (!sound || document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const [f, at] of tones) {
        const t0 = ac.currentTime + at;
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.04, t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
        g.connect(ac.destination);
        const o = ac.createOscillator();
        o.frequency.setValueAtTime(f, t0);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + 0.06);
      }
    },
    [sound]
  );

  const press = () => {
    const on = state !== 1;
    setState(on ? 1 : 2);
    note(on ? [[740, 0], [1110, 0.07]] : [[440, 0]]);
    onChange?.(on);
  };

  // DEMO: left alone and on screen, it adds itself, waits, and undoes it.
  // Switched while shown: off puts the card back as it was (unless a person
  // pressed it); on adds itself within a moment.
  const shownAuto = useRef(autoplay);
  useEffect(() => {
    const switched = shownAuto.current !== autoplay;
    shownAuto.current = autoplay;
    if (switched && !autoplay && performance.now() - lastTouch.current >= 6000) setState(0);
    if (!autoplay) return;
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false, n = switched ? 4 : 0;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const id = setInterval(() => {
      if (!seen || performance.now() - lastTouch.current < 6000) {
        n = 0;
        return;
      }
      n++;
      if (n === 5) setState(1); // 2.5 s in
      if (n === 11) setState((s) => (s === 1 ? 2 : s)); // 3 s later
      if (n >= 15) n = 0;
    }, 500);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [autoplay]);

  // The photograph leans a few pixels toward the pointer.
  const lean = (e: RPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ec-x", (((e.clientX - r.left) / r.width - 0.5) * -8).toFixed(2));
    e.currentTarget.style.setProperty("--ec-y", (((e.clientY - r.top) / r.height - 0.5) * -8).toFixed(2));
  };
  const added = state === 1;

  return (
    <article
      ref={root}
      className="ec"
      style={{ "--ec-tint": tint } as CSSProperties}
      onPointerDownCapture={() => (lastTouch.current = performance.now())}
      onKeyDownCapture={() => (lastTouch.current = performance.now())}
      onPointerMove={lean}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--ec-x", "0");
        e.currentTarget.style.setProperty("--ec-y", "0");
      }}
    >
      <style>{css}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ec-img" src={photo} alt="" draggable={false} />
      <span className="ec-melt" aria-hidden />
      <span className="ec-fade" aria-hidden />
      <span className="ec-grain" aria-hidden />

      <span className="ec-chip" data-on={added}>
        <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden>
          <circle cx="9" cy="9" r="8" fill="currentColor" />
          <path className="ec-hand" d="M9 4.6V9" />
          <path className="ec-hand ec-hand-h" d="M9 9l2.9 1.8" />
        </svg>
        <span className="ec-roll" aria-live="polite">
          <span aria-hidden={added}>{time}</span>
          <span aria-hidden={!added}>{left}</span>
        </span>
      </span>
      <button type="button" className="ec-more" aria-label={`More about ${title}`}>
        <i /><i /><i />
      </button>

      <div className="ec-body">
        <div className="ec-going">
          <span className="ec-faces">
            {faces.slice(0, 3).map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={f} alt="" draggable={false} />
            ))}
          </span>
          <span className="ec-count">{added ? `${going + 1} going, with you` : `${going} going`}</span>
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <button type="button" className="ec-pill" data-state={state} aria-pressed={added} onClick={press}>
          <span className="ec-pill-in">
            <span className="ec-pill-a">{action}</span>
            <span className="ec-pill-b">
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden>
                <path d="M3.6 9.4l3.5 3.5 7.3-7.6" />
              </svg>
              {done}
            </span>
            <svg className="ec-pill-tick" viewBox="0 0 24 24" width="24" height="24" aria-hidden>
              <path d="M5 12.6l4.6 4.6L19 7.4" />
            </svg>
          </span>
        </button>
      </div>
    </article>
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const css = `
.ec {
  --ec-tint: #3a4231; --ec-soft: rgba(255,255,255,.76); --ec-x: 0; --ec-y: 0;
  --ec-spring: cubic-bezier(.3,1.4,.5,1); --ec-out: cubic-bezier(.2,.9,.3,1);
  position: relative; display: block; width: 368px; height: 300px; border-radius: 40px; overflow: hidden; isolation: isolate;
  background: var(--ec-tint); color: #fff; font-family: inherit; text-align: left;
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.1); transform: translateZ(0);
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.ec) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ec) h3, :where(.ec) p { margin: 0; }
.ec button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

.ec-img { position: absolute; left: -8px; top: -8px; width: calc(100% + 16px); height: calc(100% + 60px); max-width: none; object-fit: cover; object-position: 50% 0; transform: translate3d(calc(var(--ec-x) * 1px), calc(var(--ec-y) * 1px), 0); transition: transform .5s var(--ec-out); pointer-events: none; }
/* the photograph melts (a masked blur) and then fades into the card's own colour */
.ec-melt { position: absolute; inset: 0; -webkit-backdrop-filter: blur(18px) saturate(1.2); backdrop-filter: blur(18px) saturate(1.2); -webkit-mask-image: linear-gradient(180deg, transparent 28%, #000 54%); mask-image: linear-gradient(180deg, transparent 28%, #000 54%); }
.ec-fade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 24%, color-mix(in srgb, var(--ec-tint) 62%, transparent) 46%, color-mix(in srgb, var(--ec-tint) 94%, transparent) 72%, var(--ec-tint) 100%); }
.ec-grain { position: absolute; inset: 0; background: ${GRAIN}; mix-blend-mode: overlay; opacity: .34; pointer-events: none; }

.ec-chip { position: absolute; left: 16px; top: 16px; z-index: 2; height: 32px; padding: 0 13px 0 7px; border-radius: 16px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 500; letter-spacing: -.005em; white-space: nowrap; background: rgba(255,255,255,.2); -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); }
.ec-chip svg { display: block; flex: none; }
.ec-hand { fill: none; stroke: rgba(30,34,28,.92); stroke-width: 1.7; stroke-linecap: round; transform-origin: 9px 9px; transition: transform .9s var(--ec-out); }
.ec-chip[data-on="true"] .ec-hand { transform: rotate(360deg); }
.ec-chip[data-on="true"] .ec-hand-h { transform: rotate(30deg); }
.ec-roll { display: grid; overflow: hidden; height: 20px; line-height: 20px; }
.ec-roll > span { grid-area: 1 / 1; transition: transform .46s var(--ec-out), opacity .3s; }
.ec-roll > span:last-child { transform: translateY(105%); opacity: 0; }
.ec-chip[data-on="true"] .ec-roll > span:first-child { transform: translateY(-105%); opacity: 0; }
.ec-chip[data-on="true"] .ec-roll > span:last-child { transform: none; opacity: 1; }

.ec-more { position: absolute; right: 16px; top: 16px; z-index: 2; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; gap: 3px; background: rgba(255,255,255,.2); -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); transition: transform .3s var(--ec-spring); }
.ec-more::after { content: ""; position: absolute; inset: -6px; }
.ec-more i { width: 3.4px; height: 3.4px; border-radius: 50%; background: #fff; }
.ec-more:active { transform: scale(.9); }
.ec-more:active i { animation: ec-hop .36s var(--ec-out); }
.ec-more:active i:nth-child(2) { animation-delay: .05s; }
.ec-more:active i:nth-child(3) { animation-delay: .1s; }
@keyframes ec-hop { 40% { transform: translateY(-3px); } }

.ec-body { position: absolute; left: 17px; right: 17px; bottom: 16px; z-index: 2; }
.ec-going { display: flex; align-items: center; gap: 9px; margin-bottom: 7px; }
.ec-faces { display: flex; }
.ec-faces img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; margin-left: -8px; box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--ec-tint) 80%, #000); }
.ec-faces img:first-child { margin-left: 0; }
.ec-count { font-size: 13px; font-weight: 500; color: var(--ec-soft); }
.ec-body h3 { font-size: 28px; line-height: 33px; font-weight: 600; letter-spacing: -.025em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ec-body p { margin-top: 4px; font-size: 16px; line-height: 21px; letter-spacing: -.005em; color: var(--ec-soft); text-wrap: pretty; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }

/* the pill */
.ec-pill { position: relative; display: block; width: 100%; height: 50px; margin-top: 14px; border-radius: 25px; transition: transform .3s var(--ec-spring); }
.ec-pill:active { transform: scale(.975); }
.ec-pill-in { position: absolute; inset: 0; border-radius: 25px; display: grid; place-items: center; overflow: hidden; background: #fff; color: #0c0d0c; font-size: 16px; font-weight: 500; letter-spacing: -.01em; clip-path: inset(0 0 round 25px); transition: background-color .14s linear .2s, color .14s linear .2s; }
/* the label that leaves is gone before the pill shuts; the one that arrives waits until it opens */
.ec-pill-a, .ec-pill-b { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; transition: transform .44s var(--ec-out) .34s, opacity .18s linear .4s; }
.ec-pill-b { transform: translateY(170%); opacity: 0; transition: transform .2s linear .12s, opacity .1s linear; }
.ec-pill-b svg, .ec-pill-tick { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ec-pill-b svg path { stroke-dasharray: 17; stroke-dashoffset: 17; transition: stroke-dashoffset .3s ease-out; }
.ec-pill-tick { grid-area: 1 / 1; opacity: 0; stroke-width: 2.4; }
.ec-pill[data-state="1"] .ec-pill-in { background: rgba(255,255,255,.2); color: #fff; -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); animation: ec-squeeze-a .78s both; }
.ec-pill[data-state="2"] .ec-pill-in { animation: ec-squeeze-b .6s both; }
.ec-pill[data-state="1"] .ec-pill-a { transform: translateY(-170%); opacity: 0; transition: transform .2s linear .12s, opacity .1s linear; }
.ec-pill[data-state="1"] .ec-pill-b { transform: none; opacity: 1; transition: transform .44s var(--ec-out) .34s, opacity .18s linear .4s; }
.ec-pill[data-state="1"] .ec-pill-b svg path { stroke-dashoffset: 0; transition-delay: .5s; }
.ec-pill[data-state="1"] .ec-pill-tick { animation: ec-tick .78s both; }
/* the squeeze is a clip, so nothing is laid out again and the corners stay round */
@keyframes ec-squeeze-a { 0% { clip-path: inset(0 0 round 25px); animation-timing-function: cubic-bezier(.5,0,.8,.4); } 30% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: linear; } 46% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: var(--ec-spring); } 100% { clip-path: inset(0 0 round 25px); } }
@keyframes ec-squeeze-b { 0% { clip-path: inset(0 0 round 25px); animation-timing-function: cubic-bezier(.5,0,.8,.4); } 36% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: var(--ec-spring); } 100% { clip-path: inset(0 0 round 25px); } }
@keyframes ec-tick { 0%, 20% { opacity: 0; transform: scale(.4) rotate(-20deg); } 34% { opacity: 1; transform: none; } 46% { opacity: 1; transform: none; } 58%, 100% { opacity: 0; transform: scale(.8); } }

@media (prefers-reduced-motion: reduce) { .ec, .ec * { animation: none !important; transition: none !important; } }
`;
