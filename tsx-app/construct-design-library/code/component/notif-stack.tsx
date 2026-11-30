"use client";
// Construct Design · notif-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=notif-stack

/**
 * NOTIF STACK
 *
 * A phone's lock screen with a stack of three messages. Collapsed, you see
 * the newest one with the other two tucked under it. Tap it and the stack
 * fans out into a list (the clock lifts out of the way); tap "Show less" and
 * it folds back. Swipe any message to the left and it follows your finger,
 * a "Clear" pill showing behind it; past the line, or with a quick flick, it
 * flies off and the others close the gap. Swipe the wrong way and it gives a
 * little, then pulls back like rubber. Clear them all and, after a moment,
 * the demo brings them back.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <NotifStack wallpaper="sea" />
 *
 * Props
 *   wallpaper  "dune" | "sea" | "night"                   "sea"
 *   time       the lock-screen clock                       "9:41"
 *   date       the line above it                           "Tuesday 17 November"
 *   onDismiss  called with the id of a message swiped away
 *   sound      a soft rise as the stack fans out, a fall as it folds, an airy swish
 *              when a message flies off (silent under <html data-cd-mute="1">)  true
 *   autoplay   while nobody is on it, it plays by itself, silently: the stack
 *              fans out, one message is swiped away, it folds, and that
 *              message arrives again on top (never calls onDismiss)            true
 *
 * The messages are fixed data at the top (MESSAGES). The demo puts them back
 * 1.8s after the last one is cleared; remove that effect in your app.
 *
 * Keyboard: Tab to the stack, Enter expands it. In the list, Tab moves
 * between messages and Delete, Backspace or ← clears the focused one.
 * Reduced motion: no springs, fly-outs or autoplay; things change in place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Wallpaper = "dune" | "sea" | "night";

type Props = {
  wallpaper?: Wallpaper;
  time?: string;
  date?: string;
  onDismiss?: (id: string) => void;
  sound?: boolean;
  autoplay?: boolean;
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


type Message = { id: string; from: string; initials: string; hue: string; text: string; ago: string };

const MESSAGES: Message[] = [
  { id: "lea", from: "Lea Moretti", initials: "LM", hue: "#ff8a3d", text: "Running 10 min late, grab us a table by the window?", ago: "now" },
  { id: "sam", from: "Sam Okoye", initials: "SO", hue: "#3d8bff", text: "Booked! Table for four at 8:30, under Sam.", ago: "4m ago" },
  { id: "nonna", from: "Nonna", initials: "N", hue: "#e5484d", text: "Did you eat? Call me when you get home.", ago: "12m ago" },
];

const CARD = 62; // a message's height
const GAP = 7;
const HEAD = 34; // the group's header, when it's open
const FLY = 0.45; // past this share of its width, a swipe clears it

export default function NotifStack({ wallpaper = "sea", time = "9:41", date = "Tuesday 17 November", onDismiss, sound = true, autoplay = true }: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const [fresh, setFresh] = useState<string | null>(null); // the message that just arrived (it drops in)
  const [items, setItems] = useState<Message[]>(MESSAGES);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number } | null>(null);
  const gesture = useRef<{ id: string; pid: number; x0: number; y0: number; moved: boolean; samples: [number, number][] } | null>(null);
  const cards = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduced = useRef(false);
  const swiped = useRef(false); // the click that ends a swipe isn't a tap
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const dismiss = (id: string, focusNext = false) => {
    if (leaving) return;
    const i = items.findIndex((m) => m.id === id);
    setLeaving(id);
    setDrag(null);
    blip({ f: 1800, d: 0.06, g: 0.03, noise: true });
    onDismiss?.(id);
    later(
      () => {
        setItems((list) => list.filter((m) => m.id !== id));
        setLeaving(null);
        if (focusNext) {
          const rest = items.filter((m) => m.id !== id);
          const n = rest[Math.min(i, rest.length - 1)];
          if (n) requestAnimationFrame(() => cards.current[n.id]?.focus());
        }
      },
      reduced.current ? 0 : 200,
    );
  };

  // All cleared: wait, then bring them back for the next visitor.
  // In your app, remove this effect.
  useEffect(() => {
    if (items.length) return;
    const t = window.setTimeout(() => {
      setOpen(false);
      setItems(MESSAGES);
    }, 1800);
    return () => clearTimeout(t);
  }, [items.length]);

  // One message left: there's no group any more.
  useEffect(() => {
    if (items.length <= 1) setOpen(false);
  }, [items.length]);

  // IDLE DEMO. While it's on screen and nobody is on it, the lock screen plays
  // by itself, with no sound and no onDismiss: the stack fans out, the second
  // message is pulled left until "Clear" shows and flies off, the list folds,
  // and that message arrives again on top. It stops where it is the moment
  // someone points at it. Remove with autoplay={false}.
  const idle = useIdle(root, autoplay);
  const itemsNow = useRef(items);
  itemsNow.current = items;
  useEffect(() => {
    if (!idle) return;
    let timer = 0;
    let raf = 0;
    const wait = (ms: number, fn: () => void) => {
      timer = window.setTimeout(fn, ms);
    };
    const arrive = (m: Message) => {
      setFresh(m.id);
      setItems((list) => [{ ...m, ago: "now" }, ...list.filter((x) => x.id !== m.id).map((x) => (x.ago === "now" ? { ...x, ago: "1m ago" } : x))]);
    };
    const cycle = () => {
      if (itemsNow.current.length < 2) {
        // someone cleared most of them: put the stack back first
        wait(1200, () => {
          setOpen(false);
          setItems(MESSAGES);
          wait(900, cycle);
        });
        return;
      }
      wait(1500, () => {
        setFresh(null);
        setOpen(true);
        wait(1700, () => {
          const victim = itemsNow.current[1] ?? itemsNow.current[0];
          if (!victim) return cycle();
          const t0 = performance.now();
          const pull = (now: number) => {
            const k = Math.min(1, (now - t0) / 620);
            setDrag({ id: victim.id, dx: -165 * k * k });
            if (k < 1) {
              raf = requestAnimationFrame(pull);
              return;
            }
            setLeaving(victim.id);
            setDrag(null);
            wait(200, () => {
              setItems((list) => list.filter((m) => m.id !== victim.id));
              setLeaving(null);
              wait(1200, () => {
                setOpen(false);
                wait(1400, () => {
                  arrive(victim);
                  wait(700, cycle);
                });
              });
            });
          };
          raf = requestAnimationFrame(pull);
        });
      });
    };
    cycle();
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      setDrag(null);
      setLeaving(null);
    };
  }, [idle]);

  const onDown = (e: ReactPointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0 || leaving) return;
    swiped.current = false;
    gesture.current = { id, pid: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, samples: [[e.timeStamp, 0]] };
  };
  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = gesture.current;
    if (!g || g.pid !== e.pointerId) return;
    const raw = e.clientX - g.x0;
    if (!g.moved) {
      // Only a sideways move is a swipe; up and down belongs to the page.
      if (Math.abs(raw) < 6) return;
      if (Math.abs(e.clientY - g.y0) > Math.abs(raw)) {
        gesture.current = null;
        return;
      }
      g.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    // Left: it follows your finger. Right: it gives a little and resists.
    const dx = raw < 0 ? raw : 34 * (1 - 1 / (raw / 90 + 1));
    g.samples.push([e.timeStamp, raw]);
    if (g.samples.length > 5) g.samples.shift();
    setDrag({ id: g.id, dx });
  };
  const onUp = (e: ReactPointerEvent<HTMLButtonElement>, width: number) => {
    const g = gesture.current;
    if (!g || g.pid !== e.pointerId) return;
    gesture.current = null;
    if (!g.moved) return; // a tap: onClick handles it
    swiped.current = true;
    const [t0, x0] = g.samples[0];
    const [t1, x1] = g.samples[g.samples.length - 1];
    const v = t1 > t0 ? (x1 - x0) / (t1 - t0) : 0; // px per ms
    const dx = e.clientX - g.x0;
    if (dx < -width * FLY || (v < -0.55 && dx < -24)) dismiss(g.id);
    else setDrag(null);
  };

  // Where each card sits: fanned out in a list, or tucked under the first.
  const place = (i: number) => {
    if (open) return { y: HEAD + i * (CARD + GAP), s: 1, o: 1 };
    if (i === 0) return { y: 0, s: 1, o: 1 };
    if (i === 1) return { y: 9, s: 0.93, o: 0.85 };
    if (i === 2) return { y: 17, s: 0.86, o: 0.6 };
    return { y: 17, s: 0.86, o: 0 };
  };

  const count = items.length;

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="nst" data-wall={wallpaper} data-open={open}>
        <div className="nst-wall" aria-hidden>
          <i />
          <i />
          <i />
        </div>

        <div className="nst-clock" aria-hidden={open}>
          <span className="nst-date">{date}</span>
          <span className="nst-time">{time}</span>
        </div>

        <div className="nst-stack" style={{ "--n": count } as CSSProperties}>
          <div className="nst-head" aria-hidden={!open}>
            <span>Messages</span>
            <button type="button" className="nst-less" tabIndex={open ? 0 : -1} onClick={() => {
              blip({ f: 1000, to: 640, d: 0.035, g: 0.028 });
              setOpen(false);
            }}>
              Show less
            </button>
          </div>

          {items.map((m, i) => {
            const at = place(i);
            const dx = drag?.id === m.id ? drag.dx : 0;
            const out = leaving === m.id;
            const hiddenUnder = !open && i > 0;
            return (
              <div
                key={m.id}
                className="nst-row"
                data-drag={drag?.id === m.id}
                data-out={out}
                data-under={hiddenUnder}
                data-new={fresh === m.id}
                style={
                  {
                    "--y": `${at.y}px`,
                    "--s": at.s,
                    "--o": at.o,
                    "--dx": `${dx}px`,
                    "--i": i,
                    zIndex: 10 - i,
                  } as CSSProperties
                }
              >
                <span className="nst-clear" aria-hidden style={{ "--k": Math.min(1, Math.max(0, -dx - 16) / 70) } as CSSProperties}>
                  Clear
                </span>
                <button
                  ref={(el) => {
                    cards.current[m.id] = el;
                  }}
                  type="button"
                  className="nst-card"
                  tabIndex={hiddenUnder ? -1 : 0}
                  aria-hidden={hiddenUnder}
                  aria-expanded={i === 0 && count > 1 ? open : undefined}
                  aria-label={
                    !open && i === 0 && count > 1
                      ? `${m.from}: ${m.text}. ${count - 1} more from Messages. Press Enter to show all.`
                      : `${m.from}, ${m.ago}: ${m.text}. Press Delete to clear.`
                  }
                  onPointerDown={(e) => onDown(e, m.id)}
                  onPointerMove={onMove}
                  onPointerUp={(e) => onUp(e, e.currentTarget.offsetWidth)}
                  onPointerCancel={() => {
                    gesture.current = null;
                    setDrag(null);
                  }}
                  onClick={(e) => {
                    if (swiped.current) return;
                    if (!open && count > 1) {
                      blip({ f: 700, to: 1100, d: 0.035, g: 0.03 });
                      setOpen(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Delete" || e.key === "Backspace" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      dismiss(m.id, true);
                    } else if (e.key === "Escape" && open) {
                      setOpen(false);
                    }
                  }}
                >
                  <span className="nst-av" style={{ "--hue": m.hue } as CSSProperties}>
                    {m.initials}
                    <i>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="#fff">
                        <path d="M12 3C6.5 3 2 6.8 2 11.4c0 2.6 1.4 4.9 3.7 6.5L5 21.5l4.3-2.2c.9.2 1.8.3 2.7.3 5.5 0 10-3.7 10-8.2S17.5 3 12 3z" />
                      </svg>
                    </i>
                  </span>
                  <span className="nst-body">
                    <span className="nst-top">
                      <b>{m.from}</b>
                      <span>{m.ago}</span>
                    </span>
                    <span className="nst-text">{m.text}</span>
                  </span>
                </button>
              </div>
            );
          })}

          <span className="nst-empty" data-show={count === 0} aria-live="polite">
            {count === 0 ? "No older notifications" : ""}
          </span>
        </div>

        <div className="nst-dock" aria-hidden>
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2.5h8v3.2l-2 3.3V20a1.5 1.5 0 0 1-1.5 1.5h-1A1.5 1.5 0 0 1 10 20V9L8 5.7zM8 5.7h8M12 12.5v2.5" />
            </svg>
          </span>
          <span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
              <circle cx="12" cy="13.5" r="3.5" />
            </svg>
          </span>
        </div>
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. It comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean) {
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
      t = window.setTimeout(update, 2500);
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
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const css = `
.nst {
  position: relative;
  box-sizing: border-box;
  width: 300px;
  height: 304px;
  border-radius: 34px;
  overflow: hidden;
  isolation: isolate;
  color: #fff;
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .1), 0 30px 50px -26px rgb(0 0 0 / .5);
}
.nst *, .nst *::before, .nst *::after { box-sizing: border-box; }
.nst svg { display: block; flex: none; }

/* --------------------------------------------------------- the wallpaper */
.nst-wall { position: absolute; inset: 0; z-index: -1; background: var(--w0); }
.nst-wall i { position: absolute; display: block; border-radius: 50%; filter: blur(2px); }
.nst-wall i:nth-child(1) { left: -30%; top: 34%; width: 120%; height: 90%; background: radial-gradient(closest-side, var(--w1), transparent); }
.nst-wall i:nth-child(2) { right: -40%; top: -20%; width: 110%; height: 80%; background: radial-gradient(closest-side, var(--w2), transparent); }
.nst-wall i:nth-child(3) { left: -10%; right: -10%; bottom: -46%; height: 80%; background: radial-gradient(closest-side, var(--w3), transparent); }
.nst[data-wall="dune"]  { --w0: #e2693f; --w1: #ffb36b; --w2: #ffd9a8; --w3: #7a2418; }
.nst[data-wall="sea"]   { --w0: #0f6a7a; --w1: #2fc6c0; --w2: #b6f0e4; --w3: #062f45; }
.nst[data-wall="night"] { --w0: #141b2e; --w1: #3a6fd8; --w2: #9db8e8; --w3: #070a14; }

/* ------------------------------------------------------------ the clock */
.nst-clock {
  position: absolute; left: 0; right: 0; top: 22px;
  display: grid; justify-items: center; gap: 2px;
  text-shadow: 0 1px 12px rgb(0 0 0 / .12);
  transition: transform 420ms cubic-bezier(.3, 1.2, .5, 1), opacity 260ms ease;
}
.nst[data-open="true"] .nst-clock { transform: translateY(-46px) scale(.86); opacity: 0; transition: transform 300ms cubic-bezier(.4, 0, .2, 1), opacity 180ms ease; }
.nst-date { font-size: 13px; font-weight: 500; letter-spacing: .01em; opacity: .9; }
.nst-time { font-size: 64px; line-height: 1; font-weight: 500; letter-spacing: -0.035em; font-variant-numeric: tabular-nums; color: rgb(255 255 255 / .94); }

/* ------------------------------------------------------------ the stack */
.nst-stack {
  position: absolute; left: 10px; right: 10px; top: 116px;
  height: calc(${HEAD}px + 3 * ${CARD + GAP}px);
  transition: transform 460ms cubic-bezier(.3, 1.15, .5, 1);
}
.nst[data-open="true"] .nst-stack { transform: translateY(-100px); }
.nst-head {
  position: absolute; left: 4px; right: 0; top: 0; height: 28px;
  display: flex; align-items: center; justify-content: space-between;
  font-size: 15px; font-weight: 600; letter-spacing: -0.01em;
  text-shadow: 0 1px 10px rgb(0 0 0 / .15);
  opacity: 0; transform: translateY(8px);
  pointer-events: none;
  transition: opacity 140ms ease, transform 200ms ease;
}
.nst[data-open="true"] .nst-head { opacity: 1; transform: none; pointer-events: auto; transition: opacity 240ms ease 120ms, transform 420ms cubic-bezier(.3, 1.3, .5, 1) 80ms; }
.nst-less {
  height: 26px; padding: 0 11px;
  border: 0; border-radius: 99px;
  background: rgb(255 255 255 / .28);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  color: #fff; font: inherit; font-size: 12.5px; font-weight: 500;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(.3, 1.5, .5, 1), background-color 160ms ease;
}
.nst-less:hover { background: rgb(255 255 255 / .38); }
.nst-less:active { transform: scale(.94); }
.nst-less:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

/* each message: a row that holds its place, and the card that swipes in it */
.nst-row {
  position: absolute; left: 0; right: 0; top: 0;
  height: ${CARD}px;
  transform-origin: 50% 100%;
  transform: translateY(var(--y)) scale(var(--s));
  opacity: var(--o);
  transition:
    transform 520ms cubic-bezier(.3, 1.22, .5, 1) calc(var(--i) * 34ms),
    opacity 300ms ease;
}
.nst[data-open="false"] .nst-row { transition-delay: 0ms; }
.nst-card {
  position: relative;
  display: flex; align-items: center; gap: 11px;
  width: 100%; height: 100%;
  padding: 0 14px 0 11px;
  border: 0; border-radius: 22px;
  background: rgb(255 255 255 / .62);
  -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  color: #111;
  font: inherit; text-align: left;
  cursor: pointer;
  touch-action: pan-y;
  transform: translateX(var(--dx));
  transition: transform 460ms cubic-bezier(.3, 1.35, .5, 1), opacity 200ms ease, background-color 200ms ease;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .5), 0 6px 18px -10px rgb(0 0 0 / .35);
}
.nst-row[data-drag="true"] .nst-card { transition: none; }
/* a message that just arrived drops in from above and lands with a spring */
.nst-row[data-new="true"] .nst-card { animation: nst-drop 620ms cubic-bezier(.3, 1.35, .5, 1); }
@keyframes nst-drop {
  from { opacity: 0; transform: translateY(-46px) scale(.9); }
  45% { opacity: 1; }
}
.nst-card:active { background: rgb(255 255 255 / .7); }
.nst-card:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
/* tucked under the first: only the glass shows, never its words through it */
.nst-card > span { transition: opacity 260ms ease 80ms; }
.nst-row[data-under="true"] .nst-card > span { opacity: 0; transition: opacity 120ms ease; }
.nst-row[data-under="true"] .nst-card { background: rgb(255 255 255 / .5); }
/* leaving: off to the left, fast */
.nst-row[data-out="true"] .nst-card {
  transform: translateX(-120%);
  opacity: 0;
  transition: transform 220ms cubic-bezier(.4, 0, 1, 1), opacity 200ms ease;
}
.nst-row[data-out="true"] .nst-clear { opacity: 0; transition: opacity 120ms ease; }
.nst-clear {
  --k: 0;
  position: absolute; right: 0; top: 50%;
  height: 38px; margin-top: -19px; padding: 0 14px;
  display: grid; place-items: center;
  border-radius: 99px;
  background: rgb(255 255 255 / .34);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  color: #fff; font-size: 13px; font-weight: 500;
  opacity: var(--k);
  transform: scale(calc(.7 + var(--k) * .3));
}

.nst-av {
  position: relative; flex: none;
  display: grid; place-items: center;
  width: 38px; height: 38px; border-radius: 99px;
  background: linear-gradient(160deg, color-mix(in srgb, var(--hue) 70%, #fff), var(--hue));
  color: #fff; font-size: 13px; font-weight: 600;
}
.nst-av i {
  position: absolute; right: -3px; bottom: -3px;
  display: grid; place-items: center;
  width: 17px; height: 17px; border-radius: 6px;
  background: linear-gradient(#5ef07c, #22c445);
  box-shadow: 0 0 0 1.5px rgb(255 255 255 / .85);
}
.nst-body { flex: 1; min-width: 0; display: grid; gap: 3px; }
.nst-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.nst-top b { font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nst-top span { flex: none; font-size: 11.5px; color: rgb(17 17 17 / .5); }
.nst-text { font-size: 13px; line-height: 1.25; color: rgb(17 17 17 / .86); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.nst-empty {
  position: absolute; left: 0; right: 0; top: 12px;
  text-align: center; font-size: 13px; font-weight: 500;
  color: rgb(255 255 255 / .8);
  opacity: 0; transition: opacity 300ms ease;
}
.nst-empty[data-show="true"] { opacity: 1; transition-delay: 180ms; }

/* torch and camera, as on the lock screen; they step aside when it's open */
.nst-dock {
  position: absolute; left: 22px; right: 22px; bottom: 18px;
  display: flex; justify-content: space-between;
  transition: opacity 220ms ease, transform 300ms ease;
}
.nst[data-open="true"] .nst-dock { opacity: 0; transform: translateY(10px); }
.nst-dock span {
  display: grid; place-items: center;
  width: 42px; height: 42px; border-radius: 99px;
  background: rgb(0 0 0 / .18);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
}

@media (prefers-reduced-motion: reduce) {
  .nst-row, .nst-card, .nst-clock, .nst-stack, .nst-head, .nst-dock,
  .nst[data-open="true"] .nst-clock, .nst[data-open="true"] .nst-head,
  .nst-row[data-out="true"] .nst-card { transition: opacity 150ms ease; transition-delay: 0ms; }
  .nst-row[data-out="true"] .nst-card { transform: none; }
  .nst-row[data-new="true"] .nst-card { animation: none; }
}
`;
