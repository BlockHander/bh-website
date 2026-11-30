"use client";
// Construct Design · glass-more. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glass-more

/**
 * GLASS MORE MENU
 *
 * The round glass "…" button that sits on a photograph, and the small glass
 * menu it opens. The menu grows out of the button with a little spring, blurs
 * the photo under it, and holds three actions with their icons. Pick one: the
 * menu folds back into the button and a glass note says what happened. Left
 * alone, it opens, points at an action and closes by itself now and then.
 *
 * One file, React only. Inherits your font.
 *
 *   <GlassMore title="May" meta="12 walks · 74 km" onAction={(i) => run(i)} />
 *
 * Props
 *   src       the photograph                                  "/design/components/glass-more/beach.webp"
 *   title     the line bottom left                            "May"
 *   meta      the small line under it                         "12 walks · 74 km"
 *   actions   three { label, done } (done = the note after)   Share month · Download GPX · Hide month
 *   glass     "dark" or "light" menu glass                    "dark"
 *   onAction  called with the action's index
 *   sound     a tick on open, a soft two-note on an action    true
 *   autoplay  opens and closes by itself, silently, while
 *             nobody is on it; set false in your app          true
 *
 * Keyboard: Tab to "…", Enter or Space opens it and focuses the first action;
 * ↑ ↓ move, Home and End jump, Enter picks, Escape or Tab closes and gives
 * focus back. A click anywhere else closes it too.
 * Reduced motion: the menu appears without the spring; nothing plays by itself.
 * DEMO: the note under the menu goes away after 1.7 s.
 */

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as RKeyboardEvent } from "react";

