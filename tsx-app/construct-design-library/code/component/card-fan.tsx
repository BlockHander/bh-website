"use client";
// Construct Design · card-fan. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=card-fan

/**
 * CARD FAN
 *
 * The cards in your wallet, in a neat stack. Press the stack and they fan
 * out like a hand of cards, with a spring. Point at one and it rises out of
 * the fan; press it and it lifts to the front while the others tuck in
 * behind it. That card is now the one you pay with.
 *
 * Left alone it plays by itself: the stack fans out, one card is raised, and it is pulled to the front.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CardFan onSelect={(card) => setPaymentMethod(card.id)} />
 *
 * Props
 *   cards     { id, name, last4, tone, ink }[]            four bank cards
 *             tone is the card's colour, ink its text colour
 *   count     how many of them to show (2–4)                4
 *   spread    degrees between cards in the fan              8
 *   onSelect  called with the card picked
 *   sound     card-flick ticks as it fans, a click on pick  true
 *
 * Keyboard: Enter or Space on the stack fans it out. Then ← → (or ↑ ↓) move
 * between cards, Enter or Space picks one, Escape closes the fan as it was.
 * Reduced motion: the cards move straight to place, no springs.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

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

type Card = { id: string; name: string; last4: string; tone: string; ink: string };

type Props = {
  cards?: Card[];
  count?: number;
  spread?: number;
  onSelect?: (card: Card) => void;
  sound?: boolean;
};

const WALLET: Card[] = [
  { id: "metal", name: "Metal", last4: "4821", tone: "#141518", ink: "#f4f4f2" },
  { id: "debit", name: "Debit", last4: "0937", tone: "#0c5b54", ink: "#ecfffb" },
  { id: "travel", name: "Travel", last4: "6150", tone: "#ff6a2b", ink: "#2b0f02" },
  { id: "savings", name: "Savings", last4: "7302", tone: "#cfe6ff", ink: "#0a2540" },
];

export default function CardFan({ cards = WALLET, count = 4, spread = 8, onSelect, sound = true }: Props) {
  const sing = useBlip(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const blip = useCallback(
    (b: Blip) => {
      if (!quiet.current) sing(b);
    },
    [sing],
  );
  const deck = cards.slice(0, Math.min(4, Math.max(2, count)));
  const n = deck.length;
  const ids = deck.map((c) => c.id).join("|");

  // order: card indexes, front of the stack first.
  const [order, setOrder] = useState<number[]>(() => deck.map((_, i) => i));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0); // the card raised in the fan
  const [picked, setPicked] = useState(-1); // plays the "lift" once
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const label = useId();

  // A different set of cards (from your controls): start with a fresh stack.
  useEffect(() => {
    setOrder(deck.map((_, i) => i));
    setOpen(false);
  }, [ids]); // only when the set of cards changes

  useEffect(() => {
    if (picked < 0) return;
    const t = setTimeout(() => setPicked(-1), 560);
    return () => clearTimeout(t);
  }, [picked]);

  const safeOrder = order.length === n ? order : deck.map((_, i) => i);
  const front = safeOrder[0];

  const fan = (focusFront: boolean) => {
    // one soft flick per card as they leave the stack, like riffling a hand
    deck.forEach((_, k) => blip({ f: 2600 + k * 260, noise: true, d: 0.018, g: 0.03, at: k * 0.028 }));
    setActive(front);
    setOpen(true);
    if (focusFront) refs.current[front]?.focus();
  };

  const pick = (i: number) => {
    blip({ f: 1800, noise: true, d: 0.02, g: 0.045 });
    blip({ f: 660, to: 880, d: 0.05, g: 0.03, type: "triangle", at: 0.01 });
    setOrder([i, ...safeOrder.filter((k) => k !== i)]);
    setOpen(false);
    setPicked(i);
    refs.current[i]?.focus();
    onSelect?.(deck[i]);
  };

  // Nobody touching it: fan out, look along the hand, pull one to the front.
  // (No focus() here: the demo must never steal the page's focus.)
  useIdle(
    root,
    (t) => {
      const k = t % 5;
      const want = safeOrder[Math.min(n - 1, 2)];
      if (k === 0) fan(false);
      else if (k === 1) setActive(safeOrder[1]);
      else if (k === 2) setActive(want);
      else if (k === 3) {
        setOrder([want, ...safeOrder.filter((x) => x !== want)]);
        setOpen(false);
        setPicked(want);
      }
    },
    900,
    quiet,
  );

  const onKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!open) return; // closed: Enter/Space click the stack, which fans it
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (step) {
      e.preventDefault();
      const to = (active + step + n) % n;
      blip({ f: 3400, noise: true, d: 0.012, g: 0.02 });
      setActive(to);
      refs.current[to]?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const to = e.key === "Home" ? 0 : n - 1;
      setActive(to);
      refs.current[to]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      refs.current[front]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(i);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="cfn"
        data-open={open}
        role="group"
        aria-labelledby={label}
        style={{ "--cfn-n": n } as CSSProperties}
        onPointerDown={(e) => {
          // A press on the empty space around an open fan closes it.
          if (open && e.target === e.currentTarget) setOpen(false);
        }}
        onBlur={(e) => {
          if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
        }}
      >
        <span id={label} className="cfn-sr">
          Your cards
        </span>
        {deck.map((c, i) => {
          const pos = safeOrder.indexOf(i); // 0 = front of the stack
          const slot = i - (n - 1) / 2; // place in the fan, left to right
          const isActive = open && active === i;
          return (
            <button
              key={c.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              className="cfn-card"
              data-pos={pos}
              data-active={isActive}
              data-picked={picked === i}
              tabIndex={open ? (isActive ? 0 : -1) : pos === 0 ? 0 : -1}
              aria-hidden={!open && pos !== 0 ? true : undefined}
              aria-expanded={!open && pos === 0 ? false : undefined}
              aria-current={pos === 0 ? "true" : undefined}
              aria-label={
                open
                  ? `${c.name} card ending ${c.last4}${pos === 0 ? ", in use" : ""}`
                  : `${c.name} card ending ${c.last4}. Show all ${n} cards`
              }
              style={
                {
                  "--pos": pos,
                  "--slot": slot,
                  "--spread": `${spread}deg`,
                  "--tone": c.tone,
                  "--ink": c.ink,
                  // Fanned, cards overlap left to right like a hand; the one you
                  // point at rises out of its place rather than jumping on top.
                  zIndex: open ? 10 + i : 10 - pos,
                } as CSSProperties
              }
              onClick={() => (open ? pick(i) : fan(false))}
              onPointerEnter={(e) => {
                if (open && e.pointerType === "mouse" && active !== i) {
                  blip({ f: 3400, noise: true, d: 0.012, g: 0.02 });
                  setActive(i);
                }
              }}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="cfn-face" aria-hidden>
                <span className="cfn-top">
                  <span className="cfn-name">{c.name}</span>
                  <Contactless />
                </span>
                <Chip />
                <span className="cfn-bottom">
                  <span className="cfn-num">
                    <span className="cfn-dots">••••</span> {c.last4}
                  </span>
                  <Network />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

const Chip = () => (
  <span className="cfn-chip">
    <svg width="34" height="26" viewBox="0 0 34 26" fill="none">
      <path
        d="M0 9h10.5M0 17h10.5M23.5 9H34M23.5 17H34M10.5 0v26M23.5 0v26M10.5 13h13"
        stroke="rgba(90,60,0,.42)"
        strokeWidth="1"
      />
    </svg>
  </span>
);

const Contactless = () => (
  <svg className="cfn-wave" width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M2 6.2a4.6 4.6 0 0 1 0 5.6" />
    <path d="M6 3.8a8.6 8.6 0 0 1 0 10.4" />
    <path d="M10 1.4a12.6 12.6 0 0 1 0 15.2" />
  </svg>
);

/** A made-up network mark: three slanted bars, no real network's logo. */
const Network = () => (
  <svg className="cfn-net" width="34" height="20" viewBox="0 0 34 20" fill="currentColor">
    <path d="M7 3h6l-4 14H3z" fillOpacity=".9" />
    <path d="M17 3h6l-4 14h-6z" fillOpacity=".65" />
    <path d="M27 3h6l-4 14h-6z" fillOpacity=".4" />
  </svg>
);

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
.cfn {
  --w: 196px;
  --h: 124px;
  position: relative;
  width: 340px;
  max-width: 100%;
  height: 250px;
  -webkit-tap-highlight-color: transparent;
}
.cfn-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

