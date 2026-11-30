"use client";
// Construct Design · avatar-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=avatar-stack

/**
 * AVATAR STACK
 *
 * A row of overlapping avatars that opens up when you reach for it. Point at
 * the stack and the faces fan apart one after another; the one under the
 * pointer lifts, and a name tag slides along above it from face to face
 * instead of blinking in and out. Each face you cross gives a tiny tick, a
 * little higher each time, like running a finger along a comb. Move away and
 * they tuck back in.
 *
 * Left alone it plays by itself: the name tag walks from face to face, then lets go.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AvatarStack people={[{ name: "Maya Chen", role: "Design" }, …]} more={12} />
 *
 * Props
 *   people    up to 5 or so { name, role? }; initials are made from the name
 *   more      the count in the last bubble ("+12"); 0 hides it         12
 *   caption   the line underneath; "" hides it     "Maya, Jonas and 15 others are here"
 *   tone      the lead colour. "#ff5f45" gives five mixed gradients;
 *             any other colour gives five shades of it                 "#ff5f45"
 *   size      "sm" | "md" | "lg"                                       "md"
 *   ring      the colour of the ring around each face (match your
 *             background)                                             "#ffffff"
 *   sound     a soft tick per face as the pointer crosses it          true
 *
 * Keyboard: Tab through the faces; each one shows its name. Touch: tap a face
 * to open the stack and see its name; tap outside to close it. Reduced
 * motion: it fans out without the stagger or the bounce.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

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

type Person = { name: string; role?: string };

type Props = {
  people?: Person[];
  more?: number;
  caption?: string;
  tone?: string;
  size?: "sm" | "md" | "lg";
  ring?: string;
  sound?: boolean;
};

const PEOPLE: Person[] = [
  { name: "Maya Chen", role: "Design" },
  { name: "Jonas Weber", role: "Engineering" },
  { name: "Sofia Ruiz", role: "Product" },
  { name: "Kwame Mensah", role: "Growth" },
  { name: "Elena Rossi", role: "Support" },
];

/** Five faces: [deep, light] ends of a soft gradient, lit from the top left. */
function palette(tone: string): [string, string][] {
  const t = tone.toLowerCase();
  if (t === "#ff5f45" || t === "#d8452f")
    return [
      ["#ff4d2e", "#ffb36b"],
      ["#2f6fed", "#7fd3ff"],
      ["#0f9d6b", "#9be86a"],
      ["#e2368a", "#ffa3c8"],
      ["#17181a", "#6b6e76"],
    ];
  return [
    [tone, `color-mix(in srgb, ${tone} 45%, #fff)`],
    [`color-mix(in srgb, ${tone} 70%, #000)`, tone],
    [`color-mix(in srgb, ${tone} 80%, #fff)`, `color-mix(in srgb, ${tone} 25%, #fff)`],
    [`color-mix(in srgb, ${tone} 50%, #000)`, `color-mix(in srgb, ${tone} 75%, #fff)`],
    ["#17181a", `color-mix(in srgb, ${tone} 35%, #555)`],
  ];
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const SIZES = { sm: 34, md: 44, lg: 56 } as const;

export default function AvatarStack({
  people = PEOPLE,
  more = 12,
  caption = "Maya, Jonas and 15 others are here",
  tone = "#ff5f45",
  size = "md",
  ring = "#ffffff",
  sound = true,
}: Props) {
  const sing = useBlip(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const blip = useCallback(
    (b: Blip) => {
      if (!quiet.current) sing(b);
    },
    [sing],
  );
  const last = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  // Which face the tag points at (null: none), and the last one, so the tag
  // keeps its words while it fades out.
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const [touched, setTouched] = useState(false);
  const fills = palette(tone);
  const s = SIZES[size] ?? SIZES.md;
  const count = people.length + (more > 0 ? 1 : 0);
  const mid = (count - 1) / 2;

  const point = (i: number | null) => {
    // One tick per face crossed, rising left to right. (Silent until the
    // visitor has clicked somewhere on the page: browsers' rule, not ours.)
    if (i !== null && i !== last.current) blip({ f: 1100 + i * 130, d: 0.022, g: 0.022, type: "triangle" });
    last.current = i;
    setActive(i);
    if (i !== null) setShown(i);
  };

  // A tap opened it: the next tap anywhere outside closes it again.
  useEffect(() => {
    if (!touched) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setTouched(false);
        point(null);
      }
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [touched]);

  // Nobody touching it: the tag walks the faces, then lets go.
  useIdle(
    root,
    (n) => {
      const k = n % (count + 2);
      point(k < count ? k : null);
    },
    760,
    quiet,
  );

  const label = (i: number) =>
    i < people.length ? { name: people[i].name, role: people[i].role } : { name: `${more} more`, role: "View everyone" };
  const tag = label(Math.min(shown, count - 1));

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="av"
        data-open={touched || active !== null}
        style={{ "--s": `${s}px`, "--n": count, "--mid": mid, "--ring": ring, "--hi": shown } as CSSProperties}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          // Stay open for someone tabbing through it; a mouse click's focus doesn't count.
          const f = document.activeElement;
          if (!(f && root.current?.contains(f) && f.matches(":focus-visible"))) point(null);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null) && !touched) point(null);
        }}
      >
        <div className="av-row" role="group" aria-label={`${people.length + Math.max(0, more)} members`}>
          <span className="av-tip" data-show={active !== null} aria-hidden>
            <span className="av-tip-name">{tag.name}</span>
            {tag.role && <span className="av-tip-role">{tag.role}</span>}
          </span>
          {Array.from({ length: count }, (_, i) => {
            const isMore = i >= people.length;
            const [bg, fg] = isMore ? ["", ""] : fills[i % fills.length];
            return (
              <button
                key={i}
                type="button"
                className="av-face"
                data-more={isMore || undefined}
                data-active={active === i}
                aria-label={isMore ? `${more} more members, view everyone` : `${people[i].name}${people[i].role ? `, ${people[i].role}` : ""}`}
                style={{ "--i": i, "--bg": bg, "--fg": fg } as CSSProperties}
                onPointerEnter={(e) => e.pointerType !== "touch" && point(i)}
                onPointerDown={(e) => {
                  if (e.pointerType === "touch") {
                    setTouched(true);
                    point(i);
                  }
                }}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && point(i)}
              >
                <span className="av-in">{isMore ? `+${more}` : initials(people[i].name)}</span>
              </button>
            );
          })}
        </div>
        {caption && <p className="av-cap">{caption}</p>}
      </div>
    </>
  );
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
.av {
  --s: 44px;
  --ring: #fff;
  --ink: #17181a;
  /* Distance between face centres, closed and open. */
  --step-closed: calc(var(--s) * .78);
  --step-open: calc(var(--s) * 1.14);
  --step: var(--step-closed);
  display: grid;
  justify-items: center;
  gap: 14px;
  -webkit-tap-highlight-color: transparent;
}
.av[data-open="true"] { --step: var(--step-open); }
@media (hover: hover) { .av:has(.av-row:hover) { --step: var(--step-open); } }

