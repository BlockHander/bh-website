"use client";
// Construct Design · toast-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=toast-stack

/**
 * TOAST STACK
 *
 * Notifications that stack like a deck, and nothing else on the page: one
 * email, one Archive button, and the toasts. Press Archive and the email
 * drops away while a toast springs up from below; older toasts tuck in
 * behind it, a little smaller, their edges peeking out. Point at the stack
 * and it fans open so you can read every one. Each toast has an Undo with a
 * tiny ring that runs down while it waits (it pauses while you're reading),
 * and you can throw a toast off sideways with your finger. Undo puts the
 * email back. Left alone, it archives, fans and undoes by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ToastStack accent="#c8f03c" duration={5000} />
 *
 * Props
 *   accent     Undo, the countdown ring and the icon             "#c8f03c"
 *   duration   how long a toast waits before it goes, in ms      5000
 *   layout     "stack" (fans open on hover) | "open" (always)    "stack"
 *   autoplay   play itself while nobody touches it               true
 *   sound      a pop as a toast springs up, a click on Undo, a swish when you throw
 *              one away (silent under <html data-cd-mute="1">)       true
 *
 * Demo: the two toasts you see first stay until something happens; empty
 * the inbox and it puts itself back as it started after 2s (remove that in
 * your app).
 *
 * Keyboard: Archive is a button (Enter); Tab into the stack and it fans
 * open; on a focused toast ← / → throw it away, Undo and Dismiss are
 * buttons. Each toast is announced. Touch: horizontal drags throw a toast,
 * vertical swipes still scroll. Reduced motion: toasts fade in and out, no
 * springs, no travel, and nothing plays on its own.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Props = {
  accent?: string;
  duration?: number;
  layout?: "stack" | "open";
  autoplay?: boolean;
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


type Mail = { id: string; from: string; subject: string; time: string; tint: string };

const MAIL: Mail[] = [
  { id: "m1", from: "Maya Okafor", subject: "Q3 roadmap, final cut", time: "9:41", tint: "#ff7a50" },
  { id: "m2", from: "Jonas Weber", subject: "Flights to Lisbon are on hold", time: "9:12", tint: "#3aa0ff" },
  { id: "m3", from: "Kettle Studio", subject: "Invoice #0142 is ready", time: "Mon", tint: "#24b47e" },
  { id: "m4", from: "The Sunday Read", subject: "Five long reads for the weekend", time: "Sun", tint: "#f2b31c" },
  { id: "m5", from: "Parcel Post", subject: "Your order is out for delivery", time: "Sat", tint: "#e0569b" },
];

type Leaving = false | "drop" | "left" | "right";
type Toast = { key: number; mail: string; sticky: boolean; leaving: Leaving; at: number };

const START_GONE = ["m4", "m5"];
const START_TOASTS: Toast[] = [
  { key: 1, mail: "m5", sticky: true, leaving: false, at: 0 },
  { key: 2, mail: "m4", sticky: true, leaving: false, at: 0 },
];

const H = 60; // a toast's height
const MAX = 3; // more than this and the oldest goes

export default function ToastStack({ accent = "#c8f03c", duration = 5000, layout = "stack", autoplay = true, sound = true }: Props) {
  const rawBlip = useBlip(sound);
  const quiet = useRef(false); // true while it plays itself: no sound
  const blip = useCallback((b: Parameters<typeof rawBlip>[0]) => {
    if (!quiet.current) rawBlip(b);
  }, [rawBlip]);
  const root = useRef<HTMLDivElement>(null);
  // Two conversations start archived, with their toasts already stacked, so
  // the block looks alive before anyone touches it.
  const [gone, setGone] = useState<string[]>(START_GONE);
  const [toasts, setToasts] = useState<Toast[]>(START_TOASTS);
  const [armed, setArmed] = useState(false); // the seeded toasts start counting once someone acts
  const [hover, setHover] = useState(false);
  const [said, setSaid] = useState("");
  const keyRef = useRef(3);
  const timers = useRef<number[]>([]);
  const stack = useRef<HTMLOListElement>(null);
  const dragging = useRef(false);
  const open = layout === "open" || hover;

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const live = toasts.filter((t) => !t.leaving);
  const indexOf = (t: Toast) => (t.leaving ? t.at : live.length - 1 - live.indexOf(t));

  // Is anyone reading? Then nothing counts down.
  const held = useCallback(() => {
    if (layout === "open" || dragging.current) return true;
    const el = stack.current;
    if (!el) return false;
    if (el.matches(":hover")) return true;
    const a = el.ownerDocument.activeElement;
    try {
      return !!a && el.contains(a) && a.matches(":focus-visible");
    } catch {
      return false;
    }
  }, [layout]);

  const remove = useCallback((key: number, how: Exclude<Leaving, false>) => {
    setToasts((ts) => {
      const alive = ts.filter((t) => !t.leaving);
      return ts.map((t) => (t.key === key && !t.leaving ? { ...t, leaving: how, at: alive.length - 1 - alive.indexOf(t) } : t));
    });
    later(() => setToasts((ts) => ts.filter((t) => t.key !== key)), how === "drop" ? 240 : 260);
  }, []);

  const archive = (m: Mail) => {
    setArmed(true);
    blip({ f: 520, to: 860, d: 0.045, g: 0.032 });
    setGone((g) => [...g, m.id]);
    const key = keyRef.current++;
    setToasts((ts) => {
      const alive = ts.filter((t) => !t.leaving);
      // Too many: the oldest one quietly drops out of the back.
      if (alive.length >= MAX) {
        const old = alive[0];
        later(() => remove(old.key, "drop"), 0);
      }
      return [...ts, { key, mail: m.id, sticky: false, leaving: false, at: 0 }];
    });
    setSaid(`Archived “${m.subject}”. Undo is available.`);
  };

  const undo = (t: Toast) => {
    setArmed(true);
    blip({ f: 1500, to: 1000, d: 0.026, g: 0.03, type: "triangle" });
    const m = MAIL.find((x) => x.id === t.mail);
    setGone((g) => g.filter((id) => id !== t.mail));
    remove(t.key, "drop");
    if (m) setSaid(`Moved “${m.subject}” back to the inbox.`);
  };

  const inbox = MAIL.filter((m) => !gone.includes(m.id));
  const next = inbox[0];

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, it archives an email every couple of
     seconds, fans the stack open once it is three deep, and takes one back
     with Undo. It stops the moment a pointer or focus arrives.
     Demo behaviour: set autoplay={false} to drop it. */
  const api = useRef({ archive, undo, next, toasts });
  api.current = { archive, undo, next, toasts };
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0, timer = 0, hands = false, seen = false;
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    const start = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      quiet.current = true;
      void (async () => {
        let beat = 0;
        await wait(900);
        while (ok()) {
          const a = api.current;
          if (a.next) a.archive(a.next);
          await wait(1500);
          if (!ok()) return;
          beat++;
          if (beat % 3 === 2) {
            setHover(true);
            await wait(1700);
            if (!ok()) return;
            const front = api.current.toasts.filter((t) => !t.leaving).pop();
            if (front) api.current.undo(front);
            await wait(700);
            if (!ok()) return;
            setHover(false);
            await wait(900);
          }
          if (!api.current.next) await wait(2900);
        }
      })();
    };
    const stop = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current) setHover(false);
      quiet.current = false;
    };
    const enter = () => {
      hands = true;
      stop();
    };
    const away = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(start, 400);
      else stop();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", away);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", away);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", away);
    };
  }, [autoplay]);

  // Inbox zero: a moment to enjoy it, then everything comes back so the
  // next visitor can play. Remove this in your app.
  useEffect(() => {
    if (inbox.length > 0) return;
    const t = window.setTimeout(() => {
      setToasts((ts) => ts.map((x) => (x.leaving ? x : { ...x, leaving: "drop" })));
      setGone(START_GONE);
      later(() => {
        setArmed(false);
        setToasts(START_TOASTS.map((x) => ({ ...x, key: keyRef.current++ })));
      }, 320);
    }, 2000);
    return () => clearTimeout(t);
  }, [inbox.length]);

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="ts" style={{ "--ts-accent": accent } as CSSProperties} onPointerDown={() => setArmed(true)}>
        <section className="ts-next" aria-label="Inbox">
          <div className="ts-mailbox">
            {next ? (
              <div key={next.id} className="ts-mail">
                <span className="ts-avatar" style={{ background: next.tint }} aria-hidden>
                  {next.from.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span className="ts-who">
                  <span className="ts-from">{next.from}</span>
                  <span className="ts-subject">{next.subject}</span>
                </span>
                <span className="ts-time">{next.time}</span>
              </div>
            ) : (
              <div key="zero" className="ts-mail ts-zero">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="10" fill="currentColor" opacity=".12" />
                  <path d="M7.5 12.4l3 3 6-6.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                All caught up
              </div>
            )}
          </div>
          <button type="button" className="ts-go" disabled={!next} aria-label={next ? `Archive “${next.subject}”` : "Nothing to archive"} onClick={() => next && archive(next)}>
            <ArchiveIcon />
            Archive
            <span className="ts-count" aria-label={`${inbox.length} left`}>
              <span key={inbox.length}>{inbox.length}</span>
            </span>
          </button>
        </section>

        <ol
          ref={stack}
          className="ts-stack"
          data-open={open}
          aria-label="Notifications"
          style={{ "--n": live.length } as CSSProperties}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => {
            if (!dragging.current) setHover(false);
          }}
        >
          {toasts.map((t) => {
            const m = MAIL.find((x) => x.id === t.mail);
            if (!m) return null;
            return (
              <ToastItem
                key={t.key}
                toast={t}
                mail={m}
                index={indexOf(t)}
                duration={duration}
                counting={armed || !t.sticky}
                held={held}
                onUndo={() => undo(t)}
                blip={blip}
                onGo={(how) => remove(t.key, how)}
                onDrag={(on) => {
                  dragging.current = on;
                  if (!on && stack.current && !stack.current.matches(":hover")) setHover(false);
                }}
              />
            );
          })}
        </ol>
        <div className="ts-sr" aria-live="polite">{said}</div>
      </div>
    </>
  );
}

