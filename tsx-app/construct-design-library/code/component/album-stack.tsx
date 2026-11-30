"use client";
// Construct Design · album-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=album-stack

/**
 * ALBUM STACK
 *
 * A pile of record sleeves, the newest on top. Drag the front sleeve either
 * way: it tilts with your hand while the ones behind step up to meet it.
 * Throw it (past the threshold, or a quick flick) and it swings out and
 * tucks in at the back of the pile; let go short and it springs home. Press
 * play and the record slides half out of its sleeve and spins; grab the
 * sleeve and the record ducks back in.
 *
 * Left alone it plays by itself: every couple of seconds the front sleeve swings out and tucks in at the back.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AlbumStack onChange={(album) => setNowPlaying(album.id)} />
 *
 * Props
 *   albums     the sleeves: { id, title, artist, art }        five records
 *              art is one of "sun" | "dots" | "waves" | "orbit" | "stripes"
 *   palette    "vivid" | "pastel" | "mono"                    "vivid"
 *   threshold  how far to drag before it counts, in px       90
 *   onChange   called with the album that comes to the front
 *   sound      a papery swish when a sleeve is thrown, a click on play  true
 *
 * Keyboard: focus the front sleeve and press → for the next record, ← to
 * pull the last one back out, Space to play or pause. The buttons under the
 * pile do the same, and every change is announced.
 * Touch: sideways drags move the pile, vertical swipes still scroll the page.
 * Reduced motion: sleeves swap with a short fade, the record doesn't spin.
 */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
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
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

type Art = "sun" | "dots" | "waves" | "orbit" | "stripes";
type Album = { id: string; title: string; artist: string; art: Art };

type Props = {
  albums?: Album[];
  palette?: "vivid" | "pastel" | "mono";
  threshold?: number;
  onChange?: (album: Album) => void;
  sound?: boolean;
};

const RECORDS: Album[] = [
  { id: "tide", title: "Low Tide", artist: "Marlow Sands", art: "sun" },
  { id: "planes", title: "Paper Planes Club", artist: "The Overpass", art: "stripes" },
  { id: "neon", title: "Neon Dentist", artist: "Kiki Varga", art: "dots" },
  { id: "orbit", title: "Slow Orbit", artist: "Halden", art: "orbit" },
  { id: "static", title: "Summer Static", artist: "June Arcade", art: "waves" },
];

// [sleeve, print] per record.
const PALETTES: Record<string, [string, string][]> = {
  vivid: [
    ["#ff5a1f", "#ffe1cf"],
    ["#0a84ff", "#dff0ff"],
    ["#ff2d75", "#ffe3ee"],
    ["#00b383", "#d4fff0"],
    ["#ffcc00", "#2a2100"],
  ],
  pastel: [
    ["#f6c6a8", "#b2431b"],
    ["#b9dcf7", "#0d4f8c"],
    ["#f7bfd3", "#a3194b"],
    ["#bfe8d4", "#14684a"],
    ["#f8e6a0", "#7a5a00"],
  ],
  mono: [
    ["#f2f2f0", "#141414"],
    ["#1c1c1e", "#f2f2f0"],
    ["#8e8e93", "#f2f2f0"],
    ["#f2f2f0", "#1c1c1e"],
    ["#2c2c2e", "#d1d1d6"],
  ],
};

const OUT_MS = 200;

