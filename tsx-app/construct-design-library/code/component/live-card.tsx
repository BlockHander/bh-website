"use client";
// Construct Design · live-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=live-card

/**
 * LIVE CARD
 *
 * The tall photo card of a live channel: a portrait on saturated paper, a
 * "LIVE" tag whose red dot pulses, a glass pill with the follower count
 * ticking up as people arrive, and the caption under the photo in two greys
 * (who, then what). Point at it and it lifts. Press it and the pill in its
 * corner goes "Joining…" with a small spinner, then "You're in ✓", and the
 * count takes you in. It resets after a moment so the next visitor can try
 * (a demo nicety: remove the timeout in `press` to keep it).
 *
 * Left alone it is still live: the dot pulses, the count ticks, and every
 * few seconds it plays its own lift and join, silently. It stops the moment a
 * pointer or the keyboard arrives and waits 6 s after you leave.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <LiveCard onJoin={() => router.push("/live/kofi-adu")} />
 *   <LiveCard photo="blue" />
 *   <LiveCard image="/me.webp" title="Mara Lind, live" subtitle="from the basement" followers={48210} tone="#e8ff3a" />
 *
 * Props
 *   photo      one of the bundled portraits: "orange" | "blue" | "green"      "orange"
 *   image      your own portrait (overrides `photo`)
 *   crop       object-position of the portrait                                 per photo
 *   title      the caption, white                                              "Kofi Adu, lessons"
 *   subtitle   the caption, grey                                               "for first-time DJs"
 *   followers  the count it starts from                                        2904118
 *   rate       seconds between ticks of the count                              0.8
 *   tone       the glow under the card (the photo's paper colour)              per photo
 *   sound      a soft two-note pop on "You're in" (silent under <html data-cd-mute="1">)  true
 *   onJoin     called when the join completes
 *
 * Keyboard: Tab to the card, Enter or Space joins. The state is announced.
 * Reduced motion: no lift, no pulse, no ticking, no spinner; the state still changes.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Photo = "orange" | "blue" | "green";
type Props = {
  photo?: Photo;
  image?: string;
  crop?: string;
  title?: string;
  subtitle?: string;
  followers?: number;
  rate?: number;
  tone?: string;
  sound?: boolean;
  onJoin?: () => void;
};

const PHOTOS: Record<Photo, { src: string; crop: string; tone: string; title: string; subtitle: string; followers: number }> = {
  orange: { src: "/design/components/live-card/orange.webp", crop: "50% 64%", tone: "#ff5a0a", title: "Kofi Adu, lessons", subtitle: "for first-time DJs", followers: 2_904_118 },
  blue: { src: "/design/components/live-card/blue.webp", crop: "50% 22%", tone: "#2147e8", title: "Ines Barra, vinyl", subtitle: "until the sun is up", followers: 1_184_310 },
  green: { src: "/design/components/live-card/green.webp", crop: "50% 34%", tone: "#8fe01c", title: "Noor Sethi, live", subtitle: "from the rooftop", followers: 1_612_905 },
};
const IDLE_MS = 6000;

/* Sound: a tiny synthesized pop, made in the browser. Silent when `sound` is
   false, when <html data-cd-mute="1">, and until the visitor has interacted.
   Delete this hook and its calls to make it silent. */
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number, at = 0, g = 0.03) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + at;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(g, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.05);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const css = `
.lvc-root{--lvc-w:196px;position:relative;width:var(--lvc-w);font-family:inherit;color:#f4f4f6;-webkit-font-smoothing:antialiased;
  --lvc-ease:cubic-bezier(.22,1,.36,1);--lvc-spring:cubic-bezier(.3,1.35,.5,1)}
.lvc-root *{box-sizing:border-box}
.lvc-card{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s var(--lvc-spring)}
.lvc-card:hover,.lvc-card[data-lift="1"]{transform:translateY(-8px)}
.lvc-card:active{transform:translateY(-6px) scale(.985);transition-duration:.15s}
.lvc-card:focus-visible .lvc-face{outline:2px solid #fff;outline-offset:3px}
.lvc-face{position:relative;aspect-ratio:196/240;border-radius:16px;overflow:hidden;background:var(--lvc-tone);
  box-shadow:0 0 0 1px rgba(255,255,255,.06),0 18px 40px -26px var(--lvc-tone);transition:box-shadow .45s var(--lvc-ease)}
.lvc-card:hover .lvc-face,.lvc-card[data-lift="1"] .lvc-face{box-shadow:0 0 0 1px rgba(255,255,255,.1),0 30px 44px -22px rgba(0,0,0,.9),0 26px 60px -30px var(--lvc-tone)}
.lvc-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;transition:transform 1.2s var(--lvc-ease)}
.lvc-card:hover .lvc-ph,.lvc-card[data-lift="1"] .lvc-ph{transform:scale(1.035)}
.lvc-shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.2),transparent 26%,transparent 70%,rgba(0,0,0,.28))}
.lvc-top{position:absolute;left:10px;right:10px;top:10px;display:flex;justify-content:space-between;align-items:center;gap:6px}
.lvc-glass{display:inline-flex;align-items:center;gap:4px;height:23px;padding:0 8px;border-radius:999px;font-size:9.5px;white-space:nowrap;
  background:rgba(14,14,16,.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.15);font-variant-numeric:tabular-nums}
.lvc-tag{letter-spacing:.14em;font-weight:500;font-size:9px;padding:0 9px 0 5px}
.lvc-dot{position:relative;width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 1.3px #fff;display:grid;place-items:center;flex:none}
.lvc-dot::after{content:"";width:5px;height:5px;border-radius:50%;background:#ff3d2e}
.lvc-dot::before{content:"";position:absolute;inset:-1px;border-radius:50%;animation:lvc-pulse 1.6s ease-out infinite}
@keyframes lvc-pulse{0%{box-shadow:0 0 0 0 rgba(255,61,46,.6)}100%{box-shadow:0 0 0 8px rgba(255,61,46,0)}}
.lvc-num{display:inline-block;transition:color .3s}
.lvc-num[data-bump="1"]{color:#fff;animation:lvc-bump .32s var(--lvc-ease)}
@keyframes lvc-bump{0%{transform:translateY(3px);opacity:.4}100%{transform:none;opacity:1}}
.lvc-join{position:absolute;right:10px;bottom:10px;height:25px;padding:0 10px;gap:6px;font-size:10.5px;transition:background .3s ease,color .3s ease,box-shadow .3s ease,padding .3s var(--lvc-spring)}
.lvc-join[data-s="busy"]{background:rgba(255,255,255,.16)}
.lvc-join[data-s="done"]{background:#fff;color:#101012;box-shadow:none}
.lvc-join svg{width:7px;height:7px}
.lvc-spin{width:9px;height:9px;border-radius:50%;border:1.4px solid rgba(255,255,255,.3);border-top-color:#fff;animation:lvc-spin .7s linear infinite}
@keyframes lvc-spin{to{transform:rotate(360deg)}}
.lvc-in{display:inline-flex;align-items:center;gap:6px;animation:lvc-in .4s var(--lvc-spring)}
@keyframes lvc-in{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
.lvc-cap{display:block;margin-top:11px;font-size:17px;line-height:1.08;letter-spacing:-.03em;font-weight:400}
.lvc-cap span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lvc-cap span+span{color:rgba(255,255,255,.42);font-weight:300}
.lvc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){
  .lvc-card,.lvc-ph,.lvc-face,.lvc-join{transition:none}
  .lvc-card:hover,.lvc-card[data-lift="1"]{transform:none}
  .lvc-dot::before,.lvc-spin,.lvc-num[data-bump="1"],.lvc-in{animation:none}
}
`;

