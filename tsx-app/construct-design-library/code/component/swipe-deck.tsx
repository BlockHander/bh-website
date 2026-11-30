"use client";
// Construct Design · swipe-deck. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=swipe-deck

/**
 * SWIPE DECK
 *
 * A stack of cards to sort with a flick. Drag the top card: it tilts with
 * your hand (the other way if you grabbed it low), a "Keep" or "Skip" stamp
 * fades in by direction, and the card behind rises to meet it. Throw it past
 * the threshold (or flick it fast) and it flies off; let go short and it
 * springs back, carrying your speed. When the deck runs out, "Shuffle again"
 * deals a fresh one.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SwipeDeck onSwipe={(card, dir) => save(card.id, dir === "right")} />
 *
 * Props
 *   cards      the cards: { id, title, note, shape }       five app ideas
 *              shape is one of "leaf" | "moon" | "split" | "bow" | "route"
 *   palette    "paper" | "night" | "fruit"                 "paper"
 *   threshold  how far to drag before it counts, in px     100
 *   autoplay   sorts itself while nobody's there           true
 *   onSwipe    called with (card, "left" | "right")
 *   sound      a swish when you throw a card (brighter for Keep), a soft knock when
 *              it springs back, a riffle on Shuffle (never for the autoplay;
 *              silent under <html data-cd-mute="1">)              true
 *
 * Autoplay: while it's on screen and nobody's pointing at it or focused in
 * it, it throws a card every couple of seconds and shuffles when it runs out.
 * A hover or a focus takes over at once; it waits 1.5s after you leave.
 *
 * Keyboard: focus the top card and press ← to skip, → to keep; the Skip and
 * Keep buttons do the same. Each sort is announced. Touch: horizontal drags
 * sort, vertical swipes still scroll the page.
 * Reduced motion: cards leave and arrive with a quick fade, no springs.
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

type Shape = "leaf" | "moon" | "split" | "bow" | "route";
type Card = { id: string; title: string; note: string; shape: Shape };
type Dir = "left" | "right";

type Props = {
  cards?: Card[];
  palette?: "paper" | "night" | "fruit";
  threshold?: number;
  autoplay?: boolean;
  onSwipe?: (card: Card, dir: Dir) => void;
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


const IDEAS: Card[] = [
  { id: "plant", title: "Plant diary", note: "Knows when to water, from one photo", shape: "leaf" },
  { id: "tram", title: "Night tram", note: "Live departures that work offline", shape: "moon" },
  { id: "split", title: "Split the bill", note: "Snap the receipt, tap who had what", shape: "split" },
  { id: "pasta", title: "Pasta timer", note: "Every shape, from farfalle to fusilli", shape: "bow" },
  { id: "run", title: "Run club", note: "Find people who run your pace", shape: "route" },
];

const PALETTES: Record<string, string[]> = {
  paper: ["#17181a", "#2864ff", "#13a05a", "#ff4f2b", "#f2b705"],
  night: ["#17181a", "#1f2a3d", "#22303a", "#2a2d34", "#1d2b26"],
  fruit: ["#ff6a3d", "#f2c14e", "#e0245e", "#4caf50", "#ff9f1a"],
};

const LEAVE_MS = 300;

export default function SwipeDeck({ cards = IDEAS, palette = "paper", threshold = 100, autoplay = true, onSwipe, sound = true }: Props) {
  const blip = useBlip(sound);
  const colours = PALETTES[palette] ?? PALETTES.paper;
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
    if (el) el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg)`;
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
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${r + sign * 22}deg)`;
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

  const tilt = (x: number, low: boolean) => (x / 200) * 14 * (low ? -1 : 1);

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
  };

  const throwSound = (dir: Dir) => {
    if (top !== undefined && !leaving.current) blip({ f: dir === "right" ? 2400 : 1500, d: 0.055, g: 0.032, noise: true });
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    root.current?.setAttribute("data-grab", "false");
    const [vx, vy] = velocity(d.samples);
    const { x } = pos.current;
    const flick = Math.abs(vx) > 0.55 && Math.sign(vx) === Math.sign(x) && Math.abs(x) > 16;
    if (Math.abs(x) > threshold || flick) {
      drag.current = null;
      throwSound(x > 0 ? "right" : "left");
      leave(x > 0 ? "right" : "left", vx, vy);
    } else {
      if (Math.abs(x) > 24) blip({ f: 240, to: 160, d: 0.04, g: 0.03 });
      springBack(vx, vy);
      drag.current = null;
    }
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      refocus.current = true;
      throwSound(e.key === "ArrowRight" ? "right" : "left");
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
    // a riffle, only when someone pressed Shuffle (the demo shuffles quietly)
    if (focus) for (let i = 0; i < 5; i++) blip({ f: 2200 + i * 260, d: 0.012, g: 0.02, noise: true, at: i * 0.035 });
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

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="swd" data-live="false" style={{ "--lift": 0, "--keep": 0, "--skip": 0 } as CSSProperties}>
        <div className="swd-deck" data-deal={deal}>
          {order.map((ci, i) => {
            const depth = i - index;
            if (depth < 0) return null;
            const card = cards[ci];
            const bg = colours[ci % colours.length];
            const ink = readableOn(bg);
            const isTop = depth === 0;
            return (
              <div
                key={`${card.id}-${deal}`}
                ref={(el) => {
                  if (el) els.current.set(ci, el);
                  else els.current.delete(ci);
                }}
                className="swd-card"
                data-depth={Math.min(depth, 3)}
                style={{ "--d": depth, "--c": bg, "--ink": ink, "--deal": order.length - 1 - i, zIndex: 20 - depth } as CSSProperties}
                tabIndex={isTop ? 0 : -1}
                role={isTop ? "group" : undefined}
                aria-roledescription={isTop ? "card" : undefined}
                aria-label={isTop ? `${card.title}: ${card.note}. ${index + 1} of ${order.length}. Left arrow to skip, right arrow to keep.` : undefined}
                aria-hidden={isTop ? undefined : true}
                onPointerDown={isTop ? onDown : undefined}
                onPointerMove={isTop ? onMove : undefined}
                onPointerUp={isTop ? onUp : undefined}
                onPointerCancel={isTop ? onUp : undefined}
                onLostPointerCapture={isTop ? onUp : undefined}
                onKeyDown={isTop ? onKey : undefined}
              >
                <div className="swd-top">
                  <span>{String(ci + 1).padStart(2, "0")}</span>
                  <span>App idea</span>
                </div>
                <Art shape={card.shape} />
                <div className="swd-text">
                  <strong>{card.title}</strong>
                  <span>{card.note}</span>
                </div>
                {isTop && (
                  <>
                    <span className="swd-stamp swd-stamp-keep" aria-hidden>
                      Keep
                    </span>
                    <span className="swd-stamp swd-stamp-skip" aria-hidden>
                      Skip
                    </span>
                  </>
                )}
              </div>
            );
          })}

          {empty && (
            <div className="swd-empty">
              <strong>That’s all {cards.length}.</strong>
              <span>
                You kept {kept === 0 ? "none" : kept === cards.length ? "every one" : kept}.
              </span>
              <button ref={shuffleBtn} type="button" className="swd-shuffle" onClick={() => shuffle()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.3 3.9-3M14 9.5C15 8 16.2 7 17.5 7H21M18 4l3 3-3 3M18 14l3 3-3 3" />
                </svg>
                Shuffle again
              </button>
            </div>
          )}
        </div>

        <div className="swd-bar">
          <button type="button" className="swd-btn swd-btn-skip" aria-label="Skip" disabled={empty} onClick={() => {
              throwSound("left");
              leave("left");
            }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
            </svg>
          </button>
          <span className="swd-count" aria-hidden>
            {empty ? "Done" : `${index + 1} / ${order.length}`}
          </span>
          <button type="button" className="swd-btn swd-btn-keep" aria-label="Keep" disabled={empty} onClick={() => {
              throwSound("right");
              leave("right");
            }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </button>
        </div>
        <span className="swd-sr" aria-live="polite">
          {said}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------- the cut-paper marks */