export default function AlbumStack({ albums = RECORDS, palette = "vivid", threshold = 90, onChange, sound = true }: Props) {
  const sing = useBlip(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const blip = useCallback(
    (b: Blip) => {
      if (!quiet.current) sing(b);
    },
    [sing],
  );
  // Sleeve sounds: a short papery swish out, a soft low tap as it lands in the pile.
  const swish = useCallback(() => {
    blip({ f: 1700, noise: true, d: 0.05, g: 0.035 });
    blip({ f: 190, to: 140, d: 0.04, g: 0.045, at: OUT_MS / 1000 });
  }, [blip]);
  const toggle = () => {
    blip({ f: 3200, noise: true, d: 0.014, g: 0.035 });
    blip({ f: playing ? 520 : 780, d: 0.04, g: 0.025, type: "triangle", at: 0.01 });
    setPlaying((p) => !p);
  };
  const colours = PALETTES[palette] ?? PALETTES.vivid;
  const [order, setOrder] = useState<number[]>(() => albums.map((_, i) => i));
  const [playing, setPlaying] = useState(false);
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<number, HTMLDivElement>());
  const drag = useRef<{ id: number; sx: number; sy: number; samples: [number, number, number][] } | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const busy = useRef(false);
  const moved = useRef<number | null>(null); // the sleeve that just changed places: let go of its inline styles
  const refocus = useRef(false);
  const reduced = useRef(false);

  const front = order[0];
  const album = albums[front];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const setVar = (name: string, v: number) => root.current?.style.setProperty(name, v.toFixed(4));
  const live = (on: boolean) => root.current?.setAttribute("data-live", String(on));

  // After a reorder, the sleeve that moved hands its position back to CSS,
  // which carries it the rest of the way (into the back, or onto the front).
  useLayoutEffect(() => {
    const i = moved.current;
    moved.current = null;
    setVar("--lift", 0);
    if (i !== null) {
      const el = els.current.get(i);
      if (el) {
        el.style.transition = "";
        el.style.transform = "";
        el.style.opacity = "";
      }
    }
    if (refocus.current) {
      refocus.current = false;
      els.current.get(order[0])?.focus({ preventScroll: true });
    }
  }, [order]);

  const settle = useCallback(
    (next: number[], how: string) => {
      const a = albums[next[0]];
      setOrder(next);
      setSaid(`${how} ${a.title} by ${a.artist}.`);
      onChange?.(a);
    },
    [albums, onChange],
  );

  /** The front sleeve swings out to one side and tucks in at the back. */
  const next = useCallback(
    (dir: 1 | -1 = 1, y = 0, vx = 0) => {
      if (busy.current || albums.length < 2) return;
      busy.current = true;
      swish();
      live(false);
      const el = els.current.get(front);
      if (el) {
        const reach = Math.max(200, Math.min(320, 200 + Math.abs(vx) * 60));
        el.style.transition = reduced.current
          ? `opacity ${OUT_MS}ms ease`
          : `transform ${OUT_MS}ms cubic-bezier(.2,.7,.4,1)`;
        if (reduced.current) el.style.opacity = "0";
        else el.style.transform = `translate3d(${dir * reach}px, ${y * 0.5 - 8}px, 0) rotate(${dir * 18}deg)`;
      }
      setVar("--lift", 1); // the rest of the pile steps up while it's out
      window.setTimeout(() => {
        busy.current = false;
        moved.current = front;
        settle([...order.slice(1), order[0]], "Now showing");
      }, OUT_MS);
    },
    [albums.length, front, order, settle, swish],
  );

  /** The back sleeve slides out from behind the pile and lands on top. */
  // Nobody touching it: the front sleeve swings out, now and then the other way.
  useIdle(root, (n) => next(n % 4 === 3 ? -1 : 1), 2300, quiet);

  const prev = useCallback(() => {
    if (busy.current || albums.length < 2) return;
    busy.current = true;
    swish();
    const last = order[order.length - 1];
    const el = els.current.get(last);
    if (el) {
      el.style.transition = reduced.current
        ? `opacity ${OUT_MS}ms ease`
        : `transform ${OUT_MS}ms cubic-bezier(.2,.7,.4,1), opacity ${OUT_MS}ms ease`;
      el.style.opacity = "1";
      if (!reduced.current) el.style.transform = `translate3d(-210px, -8px, 0) rotate(-18deg) scale(.94)`;
    }
    window.setTimeout(() => {
      busy.current = false;
      moved.current = last;
      settle([last, ...order.slice(0, -1)], "Back to");
    }, OUT_MS);
  }, [albums.length, order, settle, swish]);

  const paint = (el: HTMLElement) => {
    const { x, y } = pos.current;
    el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${Math.max(-14, Math.min(14, x / 16)).toFixed(3)}deg)`;
    setVar("--lift", Math.min(1, Math.abs(x) / (threshold * 1.6)));
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (busy.current || e.button !== 0) return;
    const el = e.currentTarget;
    // Caught mid-spring: start from where it is now, not from where it was going.
    const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
    pos.current = { x: m.m41, y: m.m42 };
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    drag.current = { id: e.pointerId, sx: e.clientX - m.m41, sy: e.clientY - m.m42, samples: [[e.timeStamp, m.m41, m.m42]] };
    live(true);
    paint(el);
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const x = e.clientX - d.sx;
    const rawY = e.clientY - d.sy;
    // Up and down gives a little, then resists: this is a sideways gesture.
    const y = Math.sign(rawY) * 40 * (1 - 1 / (Math.abs(rawY) / 40 + 1));
    d.samples.push([e.timeStamp, x, y]);
    if (d.samples.length > 6) d.samples.shift();
    pos.current = { x, y };
    paint(e.currentTarget);
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const vx = velocity(d.samples);
    const { x, y } = pos.current;
    const flick = Math.abs(vx) > 0.5 && Math.sign(vx) === Math.sign(x) && Math.abs(x) > 14;
    if (Math.abs(x) > threshold || flick) return next(x > 0 ? 1 : -1, y, vx);
    const el = e.currentTarget;
    live(false);
    el.style.transition = reduced.current ? "transform 1ms" : "transform 560ms cubic-bezier(.3,1.5,.5,1)";
    el.style.transform = "";
    setVar("--lift", 0);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      refocus.current = true;
      if (e.key === "ArrowRight") next(1);
      else prev();
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="alb"
        data-live="false"
        data-playing={playing}
        style={{ "--lift": 0, "--n": albums.length } as CSSProperties}
      >
        <div className="alb-stage">
          {albums.map((a, i) => {
            const depth = order.indexOf(i);
            const isFront = depth === 0;
            const [sleeve, print] = colours[i % colours.length];
            return (
              <div
                key={a.id}
                ref={(el) => {
                  if (el) els.current.set(i, el);
                  else els.current.delete(i);
                }}
                className="alb-card"
                data-depth={depth}
                style={{ "--d": depth, "--c": sleeve, "--p": print, zIndex: 50 - depth } as CSSProperties}
                tabIndex={isFront ? 0 : -1}
                role={isFront ? "group" : undefined}
                aria-roledescription={isFront ? "record" : undefined}
                aria-label={isFront ? `${a.title} by ${a.artist}. Left and right arrows to browse, Space to ${playing ? "pause" : "play"}.` : undefined}
                aria-hidden={isFront ? undefined : true}
                onPointerDown={isFront ? onDown : undefined}
                onPointerMove={isFront ? onMove : undefined}
                onPointerUp={isFront ? onUp : undefined}
                onPointerCancel={isFront ? onUp : undefined}
                onKeyDown={isFront ? onKey : undefined}
              >
                <span className="alb-disc" aria-hidden>
                  <span className="alb-vinyl">
                    <span className="alb-label" />
                  </span>
                </span>
                <span className="alb-cover">
                  <Cover art={a.art} />
                  <span className="alb-name">{a.artist}</span>
                </span>
              </div>
            );
          })}
        </div>

        <div className="alb-meta" key={album.id}>
          <strong>{album.title}</strong>
          <span>{album.artist}</span>
        </div>

        <div className="alb-bar">
          <button type="button" className="alb-btn" aria-label="Previous record" onClick={prev}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M6 5.5v13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M19 6.2v11.6a1 1 0 0 1-1.5.86L9.3 12.86a1 1 0 0 1 0-1.72l8.2-5.8A1 1 0 0 1 19 6.2Z" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            className="alb-play"
            aria-label={playing ? `Pause ${album.title}` : `Play ${album.title}`}
            onClick={toggle}
          >
            {playing ? (
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                <rect x="6" y="5" width="4.2" height="14" rx="1.4" fill="currentColor" />
                <rect x="13.8" y="5" width="4.2" height="14" rx="1.4" fill="currentColor" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                <path d="M8 5.6v12.8a1.1 1.1 0 0 0 1.68.93l10.1-6.4a1.1 1.1 0 0 0 0-1.86L9.68 4.67A1.1 1.1 0 0 0 8 5.6Z" fill="currentColor" />
              </svg>
            )}
          </button>
          <button type="button" className="alb-btn" aria-label="Next record" onClick={() => next(1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M18 5.5v13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M5 6.2v11.6a1 1 0 0 0 1.5.86l8.2-5.8a1 1 0 0 0 0-1.72L6.5 5.34A1 1 0 0 0 5 6.2Z" fill="currentColor" />
            </svg>
          </button>
        </div>

        <span className="alb-sr" aria-live="polite">
          {said}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------- the sleeve art */

function Cover({ art }: { art: Art }) {
  return (
    <svg className="alb-art" viewBox="0 0 100 100" aria-hidden>
      {art === "sun" && (
        <>
          <circle className="alb-ink" cx="50" cy="56" r="27" />
          <rect className="alb-cut" x="0" y="60" width="100" height="3" />
          <rect className="alb-cut" x="0" y="68" width="100" height="4.5" />
          <rect className="alb-cut" x="0" y="77" width="100" height="6" />
          <rect className="alb-ink" x="0" y="86" width="100" height="14" />
        </>
      )}
      {art === "stripes" && (
        <>
          <path className="alb-ink" d="M-10 70 L70 -10 L84 -10 L-10 84Z" />
          <path className="alb-ink" d="M8 110 L110 8 L110 26 L26 110Z" />
          <path className="alb-ink" d="M44 110 L110 44 L110 52 L52 110Z" />
        </>
      )}
      {art === "dots" &&
        DOTS.map(([x, y, r]) => <circle key={`${x}-${y}`} className="alb-ink" cx={x} cy={y} r={r} />)}
      {art === "orbit" && (
        <>
          <circle className="alb-ring" cx="50" cy="50" r="34" />
          <circle className="alb-ring" cx="50" cy="50" r="22" />
          <circle className="alb-ink" cx="50" cy="50" r="10" />
          <circle className="alb-ink" cx="74" cy="26" r="5.5" />
          <circle className="alb-ink" cx="35" cy="66" r="3.2" />
        </>
      )}
      {art === "waves" &&
        [26, 40, 54, 68, 82].map((y, i) => (
          <path key={y} className="alb-wave" style={{ strokeWidth: 3 + i * 1.1 }} d={`M-4 ${y} q13 -${8 + i} 26 0 t26 0 t26 0 t26 0 t26 0`} />
        ))}
    </svg>
  );
}

// A halftone: dots grow toward the bottom-left corner.
const DOTS: [number, number, number][] = [];
for (let row = 0; row < 7; row++) {
  for (let col = 0; col < 7; col++) {
    const x = 8 + col * 14;
    const y = 8 + row * 14;
    const d = Math.hypot(x - 4, 96 - y) / 130;
    DOTS.push([x, y, Math.max(0.8, 6.4 * (1 - d))]);
  }
}

/* ------------------------------------------------------------ helpers */

/** Horizontal speed in px per ms over the last few samples. */
function velocity(s: [number, number, number][]) {
  if (s.length < 2) return 0;
  const a = s[0];
  const b = s[s.length - 1];
  const dt = b[0] - a[0];
  return dt > 0 && dt < 160 ? (b[1] - a[1]) / dt : 0;
}

/* ------------------------------------------------------------------- idle
   When nobody is touching the block it plays itself: `tick(n)` runs every
   `every` ms. It stops the moment a pointer or the keyboard arrives, starts
   again `rest` ms after they leave, pauses off screen and never runs under
   reduced motion. `quiet` is true while it plays, so the demo makes no sound.
   Delete the hook and its call to make the block wait for a hand. */
function useIdle(
  ref: { current: HTMLElement | null },
  tick: (n: number) => void,
  every = 1800,
  quiet?: { current: boolean },
  rest = 2600,
) {
  const fn = useRef(tick);
  useEffect(() => {
    fn.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer = 0;
    let wait = 0;
    let seen = false;
    let held = false;
    const stop = () => {
      clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (seen && !held)
        timer = window.setInterval(() => {
          if (quiet) quiet.current = true;
          fn.current(n++);
        }, every);
    };
    const take = () => {
      held = true;
      if (quiet) quiet.current = false;
      clearTimeout(wait);
      stop();
    };
    const leave = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        held = false;
        start();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("focusin", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(wait);
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("focusin", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, every, rest, quiet]);
}

const css = `
.alb {
  --lift: 0;
  display: grid;
  justify-items: center;
  gap: 12px;
  font-family: inherit;
  color: #f5f5f7;
  user-select: none;
  -webkit-user-select: none;
}
.alb-stage {
  position: relative;
  width: 156px;
  height: 184px;
  transition: translate 520ms cubic-bezier(.3, 1.3, .5, 1);
}
/* the record slides out to the right: make room for it */
.alb[data-playing="true"] .alb-stage { translate: -34px 0; }

.alb-card {
  --k: max(0, calc(var(--d) - var(--lift)));
  position: absolute;
  left: 0;
  bottom: 0;
  width: 156px;
  height: 156px;
  transform-origin: 50% 30%;
  transform: translate3d(0, calc(var(--k) * -14px), 0) scale(calc(1 - var(--k) * .07));
  opacity: calc(3.4 - var(--k));
  transition: transform 460ms cubic-bezier(.3, 1.3, .5, 1), opacity 260ms ease;
  touch-action: pan-y;
  outline: none;
  border-radius: 8px;
}
.alb-card[data-depth="0"] { cursor: grab; will-change: transform; }
.alb[data-live="true"] .alb-card { transition: none; }
.alb[data-live="true"] .alb-card[data-depth="0"] { cursor: grabbing; }
.alb-card[data-depth="0"]:focus-visible .alb-cover { box-shadow: 0 0 0 2px #121214, 0 0 0 4px #f5f5f7, 0 18px 30px -14px rgb(0 0 0 / .8); }

.alb-cover {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: 8px;
  overflow: hidden;
  background: var(--c);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .22),
    inset 0 0 0 1px rgb(0 0 0 / .08),
    0 1px 2px rgb(0 0 0 / .4),
    0 18px 30px -14px rgb(0 0 0 / .8);
}
/* the faint sheen of a printed sleeve */
.alb-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(125deg, rgb(255 255 255 / .16), transparent 42%, rgb(0 0 0 / .1));
  pointer-events: none;
}
.alb-art { position: absolute; inset: 0; width: 100%; height: 100%; }
.alb-ink { fill: var(--p); }
.alb-cut { fill: var(--c); }
.alb-ring { fill: none; stroke: var(--p); stroke-width: 2.4; }
.alb-wave { fill: none; stroke: var(--p); stroke-linecap: round; }
.alb-name {
  position: absolute;
  left: 10px;
  top: 9px;
  font: 600 9px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--p);
  transition: opacity 200ms ease;
}
.alb-card:not([data-depth="0"]) .alb-name { opacity: 0; }