.cfn-card {
  position: absolute;
  left: calc(50% - var(--w) / 2);
  top: 86px;
  width: var(--w);
  height: var(--h);
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: var(--tone);
  color: var(--ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  /* every card turns and shrinks about its bottom edge, like a hand of cards */
  transform-origin: 50% 100%;
  /* the stack: each card behind sits a little higher and a little smaller */
  transform:
    translateY(calc(var(--pos) * -19px))
    scale(calc(1 - var(--pos) * 0.06));
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 1px 2px rgba(0, 0, 0, 0.18),
    0 18px 30px -16px rgba(0, 0, 0, 0.45);
  transition:
    transform 560ms cubic-bezier(.3, 1.32, .45, 1),
    box-shadow 300ms ease,
    filter 300ms ease;
  filter: brightness(calc(1 - var(--pos) * 0.06));
  overflow: hidden;
  isolation: isolate;
}
/* Cards behind the front one are only there to be seen while stacked. */
.cfn[data-open="false"] .cfn-card:not([data-pos="0"]) { pointer-events: none; }
/* A hint that the stack opens: on hover it breathes apart a little. */
@media (hover: hover) {
  .cfn[data-open="false"]:hover .cfn-card {
    transform:
      translateY(calc(var(--pos) * -23px))
      rotate(calc(var(--slot) * 1.5deg))
      scale(calc(1 - var(--pos) * 0.06));
  }
}
.cfn[data-open="false"] .cfn-card[data-pos="0"]:active { transform: scale(0.97); transition-duration: 140ms; }

/* The fan: each card slides out to its slot, dips a little toward the ends
   (slot squared, so the row arcs) and turns about its bottom edge. */
.cfn[data-open="true"] .cfn-card {
  filter: none;
  transform:
    translate(calc(var(--slot) * 50px), calc(var(--slot) * var(--slot) * 4px - 4px))
    rotate(calc(var(--slot) * var(--spread)));
  transition:
    transform 620ms cubic-bezier(.3, 1.45, .45, 1) calc((var(--slot) + 2) * 22ms),
    box-shadow 300ms ease,
    filter 300ms ease;
}
.cfn[data-open="true"] .cfn-card[data-active="true"] {
  transform:
    translate(calc(var(--slot) * 50px), calc(var(--slot) * var(--slot) * 4px - 30px))
    rotate(calc(var(--slot) * var(--spread)));
  transition: transform 380ms cubic-bezier(.3, 1.5, .5, 1), box-shadow 300ms ease;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    0 2px 4px rgba(0, 0, 0, 0.16),
    0 26px 36px -16px rgba(0, 0, 0, 0.5);
}
/* Picked: it springs up as it comes to the front, then settles. */
.cfn-card[data-picked="true"] { animation: cfn-lift 520ms cubic-bezier(.3, 1.2, .5, 1); }
@keyframes cfn-lift {
  0% { translate: 0 0; scale: 1; }
  35% { translate: 0 -16px; scale: 1.05; }
  100% { translate: 0 0; scale: 1; }
}

.cfn-card:focus-visible { outline: 2px solid #0a0a0a; outline-offset: 3px; }
/* From the keyboard the focused card comes all the way up, so its ring shows. */
.cfn[data-open="true"] .cfn-card:focus-visible { z-index: 30 !important; }

.cfn-face {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 14px 16px 13px;
  /* a soft light across the face, and a little grain of depth */
  background:
    radial-gradient(120% 90% at 0% 0%, rgba(255,255,255,0.16), rgba(255,255,255,0) 55%),
    linear-gradient(160deg, rgba(255,255,255,0) 40%, rgba(0,0,0,0.12));
}
.cfn-top, .cfn-bottom { display: flex; align-items: center; justify-content: space-between; }
.cfn-name { font-size: 13px; font-weight: 600; letter-spacing: -0.005em; line-height: 1; }
.cfn-wave { display: block; opacity: 0.8; }
.cfn-chip {
  display: block; width: 34px; height: 26px; margin-top: 2px;
  border-radius: 5px; overflow: hidden;
  background: linear-gradient(135deg, #f3dc9a, #d5ad55 55%, #b48a34);
  box-shadow: inset 0 0 0 1px rgba(90, 60, 0, 0.35);
}
.cfn-chip svg { display: block; }
.cfn-num {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  line-height: 1;
  white-space: nowrap;
}
.cfn-dots { letter-spacing: 0.12em; opacity: 0.75; }
.cfn-net { display: block; }

@media (prefers-reduced-motion: reduce) {
  .cfn-card,
  .cfn[data-open="true"] .cfn-card,
  .cfn[data-open="true"] .cfn-card[data-active="true"] { transition: box-shadow 200ms ease, filter 200ms ease; }
  .cfn[data-open="false"]:hover .cfn-card { transform: translateY(calc(var(--pos) * -19px)) scale(calc(1 - var(--pos) * 0.06)); }
  .cfn-card[data-picked="true"] { animation: none; }
}
`;
