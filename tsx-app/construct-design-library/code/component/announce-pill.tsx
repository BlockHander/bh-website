"use client";
// Construct Design · announce-pill. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=announce-pill

/**
 * ANNOUNCE PILL
 *
 * The small badge that sits above a hero headline and says what is new. A
 * thin pill on a dark ground whose 1px border is a gradient, and along that
 * border a short light (violet into teal into amber) keeps travelling round,
 * with a faint glow following it outside. Inside: the news, a dot, and
 * "Learn more" with an arrow.
 *
 * Point at it and the light speeds up and brightens, the pill lifts a pixel
 * and the arrow steps forward. Press it and it gives a little (scale .97)
 * while a ring of light runs out from its edge, with a soft click. Left
 * alone, it shows its hover state now and then, silently.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AnnouncePill text="Try your Portrait Card now" action="Learn more" href="/cards" />
 *
 * Props
 *   text      the news                                       "Try your Portrait Card now"
 *   action    the link words after the dot                   "Learn more"
 *   href      where it goes (a link); without it, a button   "#"
 *   palette   the travelling light: "aurora" (violet, teal,
 *             amber), "lagoon" or "sun"                      "aurora"
 *   colors    your own three colours (overrides palette)
 *   speed     seconds for one lap of the light               5.5
 *   onPress   called when it is pressed
 *   sound     a soft click on press                          true
 *   autoplay  shows its hover state now and then, silently;
 *             set false in your app                          true
 *
 * Keyboard: it is a real link (or button): Tab to it, Enter presses it. The
 * focus ring follows the pill's shape.
 * Reduced motion: the light holds still at the top left, no lift, no ring.
 * Sound: silent until the visitor interacts, when `sound` is false, and under
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

type Props = {
  text?: string;
  action?: string;
  href?: string;
  palette?: "aurora" | "lagoon" | "sun";
  colors?: string[];
  speed?: number;
  onPress?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

const PALETTES: Record<string, string[]> = {
  aurora: ["#9d7bff", "#3fd9c8", "#f5b544"],
  lagoon: ["#3fd9c8", "#5c96ff", "#9d7bff"],
  sun: ["#f5b544", "#ff9a3d", "#9d7bff"],
};

function useClick(on: boolean) {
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
      ([[1250, 1900, 0.04, 0.035, 0], [2600, 2200, 0.015, 0.015, 0.01]] as const).forEach(([f, to, d, g, at]) => {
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
      /* no sound is fine */
    }
  }, [on]);
}

