"use client";
// Construct Design · now-playing. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=now-playing

/**
 * NOW PLAYING
 *
 * A music player with no card around it: a record sleeve, the record itself,
 * and the controls set straight on the page. Press play and the record
 * slides out of the sleeve and turns with the time; pause and it tucks back
 * in. Drag the scrubber and the record spins with your hand, forwards or
 * back. Prev and next throw the sleeve off to one side and bring the next
 * one in from the other, with a spring, while a fresh record slides out.
 * The covers are photographs; the title and the artist are set on the sleeve
 * in type, and the record's label is cut from the same picture.
 *
 * Left alone, it plays by itself and now and then skips to the next track.
 * It only does that while it is on screen, and it hands over the moment a
 * pointer comes over it or a keyboard focuses it; it picks up again 1.5s
 * after you leave. Playback you start keeps going after you leave.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. There is no
 * audio here: wire play/pause and seeking to your own <audio> element.
 *
 *   <NowPlaying tracks={[{ title: "Slow Water", artist: "Ines Calder", length: 228, cover: "/covers/slow-water.jpg" }]} />
 *
 * Props
 *   tracks     { title, artist, length (s), cover (a square picture URL),   three records,
 *              ink? (the type on the sleeve, "#fff" by default) }[]         /design/components/now-playing/<name>.webp
 *   accent     the play button and the focus rings                          "#17181a"
 *   autoplay   play, and skip now and then, when nobody is touching it      true
 *   sound      a soft click on play/pause and skip, a tick every 10s        true
 *              you scrub past (never from autoplay)
 *
 * Keyboard: Tab to the buttons (Space/Enter); on the scrubber ←/→ seek 5s,
 * Home/End jump to the start/end. Reduced motion: no autoplay, the
 * equaliser and the record stay still and nothing slides.
 *
 * It has no surface of its own: set --np-ink (text) and --np-rail (the
 * scrubber's track) on .np for a dark page.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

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

type Props = {
  tracks?: Track[];
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
};

type Track = {
  title: string;
  artist: string;
  length: number; // seconds
  cover: string; // a square photograph, no lettering in it
  ink?: string; // the type set on the sleeve: white unless the picture is bright there
};

const DEFAULT_TRACKS: Track[] = [
  { title: "Slow Water", artist: "Ines Calder", length: 228, cover: "/design/components/now-playing/water.webp" },
  { title: "Headlights", artist: "Teo Marsh", length: 252, cover: "/design/components/now-playing/horse.webp" },
  { title: "Low Season", artist: "Ada Rhee", length: 185, cover: "/design/components/now-playing/chair.webp", ink: "#14263a" },
];

const mmss = (s: number) => {
  const v = Math.max(0, Math.floor(s));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
};

const f2 = (n: number) => +n.toFixed(2);

export default function NowPlaying({ tracks = DEFAULT_TRACKS, accent = "#17181a", autoplay = true, sound = true }: Props) {
  const TRACKS = tracks.length ? tracks : DEFAULT_TRACKS;
  const blip = useBlip(sound);
  const notch = useRef(-1);
  const { ref, running, visible } = useAutoplay(autoplay);
  // Which track and how far into it, kept together so a track change and
  // the time reset can never land in two different renders.
  const [pos, setPos] = useState({ i: 0, e: 75 });
  const [playing, setPlaying] = useState(false);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const bar = useRef<HTMLDivElement>(null);

  const track = TRACKS[pos.i % TRACKS.length];
  // The record's label is cut from the cover. On a skip it changes a beat
  // late, while the record is tucked behind the sleeve.
  const [label, setLabel] = useState(0);
  useEffect(() => {
    const t = window.setTimeout(() => setLabel(pos.i), 270);
    return () => clearTimeout(t);
  }, [pos.i]);
  const progress = Math.min(1, pos.e / track.length);

  const count = TRACKS.length;
  const lengths = useRef<number[]>([]);
  lengths.current = TRACKS.map((t) => t.length);
  const next = useCallback(() => setPos((p) => ({ i: (p.i + 1) % count, e: 0 })), [count]);
  // Like every player: early in a track, go back one; later, restart it.
  const prev = useCallback(
    () => setPos((p) => (p.e > 3 ? { i: p.i, e: 0 } : { i: (p.i + count - 1) % count, e: 0 })),
    [count],
  );

  // The clock. It ticks only while playing and on screen; a drag on the
  // scrubber owns the position until it lets go. At the end, the next track.
  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(100, now - last) / 1000;
      last = now;
      if (!draggingRef.current) {
        setPos((p) => {
          const e = p.e + dt;
          const len = lengths.current[p.i] ?? 180;
          return e >= len ? { i: (p.i + 1) % lengths.current.length, e: 0 } : { i: p.i, e };
        });
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible]);

  // Autoplay: press play, then skip to the next track every 5 seconds.
  // Stopping it leaves the player exactly as it is.
  useEffect(() => {
    if (!running) return;
    const start = window.setTimeout(() => setPlaying(true), 300);
    const skip = window.setInterval(next, 5200);
    return () => {
      clearTimeout(start);
      clearInterval(skip);
    };
  }, [running, next]);

  const seekFromPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = bar.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    // a detent tick each time the thumb crosses a 10-second mark
    const n = Math.floor((f * track.length) / 10);
    if (n !== notch.current) {
      if (notch.current !== -1) blip({ f: 1900, d: 0.012, g: 0.022, type: "triangle" });
      notch.current = n;
    }
    setPos((p) => ({ i: p.i, e: Math.min(track.length - 0.5, f * track.length) }));
  };
  const skipTick = (dir: 1 | -1) => {
    blip({ f: 3000, noise: true, d: 0.014, g: 0.035 });
    blip({ f: dir > 0 ? 880 : 660, d: 0.03, g: 0.025, type: "triangle", at: 0.01 });
  };
  const endDrag = () => {
    draggingRef.current = false;
    setDragging(false);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={ref}
        className="np"
        data-playing={playing}
        style={{ "--np-accent": accent } as CSSProperties}
      >
        {/* The sleeves and the record. Every sleeve is always there; its role
            (current, or waiting on the left or the right) is what moves it. */}
        <div className="np-stage" aria-hidden>
          <div className="np-disc" data-n={pos.i % 3}>
            {/* 33⅓ rpm is 200° a second: the record's angle IS the elapsed time */}
            <span className="np-disc-spin" style={{ transform: `rotate(${f2((pos.e * 200) % 360)}deg)` }}>
              <span className="np-label" style={{ backgroundImage: `url("${TRACKS[label % count]?.cover ?? track.cover}")` }} />
            </span>
          </div>
          {TRACKS.map((t, i) => (
            <Cover key={t.title} track={t} role={ROLES[(i - pos.i + count) % count] ?? "next"} />
          ))}
        </div>

        <div className="np-side">
          <div className="np-row">
            <div className="np-meta" aria-live="polite">
              <div key={track.title} className="np-meta-in">
                <div className="np-title">
                  <span>{track.title}</span>
                  <span className="np-eq" aria-hidden>
                    <i /><i /><i /><i /><i />
                  </span>
                </div>
                <div className="np-artist">{track.artist}</div>
              </div>
            </div>
            <div className="np-controls">
              <button type="button" className="np-skip" aria-label="Previous track" onClick={() => { skipTick(-1); prev(); }}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <rect x="2" y="2.5" width="1.6" height="9" rx=".6" />
                  <path d="M11.6 2.9v8.2a.6.6 0 0 1-.92.5L4.9 7.5a.6.6 0 0 1 0-1l5.78-4.1a.6.6 0 0 1 .92.5Z" />
                </svg>
              </button>
              <button
                type="button"
                className="np-play"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => {
                  // play: a soft click that rises; pause: one that falls
                  blip({ f: 2400, noise: true, d: 0.018, g: 0.04 });
                  blip(playing ? { f: 620, to: 420, d: 0.05, g: 0.03 } : { f: 420, to: 640, d: 0.05, g: 0.03 });
                  setPlaying((v) => !v);
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="np-ico-pause">
                  <rect x="3" y="2.2" width="2.6" height="9.6" rx=".9" />
                  <rect x="8.4" y="2.2" width="2.6" height="9.6" rx=".9" />
                </svg>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="np-ico-play">
                  <path d="M4 2.6v8.8a.8.8 0 0 0 1.2.7l7-4.4a.8.8 0 0 0 0-1.4l-7-4.4a.8.8 0 0 0-1.2.7Z" />
                </svg>
              </button>
              <button type="button" className="np-skip" aria-label="Next track" onClick={() => { skipTick(1); next(); }}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <rect x="10.4" y="2.5" width="1.6" height="9" rx=".6" />
                  <path d="M2.4 2.9v8.2a.6.6 0 0 0 .92.5L9.1 7.5a.6.6 0 0 0 0-1L3.32 2.4a.6.6 0 0 0-.92.5Z" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={bar}
            className="np-scrub"
            data-dragging={dragging}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={track.length}
            aria-valuenow={Math.floor(pos.e)}
            aria-valuetext={`${mmss(pos.e)} of ${mmss(track.length)}`}
            style={{ "--np-p": progress } as CSSProperties}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              draggingRef.current = true;
              setDragging(true);
              notch.current = -1;
              blip({ f: 2800, noise: true, d: 0.016, g: 0.03 });
              seekFromPointer(e);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) seekFromPointer(e);
            }}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={(e) => {
              const len = track.length;
              let v: number | null = null;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") v = pos.e + 5;
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") v = pos.e - 5;
              else if (e.key === "Home") v = 0;
              else if (e.key === "End") v = len - 1;
              if (v === null) return;
              e.preventDefault();
              const c = Math.min(len - 0.5, Math.max(0, v));
              blip({ f: 1900, d: 0.012, g: 0.022, type: "triangle" });
              setPos((p) => ({ i: p.i, e: c }));
            }}
          >
            <span className="np-track" />
            <span className="np-fill" />
            <span className="np-thumb" />
          </div>
          <div className="np-times" aria-hidden>
            <span>{mmss(pos.e)}</span>
            <span>{mmss(track.length)}</span>
          </div>

        </div>
      </div>
    </>
  );
}


