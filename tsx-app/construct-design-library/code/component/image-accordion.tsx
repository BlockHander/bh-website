"use client";
// Construct Design · image-accordion. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=image-accordion

/**
 * IMAGE ACCORDION
 *
 * Five photographs from one journey, side by side in slim strips. Point at
 * one and it springs open while the others make room; its caption slides up
 * line by line (how far north, where, what, for how long, from how much).
 * The photograph isn't squashed as the strip grows: it is always laid out at
 * the open width and the strip uncovers it, so opening one feels like
 * pulling back a curtain. A closed strip shows the middle slice of its
 * picture, so use photographs whose subject stands on the centre line. Inside
 * the open one the photograph drifts a little against your pointer and
 * creeps closer, slowly, for as long as it stays open.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The five
 * photographs are yours to replace: pass your own `places`.
 *
 *   <ImageAccordion onOpen={(place) => track(place.title)} />
 *
 * Props
 *   places     { id, title, short, lat, what, nights, price, image }[]   five North Atlantic places,
 *              `image` is a portrait picture URL                         /design/components/image-accordion/<id>.webp
 *   count      how many of them to show, 3 to 5                          5
 *   motion     "springy" | "smooth"                                      "springy"
 *   autoplay   opens the next place every few seconds when               true
 *              nobody is pointing at it
 *   onOpen     called with the place when one opens
 *   sound      a soft airy swish, pitched by the strip, as one springs
 *              open (never for the autoplay; silent under
 *              <html data-cd-mute="1">)                                  true
 *
 * Autoplay runs only while it's on screen; a hover or a keyboard focus takes
 * over at once, and it waits 2s after you leave.
 *
 * Keyboard: Tab into the strips, ← / → move between them (focus opens one),
 * Home / End jump to the ends. Reduced motion: strips change width without
 * a spring, captions fade, no drift, no creep, no autoplay.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";

type Place = {
  id: string;
  title: string; //  the name on the open strip
  short: string; //  the name up the side of a closed one
  lat: string; //    how far north
  what: string;
  nights: number;
  price: string;
  image: string; //  a portrait photograph, subject on the centre line
};

type Props = {
  places?: Place[];
  count?: number;
  motion?: "springy" | "smooth";
  autoplay?: boolean;
  onOpen?: (place: Place) => void;
  sound?: boolean;
};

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


const PLACES: Place[] = [
  { id: "faroe", title: "Faroe Islands", short: "Faroe", lat: "62° N", what: "Turf roofs above the sea", nights: 5, price: "€1,480", image: "/design/components/image-accordion/faroe.webp" },
  { id: "iceland", title: "Iceland", short: "Iceland", lat: "63° N", what: "The black south coast", nights: 6, price: "€1,920", image: "/design/components/image-accordion/iceland.webp" },
  { id: "lofoten", title: "Lofoten", short: "Lofoten", lat: "68° N", what: "A cabin on the fjord", nights: 5, price: "€1,640", image: "/design/components/image-accordion/lofoten.webp" },
  { id: "skye", title: "Isle of Skye", short: "Skye", lat: "57° N", what: "The single-track road north", nights: 4, price: "€980", image: "/design/components/image-accordion/skye.webp" },
  { id: "madeira", title: "Madeira", short: "Madeira", lat: "32° N", what: "Lighthouses and levadas", nights: 7, price: "€1,150", image: "/design/components/image-accordion/madeira.webp" },
];

// Geometry: the root's width, the gap, and how much more an open strip takes.
const W = 396;
const GAP = 5;
const GROW = 5.4;

export default function ImageAccordion({
  places: all = PLACES,
  count = 5,
  motion = "springy",
  autoplay = true,
  onOpen,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const places = all.slice(0, Math.max(3, Math.min(5, Math.round(count))));
  const n = places.length;
  const [open, setOpen] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const { idle } = useIdle(root, autoplay);

  // The open strip's width: the photograph is laid out this wide in every
  // strip, so a strip that grows uncovers it rather than stretching it.
  const full = ((W - (n - 1) * GAP) * GROW) / (GROW + n - 1);

  const openRef = useRef(open);
  openRef.current = open;
  const show = useCallback(
    (i: number) => {
      if (openRef.current === i) return;
      openRef.current = i;
      blip({ f: 1200 + i * 220, d: 0.04, g: 0.02, noise: true });
      setOpen(i);
      if (places[i]) onOpen?.(places[i]);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onOpen, blip, all, n],
  );

  useEffect(() => {
    if (open >= n) setOpen(0);
  }, [n, open]);

  // Autoplay: the next place every 3.4s.
  useEffect(() => {
    if (!idle) return;
    const t = window.setInterval(() => setOpen((o) => (o + 1) % n), 3400);
    return () => clearInterval(t);
  }, [idle, n]);

  const onKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    let j: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j === null) return;
    e.preventDefault();
    buttons.current[j]?.focus();
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ia"
        data-motion={motion}
        role="group"
        aria-label="Places"
        style={{ "--ia-full": `${full.toFixed(1)}px`, "--ia-grow": GROW } as CSSProperties}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--ia-px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          e.currentTarget.style.setProperty("--ia-py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty("--ia-px", "0");
          e.currentTarget.style.setProperty("--ia-py", "0");
        }}
      >
        {places.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            className="ia-strip"
            data-open={i === open}
            tabIndex={i === open ? 0 : -1}
            aria-expanded={i === open}
            aria-label={`${p.title}. ${p.what}, ${p.nights} nights, from ${p.price}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
            onFocus={() => show(i)}
            onClick={() => show(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="ia-art" aria-hidden>
              <span className="ia-drift">
                <img className="ia-img" src={p.image} alt="" draggable={false} decoding="async" />
              </span>
            </span>
            <span className="ia-shade" aria-hidden />
            <span className="ia-num" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="ia-side" aria-hidden>
              {p.short}
            </span>
            <span className="ia-fare" aria-hidden>
              <span>{p.nights} nights from</span>
              <b>{p.price}</b>
            </span>
            <span className="ia-cap" aria-hidden>
              <span className="ia-lat">{p.lat}</span>
              <span className="ia-title">{p.title}</span>
              <span className="ia-what">{p.what}</span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. Comes back 2s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2000);
    };
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            update();
          });
    if (io) io.observe(el);
    else seen = true;
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return { idle };
}


const css = `
.ia {
  --ia-full: 216px;
  --ia-grow: 5.4;
  --ia-px: 0;
  --ia-py: 0;
  --ia-ease: cubic-bezier(.3, 1.22, .4, 1);
  --ia-dur: 680ms;
  display: flex;
  gap: ${GAP}px;
  width: ${W}px;
  height: 288px;
  font-family: inherit;
}
.ia[data-motion="smooth"] { --ia-ease: cubic-bezier(.65, 0, .25, 1); --ia-dur: 560ms; }
.ia *, .ia *::before, .ia *::after { box-sizing: border-box; }

.ia-strip {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  margin: 0; padding: 0; border: 0;
  border-radius: 14px;
  background: #1a1a1a;
  color: #fff;
  font: inherit;
  text-align: left;
  overflow: hidden;
  isolation: isolate;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  box-shadow: 0 1px 2px rgb(0 0 0 / .12), 0 14px 24px -18px rgb(0 0 0 / .5);
  transition: flex-grow var(--ia-dur) var(--ia-ease), box-shadow 400ms ease;
}
.ia-strip[data-open="true"] {
  flex-grow: var(--ia-grow);
  box-shadow: 0 1px 2px rgb(0 0 0 / .14), 0 26px 36px -22px rgb(0 0 0 / .62);
}
.ia-strip:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }

/* THE TRICK: the photograph is always as wide as an open strip, centred, so
   a growing strip uncovers more of the same picture instead of stretching it. */