/* the record, behind its sleeve */
.alb-disc {
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  translate: 0 0;
  transition: translate 520ms cubic-bezier(.3, 1.3, .5, 1);
}
.alb[data-playing="true"] .alb-card[data-depth="0"] .alb-disc { translate: 46% 0; }
.alb[data-live="true"] .alb-disc { translate: 0 0 !important; transition: translate 200ms ease-out; }
.alb-vinyl {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle, transparent 30%, rgb(255 255 255 / .05) 31%, transparent 32%, transparent 52%, rgb(255 255 255 / .05) 53%, transparent 54%),
    conic-gradient(from 30deg, #0e0e0f, #2a2a2d 12%, #0e0e0f 25%, #0e0e0f 50%, #26262a 62%, #0e0e0f 75%),
    #0e0e0f;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06), 0 8px 18px -8px rgb(0 0 0 / .7);
  animation: alb-spin 2.4s linear infinite paused;
}
.alb[data-playing="true"] .alb-card[data-depth="0"] .alb-vinyl { animation-play-state: running; }
.alb-label {
  position: absolute;
  inset: 34%;
  border-radius: 50%;
  background: radial-gradient(circle, #121214 0 7%, var(--c) 8% 100%);
  box-shadow: inset 0 0 0 1.5px rgb(0 0 0 / .18);
}
.alb-label::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 14%;
  width: 22%;
  height: 4px;
  margin-left: -11%;
  border-radius: 2px;
  background: var(--p);
  opacity: .8;
}
@keyframes alb-spin { to { rotate: 360deg; } }

