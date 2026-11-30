"use client";
// Construct Design · ring-avatar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ring-avatar

/**
 * RING AVATAR
 *
 * A face in a rounded square, inside a spectral ring that turns slowly: the
 * ring means there is something new. Press it: the face dips, the ring breaks
 * into dashes and spins up like a loader, then closes into a quiet grey ring
 * ("seen"). The line under the name follows along. A moment later something
 * new comes in and the colours light again. Left alone, it opens itself now
 * and then.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RingAvatar src="/people/imani.jpg" name="Imani Okafor" fresh="3 new payouts" onOpen={() => openStories()} />
 *
 * Props
 *   src       the picture                                  "/design/components/ring-avatar/portrait.webp"
 *   name      shown under it ("" hides the caption)        "Imani Okafor"
 *   fresh     the line while the ring is lit               "3 new payouts"
 *   seen      the line once it has been opened             "All caught up"
 *   size      the avatar's side, in px                     132
 *   shape     "squircle" or "circle"                       "squircle"
 *   turn      seconds for one slow turn of the ring        9
 *   onOpen    called on a real press, when the ring is lit
 *   sound     a tick on the press, two notes when it closes  true
 *   autoplay  opens itself, silently, while nobody is on it
 *             (never calls onOpen); set false in your app  true
 *
 * Keyboard: Tab to it, Enter or Space opens it. Reduced motion: the ring
 * does not turn; it goes straight from colour to grey.
 * DEMO: the ring lights again by itself 2.6 s after it closes; in a real app,
 * light it when there is something new.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  src?: string;
  name?: string;
  fresh?: string;
  seen?: string;
  size?: number;
  shape?: "squircle" | "circle";
  turn?: number;
  onOpen?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

type Ring = "new" | "loading" | "seen";
const SPECTRUM = "#ff3b30, #ff9500, #ffd60a, #30d158, #0a84ff, #5e5ce6, #ff3b30";

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

export default function RingAvatar({
  src = "/design/components/ring-avatar/portrait.webp",
  name = "Imani Okafor",
  fresh = "3 new payouts",
  seen = "All caught up",
  size = 132,
  shape = "squircle",
  turn = 9,
  onOpen,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [ring, setRing] = useState<Ring>("new");
  const touched = useRef(-1e9);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const open = useCallback(
    (quiet = false) => {
      if (ring !== "new") return;
      setRing("loading");
      if (!quiet) {
        onOpen?.();
        blip([{ f: 880, d: 0.03, g: 0.035 }]);
      }
      clearTimeout(timer.current);
      timer.current = setTimeout(
        () => {
          setRing("seen");
          if (!quiet) blip([{ f: 1320, d: 0.05, g: 0.03 }, { f: 1760, d: 0.05, g: 0.025, at: 0.06 }]);
          timer.current = setTimeout(() => setRing("new"), 2600); // DEMO: something new comes in again
        },
        calm ? 200 : 1350,
      );
    },
    [ring, blip, onOpen, calm],
  );

  // Left alone: it opens itself. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm || ring !== "new") return;
    const id = setTimeout(() => {
      if (performance.now() - touched.current >= 6000) open(true);
    }, 2400);
    return () => clearTimeout(id);
  }, [autoplay, live, calm, ring, open]);

  return (
    <div
      ref={root}
      className="ra-root"
      data-live={live}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <button
        type="button"
        className="ra-ring"
        data-state={ring}
        data-shape={shape}
        style={{ "--ra-ring": `${size}px`, "--ra-band": `${(size * 0.048).toFixed(2)}px`, "--ra-turn": `${turn}s` } as CSSProperties}
        aria-label={ring === "new" ? `${name}, ${fresh}. Open` : ring === "loading" ? "Opening" : `${name}, ${seen}`}
        onClick={() => open()}
      >
        <span className="ra-ring-band" aria-hidden>
          <span className="ra-ring-turn">
            <span className="ra-ring-hue" />
          </span>
          <span className="ra-ring-grey" />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ra-ring-face" src={src} alt="" width={size} height={size} draggable={false} />
      </button>
      {name ? (
        <p className="ra-caption" data-state={ring} aria-hidden>
          <strong>{name}</strong>
          <span className="ra-lines">
            <span data-for="new">{fresh}</span>
            <span data-for="loading">Opening…</span>
            <span data-for="seen">{seen}</span>
          </span>
        </p>
      ) : null}
    </div>
  );
}

const css = `
.ra-root {
  --ra-spring: cubic-bezier(.3,1.4,.5,1);
  display: grid; justify-items: center; gap: 18px; color: #fff; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.ra-root[data-live="false"] * { animation-play-state: paused !important; }

.ra-ring { --ra-ring: 132px; --ra-band: 6.3px; --ra-turn: 9s; position: relative; flex: none; width: var(--ra-ring); height: var(--ra-ring); margin: 0; padding: 0; border: 0; background: none; border-radius: 36%; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform 380ms var(--ra-spring); }
.ra-ring[data-shape="circle"] { border-radius: 50%; }
.ra-ring:active { transform: scale(.93); transition-duration: 90ms; }
.ra-ring:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
/* a true ring: the band's padding is the ring, its content box is cut out of it */
.ra-ring-band { position: absolute; inset: 0; border-radius: inherit; padding: var(--ra-band); overflow: hidden;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.ra-ring-turn, .ra-ring-hue, .ra-ring-grey { position: absolute; inset: -30%; border-radius: 50%; }
.ra-ring-turn { animation: ra-turn var(--ra-turn) linear infinite; }
.ra-ring-hue { inset: 0; background: conic-gradient(${SPECTRUM}); }
/* loading: the colours are cut into dashes by a second mask and spin on top of the slow turn */
.ra-ring[data-state="loading"] .ra-ring-hue, .ra-ring[data-state="seen"] .ra-ring-hue {
  animation: ra-turn .95s linear infinite;
  -webkit-mask: repeating-conic-gradient(#000 0 15deg, transparent 15deg 30deg); mask: repeating-conic-gradient(#000 0 15deg, transparent 15deg 30deg); }
.ra-ring-grey { background: #3a3a3c; opacity: 0; transition: opacity 420ms ease; }
.ra-ring[data-state="seen"] .ra-ring-grey { opacity: 1; transition-duration: 260ms; }
.ra-ring-face { position: absolute; inset: calc(var(--ra-band) * 2.2); width: calc(100% - var(--ra-band) * 4.4); height: calc(100% - var(--ra-band) * 4.4); border-radius: 33%; object-fit: cover; display: block; background: #222; transition: filter 400ms ease, transform 380ms var(--ra-spring); }
.ra-ring[data-shape="circle"] .ra-ring-face { border-radius: 50%; }
.ra-ring[data-state="loading"] .ra-ring-face { transform: scale(.94); }
.ra-ring[data-state="seen"] .ra-ring-face { filter: saturate(.7) brightness(.86); }
@keyframes ra-turn { to { transform: rotate(360deg); } }

.ra-caption { display: grid; justify-items: center; gap: 3px; margin: 0; text-align: center; }
.ra-caption strong { font-size: 18px; font-weight: 600; letter-spacing: -.005em; line-height: 1.2; }
.ra-lines { display: grid; font-size: 14px; line-height: 1.3; color: #8a8a8a; }
.ra-lines > span { grid-area: 1 / 1; opacity: 0; transform: translateY(5px); transition: opacity 200ms ease, transform 380ms var(--ra-spring); white-space: nowrap; }
.ra-caption[data-state="new"] [data-for="new"], .ra-caption[data-state="loading"] [data-for="loading"], .ra-caption[data-state="seen"] [data-for="seen"] { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .ra-ring-turn, .ra-ring-hue { animation: none !important; }
  .ra-ring, .ra-ring-face, .ra-lines > span { transition-duration: 1ms; }
}
`;