/* ---------------------------------------------------------------- sleeves */

// Where a sleeve is: in front, or waiting off to the right (next) or the left (prev).
const ROLES = ["current", "next", "prev"] as const;

// A sleeve: the photograph, and the title and artist set on it in type
// (never baked into the picture, so any cover works and any language fits).
function Cover({ track, role }: { track: Track; role: (typeof ROLES)[number] }) {
  return (
    <div className="np-art" data-role={role} style={{ "--np-sleeve-ink": track.ink ?? "#fff" } as CSSProperties}>
      <img src={track.cover} alt="" draggable={false} decoding="async" />
      <span className="np-art-type">
        <b>{track.title}</b>
        <span>{track.artist}</span>
      </span>
    </div>
  );
}

/**
 * Autoplay that politely gets out of the way. Runs only while the block is on
 * screen, nobody's pointer is over it and no keyboard focus is inside it.
 * Stops the instant someone arrives; starts again 1.5s after they leave.
 * (Mouse clicks don't count as focus, or a click would stop it for good.)
 */
function useAutoplay(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Element | null;
      let keyboard = true;
      try {
        keyboard = !!target?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, visible, running: enabled && visible && idle && !reduced };
}

const css = `
.np {
  --np-accent: #17181a;
  --np-ink: #17181a;
  --np-rail: rgb(0 0 0 / .1);
  --np-peek: 22px;
  position: relative;
  box-sizing: border-box;
  width: 320px;
  color: var(--np-ink);
  font-family: inherit;
}
.np[data-playing="true"] { --np-peek: 82px; }
.np *, .np *::before, .np *::after { box-sizing: border-box; }

/* The stage: the sleeve on the left, the record behind it, out to the right. */
.np-stage { position: relative; height: 176px; }

/* The record. It lives behind the sleeve and slides out by --np-peek. On a
   new track it ducks back into the sleeve and springs out again (three
   names for one animation, so each change of track restarts it). */
.np-disc {
  position: absolute; left: 44px; top: 5px; width: 166px; height: 166px; border-radius: 50%;
  transform: translateX(var(--np-peek));
  transition: transform 640ms cubic-bezier(.3, 1.35, .45, 1);
  box-shadow: 0 1px 2px rgb(0 0 0 / .3), 0 16px 26px -16px rgb(0 0 0 / .55);
}
.np-disc[data-n="0"] { animation: np-duck-a 940ms; }
.np-disc[data-n="1"] { animation: np-duck-b 940ms; }
.np-disc[data-n="2"] { animation: np-duck-c 940ms; }
@keyframes np-duck-a { 0% { transform: translateX(var(--np-peek)); animation-timing-function: cubic-bezier(.5, 0, .9, .5); } 30% { transform: translateX(0); animation-timing-function: cubic-bezier(.3, 1.35, .45, 1); } 100% { transform: translateX(var(--np-peek)); } }
@keyframes np-duck-b { 0% { transform: translateX(var(--np-peek)); animation-timing-function: cubic-bezier(.5, 0, .9, .5); } 30% { transform: translateX(0); animation-timing-function: cubic-bezier(.3, 1.35, .45, 1); } 100% { transform: translateX(var(--np-peek)); } }
@keyframes np-duck-c { 0% { transform: translateX(var(--np-peek)); animation-timing-function: cubic-bezier(.5, 0, .9, .5); } 30% { transform: translateX(0); animation-timing-function: cubic-bezier(.3, 1.35, .45, 1); } 100% { transform: translateX(var(--np-peek)); } }
.np-disc-spin {
  position: absolute; inset: 0; border-radius: 50%; display: grid; place-items: center;
  background:
    radial-gradient(circle, transparent 0 96.5%, rgb(255 255 255 / .1) 97% 98%, #0b0b0c 98.5%),
    radial-gradient(circle, #0b0b0c 0 20.5%, transparent 21% 44%, rgb(0 0 0 / .55) 44.5% 45.5%, transparent 46% 69%, rgb(0 0 0 / .55) 69.5% 70.5%, transparent 71%),
    repeating-radial-gradient(circle, #0d0d0f 0 .7px, #1b1b1e .7px 1.5px);
}
/* light on the grooves: it stays put while the record turns under it */
.np-disc::after {
  content: ""; position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
  background: conic-gradient(from 24deg, transparent 0 6%, rgb(255 255 255 / .2) 12.5%, transparent 19% 55%, rgb(255 255 255 / .13) 62.5%, transparent 70%);
  -webkit-mask-image: radial-gradient(circle, transparent 0 19%, #000 19.5%);
  mask-image: radial-gradient(circle, transparent 0 19%, #000 19.5%);
}
/* the label is cut from the cover, so you can see the record turn */
.np-label {
  position: relative; width: 60px; height: 60px; border-radius: 50%;
  background: #26262a center / 190% no-repeat;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .5), inset 0 0 0 1px rgb(255 255 255 / .12), inset 0 0 12px rgb(0 0 0 / .3);
}
/* the spindle hole, in its paper ring */
.np-label::after { content: ""; position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; border-radius: 50%; background: #e9e9ea; box-shadow: 0 0 0 4.5px rgb(12 12 14 / .92); }

/* The sleeves. One is in front; the others wait off to a side, turned and
   small and unseen. A skip only changes the roles: the one leaving goes
   quickly, the one arriving springs in and overshoots a little. */
.np-art {
  position: absolute; left: 30px; top: 0; width: 176px; height: 176px;
  border-radius: 5px; overflow: hidden; isolation: isolate; z-index: 1;
  background: #1b1c1e;
  opacity: 0;
  transform: translateX(54%) rotate(8deg) scale(.8);
  transition: transform 340ms cubic-bezier(.5, 0, .9, .5), opacity 220ms ease 60ms;
  box-shadow: 0 1px 2px rgb(0 0 0 / .2), 0 20px 30px -20px rgb(0 0 0 / .6);
}
.np-art[data-role="prev"] { transform: translateX(-58%) rotate(-9deg) scale(.8); }
.np-art[data-role="current"] {
  z-index: 2; opacity: 1; transform: none;
  transition: transform 680ms cubic-bezier(.3, 1.4, .45, 1), opacity 160ms ease;
}
/* a sleeve's sheen and edge, over the art */
.np-art::after {
  content: ""; position: absolute; inset: 0; z-index: 2; border-radius: inherit; pointer-events: none;
  background: linear-gradient(to left, rgb(0 0 0 / .28), rgb(0 0 0 / 0) 5px), linear-gradient(150deg, rgb(255 255 255 / .12), rgb(255 255 255 / 0) 34%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .09), inset -1px 0 0 rgb(0 0 0 / .35);
}
.np-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
/* the title, set on the sleeve */
.np-art-type {
  position: absolute; z-index: 1; left: 12px; top: 11px; right: 12px;
  display: flex; flex-direction: column;
  color: var(--np-sleeve-ink, #fff);
  font-size: 10px; line-height: 13px; letter-spacing: .01em;
}
.np-art-type b { font-weight: 600; }
.np-art-type span { opacity: .72; }

.np-side { position: relative; margin-top: 18px; }
.np-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 40px; }

.np-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 11px; flex: none; }
.np-eq i { display: block; width: 2px; height: 12px; border-radius: 1px; background: var(--np-ink); transform-origin: 50% 100%; transform: scaleY(var(--r, .5)); transition: transform 300ms ease; }
.np-eq i:nth-child(1) { --r: .55; --d: 540ms; --dl: -120ms; }
.np-eq i:nth-child(2) { --r: 1;   --d: 700ms; --dl: -380ms; }
.np-eq i:nth-child(3) { --r: .7;  --d: 460ms; --dl: -60ms; }
.np-eq i:nth-child(4) { --r: .85; --d: 780ms; --dl: -500ms; }
.np-eq i:nth-child(5) { --r: .45; --d: 610ms; --dl: -240ms; }
.np[data-playing="true"] .np-eq i { animation: np-eq var(--d) ease-in-out var(--dl) infinite alternate; }
@keyframes np-eq { from { transform: scaleY(.22); } to { transform: scaleY(1); } }

.np-meta { min-width: 0; flex: 1; height: 40px; overflow: hidden; }
.np-meta-in { animation: np-in 420ms cubic-bezier(.3, 1.3, .5, 1) both; }
@keyframes np-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.np-title { display: flex; align-items: center; gap: 9px; font-size: 18px; font-weight: 500; line-height: 22px; letter-spacing: -0.02em; white-space: nowrap; }
.np-title > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.np-artist { margin-top: 2px; font-size: 13px; line-height: 16px; color: color-mix(in srgb, var(--np-ink) 58%, transparent); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.np-scrub {
  --np-p: 0;
  position: relative;
  margin-top: 12px;
  height: 16px;
  cursor: pointer;
  touch-action: none;
  outline: none;
  border-radius: 8px;
}
.np-scrub:focus-visible { outline: 2px solid var(--np-accent); outline-offset: 2px; }
.np-track, .np-fill { position: absolute; left: 0; top: 50%; height: 3px; margin-top: -1.5px; border-radius: 2px; }
.np-track { right: 0; background: var(--np-rail); }
.np-fill { width: calc(var(--np-p) * 100%); background: var(--np-ink); }
.np-thumb {
  position: absolute; top: 50%; left: calc(var(--np-p) * 100%);
  width: 12px; height: 12px; margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .16), 0 1px 3px rgb(0 0 0 / .18);
  transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1);
}
.np-scrub:hover .np-thumb, .np-scrub:focus-visible .np-thumb { transform: scale(1.15); }
.np-scrub[data-dragging="true"] .np-thumb { transform: scale(1.35); }

.np-times {
  display: flex; justify-content: space-between;
  margin-top: 3px;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 11px; line-height: 1;
  color: color-mix(in srgb, var(--np-ink) 58%, transparent);
  font-variant-numeric: tabular-nums;
}

.np-controls { display: flex; align-items: center; gap: 4px; flex: none; margin-right: -6px; }
.np-controls button {
  display: grid; place-items: center;
  padding: 0; border: 0; margin: 0;
  font: inherit; color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 220ms cubic-bezier(.3, 1.4, .5, 1), background-color 160ms ease;
}
.np-controls button:active { transform: scale(.92); }
.np-controls button:focus-visible { outline: 2px solid var(--np-accent); outline-offset: 2px; }
.np-controls svg { display: block; fill: currentColor; }
.np-skip { width: 32px; height: 32px; border-radius: 50%; background: transparent; color: var(--np-ink); }
.np-skip:hover { background: color-mix(in srgb, var(--np-ink) 7%, transparent); }
.np-controls .np-play { position: relative; width: 40px; height: 40px; border-radius: 50%; background: var(--np-accent); color: #fff; box-shadow: 0 1px 2px rgb(0 0 0 / .16), 0 8px 16px -10px var(--np-accent); }
.np-play svg { grid-area: 1 / 1; transition: opacity 160ms ease, transform 260ms cubic-bezier(.3, 1.4, .5, 1); }
.np-ico-play { transform: translateX(1px); }
.np[data-playing="true"] .np-ico-play { opacity: 0; transform: translateX(1px) scale(.6); }
.np[data-playing="false"] .np-ico-pause { opacity: 0; transform: scale(.6); }

@media (prefers-reduced-motion: reduce) {
  .np[data-playing="true"] .np-eq i { animation: none; }
  .np-meta-in { animation: none; }
  .np-art, .np-art[data-role="current"] { transition: opacity 160ms ease; transform: none; }
  .np-disc, .np-disc[data-n] { transition: none; animation: none; }
  .np-disc-spin { transform: none !important; }
  .np-thumb, .np-play svg, .np-controls button { transition: none; }
  .np-eq i { transition: none; }
}
`;
