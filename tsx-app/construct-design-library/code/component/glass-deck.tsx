"use client";
// Construct Design · glass-deck. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glass-deck

/**
 * GLASS DECK
 *
 * A stack of glass cards to sort with a flick. Each card is a slab of deep,
 * saturated glass with clouds of colour drifting inside it like ink in water;
 * they bend at the rounded rim, with a faint colour fringe, the way they
 * would through real glass. Drag the top card: it tilts with your hand and turns a little in
 * 3D, a "Keep" or
 * "Skip" badge fades in by direction, and the card behind rises to meet it.
 * Throw it past the threshold (or flick it fast) and it flies off; let go
 * short and it springs back, carrying your speed. When the deck runs out,
 * "Shuffle again" deals a fresh one. It clicks as the drag crosses the
 * line where it will count, and lets out a short whoosh when thrown.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <GlassDeck onSwipe={(card, dir) => save(card.id, dir === "right")} />
 *
 * Props
 *   cards      the cards: { id, title, note, meta }        five app ideas
 *   palette    "vivid" | "ocean" | "silver"                "vivid"
 *   threshold  how far to drag before it counts, in px     100
 *   autoplay   sorts itself while nobody's there           true
 *   onSwipe    called with (card, "left" | "right")
 *   sound      ticks and a whoosh on your own sorts (never on autoplay)  true
 *
 * Autoplay: while it's on screen and nobody's pointing at it or focused in
 * it, it throws a card every couple of seconds and shuffles when it runs out.
 * A hover or a focus takes over at once; it waits 1.5s after you leave.
 *
 * Keyboard: focus the top card and press ← to skip, → to keep; the Skip and
 * Keep buttons do the same. Each sort is announced. Touch: horizontal drags
 * sort, vertical swipes still scroll the page.
 * Reduced motion: cards leave and arrive with a quick fade, no springs, and
 * the smoke holds still.
 * The bending rim is an SVG filter (a displacement map drawn once on a
 * canvas); without it the cards keep their glass edge and colour.
 */

