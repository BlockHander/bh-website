"use client";
// Construct Design · glow-blocks. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glow-blocks

/**
 * GLOW BLOCKS
 *
 * Three figures as three glowing blocks. Each block is a rounded square of
 * light with a dark hollow in it and a dashed doorway at its foot; they stand
 * on one line, each larger than the last, and grow up from it while their
 * figures count. A thin rule drops from each figure down the block's side.
 * Left alone it plays again every few seconds (the blocks sink low and dim,
 * then rise; they never leave the tile); a click (or Enter) plays it now and
 * the next replay waits its full turn. Off screen it does not replay.
 *
 *   <GlowBlocks />
 *   <GlowBlocks items={[{ value: 12, label: "fewer\nreturns" }, { value: 28, label: "more\nrepeat buyers" }, { value: 41, label: "faster\ncheckout" }]} accent="#3d7bff" />
 *
 * Props
 *   items    three figures, smallest first: { value, label }. A "\n" in the label breaks the line
 *   unit     what follows each figure                            "%"
 *   accent   the colour of the light                             "#ff7a1a"
 *   every    ms between replays; 0 plays once (remove the replay) 5200
 *   sound    a tiny tick when a block lands                      true
 *
 * Keyboard: the whole thing is one button; Enter or Space replays it.
 * Reduced motion: the finished blocks, no growth, no count.
 * The tick is silent before a first gesture and under html[data-cd-mute="1"].
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Item = { value: number; label: string };
type Props = { items?: Item[]; unit?: string; accent?: string; every?: number; sound?: boolean };

const SIZES = [84, 106, 130];

export default function GlowBlocks({
  items = [
    { value: 19, label: "less paid\nin fees" },
    { value: 34, label: "of volume\non a schedule" },
    { value: 47, label: "faster\nto settle" },
  ],
  unit = "%",
  accent = "#ff7a1a",
  every = 5200,
  sound = true,
}: Props) {
  const [k, setK] = useState(1); // 0 → 1: how far the figures have counted
  const [up, setUp] = useState(true); // the blocks are standing
  const run = useRef(0);
  const root = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const seen = useRef(true);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ sound });
  live.current.sound = sound;

  const tick = (hz: number) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (nav.userActivation && !nav.userActivation.hasBeenActive) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current || (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.55, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.06);
    } catch { /* no sound is fine */ }
  };

  // the idle replay: started again after a play by hand, so the two never cut each other
  const arm = () => {
    window.clearInterval(timer.current);
    if (every) timer.current = window.setInterval(() => { if (seen.current && !document.hidden) play(false); }, every);
  };
  const play = (loud: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (loud) arm();
    const id = ++run.current;
    setUp(false); setK(0);
    window.setTimeout(() => {
      if (id !== run.current) return;
      setUp(true);
      const t0 = performance.now();
      const step = (now: number) => {
        if (id !== run.current) return;
        const x = Math.min(1, Math.max(0, (now - t0) / 1500));
        setK(1 - Math.pow(1 - x, 3));
        if (x < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      if (loud) [0, 1, 2].forEach((i) => window.setTimeout(() => id === run.current && tick(700 + i * 180), 420 + i * 160));
    }, 380);
  };

  useEffect(() => {
    const el = root.current;
    const io = el && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; }) : null;
    if (el) io?.observe(el);
    const first = every ? window.setTimeout(() => { if (seen.current) play(false); }, 500) : 0;
    arm();
    return () => { io?.disconnect(); window.clearTimeout(first); window.clearInterval(timer.current); run.current++; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [every]);

  return (
    <button ref={root} type="button" className="gwb-root" data-up={up ? "1" : undefined} style={{ "--gwb-a": accent } as CSSProperties} onClick={() => play(true)} aria-label={`${items.map((it) => `${it.value}${unit} ${it.label.replace(/\n/g, " ")}`).join(", ")}. Play again`}>
      <style>{css}</style>
      {items.slice(0, 3).map((it, i) => (
        <span className="gwb-col" key={i} style={{ width: SIZES[i], "--i": i } as CSSProperties}>
          <span className="gwb-fig">
            <b>{Math.round(it.value * k)}{unit}</b>
            <span>{it.label.split("\n").map((l, j) => <i key={j}>{l}</i>)}</span>
          </span>
          <span className="gwb-block" style={{ height: SIZES[i] }}><i /></span>
        </span>
      ))}
    </button>
  );
}

const css = `
.gwb-root,.gwb-root *,.gwb-root *::before,.gwb-root *::after{box-sizing:border-box}
.gwb-root{display:flex;align-items:flex-end;gap:18px;margin:0;padding:6px;border:0;background:none;color:#fff;font:inherit;line-height:1.3;letter-spacing:inherit;cursor:pointer;border-radius:18px;text-align:left;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.gwb-root:focus-visible{outline:2px solid #fff;outline-offset:4px}
.gwb-col{display:flex;flex-direction:column;align-items:flex-end}
.gwb-fig{display:flex;flex-direction:column;align-items:flex-end;padding:0 9px 10px 0;margin-right:-1px;border-right:1px solid rgba(255,255,255,.55);min-height:102px;opacity:.4;transform:translateY(6px);transition:opacity .3s,transform .3s}
.gwb-fig b{font-weight:300;font-size:38px;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.gwb-fig span{display:flex;flex-direction:column;align-self:flex-start;margin:7px 0 0 6px;font-size:11px;line-height:1.3;white-space:nowrap;color:rgba(255,255,255,.86)}
.gwb-fig i{font-style:normal}
.gwb-fig b{display:block}
.gwb-block{position:relative;display:block;width:100%;margin-top:-22px;border-radius:32%;transform-origin:50% 100%;transform:scale(.58);opacity:.42;transition:transform .34s cubic-bezier(.4,0,.6,1),opacity .3s;
  background:radial-gradient(58% 54% at 50% 62%,#050200 0,#1c0c02 22%,color-mix(in srgb,var(--gwb-a) 46%,#000) 52%,var(--gwb-a) 88%,color-mix(in srgb,var(--gwb-a) 86%,#fff) 100%);
  box-shadow:0 0 44px -8px color-mix(in srgb,var(--gwb-a) 55%,transparent),inset 0 0 12px color-mix(in srgb,var(--gwb-a) 80%,#fff)}
.gwb-block i{position:absolute;left:25%;right:25%;bottom:0;height:49%;border:1.5px dashed rgba(255,255,255,.92);border-bottom:0;border-radius:32% 32% 0 0 / 38% 38% 0 0}
.gwb-block::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(40% 30% at 50% 4%,rgba(255,255,255,.22),rgba(255,255,255,0));animation:gwb-breathe 3.2s ease-in-out infinite;animation-delay:calc(var(--i)*-.9s)}
.gwb-root[data-up] .gwb-block{transform:none;opacity:1;transition:transform 1.25s cubic-bezier(.2,.9,.22,1.06),opacity .5s;transition-delay:calc(var(--i)*.16s)}
.gwb-root[data-up] .gwb-fig{opacity:1;transform:none;transition:opacity .7s,transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*.16s + .12s)}
.gwb-root:active .gwb-block{transform:scale(.985)}
@keyframes gwb-breathe{0%,100%{opacity:.35}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.gwb-root *,.gwb-root *::after{animation:none !important;transition:none !important}}
`;
