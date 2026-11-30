"use client";
// Construct Design · follow-stats. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=follow-stats

/**
 * FOLLOW STATS
 *
 * The top of a profile, on a black-and-white portrait that fades into the
 * dark: the name huge and tight, the handle, a row of stats split by
 * hairlines, and one wide gradient FOLLOW button. It loads finished; the
 * numbers roll up from zero when it scrolls back into view. Press Follow: the colour drains
 * out of the button to the right, the label flips to Following, a small +1
 * rises from the button to the follower count, and the count rolls up by
 * one. Press again to unfollow and it rolls back.
 *
 * Left alone it follows and unfollows by itself, slowly, and now and then
 * counts up again. It stops for six seconds whenever someone touches it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FollowStats name="Noa Lind" handle="@noalind" portrait="/noa.jpg" stats={[["Followers", 3218], ["Following", 287]]} onFollow={(on) => save(on)} />
 *
 * Props
 *   name      the name, set huge                       "Noa Lind"
 *   handle    under it                                 "@noalind"
 *   portrait  the picture behind the top half (shown in black and white)
 *                                                      "/design/components/follow-stats/portrait.webp"
 *   stats     [label, number][]; the first one is the follower count
 *                                                      Followers 3218, Following 287, Stills 46, Threads 12
 *   from, to  the two ends of the button's gradient    "#ff3b2f", "#ffc046"
 *   online    the green "online" dot at the top        true
 *   autoplay  follows by itself while nobody touches it   true
 *   onFollow  called with true / false
 *   sound     two rising notes on follow, one falling on unfollow   true
 *
 * Keyboard: Tab to the button, Enter or Space follows. Reduced motion: the
 * numbers change in place, the button swaps without the wipe, no +1 flies.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  name?: string;
  handle?: string;
  portrait?: string;
  stats?: [string, number][];
  from?: string;
  to?: string;
  online?: boolean;
  autoplay?: boolean;
  onFollow?: (on: boolean) => void;
  sound?: boolean;
};

const STATS: [string, number][] = [
  ["Followers", 3218],
  ["Following", 287],
  ["Stills", 46],
  ["Threads", 12],
];

/* ------------------------------------------------------------------ sound
   Tiny synthesized notes, made in the browser. Silent when `sound` is false,
   when the page sets <html data-cd-mute="1">, and until the visitor has
   touched the page. The AudioContext is created on the first sound. */
function useNotes(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: [number, number, number][]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const [f, to, at] of notes) {
          const t = a.currentTime + at;
          const g = a.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.035, t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
          g.connect(a.destination);
          const o = a.createOscillator();
          o.frequency.setValueAtTime(f, t);
          o.frequency.exponentialRampToValueAtTime(to, t + 0.05);
          o.connect(g);
          o.start(t);
          o.stop(t + 0.06);
        }
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

/* Every digit is a strip 0–9 behind a one-line window. While `on` is false
   every strip rests on 0; turning it on rolls each one to its digit. */