import {
  useCallback,
  useEffect,
  useId,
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

type Card = { id: string; title: string; note: string; meta: string };
type Dir = "left" | "right";

type Props = {
  cards?: Card[];
  palette?: "vivid" | "ocean" | "silver";
  threshold?: number;
  autoplay?: boolean;
  onSwipe?: (card: Card, dir: Dir) => void;
  sound?: boolean;
};

const IDEAS: Card[] = [
  { id: "plant", title: "Plant Diary", note: "Point your camera at a plant. It learns the light it gets and tells you when to water.", meta: "About 2 weeks to build" },
  { id: "tram", title: "Night Tram", note: "Live departures for the last trams home, saved for when the signal drops.", meta: "About 3 weeks to build" },
  { id: "split", title: "Split the Bill", note: "Snap the receipt, tap who had what, and everyone gets their share in one message.", meta: "About 1 week to build" },
  { id: "pasta", title: "Pasta Timer", note: "Every shape from farfalle to fusilli, timed to the minute, with a nudge to save the water.", meta: "A weekend to build" },
  { id: "run", title: "Run Club", note: "Find people near you who run your pace, and join their next loop of the park.", meta: "About 4 weeks to build" },
]

// Each card's colour, deep to bright: the shade, the body, the cloud, the light.
const SILK: Record<string, string[][]> = {
  vivid: [
    ["#06281d", "#0b6b45", "#33d17a", "#c9ffe0"],
    ["#061445", "#1640e0", "#5d8bff", "#dfe8ff"],
    ["#3a0806", "#c8261a", "#ff7a45", "#ffe0cc"],
    ["#002a30", "#00707e", "#2fd0c8", "#d8fffb"],
    ["#0d0d0e", "#2c2c30", "#8c8c94", "#f0f0f2"],
  ],
  ocean: [["#061445", "#1640e0", "#5d8bff", "#dfe8ff"]],
  silver: [["#2a2a2e", "#6b6b72", "#c4c4ca", "#ffffff"]],
}

// The glass card's size, and how wide its bending rim is.
const W = 220;
const H = 210;
const R = 22;
const RIM = 24;
const BEND = -40; // px the rim pulls the silk in by, at the very edge

const LEAVE_MS = 300;

export default function GlassDeck({ cards = IDEAS, palette = "vivid", threshold = 100, autoplay = true, onSwipe, sound = true }: Props) {
  const blip = useBlip(sound);
  // Sounds for the person's own sorting: a click as the drag crosses the
  // line, a short whoosh when a card is thrown, a soft knock when it snaps back.
  const past = useRef(false);
  const whoosh = () => {
    blip({ f: 1500, noise: true, d: 0.06, g: 0.035 });
    blip({ f: 700, to: 340, d: 0.05, g: 0.018, type: "triangle", at: 0.01 });
  };
  const silks = SILK[palette] ?? SILK.vivid;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const lens = useLens();
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [index, setIndex] = useState(0); // how many have been sorted
  const [kept, setKept] = useState(0);
  const [deal, setDeal] = useState(0); // bumps on shuffle, replays the deal-in
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<number, HTMLDivElement>());
  const pos = useRef({ x: 0, y: 0, r: 0 });
  const drag = useRef<{ id: number; sx: number; sy: number; low: boolean; samples: [number, number, number][] } | null>(null);
  const stopSpring = useRef<() => void>(() => {});
  const leaving = useRef(false);
  const refocus = useRef(false);
  const reduced = useRef(false);
  const shuffleBtn = useRef<HTMLButtonElement>(null);

  const remaining = order.slice(index);
  const top = remaining[0];
  const empty = remaining.length === 0;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      stopSpring.current();
    };
  }, []);

  const setVar = (name: string, v: number) => root.current?.style.setProperty(name, v.toFixed(4));

  // Paint the top card where the hand has it; everything else follows from x.
  const paint = useCallback(() => {
    const el = top === undefined ? null : els.current.get(top);
    const { x, y, r } = pos.current;
    if (el) el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg) ${turn(x)}`;
    const p = Math.min(1, Math.abs(x) / threshold);
    setVar("--lift", p);
    setVar("--keep", Math.max(0, Math.min(1, x / threshold)));
    setVar("--skip", Math.max(0, Math.min(1, -x / threshold)));
  }, [top, threshold]);

  const live = (on: boolean) => root.current?.setAttribute("data-live", String(on));

  // A new top card (after a sort or a shuffle) starts from rest.
  useLayoutEffect(() => {
    pos.current = { x: 0, y: 0, r: 0 };
    setVar("--lift", 0);
    setVar("--keep", 0);
    setVar("--skip", 0);
    if (refocus.current) {
      refocus.current = false;
      if (top !== undefined) els.current.get(top)?.focus({ preventScroll: true });
      else shuffleBtn.current?.focus({ preventScroll: true });
    }
  }, [top, deal]);

  const leave = useCallback(
    (dir: Dir, vx = 0, vy = 0) => {
      if (top === undefined || leaving.current) return;
      leaving.current = true;
      stopSpring.current();
      live(false);
      const el = els.current.get(top);
      const sign = dir === "right" ? 1 : -1;
      const { x, y, r } = pos.current;
      // Fly off along the throw: at least fast enough to clear the box.
      const speed = Math.max(Math.abs(vx), 1.6);
      const dx = sign * Math.max(420, speed * LEAVE_MS * 1.4);
      const dy = y + Math.max(-120, Math.min(120, vy * 220));
      if (el && reduced.current) {
        el.style.transition = `opacity ${LEAVE_MS / 2}ms ease`;
        el.style.opacity = "0";
      } else if (el) {
        el.style.transition = `transform ${LEAVE_MS}ms cubic-bezier(.2,.65,.35,1), opacity ${LEAVE_MS}ms ease-in`;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${r + sign * 16}deg) ${turn(sign * 400)}`;
        el.style.opacity = "0";
      }
      if (x === 0) setVar(dir === "right" ? "--keep" : "--skip", 1);
      setVar("--lift", 1); // the card behind rises the rest of the way
      const card = cards[top];
      setTimeout(() => {
        leaving.current = false;
        if (dir === "right") setKept((k) => k + 1);
        setIndex((i) => i + 1);
        setSaid(`${dir === "right" ? "Kept" : "Skipped"} ${card.title}. ${remaining.length - 1} left.`);
        onSwipe?.(card, dir);
      }, LEAVE_MS);
    },
    [top, cards, onSwipe, remaining.length],
  );

  const springBack = (vx: number, vy: number) => {
    stopSpring.current();
    if (reduced.current) {
      pos.current = { x: 0, y: 0, r: 0 };
      paint();
      live(false);
      return;
    }
    const from = { ...pos.current };
    const low = drag.current?.low ?? false;
    stopSpring.current = spring2(from.x, from.y, vx, vy, (x, y) => {
      pos.current = { x, y, r: tilt(x, low) };
      paint();
    }, () => live(false));
  };

  const tilt = (x: number, low: boolean) => (x / 200) * 12 * (low ? -1 : 1);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (leaving.current || e.button !== 0) return;
    stopSpring.current();
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    const rect = el.getBoundingClientRect();
    drag.current = {
      id: e.pointerId,
      sx: e.clientX - pos.current.x,
      sy: e.clientY - pos.current.y,
      low: e.clientY > rect.top + rect.height * 0.62, // grabbed low: it tips the other way
      samples: [[e.timeStamp, pos.current.x, pos.current.y]],
    };
    live(true);
    root.current?.setAttribute("data-grab", "true");
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const x = e.clientX - d.sx;
    // Up and down is allowed, but it resists: this is a sideways gesture.
    const rawY = e.clientY - d.sy;
    const y = Math.sign(rawY) * rubber(Math.abs(rawY), 60);
    d.samples.push([e.timeStamp, x, y]);
    if (d.samples.length > 6) d.samples.shift();
    pos.current = { x, y, r: tilt(x, d.low) };
    paint();
    const over = Math.abs(x) > threshold;
    if (over !== past.current) {
      past.current = over;
      blip(over ? { f: 1320, d: 0.025, g: 0.03, type: "triangle" } : { f: 880, d: 0.02, g: 0.02, type: "triangle" });
    }
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    root.current?.setAttribute("data-grab", "false");
    const [vx, vy] = velocity(d.samples);
    const { x } = pos.current;
    const flick = Math.abs(vx) > 0.55 && Math.sign(vx) === Math.sign(x) && Math.abs(x) > 16;
    past.current = false;
    if (Math.abs(x) > threshold || flick) {
      drag.current = null;
      whoosh();
      leave(x > 0 ? "right" : "left", vx, vy);
    } else {
      if (Math.abs(x) > 12) blip({ f: 300, to: 220, d: 0.04, g: 0.03, type: "triangle" });
      springBack(vx, vy);
      drag.current = null;
    }
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      refocus.current = true;
      whoosh();
      leave(e.key === "ArrowRight" ? "right" : "left");
    }
  };

  const shuffle = (focus = true) => {
    // Event handler, not render: randomness is fine here.
    const next = cards.map((_, i) => i);
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    els.current.forEach((el) => {
      el.style.transition = "";
      el.style.transform = "";
      el.style.opacity = "";
    });
    refocus.current = focus;
    setOrder(next);
    setIndex(0);
    setKept(0);
    setDeal((n) => n + 1);
    setSaid(`Shuffled. ${cards.length} cards.`);
  };


  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it and
  // nothing in it has focus (and motion is welcome).
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false, over = false, focused = false, t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1500);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => { over = true; clearTimeout(t); update(); };
    const exit = () => { over = false; later(); };
    const fin = () => { focused = true; clearTimeout(t); update(); };
    const fout = (e: FocusEvent) => { focused = el.contains(e.relatedTarget as Node | null); later(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [autoplay]);

  // The demo: wind up a throw like a hand would, let it go, every ~2.2s;
  // mostly keeps, sometimes skips; shuffles when the deck is done. Taken over
  // mid-throw, the card springs back from wherever it got to.
  useEffect(() => {
    if (!idle) return;
    let raf = 0;
    let flying = false;
    const t = window.setTimeout(() => {
      if (empty) return shuffle(false);
      if (top === undefined || leaving.current || drag.current) return;
      const sign = index % 3 === 1 ? -1 : 1;
      const start = performance.now();
      flying = true;
      live(true);
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 420);
        const e = p * p;
        const x = sign * 130 * e;
        pos.current = { x, y: -8 * e, r: tilt(x, false) };
        paint();
        if (p < 1) raf = requestAnimationFrame(step);
        else {
          flying = false;
          leave(sign > 0 ? "right" : "left", sign * 1.4, 0);
        }
      };
      raf = requestAnimationFrame(step);
    }, empty ? 1400 : 2200);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      if (flying) springBack(0, 0);
    };
  }, [idle, index, deal, empty, top]); // eslint-disable-line react-hooks/exhaustive-deps

  const lensed: CSSProperties | undefined = lens ? { filter: `url(#${uid}-lens)` } : undefined;

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="gld" data-live="false" style={{ "--lift": 0, "--keep": 0, "--skip": 0 } as CSSProperties}>
        {lens && <LensFilter id={`${uid}-lens`} map={lens} />}
        <div className="gld-deck" data-deal={deal}>
          {order.map((ci, i) => {
            const depth = i - index;
            if (depth < 0) return null;
            const card = cards[ci];
            const [c1, c2, c3, c4] = silks[ci % silks.length];
            const isTop = depth === 0;
            return (
              <div
                key={`${card.id}-${deal}`}
                ref={(el) => {
                  if (el) els.current.set(ci, el);
                  else els.current.delete(ci);
                }}
                className="gld-card"
                data-depth={Math.min(depth, 3)}
                style={{ "--c1": c1, "--c2": c2, "--c3": c3, "--c4": c4, "--d": depth, "--i": ci, "--deal": order.length - 1 - i, zIndex: 20 - depth } as CSSProperties}
                tabIndex={isTop ? 0 : -1}
                role={isTop ? "group" : undefined}
                aria-roledescription={isTop ? "card" : undefined}
                aria-label={isTop ? `${card.title}: ${card.note} ${card.meta}. ${index + 1} of ${order.length}. Left arrow to skip, right arrow to keep.` : undefined}
                aria-hidden={isTop ? undefined : true}
                onPointerDown={isTop ? onDown : undefined}
                onPointerMove={isTop ? onMove : undefined}
                onPointerUp={isTop ? onUp : undefined}
                onPointerCancel={isTop ? onUp : undefined}
                onLostPointerCapture={isTop ? onUp : undefined}
                onKeyDown={isTop ? onKey : undefined}
              >
                <div className="gld-silk" style={lensed} aria-hidden>
                  <Smoke id={`${uid}-${ci}`} seed={ci + 1} />
                </div>
                <div className="gld-rim" aria-hidden />
                <div className="gld-text">
                  <strong>{card.title}</strong>
                  <span>{card.note}</span>
                </div>
                <div className="gld-foot">
                  <span>{card.meta}</span>
                  <div className="gld-dots" aria-hidden>
                    {order.map((_, n) => (
                      <i key={n} data-on={n === i ? "" : undefined} />
                    ))}
                  </div>
                </div>
                {isTop && (
                  <>
                    <span className="gld-badge gld-badge-keep" aria-hidden>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      Keep
                    </span>
                    <span className="gld-badge gld-badge-skip" aria-hidden>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                        <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
                      </svg>
                      Skip
                    </span>
                  </>
                )}
              </div>
            );
          })}

          {empty && (
            <div className="gld-empty">
              <span className="gld-done" aria-hidden>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <strong>All sorted</strong>
              <span>
                You kept {kept === 0 ? "none" : kept === cards.length ? "every one" : `${kept} of ${cards.length}`}.
              </span>
              <button ref={shuffleBtn} type="button" className="gld-shuffle" onClick={() => {
                // A riffle: three quick ticks.
                [0, 0.04, 0.08].forEach((at, n) => blip({ f: 2200 + n * 300, noise: true, d: 0.016, g: 0.035, at }));
                shuffle();
              }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.3 3.9-3M14 9.5C15 8 16.2 7 17.5 7H21M18 4l3 3-3 3M18 14l3 3-3 3" />
                </svg>
                Shuffle again
              </button>
            </div>
          )}
        </div>

        <div className="gld-bar">
          <button type="button" className="gld-btn gld-btn-skip" aria-label="Skip" disabled={empty} onClick={() => {
              whoosh();
              leave("left");
            }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
            </svg>
          </button>
          <span className="gld-sep" aria-hidden />
          <button type="button" className="gld-btn gld-btn-keep" aria-label="Keep" disabled={empty} onClick={() => {
              whoosh();
              leave("right");
            }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </button>
        </div>
        <span className="gld-sr" aria-live="polite">
          {said}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------- the smoke */

/**
 * What's inside each card: clouds of colour, like smoke in glass. Each cloud
 * is a soft shape torn at the edges by noise (feTurbulence), so it reads as
 * wisps, not a blob. The three layers drift on their own (the CSS moves them);
 * the glass filter bends them at the rim. `seed` keeps each card's smoke its own.
 */
function Smoke({ id, seed }: { id: string; seed: number }) {
  const box = { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "xMidYMid slice" };
  const wisp = (n: number, freq: number, tear: number, soft: number) => (
    <filter id={`${id}-w${n}`} x="-60%" y="-60%" width="220%" height="220%">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="3" seed={seed * 7 + n} result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale={tear} xChannelSelector="R" yChannelSelector="G" />
      <feGaussianBlur stdDeviation={soft} />
    </filter>
  );
  return (
    <>
      <svg {...box} className="gld-layer">
        <defs>
          <radialGradient id={`${id}-sky`} cx=".15" cy=".1" r="1.1">
            <stop offset="0" style={{ stopColor: "var(--c1)" }} />
            <stop offset=".7" style={{ stopColor: "var(--c2)" }} />
            <stop offset="1" style={{ stopColor: "var(--c2)" }} />
          </radialGradient>
          {wisp(1, 0.012, 70, 10)}
          {wisp(2, 0.02, 46, 6)}
          {wisp(3, 0.028, 30, 3.5)}
        </defs>
        <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      </svg>
      <svg {...box} className="gld-layer gld-drift-a">
        <ellipse filter={`url(#${id}-w1)`} cx="150" cy="168" rx="92" ry="62" style={{ fill: "var(--c3)" }} opacity=".85" />
        <ellipse filter={`url(#${id}-w1)`} cx="40" cy="220" rx="70" ry="40" style={{ fill: "var(--c1)" }} opacity=".7" />
      </svg>
      <svg {...box} className="gld-layer gld-drift-b">
        <ellipse filter={`url(#${id}-w2)`} cx="176" cy="120" rx="58" ry="40" style={{ fill: "var(--c4)" }} opacity=".55" />
        <ellipse filter={`url(#${id}-w2)`} cx="90" cy="190" rx="60" ry="26" style={{ fill: "var(--c4)" }} opacity=".35" />
      </svg>
      <svg {...box} className="gld-layer gld-drift-c">
        <path filter={`url(#${id}-w3)`} d="M30 176C70 150 120 160 160 140S220 100 250 112" fill="none" style={{ stroke: "var(--c4)" }} strokeWidth="10" strokeLinecap="round" opacity=".4" />
      </svg>
    </>
  );
}

/* ------------------------------------------------------------ the glass */

/**
 * The bending rim: a displacement map for a rounded rectangle, drawn once on a
 * canvas. Inside the rim nothing moves; across it, each pixel is pulled in
 * from the edge along the edge's normal, more the closer it is to the edge.
 * Red carries x, green carries y. Null until it's drawn.
 */
function useLens() {
  const [map, setMap] = useState<string | null>(null);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        const cx = Math.min(Math.max(px, R), W - R);
        const cy = Math.min(Math.max(py, R), H - R);
        let d: number, nx: number, ny: number;
        if (cx !== px && cy !== py) {
          // A corner: the distance and normal come from the corner's circle.
          const vx = px - cx;
          const vy = py - cy;
          const len = Math.hypot(vx, vy) || 1;
          d = R - len;
          nx = vx / len;
          ny = vy / len;
        } else {
          const l = px, r = W - px, t = py, b = H - py;
          d = Math.min(l, r, t, b);
          nx = d === l ? -1 : d === r ? 1 : 0;
          ny = nx !== 0 ? 0 : d === t ? -1 : 1;
        }
        const k = Math.max(0, 1 - Math.max(0, d) / RIM);
        const m = k * k * (3 - 2 * k); // eases in, steepest at the edge
        const o = (y * W + x) * 4;
        img.data[o] = 128 + nx * m * 127;
        img.data[o + 1] = 128 + ny * m * 127;
        img.data[o + 2] = 128;
        img.data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    setMap(canvas.toDataURL());
  }, []);
  return map;
}

/** Bends the smoke by the map, red a little less than blue: the fringe on the rim. */
function LensFilter({ id, map }: { id: string; map: string }) {
  const channel = (scale: number, keep: string, name: string) => (
    <>
      <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result={`${name}d`} />
      <feColorMatrix in={`${name}d`} type="matrix" values={keep} result={name} />
    </>
  );
  return (
    <svg className="gld-defs" width="0" height="0" aria-hidden>
      <filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feImage href={map} x="0" y="0" width={W} height={H} preserveAspectRatio="none" result="map" />
        {channel(BEND, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "r")}
        {channel(BEND * 1.04, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "g")}
        {channel(BEND * 1.07, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", "b")}
        <feBlend in="r" in2="g" mode="screen" result="rg" />
        <feBlend in="rg" in2="b" mode="screen" />
      </filter>
    </svg>
  );
}

/* ------------------------------------------------------------ helpers */

/** The card turns toward the side it's going, a little: it has some depth. */
function turn(x: number) {
  const a = Math.max(-14, Math.min(14, x * 0.08));
  return `perspective(700px) rotateY(${a.toFixed(2)}deg)`;
}

function rubber(d: number, c: number) {
  return c * (1 - 1 / (d / c + 1));
}

/** [vx, vy] in px per ms over the last few samples. */
function velocity(s: [number, number, number][]): [number, number] {
  if (s.length < 2) return [0, 0];
  const a = s[0];
  const b = s[s.length - 1];
  const dt = b[0] - a[0];
  return dt > 0 && dt < 160 ? [(b[1] - a[1]) / dt, (b[2] - a[2]) / dt] : [0, 0];
}

/** A 2D spring back to (0, 0), starting at (vx, vy) px/ms. Returns a stop function. */
function spring2(x0: number, y0: number, vx0: number, vy0: number, onFrame: (x: number, y: number) => void, onDone: () => void) {
  const k = 380;
  const c = 2 * 0.62 * Math.sqrt(k); // underdamped: it overshoots a touch and settles
  let x = x0, y = y0, vx = vx0 * 1000, vy = vy0 * 1000;
  let last = performance.now();
  let raf = requestAnimationFrame(function tick(now) {
    let dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      vx += (-k * x - c * vx) * h;
      vy += (-k * y - c * vy) * h;
      x += vx * h;
      y += vy * h;
      dt -= h;
    }
    if (Math.hypot(x, y) < 0.2 && Math.hypot(vx, vy) < 8) {
      onFrame(0, 0);
      onDone();
      return;
    }
    onFrame(x, y);
    raf = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(raf);
}

const css = `
.gld {
  --lift: 0;
  --keep: 0;
  --skip: 0;
  --label: #1d1d1f;
  --secondary: #6e6e73;
  --green: #248a3d;
  --red: #d70015;
  display: grid;
  justify-items: center;
  gap: 14px;
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
  color: var(--label);
  user-select: none;
  -webkit-user-select: none;
}
.gld-defs { position: absolute; width: 0; height: 0; }
.gld-deck { position: relative; width: ${W}px; height: ${H + 22}px; }

/* The card: a slab of tinted glass. Colour lives inside it (the silk); the
   glass is the rim that catches the light, the glow just inside the edge
   that gives it thickness, and the shadow it throws in its own colour. */
.gld-card {
  --k: calc(var(--d) - var(--lift));
  position: absolute;
  left: 0;
  bottom: 0;
  width: ${W}px;
  height: ${H}px;
  box-sizing: border-box;
  display: grid;
  grid-template-rows: 1fr auto;
  padding: 18px 18px 16px;
  border-radius: ${R}px;
  overflow: hidden;
  isolation: isolate;
  background: var(--c2);
  color: #fff;
  transform-origin: 50% 0;
  transform: translateY(calc(var(--k) * -11px)) scale(calc(1 - var(--k) * .06));
  opacity: calc(3 - var(--k));
  box-shadow:
    0 0 0 .5px rgb(0 0 0 / .08),
    0 1px 2px rgb(0 0 0 / .1),
    0 18px 36px -20px rgb(0 0 0 / .45);
  transition: transform 440ms cubic-bezier(.3, 1.3, .5, 1), opacity 240ms ease;
  touch-action: pan-y;
  outline: none;
  animation: gld-in 560ms cubic-bezier(.3, 1.25, .5, 1) both;
  animation-delay: calc(var(--deal) * 55ms);
}
@keyframes gld-in { from { opacity: 0; translate: 0 24px; scale: .94; } }
.gld-card[data-depth="0"] {
  transform-origin: 50% 50%;
  cursor: grab;
  will-change: transform;
}
.gld[data-grab="true"] .gld-card[data-depth="0"] { cursor: grabbing; }
.gld[data-live="true"] .gld-card { transition: none; }
.gld-card[data-depth="0"]:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
/* Cards waiting behind show their colour only; the words come up as they rise. */
.gld-card:not([data-depth="0"]) :is(.gld-text, .gld-foot) { opacity: clamp(0, calc((.6 - var(--k)) * 2.5), 1); transition: opacity 200ms ease; }

.gld-silk { position: absolute; inset: 0; z-index: -2; }
.gld-layer { position: absolute; left: -14%; top: -14%; width: 128%; height: 128%; }
.gld-drift-a, .gld-drift-b, .gld-drift-c { will-change: transform; animation: gld-a 14s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -2.9s); }
.gld-drift-b { animation-name: gld-b; animation-duration: 10s; animation-delay: calc(var(--i) * -2.1s); }
.gld-drift-c { animation-name: gld-c; animation-duration: 12s; animation-delay: calc(var(--i) * -3.7s); }
@keyframes gld-a { from { transform: translate(-7%, 4%) rotate(-6deg) scale(1); } to { transform: translate(6%, -6%) rotate(5deg) scale(1.08); } }
@keyframes gld-b { from { transform: translate(6%, -4%) scale(1.05); } to { transform: translate(-8%, 6%) scale(.95); } }
@keyframes gld-c { from { transform: translate(-5%, 3%) rotate(4deg); } to { transform: translate(7%, -4%) rotate(-5deg); } }
.gld-card[data-depth="2"] .gld-layer, .gld-card[data-depth="3"] .gld-layer { animation-play-state: paused; }

.gld-rim {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  background:
    radial-gradient(90% 70% at 6% 0%, rgb(255 255 255 / .12), rgb(255 255 255 / 0) 55%),
    linear-gradient(180deg, rgb(0 0 0 / 0) 50%, rgb(0 0 0 / .32));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .4),
    inset 0 -1px 0 rgb(255 255 255 / .12),
    inset 10px 12px 22px -16px rgb(255 255 255 / .3),
    inset -12px -14px 24px -18px rgb(255 255 255 / .18);
}
.gld-rim::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  background: linear-gradient(135deg, rgb(255 255 255 / .6), rgb(255 255 255 / .16) 22%, rgb(255 255 255 / 0) 48%, rgb(255 255 255 / .1) 72%, rgb(255 255 255 / .45));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}

.gld-text { display: grid; align-content: start; gap: 5px; }
.gld-text strong {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
  text-shadow: 0 1px 2px rgb(0 0 0 / .18);
}
.gld-text span {
  font-size: 13.5px;
  line-height: 1.38;
  color: rgb(255 255 255 / .8);
  text-wrap: pretty;
  text-shadow: 0 1px 2px rgb(0 0 0 / .16);
}

.gld-foot { display: grid; gap: 10px; }
.gld-foot > span { font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: rgb(255 255 255 / .7); text-shadow: 0 1px 2px rgb(0 0 0 / .14); }
.gld-dots { display: flex; gap: 5px; align-items: center; }
.gld-dots i { width: 6px; height: 6px; border-radius: 3px; background: rgb(255 255 255 / .45); }
.gld-dots i[data-on] { width: 18px; background: #fff; }

.gld-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 11px 0 9px;
  border-radius: 999px;
  background: rgb(255 255 255 / .95);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  box-shadow: 0 4px 12px -4px rgb(0 0 0 / .3);
  pointer-events: none;
}
.gld-badge-keep { color: var(--green); opacity: var(--keep); scale: calc(.8 + var(--keep) * .2); }
.gld-badge-skip { color: var(--red); opacity: var(--skip); scale: calc(.8 + var(--skip) * .2); }

.gld-empty {
  position: absolute;
  inset: 10px 0 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 4px;
  text-align: center;
  animation: gld-fade 360ms 120ms ease both;
}
@keyframes gld-fade { from { opacity: 0; scale: .96; } }
.gld-done {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 8px;
  border-radius: 999px;
  color: #fff;
  background: var(--green);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .35), 0 6px 16px -6px rgb(36 138 61 / .55);
}
.gld-empty strong { font-size: 17px; font-weight: 600; letter-spacing: -0.022em; }
.gld-empty > span:not(.gld-done) { font-size: 13px; color: var(--secondary); margin-bottom: 12px; }
.gld-shuffle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 15px 0 13px;
  border: 0;
  border-radius: 999px;
  background: #17181a;
  color: #fff;
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: inset 0 .5px 0 rgb(255 255 255 / .2), 0 6px 16px -8px rgb(0 0 0 / .4);
  transition: transform 220ms cubic-bezier(.3, 1.4, .5, 1);
}
.gld-shuffle:active { transform: scale(.95); }
.gld-shuffle:focus-visible { outline: 2px solid #17181a; outline-offset: 2px; }

/* The bar: one pebble of clear glass. */
.gld-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .06),
    0 1px 2px rgb(0 0 0 / .05),
    0 8px 20px -12px rgb(0 0 0 / .2);
}
.gld-sep { width: 1px; height: 18px; background: rgb(0 0 0 / .08); }
.gld-btn {
  width: 44px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1), background-color 160ms ease, opacity 200ms ease;
}
.gld-btn-skip { color: var(--red); background: rgb(215 0 21 / calc(var(--skip) * .12)); scale: calc(1 + var(--skip) * .08); }
.gld-btn-keep { color: var(--green); background: rgb(36 138 61 / calc(var(--keep) * .12)); scale: calc(1 + var(--keep) * .08); }
@media (hover: hover) {
  .gld-btn-skip:hover:not(:disabled) { background: rgb(215 0 21 / .1); }
  .gld-btn-keep:hover:not(:disabled) { background: rgb(36 138 61 / .1); }
}
.gld-btn:active:not(:disabled) { transform: scale(.88); }
.gld-btn:focus-visible { outline: 2px solid #17181a; outline-offset: 0; }
.gld-btn:disabled { opacity: .3; cursor: default; }
.gld-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .gld-card { transition: opacity 160ms ease; animation: gld-fade 200ms ease both; animation-delay: 0ms; }
  .gld-btn, .gld-shuffle { transition-duration: 1ms; }
  .gld-layer { animation: none; }
}
`;