.ia-art {
  position: absolute; top: 0; bottom: 0; left: 50%;
  width: var(--ia-full);
  transform: translateX(-50%) scale(1.14);
  transition: transform 900ms var(--ia-ease), filter 500ms ease;
  filter: saturate(.8) brightness(.78);
}
.ia-strip[data-open="true"] .ia-art { transform: translateX(-50%) scale(1); filter: none; }
.ia-strip:not([data-open="true"]):hover .ia-art { filter: saturate(.92) brightness(.92); }
/* inside the open strip the photograph leans away from the pointer… */
.ia-drift { position: absolute; inset: -5px -8px; transition: transform 700ms cubic-bezier(.2, .8, .3, 1); }
.ia-strip[data-open="true"] .ia-drift { transform: translate3d(calc(var(--ia-px) * -7px), calc(var(--ia-py) * -4px), 0); }
/* …and creeps closer for as long as it stays open */
.ia-img { display: block; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.ia-strip[data-open="true"] .ia-img { animation: ia-creep 9s cubic-bezier(.2, .6, .3, 1) both; }
@keyframes ia-creep { from { transform: scale(1); } to { transform: scale(1.07); } }

.ia-shade {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; border-radius: inherit;
  background:
    linear-gradient(to top, rgb(8 9 11 / .78), rgb(8 9 11 / .3) 34%, transparent 56%),
    linear-gradient(to bottom, rgb(8 9 11 / .42), transparent 26%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .09);
}

.ia-num {
  position: absolute; z-index: 2; left: 0; top: 13px;
  width: calc(var(--ia-full) / var(--ia-grow)); /* a closed strip's width: centred there, and it stays put as the strip opens */
  text-align: center;
  font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10.5px; font-weight: 500; line-height: 14px;
  color: rgb(255 255 255 / .86);
  transition: transform 500ms var(--ia-ease);
}
.ia-strip[data-open="true"] .ia-num { transform: translateX(3px); }

.ia-side {
  position: absolute; z-index: 2; left: 50%; bottom: 15px;
  writing-mode: vertical-rl; transform: translateX(-50%) rotate(180deg);
  font-size: 12px; font-weight: 500; letter-spacing: .01em; white-space: nowrap;
  color: rgb(255 255 255 / .92);
  transition: opacity 260ms ease 220ms;
}
.ia-strip[data-open="true"] .ia-side { opacity: 0; transition: opacity 120ms ease; }

/* what it costs: plain type in the corner, no chip */
.ia-fare {
  position: absolute; z-index: 2; right: 16px; top: 13px;
  display: flex; align-items: baseline; gap: 5px; white-space: nowrap;
  font-size: 11.5px; line-height: 14px; color: rgb(255 255 255 / .8);
  opacity: 0; transform: translateY(-8px);
  transition: opacity 120ms ease, transform 160ms ease;
}
.ia-fare b { font-size: 13px; font-weight: 500; color: #fff; font-variant-numeric: tabular-nums; }
.ia-strip[data-open="true"] .ia-fare { opacity: 1; transform: none; transition: opacity 320ms ease 300ms, transform 560ms cubic-bezier(.3, 1.4, .5, 1) 300ms; }

/* The caption: three lines, each sliding up a beat after the one before. */
.ia-cap {
  position: absolute; z-index: 2; left: 16px; bottom: 16px;
  width: calc(var(--ia-full) - 32px);
  display: flex; flex-direction: column;
  pointer-events: none;
}
.ia-cap > * { opacity: 0; transform: translateY(14px); transition: opacity 120ms ease, transform 160ms ease; }
.ia-strip[data-open="true"] .ia-cap > * { opacity: 1; transform: none; transition: opacity 320ms ease, transform 560ms cubic-bezier(.3, 1.4, .5, 1); }
.ia-strip[data-open="true"] .ia-lat { transition-delay: 160ms; }
.ia-strip[data-open="true"] .ia-title { transition-delay: 210ms; }
.ia-strip[data-open="true"] .ia-what { transition-delay: 260ms; }
.ia-lat { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10.5px; font-weight: 500; line-height: 14px; letter-spacing: .04em; color: rgb(255 255 255 / .78); }
.ia-title { margin-top: 4px; font-size: 25px; font-weight: 500; line-height: 28px; letter-spacing: -0.025em; white-space: nowrap; }
.ia-what { margin-top: 3px; font-size: 12.5px; line-height: 17px; color: rgb(255 255 255 / .82); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ia-strip { transition: flex-grow 200ms ease; }
  .ia-art, .ia-strip[data-open="true"] .ia-art { transform: translateX(-50%); transition: filter 200ms ease; }
  .ia-drift, .ia-strip[data-open="true"] .ia-drift { transform: none; transition: none; }
  .ia-strip[data-open="true"] .ia-img { animation: none; }
  .ia-cap > *, .ia-strip[data-open="true"] .ia-cap > *, .ia-fare, .ia-strip[data-open="true"] .ia-fare { transform: none; transition: opacity 200ms ease; }
}
`;