function Roll({ text, on, step }: { text: string; on: boolean; step: number }) {
  let k = 0;
  return (
    <span className="kfs-roll" aria-hidden>
      {text.split("").map((c, i) => {
        if (c < "0" || c > "9")
          return (
            <span key={i} className="kfs-cell">
              {c}
            </span>
          );
        const at = on ? +c : 0;
        const delay = k++ * step;
        return (
          <span key={i} className="kfs-cell kfs-num">
            <span className="kfs-size">{c}</span>
            <span className="kfs-strip" style={{ transform: `translateY(${-at * 10}%)`, transitionDelay: `${delay}ms` }}>
              {"0123456789".split("").map((g) => (
                <span key={g}>{g}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function FollowStats({
  name = "Noa Lind",
  handle = "@noalind",
  portrait = "/design/components/follow-stats/portrait.webp",
  stats = STATS,
  from = "#ff3b2f",
  to = "#ffc046",
  online = true,
  autoplay = true,
  onFollow,
  sound = true,
}: Props) {
  const rootEl = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLElement>(null);
  const notes = useNotes(sound);
  const [on, setOn] = useState(false);
  const [rolled, setRolled] = useState(true);
  const [fly, setFly] = useState(0);
  const [path, setPath] = useState({ fx: 0, fy: 0, tx: 0, ty: 0 });
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const el = rootEl.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      // count up again from zero whenever it comes back into view (it loads finished)
      if (!e.isIntersecting) setRolled(false);
      else timers.current.push(setTimeout(() => setRolled(true), 250));
    });
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const t = timers.current;
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      t.forEach(clearTimeout);
    };
  }, []);

  const onRef = useRef(false);
  const toggle = useCallback(
    (quiet = false) => {
      const next = !onRef.current;
      onRef.current = next;
      setOn(next);
      if (next && btn.current && first.current) {
        // the +1 travels from the middle of the button to the follower count
        const at = (el: HTMLElement) => {
          let x = 0;
          let y = 0;
          for (let e: HTMLElement | null = el; e && e !== box.current; e = e.offsetParent as HTMLElement | null) {
            x += e.offsetLeft;
            y += e.offsetTop;
          }
          return { x, y };
        };
        const b = btn.current;
        const f = first.current;
        const pb = at(b);
        const pf = at(f);
        setPath({
          // the +1 pops up just right of the follower count and drifts up, over nothing else
          fx: Math.round(pf.x + f.offsetWidth + 5),
          fy: Math.round(pf.y + f.offsetHeight / 2),
          tx: Math.round(pf.x + f.offsetWidth + 5),
          ty: Math.round(pf.y),
        });
        setFly((n) => n + 1);
      }
      if (!quiet) {
        notes(next ? [[660, 700, 0], [990, 1040, 0.07]] : [[560, 380, 0]]);
        onFollow?.(next);
      }
    },
    [notes, onFollow],
  );

  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let n = 0;
    const id = setInterval(() => {
      if (performance.now() - touched.current < 6000) return;
      const s = n++ % 6;
      if (s === 1 || s === 3) toggle(true);
      if (s === 5) {
        // count up again from zero
        setRolled(false);
        timers.current.push(setTimeout(() => setRolled(true), 420));
      }
    }, 2200);
    return () => clearInterval(id);
  }, [autoplay, live, calm, toggle]);

  const fmt = (n: number) => n.toLocaleString("en-US");

  return (
    <div
      ref={rootEl}
      className="kfs"
      data-live={live}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div ref={box} className="kfs-box" style={{ "--kfs-from": from, "--kfs-to": to } as CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="kfs-photo" src={portrait} alt="" draggable={false} />
        <span className="kfs-fade" aria-hidden />
        {online && (
          <span className="kfs-online">
            online <i aria-hidden />
          </span>
        )}
        <div className="kfs-body">
          <h3 className="kfs-name">{name}</h3>
          <p className="kfs-handle">{handle}</p>
          <dl className="kfs-stats">
            {stats.map(([label, value], i) => {
              const n = value + (i === 0 && on ? 1 : 0);
              return (
                <div key={label} className="kfs-stat">
                  <dt>{label}</dt>
                  <dd ref={i === 0 ? first : undefined} aria-label={fmt(n)}>
                    <Roll text={fmt(n)} on={rolled || calm} step={calm ? 0 : 60} />
                  </dd>
                </div>
              );
            })}
          </dl>
          <button ref={btn} type="button" className="kfs-btn" data-on={on} aria-pressed={on} onClick={() => toggle()}>
            <span className="kfs-fill" aria-hidden />
            <span className="kfs-labels">
              <span>Follow</span>
              <span>
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden>
                  <path d="M5.5 12.5 10 17l8.5-9.5" />
                </svg>
                Following
              </span>
            </span>
          </button>
        </div>
        {fly > 0 && !calm && (
          <span
            key={fly}
            className="kfs-plus"
            aria-hidden
            style={{ "--kfs-fx": `${path.fx}px`, "--kfs-fy": `${path.fy}px`, "--kfs-tx": `${path.tx}px`, "--kfs-ty": `${path.ty}px` } as CSSProperties}
          >
            +1
          </span>
        )}
      </div>
    </div>
  );
}

const css = `
.kfs { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; color: #fff; -webkit-font-smoothing: antialiased; }
.kfs[data-live="false"] * { animation-play-state: paused !important; }
.kfs-box { --kfs-from: #ff3b2f; --kfs-to: #ffc046; --kfs-spring: cubic-bezier(.3,1.35,.5,1); --kfs-io: cubic-bezier(.65,0,.25,1);
  position: relative; width: clamp(290px, 82cqi, 460px); aspect-ratio: 5 / 4; border-radius: 30px; overflow: hidden; isolation: isolate; background: #121212;
  container-type: inline-size; box-shadow: 0 30px 60px -30px rgba(0,0,0,.8), inset 0 0 0 1px rgba(255,255,255,.06); }
.kfs-photo { position: absolute; right: 0; top: 0; width: 62%; height: 78%; object-fit: cover; object-position: 50% 35%; display: block; z-index: -2; filter: grayscale(1) contrast(1.12) brightness(1.18);
  -webkit-mask: linear-gradient(90deg, transparent, #000 34%), linear-gradient(180deg, #000 56%, transparent 100%); -webkit-mask-composite: source-in;
  mask: linear-gradient(90deg, transparent, #000 34%) intersect, linear-gradient(180deg, #000 56%, transparent 100%); }
.kfs-fade { position: absolute; inset: 0; z-index: -1; background: radial-gradient(120% 80% at 0% 100%, rgba(18,18,18,.55), transparent 60%); }
.kfs-online { position: absolute; right: 5cqi; top: 4.6cqi; display: flex; align-items: center; gap: 6px; font-size: clamp(11px, 3.3cqi, 13.5px); color: rgba(255,255,255,.82); letter-spacing: -.01em; }
.kfs-online i { width: 8px; height: 8px; border-radius: 50%; background: #34d058; box-shadow: 0 0 10px #34d058; }
.kfs-body { position: absolute; left: 5cqi; right: 5cqi; bottom: 5cqi; display: flex; flex-direction: column; }
.kfs-name { margin: 0; font-size: clamp(30px, 11.4cqi, 52px); font-weight: 800; letter-spacing: -.055em; line-height: .95; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-bottom: .04em; }
.kfs-handle { margin: 2px 0 0; font-size: clamp(12px, 3.8cqi, 15px); color: #a5a5a8; letter-spacing: -.01em; }
.kfs-stats { display: flex; margin: 4.2cqi 0 0; }
.kfs-stat { flex: 1 1 auto; display: flex; flex-direction: column-reverse; gap: 1px; position: relative; padding-left: 4.4cqi; }
.kfs-stat:first-child { padding-left: 0; }
.kfs-stat + .kfs-stat::before { content: ""; position: absolute; left: 0; top: 18%; width: 1px; height: 64%; background: rgba(255,255,255,.22); }
.kfs-stat dt { font-size: clamp(10.5px, 3.2cqi, 13px); color: #75757a; letter-spacing: -.01em; }
.kfs-stat dd { margin: 0; font-size: clamp(17px, 5.6cqi, 25px); font-weight: 700; letter-spacing: -.04em; line-height: 1.15; align-self: flex-start; }
.kfs-btn { position: relative; margin-top: 4.6cqi; height: clamp(44px, 13.4cqi, 60px); border: 0; padding: 0; border-radius: 99px; overflow: hidden; isolation: isolate; cursor: pointer; font: inherit; color: inherit;
  background: #232325; box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); -webkit-tap-highlight-color: transparent; transition: transform 380ms var(--kfs-spring); }
.kfs-btn:active { transform: scale(.97); transition-duration: 100ms; }
.kfs-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.kfs-fill { position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: linear-gradient(90deg, var(--kfs-from) 0%, color-mix(in srgb, var(--kfs-from) 45%, #ff8a1e) 52%, var(--kfs-to) 100%);
  clip-path: inset(0 0 0 0 round 99px); transition: clip-path 540ms var(--kfs-io); }
.kfs-btn[data-on="true"] .kfs-fill { clip-path: inset(0 0 0 100% round 99px); transition-duration: 400ms; }
.kfs-labels { position: absolute; inset: 0; display: grid; overflow: hidden; clip-path: inset(0 round 99px); }
.kfs-labels > span { grid-area: 1 / 1; display: flex; align-items: center; justify-content: center; gap: 7px;
  transition: transform 200ms cubic-bezier(.5,0,.75,0), opacity 140ms ease; }
.kfs-labels > span:first-child { font-size: clamp(13px, 4cqi, 15.5px); font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: #1b0a05;
  transition: transform 460ms var(--kfs-spring) 170ms, opacity 200ms ease 170ms; }
.kfs-labels > span:last-child { font-size: clamp(14px, 4.2cqi, 16.5px); font-weight: 600; letter-spacing: -.02em; transform: translateY(100%); opacity: 0; }
.kfs-labels svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; display: block; }
.kfs-btn[data-on="true"] .kfs-labels > span:first-child { transform: translateY(-100%); opacity: 0; transition: transform 200ms cubic-bezier(.5,0,.75,0), opacity 140ms ease; }
.kfs-btn[data-on="true"] .kfs-labels > span:last-child { transform: none; opacity: 1; transition: transform 460ms var(--kfs-spring) 170ms, opacity 200ms ease 170ms; }
.kfs-plus { position: absolute; left: 0; top: 0; z-index: 3; pointer-events: none; padding: 2px 6px; border-radius: 99px; font-size: 11px; font-weight: 700; transform-origin: 0 50%; letter-spacing: -.01em; color: #1b0a05;
  background: linear-gradient(90deg, var(--kfs-from), var(--kfs-to)); animation: kfs-fly 900ms cubic-bezier(.3,.7,.3,1) both; }
@keyframes kfs-fly {
  0% { transform: translate(var(--kfs-fx), calc(var(--kfs-fy) - 50%)) scale(.4); opacity: 0; }
  25% { transform: translate(var(--kfs-fx), calc(var(--kfs-fy) - 60%)) scale(1.12); opacity: 1; }
  70% { transform: translate(var(--kfs-tx), calc(var(--kfs-fy) - 80%)) scale(1); opacity: 1; }
  100% { transform: translate(var(--kfs-tx), calc(var(--kfs-fy) - 150%)) scale(.9); opacity: 0; }
}
.kfs-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.kfs-cell { position: relative; display: block; height: 1.15em; line-height: 1.15; white-space: pre; }
.kfs-num { overflow: hidden; }
.kfs-size { display: block; visibility: hidden; }
.kfs-strip { position: absolute; left: 0; right: 0; top: 0; display: block; text-align: center; transition: transform 900ms cubic-bezier(.2,.9,.25,1.05); }
.kfs-strip > span { display: block; height: 1.15em; }
@media (prefers-reduced-motion: reduce) {
  .kfs-strip, .kfs-fill, .kfs-labels > span, .kfs-btn { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