export default function LiveCard({
  photo = "orange",
  image,
  crop,
  title,
  subtitle,
  followers,
  rate = 0.8,
  tone,
  sound = true,
  onJoin,
}: Props) {
  const p = PHOTOS[photo] ?? PHOTOS.orange;
  const base = followers ?? p.followers;
  const [extra, setExtra] = useState(0);
  const [bump, setBump] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [lift, setLift] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const last = useRef(-1e9);
  const vis = useRef(true);
  const stateRef = useRef(state);
  stateRef.current = state;
  const blip = useBlip(sound);
  const onJoinRef = useRef(onJoin);
  onJoinRef.current = onJoin;

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const run = useCallback(
    (silent: boolean) => {
      if (stateRef.current !== "idle") return;
      setState("busy");
      later(() => {
        setState("done");
        setExtra((e) => e + 1);
        if (!silent) {
          blip(880, 1320);
          blip(1320, 1760, 0.06, 0.02);
          onJoinRef.current?.();
        }
      }, 780);
      // demo nicety: back to "Join live" so the next visitor can try it
      later(() => {
        setState("idle");
        setLift(false);
      }, silent ? 2600 : 3000);
    },
    [blip],
  );
  const press = () => {
    last.current = performance.now();
    run(false);
  };

  /* the count ticks up; self-play lifts and joins every few seconds */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([x]) => (vis.current = !!x?.isIntersecting));
    io.observe(el);
    let seed = 11;
    const tick = window.setInterval(() => {
      if (reduced || !vis.current || document.hidden) return;
      seed = (seed * 16807) % 2147483647;
      setExtra((e) => e + 1 + (seed % 7));
      setBump(true);
      later(() => setBump(false), 330);
    }, Math.max(0.3, rate) * 1000);
    const play = window.setInterval(() => {
      if (reduced || !vis.current || document.hidden || performance.now() - last.current < IDLE_MS) return;
      setLift(true);
      later(() => run(true), 600);
    }, 6400);
    return () => {
      io.disconnect();
      window.clearInterval(tick);
      window.clearInterval(play);
    };
  }, [rate, run]);

  const n = (base + extra).toLocaleString("en-US");
  const t1 = title ?? p.title;
  const t2 = subtitle ?? p.subtitle;

  return (
    <div
      ref={root}
      className="lvc-root"
      style={{ "--lvc-tone": tone ?? p.tone } as CSSProperties}
      onPointerEnter={() => (last.current = performance.now())}
      onPointerMove={() => (last.current = performance.now())}
    >
      <style>{css}</style>
      <button
        type="button"
        className="lvc-card"
        data-lift={lift ? "1" : "0"}
        aria-label={`${t1} ${t2}, live, ${n} followers. ${state === "done" ? "You're in" : "Join live"}`}
        onClick={press}
        onFocus={() => (last.current = performance.now())}
      >
        <span className="lvc-face" style={{ display: "block" }}>
          <img className="lvc-ph" src={image ?? p.src} alt="" draggable={false} style={{ objectPosition: crop ?? p.crop }} />
          <span className="lvc-shade" />
          <span className="lvc-top">
            <span className="lvc-glass lvc-tag">
              <span className="lvc-dot" />
              LIVE
            </span>
            <span className="lvc-glass">
              <span className="lvc-num" data-bump={bump ? "1" : "0"}>
                {n}
              </span>
              Followers
            </span>
          </span>
          <span className="lvc-glass lvc-join" data-s={state}>
            {state === "busy" ? (
              <span className="lvc-in" key="b">
                <span className="lvc-spin" />
                Joining…
              </span>
            ) : state === "done" ? (
              <span className="lvc-in" key="d">
                You&rsquo;re in ✓
              </span>
            ) : (
              <span className="lvc-in" key="i">
                Join live
                <svg viewBox="0 0 8 8" aria-hidden="true">
                  <path d="M3 1.5L5.5 4 3 6.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </span>
        </span>
        <span className="lvc-cap">
          <span>{t1}</span>
          <span>{t2}</span>
        </span>
      </button>
      <span className="lvc-sr" aria-live="polite">
        {state === "busy" ? "Joining" : state === "done" ? "You're in" : ""}
      </span>
    </div>
  );
}