function Art({ shape }: { shape: Shape }) {
  return (
    <svg className="swd-art" viewBox="0 0 120 92" aria-hidden>
      {shape === "leaf" && (
        <>
          <path className="swd-shade" d="M30 84 C16 58 26 30 54 18 C64 44 56 70 30 84Z" />
          <path className="swd-paper" d="M24 84 C26 44 54 16 104 10 C102 56 76 84 24 84Z" />
          <path className="swd-vein" d="M28 82 C48 62 68 40 94 20 M52 62 l-4 -14 M68 46 l-2 -14 M60 56 l14 2 M76 40 l12 2" />
        </>
      )}
      {shape === "moon" && (
        <>
          <circle className="swd-paper" cx="58" cy="48" r="32" />
          <circle className="swd-bite" cx="74" cy="38" r="27" />
          <path className="swd-paper" d="M98 16 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5Z M100 62 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6Z" />
          <circle className="swd-shade" cx="20" cy="22" r="3" />
        </>
      )}
      {shape === "split" && (
        <>
          <path className="swd-paper" d="M56 12 A36 36 0 0 0 56 84Z" />
          <path className="swd-paper" d="M66 18 A36 36 0 0 1 66 90Z" />
          <path className="swd-vein" d="M40 32 h10 M36 46 h14 M40 60 h10 M72 38 h10 M72 52 h14 M72 66 h10" />
        </>
      )}
      {shape === "bow" && (
        <>
          <path className="swd-paper" d="M14 22 Q30 18 60 44 Q90 18 106 22 Q100 46 106 70 Q90 74 60 48 Q30 74 14 70 Q20 46 14 22Z" />
          <path className="swd-vein" d="M22 30 q4 16 0 32 M30 28 q4 18 0 36 M98 30 q-4 16 0 32 M90 28 q-4 18 0 36" />
          <ellipse className="swd-shade" cx="60" cy="46" rx="7" ry="11" />
        </>
      )}
      {shape === "route" && (
        <>
          <path className="swd-line" d="M16 78 C36 78 34 52 54 50 S70 22 98 20" />
          <circle className="swd-ring" cx="16" cy="78" r="7" />
          <circle className="swd-paper" cx="98" cy="20" r="9" />
          <path className="swd-shade" d="M80 58 l12 -4 -4 12Z" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------ helpers */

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

function readableOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.36 ? "#17181a" : "#fff";
}

const css = `
.swd {
  --lift: 0;
  --keep: 0;
  --skip: 0;
  display: grid;
  justify-items: center;
  gap: 14px;
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
}
.swd-deck {
  position: relative;
  width: 200px;
  height: 242px;
}

.swd-card {
  --k: calc(var(--d) - var(--lift));
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200px;
  height: 226px;
  box-sizing: border-box;
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: 14px 16px 16px;
  border-radius: 22px;
  background: var(--c);
  color: var(--ink);
  transform-origin: 50% 0;
  transform: translateY(calc(var(--k) * -8px)) scale(calc(1 - var(--k) * .06));
  opacity: calc(3 - var(--k));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .16),
    inset 0 0 0 1px rgb(23 24 26 / .08),
    0 1px 2px rgb(23 24 26 / .12),
    0 14px 28px -16px rgb(23 24 26 / .5);
  transition: transform 420ms cubic-bezier(.3, 1.35, .5, 1), opacity 240ms ease;
  touch-action: pan-y;
  outline: none;
  overflow: hidden;
  animation: swd-in 520ms cubic-bezier(.3, 1.3, .5, 1) both;
  animation-delay: calc(var(--deal) * 55ms);
}
@keyframes swd-in { from { opacity: 0; translate: 0 26px; scale: .92; } }
.swd-card[data-depth="0"] {
  transform-origin: 50% 50%;
  cursor: grab;
  will-change: transform;
}
.swd[data-grab="true"] .swd-card[data-depth="0"] { cursor: grabbing; }
.swd[data-live="true"] .swd-card { transition: none; }
.swd-card[data-depth="0"]:focus-visible { box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--c), 0 14px 28px -16px rgb(23 24 26 / .5); }

.swd-top {
  display: flex;
  justify-content: space-between;
  font: 500 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .06em;
  text-transform: uppercase;
  opacity: .72;
}
.swd-art {
  width: 132px;
  height: 100px;
  place-self: center;
  overflow: visible;
}
.swd-paper { fill: #fff; filter: drop-shadow(0 2px 0 rgb(23 24 26 / .2)); }
.swd-shade { fill: color-mix(in srgb, var(--c) 55%, #17181a); }
.swd-bite { fill: var(--c); }
.swd-vein { fill: none; stroke: color-mix(in srgb, var(--c) 70%, #17181a); stroke-width: 2.2; stroke-linecap: round; }
.swd-line { fill: none; stroke: #fff; stroke-width: 7; stroke-linecap: round; filter: drop-shadow(0 2px 0 rgb(23 24 26 / .2)); }
.swd-ring { fill: var(--c); stroke: #fff; stroke-width: 4; }

.swd-text { display: grid; gap: 4px; }
.swd-text strong { font-size: 19px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.1; }
.swd-text span { font-size: 12.5px; line-height: 1.3; opacity: .8; text-wrap: pretty; }

.swd-stamp {
  position: absolute;
  top: 40px;
  padding: 6px 12px 7px;
  border-radius: 10px;
  background: #fff;
  border: 2.5px solid currentColor;
  font-size: 15px;
  font-weight: 750;
  letter-spacing: .08em;
  text-transform: uppercase;
  line-height: 1;
  pointer-events: none;
  box-shadow: 0 6px 14px -6px rgb(23 24 26 / .5);
}
.swd-stamp-keep { left: 14px; color: #2f9e5f; rotate: -12deg; opacity: var(--keep); scale: calc(1.25 - var(--keep) * .25); }
.swd-stamp-skip { right: 14px; color: #e5484d; rotate: 12deg; opacity: var(--skip); scale: calc(1.25 - var(--skip) * .25); }

.swd-empty {
  position: absolute;
  inset: 16px 0 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 6px;
  border-radius: 22px;
  border: 1.5px dashed rgb(23 24 26 / .22);
  color: #17181a;
  text-align: center;
  animation: swd-fade 360ms 120ms ease both;
}
@keyframes swd-fade { from { opacity: 0; scale: .96; } }
.swd-empty strong { font-size: 17px; font-weight: 650; letter-spacing: -0.015em; }
.swd-empty span { font-size: 13px; opacity: .62; margin-bottom: 10px; }
.swd-shuffle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: #17181a;
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 1px 0 rgb(255 255 255 / .12) inset, 0 8px 18px -10px rgb(23 24 26 / .7);
  transition: transform 220ms cubic-bezier(.3, 1.4, .5, 1);
}
.swd-shuffle:active { transform: scale(.96); }
.swd-shuffle:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }

.swd-bar {
  display: grid;
  grid-template-columns: 44px 72px 44px;
  align-items: center;
  justify-items: center;
}
.swd-count {
  font: 500 12px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: #17181a;
  opacity: .55;
}
.swd-btn {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: #fff;
  cursor: pointer;
  box-shadow: 0 0 0 1px rgb(23 24 26 / .08), 0 1px 2px rgb(23 24 26 / .1), 0 6px 14px -8px rgb(23 24 26 / .4);
  transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1), background-color 160ms ease, color 160ms ease, opacity 200ms ease;
}
.swd-btn-skip { color: #e5484d; scale: calc(1 + var(--skip) * .14); }
.swd-btn-keep { color: #2f9e5f; scale: calc(1 + var(--keep) * .14); }
.swd-btn:active:not(:disabled) { transform: scale(.92); }
.swd-btn:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.swd-btn:disabled { opacity: .35; cursor: default; }
.swd-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .swd-card { transition: opacity 160ms ease; animation: swd-fade 200ms ease both; animation-delay: 0ms; }
  .swd-btn, .swd-shuffle { transition-duration: 1ms; }
}
`;