type Action = { label: string; done: string };
type Props = {
  src?: string;
  title?: string;
  meta?: string;
  actions?: Action[];
  glass?: "dark" | "light";
  onAction?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const ACTIONS: Action[] = [
  { label: "Share month", done: "Link copied" },
  { label: "Download GPX", done: "12 routes saved" },
  { label: "Hide month", done: "May hidden" },
];
const ICONS = [
  "M12 14.5V3.8M8.2 7.3 12 3.5l3.8 3.8M6.5 11v7.2c0 .9.7 1.6 1.6 1.6h7.8c.9 0 1.6-.7 1.6-1.6V11",
  "M12 3.8v10.7M8.2 11 12 14.8l3.8-3.8M5.5 19.6h13",
  "M3.5 12s3.2-5.6 8.5-5.6 8.5 5.6 8.5 5.6-3.2 5.6-8.5 5.6S3.5 12 3.5 12ZM12 14.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8ZM4.5 4.5l15 15",
];

/* ------------------------------------------------------------------ sound */
type Blip = { f: number; to?: number; d?: number; g?: number; at?: number };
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
          const d = Math.min(b.d ?? 0.03, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

export default function GlassMore({
  src = "/design/components/glass-more/beach.webp",
  title = "May",
  meta = "12 walks · 74 km",
  actions = ACTIONS,
  glass = "dark",
  onAction,
  sound = true,
  autoplay = true,
}: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(-1); // the action the demo points at
  const [note, setNote] = useState<{ n: number; text: string } | null>(null);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const viaKey = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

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

  const show = useCallback(
    (next: boolean, quiet = false) => {
      setOpen(next);
      setHot(-1);
      if (!quiet) blip(next ? [{ f: 1250, d: 0.025 }] : [{ f: 900, d: 0.022, g: 0.022 }]);
    },
    [blip],
  );

  // keyboard: focus the first action when opened with a key
  useEffect(() => {
    if (open && viaKey.current) menu.current?.querySelector("button")?.focus();
    viaKey.current = false;
  }, [open]);

  // a press anywhere else closes it
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) show(false, true);
    };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open, show]);

  const pick = (i: number) => {
    setOpen(false);
    setHot(-1);
    blip([
      { f: 820, d: 0.04 },
      { f: 1230, d: 0.05, g: 0.025, at: 0.05 },
    ]);
    setNote((n) => ({ n: (n?.n ?? 0) + 1, text: actions[i]?.done ?? "" }));
    later(1700, () => setNote(null)); // DEMO: the note goes away by itself
    onAction?.(i);
    btn.current?.focus({ preventScroll: true });
  };

  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    let to = -1;
    if (e.key === "ArrowDown") to = (at + 1) % items.length;
    else if (e.key === "ArrowUp") to = (at - 1 + items.length) % items.length;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = items.length - 1;
    else if (e.key === "Escape") {
      e.preventDefault();
      show(false);
      btn.current?.focus({ preventScroll: true });
      return;
    } else if (e.key === "Tab") show(false, true);
    if (to >= 0) {
      e.preventDefault();
      items[to]?.focus();
    }
  };

  /* a new glass is shown at once: the menu opens in it for a moment (quietly), then folds back */
  const shownGlass = useRef(glass);
  const lent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    if (shownGlass.current === glass) return;
    shownGlass.current = glass;
    if (calm || (open && !lent.current)) return;
    show(true, true);
    clearTimeout(lent.current);
    lent.current = setTimeout(() => {
      lent.current = undefined;
      show(false, true);
    }, 1800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glass]);
  useEffect(() => () => clearTimeout(lent.current), []);

  /* left alone: open, point down the list, close */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      show(true, true);
      later(650, () => setHot(0));
      later(1050, () => setHot(1));
      later(1900, () => show(false, true));
    };
    const first = setTimeout(play, 1200);
    const iv = setInterval(play, 5200);
    return () => {
      clearTimeout(first);
      clearInterval(iv);
    };
  }, [autoplay, live, calm, show]);

  return (
    <div
      ref={root}
      className="gmr-root"
      data-glass={glass}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="gmr-photo" src={src} alt="" draggable={false} decoding="async" />
      <span className="gmr-shade" aria-hidden />
      <p className="gmr-caption">
        <strong>{title}</strong>
        <span>{meta}</span>
      </p>

      <button
        ref={btn}
        type="button"
        className="gmr-more"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}m`}
        aria-label={`More for ${title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") viaKey.current = true;
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            show(true);
          }
        }}
        onClick={() => show(!open)}
      >
        <svg viewBox="0 0 20 4" width="14" height="4" aria-hidden>
          <circle cx="2" cy="2" r="1.8" />
          <circle cx="10" cy="2" r="1.8" />
          <circle cx="18" cy="2" r="1.8" />
        </svg>
      </button>

      <div ref={menu} id={`${id}m`} className="gmr-menu" role="menu" aria-label={`${title} actions`} data-on={open} aria-hidden={!open} onKeyDown={keys}>
        {actions.slice(0, 3).map((a, i) => (
          <button key={a.label} type="button" role="menuitem" tabIndex={open ? 0 : -1} className="gmr-item" data-hot={hot === i} data-warn={i === 2} onClick={() => pick(i)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path d={ICONS[i]} />
            </svg>
            <span>{a.label}</span>
          </button>
        ))}
      </div>

      <p className="gmr-note" role="status" data-on={!!note} key={note?.n ?? 0}>
        {note ? (
          <>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M5.5 12.5 10 17l8.5-9.5" />
            </svg>
            {note.text}
          </>
        ) : null}
      </p>
    </div>
  );
}