.alb-meta {
  display: grid;
  justify-items: center;
  gap: 3px;
  min-height: 38px;
  text-align: center;
  animation: alb-meta 340ms cubic-bezier(.3, 1.3, .5, 1) both;
}
@keyframes alb-meta { from { opacity: 0; translate: 0 6px; } }
.alb-meta strong { font-size: 15px; font-weight: 600; letter-spacing: -0.015em; line-height: 1.15; }
.alb-meta span { font-size: 12.5px; opacity: .58; line-height: 1.2; }

.alb-bar { display: flex; align-items: center; gap: 18px; }
.alb-btn, .alb-play {
  display: grid;
  place-items: center;
  border: 0;
  padding: 0;
  cursor: pointer;
  font: inherit;
  transition: transform 240ms cubic-bezier(.3, 1.4, .5, 1), background-color 160ms ease, opacity 160ms ease;
}
.alb-btn { width: 40px; height: 40px; border-radius: 999px; background: transparent; color: #f5f5f7; opacity: .8; }
.alb-btn:hover { opacity: 1; background: rgb(255 255 255 / .08); }
.alb-play {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: #f5f5f7;
  color: #121214;
  box-shadow: inset 0 -1px 0 rgb(0 0 0 / .12), 0 8px 18px -10px rgb(0 0 0 / .8);
}
.alb-btn:active, .alb-play:active { transform: scale(.9); }
.alb-btn:focus-visible, .alb-play:focus-visible { outline: 2px solid #f5f5f7; outline-offset: 3px; }
.alb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .alb-card { transition: opacity 160ms ease; }
  .alb-stage, .alb-disc { transition-duration: 1ms; }
  .alb-vinyl { animation: none; }
  .alb-meta { animation-duration: 1ms; }
}
`;