function ToastItem({
  toast,
  mail,
  index,
  duration,
  counting,
  held,
  onUndo,
  onGo,
  onDrag,
  blip,
}: {
  toast: Toast;
  mail: Mail;
  index: number;
  duration: number;
  counting: boolean;
  held: () => boolean;
  onUndo: () => void;
  onGo: (how: Exclude<Leaving, false>) => void;
  onDrag: (on: boolean) => void;
  blip: (b: Blip) => void;
}) {
  const li = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const left = useRef(duration);
  const drag = useRef<{ id: number; sx: number; dx: number; samples: [number, number][] } | null>(null);
  const goRef = useRef(onGo);
  goRef.current = onGo;

  // The countdown. It runs on its own frame loop and paints a CSS variable,
  // so a ticking ring never re-renders anything. Held = someone is reading.
  useEffect(() => {
    if (toast.leaving || !counting) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!held()) left.current -= dt;
      li.current?.style.setProperty("--t", Math.max(0, left.current / duration).toFixed(4));
      if (left.current <= 0) return goRef.current("drop");
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [toast.leaving, counting, duration, held]);

  const reduced = () => {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return false;
    }
  };

  const fling = (dir: "left" | "right") => {
    blip({ f: dir === "right" ? 2400 : 1700, d: 0.05, g: 0.028, noise: true });
    const el = card.current;
    if (el) {
      const s = dir === "right" ? 1 : -1;
      el.style.transition = reduced()
        ? "opacity 160ms ease"
        : "transform 240ms cubic-bezier(.2,.7,.3,1), opacity 220ms ease-in";
      if (!reduced()) el.style.transform = `translateX(${s * 380}px) rotate(${s * 6}deg)`;
      el.style.opacity = "0";
    }
    onGo(dir);
  };

  const paintDrag = (dx: number) => {
    const el = card.current;
    if (!el) return;
    el.style.transform = `translateX(${dx.toFixed(1)}px) rotate(${(dx * 0.018).toFixed(2)}deg)`;
    el.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / 300));
  };

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (toast.leaving || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.transition = "none";
    drag.current = { id: e.pointerId, sx: e.clientX, dx: 0, samples: [[e.timeStamp, 0]] };
    onDrag(true);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.sx;
    d.samples.push([e.timeStamp, d.dx]);
    if (d.samples.length > 5) d.samples.shift();
    paintDrag(d.dx);
  };
  const up = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    onDrag(false);
    const [t0, x0] = d.samples[0];
    const [t1, x1] = d.samples[d.samples.length - 1];
    const v = t1 > t0 ? (x1 - x0) / (t1 - t0) : 0; // px per ms
    if (Math.abs(d.dx) > 90 || (Math.abs(v) > 0.5 && Math.sign(v) === Math.sign(d.dx) && Math.abs(d.dx) > 12)) {
      fling(d.dx > 0 ? "right" : "left");
      return;
    }
    // Short: spring home, a touch past centre and back.
    const el = card.current;
    if (el) {
      el.style.transition = "transform 420ms cubic-bezier(.3,1.5,.5,1), opacity 200ms ease";
      el.style.transform = "";
      el.style.opacity = "";
      window.setTimeout(() => {
        if (!drag.current && card.current) card.current.style.transition = "";
      }, 440);
    }
  };

  const key = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      fling(e.key === "ArrowRight" ? "right" : "left");
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      onGo("drop");
    }
  };

  return (
    <li
      ref={li}
      className="ts-toast"
      data-leaving={toast.leaving || undefined}
      data-front={index === 0}
      data-hidden={index > 2}
      style={{ "--i": index, zIndex: 20 - index } as CSSProperties}
    >
      <div
        ref={card}
        className="ts-card"
        tabIndex={toast.leaving ? -1 : 0}
        role="group"
        aria-label={`Archived “${mail.subject}”. Use arrow keys to dismiss.`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <span className="ts-ico" aria-hidden>
          <ArchiveIcon />
        </span>
        <span className="ts-text">
          <span className="ts-what">Archived</span>
          <span className="ts-which">{mail.subject}</span>
        </span>
        <button type="button" className="ts-undo" tabIndex={toast.leaving ? -1 : 0} onClick={onUndo}>
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden className="ts-ring">
            <circle cx="10" cy="10" r="7" className="ts-ring-track" />
            <circle cx="10" cy="10" r="7" className="ts-ring-run" />
          </svg>
          Undo
        </button>
        <button
          type="button"
          className="ts-x"
          aria-label="Dismiss"
          tabIndex={toast.leaving ? -1 : 0}
          onClick={() => onGo("drop")}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
            <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </li>
  );
}

const ArchiveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="4" width="18" height="5" rx="1.6" />
    <path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" />
  </svg>
);

const css = `
.ts {
  --ts-accent: #c8f03c;
  position: relative;
  width: 356px;
  max-width: 100%;
  height: 308px;
  font-family: inherit;
  color: #151714;
  -webkit-tap-highlight-color: transparent;
}
.ts *, .ts *::before, .ts *::after { box-sizing: border-box; }
.ts-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ---------- the email and its one button ---------- */
.ts-next { position: relative; display: flex; flex-direction: column; align-items: center; gap: 12px; padding-top: 2px; }
.ts-mailbox { position: relative; height: 40px; width: 100%; display: grid; place-items: center; }
.ts-mail { display: inline-flex; align-items: center; gap: 11px; max-width: 100%; animation: ts-mail 520ms cubic-bezier(.3, 1.4, .5, 1) both; }
@keyframes ts-mail { from { opacity: 0; transform: translateY(-16px) scale(.94); } }
.ts-avatar {
  flex: none; width: 34px; height: 34px; border-radius: 50%;
  display: grid; place-items: center;
  color: #fff; font-size: 12px; font-weight: 500; letter-spacing: .02em;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .06), inset 0 1px 0 rgb(255 255 255 / .25);
}
.ts-who { display: flex; flex-direction: column; gap: 2px; min-width: 0; text-align: left; }
.ts-from { font-size: 14.5px; font-weight: 500; line-height: 18px; letter-spacing: -0.01em; white-space: nowrap; }
.ts-subject { font-size: 13px; line-height: 16px; color: #7b7d78; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-time { align-self: flex-start; margin: 2px 0 0 6px; font-size: 12px; color: #9a9d96; font-variant-numeric: tabular-nums; }
.ts-zero { font-size: 14.5px; font-weight: 500; color: #3f4a2a; }
.ts-zero svg { display: block; color: #5f8a12; }
.ts-go {
  display: inline-flex; align-items: center; gap: 8px;
  height: 42px; margin: 0; padding: 0 8px 0 15px;
  border: 0; border-radius: 999px;
  background: #fff; color: #151714;
  box-shadow: 0 0 0 1px rgb(21 23 20 / .07), 0 1px 2px rgb(21 23 20 / .06), 0 10px 20px -14px rgb(21 23 20 / .3);
  font: inherit; font-size: 14.5px; font-weight: 500; letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 320ms cubic-bezier(.3, 1.6, .5, 1), opacity 200ms ease;
}
.ts-go svg { display: block; width: 17px; height: 17px; }
.ts-go:hover { transform: translateY(-1px); }
.ts-go:active { transform: scale(.94); transition-duration: 90ms; }
.ts-go:disabled { opacity: .45; cursor: default; transform: none; }
.ts-go:focus-visible { outline: 2px solid #151714; outline-offset: 3px; }
.ts-count {
  min-width: 26px; height: 26px; padding: 0 8px; border-radius: 13px; overflow: hidden;
  display: inline-grid; place-items: center;
  background: #151714; color: var(--ts-accent);
  font-size: 12.5px; font-weight: 500; font-variant-numeric: tabular-nums;
}
.ts-count > span { display: block; animation: ts-roll 380ms cubic-bezier(.3, 1.5, .5, 1) both; }
@keyframes ts-roll { from { transform: translateY(14px); opacity: 0; } }

/* ---------- the stack ---------- */
/* Anchored to the bottom. Its height follows the toasts, so pointing
   anywhere on the stack (fanned or not) keeps it open. */
.ts-stack {
  --n: 0;
  position: absolute;
  left: 12px; right: 12px; bottom: 6px;
  height: calc(${H}px + (min(var(--n), 3) - 1) * 9px);
  margin: 0; padding: 0; list-style: none;
  transition: height 360ms cubic-bezier(.3, 1.2, .5, 1);
}
.ts-stack[data-open="true"], .ts-stack:has(:focus-visible) { height: calc(var(--n) * ${H + 8}px - 8px); }

.ts-toast {
  --i: 0;
  --t: 1;
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: ${H}px;
  transform-origin: 50% 100%;
  transform: translateY(calc(var(--i) * -9px)) scale(calc(1 - var(--i) * .055));
  transition: transform 460ms cubic-bezier(.3, 1.25, .5, 1), opacity 240ms ease;
}
.ts-toast[data-hidden="true"] { opacity: 0; pointer-events: none; }
.ts-stack[data-open="true"] .ts-toast, .ts-stack:has(:focus-visible) .ts-toast {
  transform: translateY(calc(var(--i) * -${H + 8}px));
  opacity: 1;
  pointer-events: auto;
}

.ts-card {
  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr auto auto;
  align-items: center;
  gap: 11px;
  height: 100%;
  padding: 0 9px 0 14px;
  border-radius: 18px;
  background: #151714;
  color: #f2f4ee;
  touch-action: pan-y;
  cursor: grab;
  user-select: none; -webkit-user-select: none;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .09),
    inset 0 0 0 1px rgb(255 255 255 / .04),
    0 1px 2px rgb(0 0 0 / .2),
    0 14px 28px -14px rgb(0 0 0 / .55);
  animation: ts-in 560ms cubic-bezier(.3, 1.45, .5, 1);
  transition: opacity 200ms ease;
}
.ts-card:active { cursor: grabbing; }
.ts-card:focus-visible { outline: 2px solid var(--ts-accent); outline-offset: 2px; }
@keyframes ts-in { from { transform: translateY(84px) scale(.86); opacity: 0; } }

/* Behind the front toast, only the edge shows: the words would be noise. */
.ts-card > * { transition: opacity 220ms ease; }
.ts-toast[data-front="false"] .ts-card > * { opacity: 0; }
.ts-stack[data-open="true"] .ts-toast .ts-card > *,
.ts-stack:has(:focus-visible) .ts-toast .ts-card > * { opacity: 1; }
.ts-toast[data-front="false"] .ts-card { background: #22251f; }
.ts-stack[data-open="true"] .ts-toast .ts-card,
.ts-stack:has(:focus-visible) .ts-toast .ts-card { background: #151714; }

.ts-toast[data-leaving="drop"] .ts-card {
  opacity: 0;
  transform: translateY(18px) scale(.94);
  transition: transform 220ms cubic-bezier(.5, 0, .9, .5), opacity 180ms ease-in;
}
.ts-toast[data-leaving] { pointer-events: none; }

.ts-ico {
  display: grid; place-items: center;
  width: 32px; height: 32px; border-radius: 10px;
  color: var(--ts-accent);
  background: color-mix(in srgb, var(--ts-accent) 14%, #151714);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ts-accent) 22%, transparent);
}
.ts-ico svg { display: block; }
.ts-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ts-what { font-size: 14px; font-weight: 500; line-height: 17px; }
.ts-which { font-size: 12.5px; line-height: 16px; color: #a3a89d; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.ts-undo {
  display: inline-flex; align-items: center; gap: 6px;
  height: 30px; margin: 0; padding: 0 11px 0 8px;
  border: 0; border-radius: 9px;
  background: rgb(255 255 255 / .07);
  color: var(--ts-accent);
  font: inherit; font-size: 13.5px; font-weight: 500;
  cursor: pointer;
  transition: background-color 140ms ease, transform 260ms cubic-bezier(.3, 1.5, .5, 1);
}
.ts-undo:hover { background: rgb(255 255 255 / .12); }
.ts-undo:active { transform: scale(.94); }
.ts-undo:focus-visible, .ts-x:focus-visible { outline: 2px solid var(--ts-accent); outline-offset: 1px; }
.ts-ring { display: block; flex: none; transform: rotate(-90deg); }
.ts-ring circle { fill: none; stroke-width: 2.4; }
.ts-ring-track { stroke: rgb(255 255 255 / .14); }
.ts-ring-run {
  stroke: var(--ts-accent);
  stroke-linecap: round;
  stroke-dasharray: 43.98px;
  stroke-dashoffset: calc((1 - var(--t)) * 43.98px);
}
.ts-x {
  display: grid; place-items: center;
  width: 24px; height: 24px; margin: 0; padding: 0;
  border: 0; border-radius: 50%;
  background: transparent; color: #8d9288;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ts-x:hover { background: rgb(255 255 255 / .08); color: #f2f4ee; }
.ts-x svg { display: block; }

@media (prefers-reduced-motion: reduce) {
  .ts-mail, .ts-count > span { animation: none; }
  .ts-go, .ts-undo, .ts-stack { transition: opacity 140ms ease; }
  .ts-toast { transition: opacity 160ms ease; }
  .ts-card { animation: ts-fade 200ms ease; }
  .ts-toast[data-leaving="drop"] .ts-card { transform: none; transition: opacity 160ms ease; }
  @keyframes ts-fade { from { opacity: 0; } }
}
`;