const css = `
.gmr-root { position: relative; width: 352px; max-width: 100%; aspect-ratio: 352 / 220; border-radius: 26px; overflow: hidden; isolation: isolate; background: #1a1b1d; color: #fff; font-family: inherit;
  user-select: none; -webkit-user-select: none; box-shadow: 0 30px 50px -28px rgba(0,0,0,.85), 0 8px 18px -10px rgba(0,0,0,.5); }
.gmr-root::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); pointer-events: none; z-index: 9; }
.gmr-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 700ms cubic-bezier(.2,.8,.2,1), filter 400ms ease; }
.gmr-root:has(.gmr-menu[data-on="true"]) .gmr-photo { transform: scale(1.025); filter: brightness(.86); }
.gmr-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to top, rgba(0,0,0,.5), transparent 46%), linear-gradient(to bottom, rgba(0,0,0,.16), transparent 30%); }
.gmr-caption { position: absolute; left: 18px; bottom: 15px; margin: 0; display: grid; gap: 3px; z-index: 1; text-shadow: 0 1px 10px rgba(0,0,0,.3); }
.gmr-caption strong { font-size: 26px; font-weight: 700; letter-spacing: -.025em; line-height: 1.05; }
.gmr-caption span { font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.78); font-variant-numeric: tabular-nums; }

:where(.gmr-root) button { all: unset; box-sizing: border-box; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.gmr-more { position: absolute; right: 16px; top: 16px; z-index: 3; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center;
  background: linear-gradient(160deg, rgba(255,255,255,.22), rgba(255,255,255,.06)); -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.52), inset 0 1px 0 rgba(255,255,255,.6), 0 4px 14px -6px rgba(0,0,0,.35); transition: transform 320ms cubic-bezier(.3,1.4,.5,1), background-color 200ms; }
.gmr-more::before { content: ""; position: absolute; inset: -6px; border-radius: 50%; }
.gmr-more svg { fill: #fff; display: block; transition: transform 380ms cubic-bezier(.3,1.4,.5,1); }
.gmr-more:active { transform: scale(.88); }
.gmr-more[aria-expanded="true"] { background-color: rgba(255,255,255,.3); }

.gmr-more:focus-visible, .gmr-item:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

.gmr-menu { position: absolute; right: 14px; top: 56px; z-index: 4; width: 198px; padding: 6px; border-radius: 20px; display: grid; gap: 1px;
  --gmr-bg: linear-gradient(160deg, rgba(48,50,54,.52), rgba(20,21,24,.44)); --gmr-ink: #fff; --gmr-hover: rgba(255,255,255,.11); --gmr-warn: #ffb3a8;
  background: var(--gmr-bg); color: var(--gmr-ink); -webkit-backdrop-filter: blur(22px) saturate(1.6); backdrop-filter: blur(22px) saturate(1.6);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.24), 0 18px 40px -16px rgba(0,0,0,.6);
  transform-origin: calc(100% - 18px) -14px; transform: scale(.2); opacity: 0; visibility: hidden; pointer-events: none;
  transition: transform 240ms cubic-bezier(.4,0,.6,1), opacity 160ms ease 40ms, visibility 0s linear 260ms; }
.gmr-root[data-glass="light"] .gmr-menu { --gmr-bg: linear-gradient(160deg, rgba(255,255,255,.74), rgba(240,240,238,.62)); --gmr-ink: #151517; --gmr-hover: rgba(0,0,0,.06); --gmr-warn: #d23a26;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), 0 18px 40px -16px rgba(0,0,0,.5); }
.gmr-menu[data-on="true"] { transform: none; opacity: 1; visibility: visible; pointer-events: auto; transition: transform 480ms cubic-bezier(.3,1.32,.5,1), opacity 120ms ease, visibility 0s; }
.gmr-item { display: flex; align-items: center; gap: 11px; height: 42px; padding: 0 12px; border-radius: 14px; font-size: 15px; font-weight: 500; letter-spacing: -.005em; white-space: nowrap;
  opacity: 0; transform: translateY(-6px); transition: background-color 160ms, opacity 140ms, transform 200ms; }
.gmr-menu[data-on="true"] .gmr-item { opacity: 1; transform: none; transition: background-color 160ms, opacity 240ms ease, transform 420ms cubic-bezier(.3,1.4,.5,1); }
.gmr-menu[data-on="true"] .gmr-item:nth-child(2) { transition-delay: 0ms, 40ms, 40ms; }
.gmr-menu[data-on="true"] .gmr-item:nth-child(3) { transition-delay: 0ms, 80ms, 80ms; }
.gmr-item:hover, .gmr-item:focus-visible, .gmr-item[data-hot="true"] { background: var(--gmr-hover); }
.gmr-item:active { transform: scale(.97); }
.gmr-item svg { flex: none; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; display: block; opacity: .92; }
.gmr-item[data-warn="true"] { color: var(--gmr-warn); }

.gmr-note { position: absolute; right: 14px; bottom: 14px; z-index: 5; margin: 0; height: 34px; padding: 0 14px 0 11px; border-radius: 17px; display: flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 500; white-space: nowrap;
  background: linear-gradient(160deg, rgba(48,50,54,.56), rgba(20,21,24,.48)); -webkit-backdrop-filter: blur(18px) saturate(1.5); backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.22);
  opacity: 0; transform: translateY(10px) scale(.94); transition: opacity 180ms ease, transform 240ms ease; pointer-events: none; }
.gmr-note[data-on="true"] { opacity: 1; transform: none; transition: opacity 160ms ease, transform 480ms cubic-bezier(.3,1.4,.5,1); }
.gmr-note svg { fill: none; stroke: #9fe3b0; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

@media (prefers-reduced-motion: reduce) {
  .gmr-menu, .gmr-item, .gmr-note, .gmr-photo, .gmr-more svg { transition: none !important; }
}
`;