/* Wide enough for the open fan, so opening never shifts the layout. */
.av-row {
  position: relative;
  width: calc(var(--step-open) * (var(--n) - 1) + var(--s) + 12px);
  height: calc(var(--s) + 12px);
  margin-top: 46px;
}

.av-face {
  position: absolute; left: 50%; top: 6px;
  width: var(--s); height: var(--s);
  margin-left: calc(var(--s) / -2);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  font: inherit;
  cursor: pointer;
  z-index: calc(10 - var(--i));
  transform: translateX(calc((var(--i) - var(--mid)) * var(--step)));
  /* Fan out left to right, one after another; tuck in all together, quicker. */
  transition: transform 440ms cubic-bezier(.3, 1.35, .5, 1) calc(var(--i) * 26ms);
}
.av:not([data-open="true"]) .av-face { transition: transform 240ms cubic-bezier(.4, 0, .2, 1); }
@media (hover: hover) { .av:has(.av-row:hover) .av-face { transition: transform 440ms cubic-bezier(.3, 1.35, .5, 1) calc(var(--i) * 26ms); } }

/* The face itself: the button above is only the hit area, so it can lift.
   A soft gradient lit from the top left, a white ring, one quiet shadow. */
.av-in {
  display: grid; place-items: center;
  width: 100%; height: 100%;
  border-radius: 50%;
  background:
    radial-gradient(90% 90% at 28% 22%, var(--fg) 0%, transparent 70%),
    var(--bg);
  color: #fff;
  font-size: calc(var(--s) * .29);
  font-weight: 600;
  letter-spacing: .01em;
  text-shadow: 0 1px 2px rgba(0,0,0,.18);
  font-variant-numeric: tabular-nums;
  box-shadow:
    0 0 0 2.5px var(--ring),
    0 1px 2px rgba(0,0,0,.08),
    0 6px 12px -8px rgba(0,0,0,.35);
  transition: transform 340ms cubic-bezier(.3, 1.5, .5, 1), box-shadow 240ms ease;
}
/* The face you're on lifts, on its own, inside the fanned row. */
.av-face[data-active="true"] { z-index: 20; }
.av-face[data-active="true"] .av-in {
  transform: translateY(-6px) scale(1.1);
  box-shadow:
    0 0 0 2.5px var(--ring),
    0 2px 4px rgba(0,0,0,.08),
    0 14px 20px -10px rgba(0,0,0,.4);
}

.av-face[data-more] .av-in {
  background: #e9e9e9;
  color: var(--ink);
  text-shadow: none;
  font-size: calc(var(--s) * .27);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.av-face:focus-visible { outline: none; }
.av-face:focus-visible .av-in { outline: 2px solid var(--ink); outline-offset: 4px; }

/* One tag that slides from face to face. */
.av-tip {
  position: absolute; left: 50%; bottom: calc(100% + 2px);
  z-index: 30;
  display: flex; align-items: baseline; gap: 6px;
  min-width: max-content;
  padding: 6px 10px;
  border-radius: 9px;
  background: var(--ink);
  color: #fff;
  pointer-events: none;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(calc(-50% + (var(--hi) - var(--mid)) * var(--step-open))) translateY(6px) scale(.9);
  transform-origin: 50% 100%;
  transition: transform 380ms cubic-bezier(.3, 1.3, .5, 1), opacity 140ms ease;
  box-shadow: 0 1px 2px rgba(0,0,0,.12), 0 8px 18px -8px rgba(0,0,0,.4);
}
.av-tip[data-show="true"] {
  opacity: 1;
  transform: translateX(calc(-50% + (var(--hi) - var(--mid)) * var(--step-open))) translateY(-4px) scale(1);
  transition: transform 380ms cubic-bezier(.3, 1.3, .5, 1), opacity 120ms ease 40ms;
}
.av-tip-name { font-size: 12.5px; font-weight: 500; letter-spacing: -0.005em; line-height: 1.2; }
.av-tip-role { font-size: 12.5px; line-height: 1.2; color: rgba(255,255,255,.5); }

.av-cap {
  margin: 0;
  font-size: 13px;
  color: #737270;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .av .av-face, .av[data-open="true"] .av-face, .av-in, .av-tip, .av-tip[data-show="true"] { transition-duration: 1ms; transition-delay: 0ms; }
  .av:has(.av-row:hover) .av-face { transition-duration: 1ms; transition-delay: 0ms; }
}
`;