export default function AnnouncePill({
  text = "Try your Portrait Card now",
  action = "Learn more",
  href = "#",
  palette = "aurora",
  colors,
  speed = 5.5,
  onPress,
  sound = true,
  autoplay = true,
}: Props) {
  const el = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [demo, setDemo] = useState(false);
  const [ring, setRing] = useState(0);
  const touched = useRef(-1e9);
  const click = useClick(sound);

  /* self-play: the hover state, now and then, while nobody is on it */
  useEffect(() => {
    const node = el.current;
    if (!autoplay || !node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, t1 = 0, t2 = 0;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(node);
    const step = () => {
      if (seen && !document.hidden && !reduced.matches && performance.now() - touched.current > 6000) {
        setDemo(true);
        t2 = window.setTimeout(() => setDemo(false), 1500);
      }
      t1 = window.setTimeout(step, 4200);
    };
    t1 = window.setTimeout(step, 2200);
    return () => { io.disconnect(); clearTimeout(t1); clearTimeout(t2); };
  }, [autoplay]);

  /* a new light is shown at once: the pill brightens and a ring runs out in it
     (no click, no onPress: nobody pressed) */
  const shownPal = useRef(colors ? colors.join() : palette);
  const pk = colors ? colors.join() : palette;
  useEffect(() => {
    if (shownPal.current === pk) return;
    shownPal.current = pk;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDemo(true);
    setRing((n) => n + 1);
    const t = window.setTimeout(() => setDemo(false), 1500);
    return () => clearTimeout(t);
  }, [pk]);

  const press = (e: MouseEvent) => {
    if (href === "#") e.preventDefault();
    touched.current = performance.now();
    setDemo(false);
    click();
    setRing((n) => n + 1);
    onPress?.();
  };
  const touch = () => { touched.current = performance.now(); setDemo(false); };

  const pal = colors && colors.length >= 3 ? colors : PALETTES[palette] ?? PALETTES.aurora;
  const [c1, c2, c3] = pal;
  const style = { "--c1": c1, "--c2": c2, "--c3": c3, "--lap": `${Math.max(1.5, speed)}s` } as CSSProperties;
  const inner = (
    <>
      <style>{css}</style>
      <span className="anp-text">{text}</span>
      <span className="anp-sep" aria-hidden />
      <span className="anp-act">
        {action}
        <svg viewBox="0 0 12 12" aria-hidden><path d="M2 6h8M6.8 2.8 10 6l-3.2 3.2" /></svg>
      </span>
      {ring > 0 && <i key={ring} className="anp-ring" aria-hidden />}
    </>
  );
  const common = {
    className: "anp-pill",
    "data-demo": demo ? "1" : "0",
    style,
    onClick: press,
    onPointerEnter: touch,
    onFocus: touch,
  };
  return href
    ? <a ref={el} href={href} {...common}>{inner}</a>
    : <button ref={el} type="button" {...common}>{inner}</button>;
}

const css = `
@property --anp-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.anp-pill { --k: 0; position: relative; display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 15px 0 16px; border: 0; border-radius: 999px;
  background: #0f0f16; color: #e6e6ec; font-family: inherit; font-size: 13.5px; font-weight: 450; letter-spacing: -.005em; line-height: 1; text-decoration: none; white-space: nowrap;
  cursor: pointer; isolation: isolate; -webkit-tap-highlight-color: transparent; transition: transform .3s cubic-bezier(.3,1.4,.5,1), background .3s; }
.anp-pill::before, .anp-pill::after { content: ""; position: absolute; border-radius: inherit; pointer-events: none; animation: anp-spin var(--lap) linear infinite; }
/* the border: a dim ring with one light travelling round it */
.anp-pill::before { inset: 0; padding: 1px; z-index: -1;
  background: conic-gradient(from var(--anp-a), color-mix(in srgb, var(--c1) 30%, transparent), var(--c1) 9%, var(--c2) 17%, var(--c3) 24%,
    color-mix(in srgb, var(--c3) 12%, transparent) 33%, color-mix(in srgb, var(--c1) 20%, transparent) 60%, color-mix(in srgb, var(--c1) 30%, transparent));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
/* its glow, outside */
.anp-pill::after { inset: -7px; z-index: -2; opacity: .32; filter: blur(10px); transition: opacity .3s;
  background: conic-gradient(from var(--anp-a), transparent, color-mix(in srgb, var(--c1) 55%, transparent) 9%, color-mix(in srgb, var(--c2) 40%, transparent) 17%, transparent 30%); }
@keyframes anp-spin { to { --anp-a: 360deg; } }
.anp-pill:hover, .anp-pill[data-demo="1"] { transform: translateY(-1px); background: #13131c; }
.anp-pill:hover::before, .anp-pill:hover::after, .anp-pill[data-demo="1"]::before, .anp-pill[data-demo="1"]::after { animation-duration: calc(var(--lap) * .4); }
.anp-pill:hover::after, .anp-pill[data-demo="1"]::after { opacity: .7; }
.anp-pill:active { transform: scale(.97); }
.anp-pill:focus-visible { outline: 2px solid var(--c1); outline-offset: 3px; }
.anp-text { color: #e6e6ec; }
.anp-sep { width: 3px; height: 3px; border-radius: 50%; background: #6c6c78; flex: none; }
.anp-act { display: inline-flex; align-items: center; gap: 5px; font-weight: 500;
  background: linear-gradient(90deg, var(--c1), color-mix(in srgb, var(--c1) 55%, var(--c2))); -webkit-background-clip: text; background-clip: text; color: transparent; }
.anp-act svg { width: 12px; height: 12px; fill: none; stroke: color-mix(in srgb, var(--c1) 55%, var(--c2)); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;
  transition: transform .3s cubic-bezier(.3,1.5,.5,1); }
.anp-pill:hover .anp-act svg, .anp-pill[data-demo="1"] .anp-act svg { transform: translateX(3px); }
/* the press: a ring of light runs out from the edge */
.anp-ring { position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; z-index: -1;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--c2) 80%, transparent), 0 0 14px color-mix(in srgb, var(--c1) 60%, transparent);
  animation: anp-ring .6s cubic-bezier(.2,.8,.3,1) forwards; }
@keyframes anp-ring { from { transform: scale(1); opacity: 1; } to { transform: scale(1.18, 1.6); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .anp-pill::before, .anp-pill::after { animation: none; }
  .anp-pill:hover, .anp-pill[data-demo="1"] { transform: none; }
  .anp-ring { display: none; }
  .anp-act svg { transition: none; }
}
`;
