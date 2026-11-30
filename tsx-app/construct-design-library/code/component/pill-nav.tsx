"use client";
// Construct Design · pill-nav. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pill-nav

/**
 * PILL NAV
 *
 * The small top bar of an event or gallery site: a "↖ Back" pill, the
 * wordmark set tight in a condensed bold, and a "Menu ≡" pill. The pills are
 * smoked glass over whatever is behind. Press Menu and a panel drops out of
 * the bar with a spring: four links, each with a mono index and a short note,
 * sliding in one after another. A soft highlight glides from link to link
 * under the pointer (or the arrow keys). The ≡ turns into an ×.
 *
 * Escape, a press outside, or picking a link closes it and focus goes back to
 * the Menu pill. Left alone, it opens itself now and then, walks the links and
 * closes again (silently).
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The wordmark
 * face (Archivo, condensed) comes from Google Fonts; without it the wordmark
 * falls back to a narrow system face and still sits right.
 *
 *   <PillNav />
 *   <PillNav brand="Harbor" links={[{ label: "Program", note: "12 nights", href: "/program" }, …]} />
 *
 * Props
 *   brand       the wordmark                                     "Mantle"
 *   links       the menu: label, note (short, mono), href         four links
 *   backLabel   the left pill                                    "Back"
 *   layout      "center" (all three together) | "spread"
 *               (back left, wordmark centre, menu right)         "center"
 *   glass       "smoke" (dark) | "frost" (light) pills and panel  "smoke"
 *   onBack      called when Back is pressed
 *   onNavigate  called with the link when one is picked (the demo
 *               stops the jump; remove preventDefault in your app)
 *   autoplay    opens and walks the menu by itself while nobody is
 *               on it; set false in your app                      true
 *   sound       a soft click when the menu opens and closes       true
 *
 * Keyboard: Tab to Menu, Enter opens, ↓ ↑ move through the links, Escape
 * closes. Reduced motion: the panel and links appear without travelling.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

export type NavLink = { label: string; note?: string; href?: string };

type Props = {
  brand?: string;
  links?: NavLink[];
  backLabel?: string;
  layout?: "center" | "spread";
  glass?: "smoke" | "frost";
  onBack?: () => void;
  onNavigate?: (link: NavLink) => void;
  autoplay?: boolean;
  sound?: boolean;
};

const LINKS: NavLink[] = [
  { label: "Nights", note: "8 dates", href: "#nights" },
  { label: "Sitters", note: "Portraits", href: "#sitters" },
  { label: "Records", note: "Listen", href: "#records" },
  { label: "Visit", note: "Lisbon", href: "#visit" },
];

function useClick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (up: boolean) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(up ? 520 : 760, t);
        o.frequency.exponentialRampToValueAtTime(up ? 880 : 430, t + 0.05);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.04, t + 0.005);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        o.connect(amp).connect(a.destination);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,700..900&display=swap');

.pnv {
  position: relative; width: min(100%, 460px); height: 248px;
  font-family: inherit; color: #fff; -webkit-font-smoothing: antialiased;
  --pnv-glass: rgba(0,0,0,.2); --pnv-glass-hi: rgba(255,255,255,.14); --pnv-panel: rgba(14,8,8,.46); --pnv-line: rgba(255,255,255,.09);
}
.pnv[data-glass="frost"] { --pnv-glass: rgba(255,255,255,.16); --pnv-glass-hi: rgba(255,255,255,.26); --pnv-panel: rgba(255,255,255,.16); --pnv-line: rgba(255,255,255,.2); }
.pnv-bar { position: absolute; left: 0; right: 0; top: 0; height: 32px; display: flex; align-items: center; justify-content: center; gap: 46px; }
.pnv[data-layout="spread"] .pnv-bar { justify-content: space-between; gap: 0; }
.pnv-pill {
  appearance: none; border: 0; cursor: pointer; color: #fff;
  display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 13px; border-radius: 999px;
  font-family: inherit; font-size: 11.5px; font-weight: 500; line-height: 1; letter-spacing: .03em; text-transform: uppercase;
  background: var(--pnv-glass); box-shadow: inset 0 0 0 1px var(--pnv-line);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  transition: background .2s ease, transform .18s cubic-bezier(.3,1.4,.5,1);
}
.pnv-pill:hover, .pnv-pill[aria-expanded="true"] { background: var(--pnv-glass-hi); }
.pnv[data-glass="smoke"] .pnv-pill[aria-expanded="true"] { background: rgba(0,0,0,.34); }
.pnv-pill:active { transform: scale(.95); }
.pnv-pill:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.pnv-pill svg { width: 13px; height: 13px; flex: none; }
.pnv-ico path { transition: transform .32s cubic-bezier(.3,1.4,.5,1), opacity .2s ease; transform-origin: 8px 8px; }
.pnv-pill[aria-expanded="true"] .pnv-ico .a { transform: translateY(3.5px) rotate(45deg); }
.pnv-pill[aria-expanded="true"] .pnv-ico .b { opacity: 0; }
.pnv-pill[aria-expanded="true"] .pnv-ico .c { transform: translateY(-3.5px) rotate(-45deg); }
.pnv-word {
  font: 800 21px/1 "Archivo", "Arial Narrow", "Roboto Condensed", "Helvetica Neue", sans-serif;
  font-stretch: 62%; letter-spacing: .01em; text-transform: uppercase; white-space: nowrap; user-select: none;
}

.pnv-panel {
  position: absolute; top: 42px; left: 50%; width: min(100%, 290px); padding: 6px; border-radius: 16px;
  background: var(--pnv-panel); box-shadow: inset 0 0 0 1px var(--pnv-line), 0 26px 50px -24px rgba(0,0,0,.55);
  -webkit-backdrop-filter: blur(22px) saturate(1.4); backdrop-filter: blur(22px) saturate(1.4);
  transform-origin: 50% -10px; transform: translateX(-50%) translateY(-8px) scale(.94); opacity: 0; visibility: hidden;
  transition: transform .18s ease-in, opacity .14s ease-in, visibility 0s .18s;
}
.pnv[data-layout="spread"] .pnv-panel { left: auto; right: 0; transform-origin: 90% -10px; transform: translateY(-8px) scale(.94); }
.pnv-panel[data-open] { transform: translateX(-50%) translateY(0) scale(1); opacity: 1; visibility: visible; transition: transform .46s cubic-bezier(.3,1.3,.5,1), opacity .18s ease, visibility 0s; }
.pnv[data-layout="spread"] .pnv-panel[data-open] { transform: translateY(0) scale(1); }
.pnv-hl {
  position: absolute; left: 6px; right: 6px; top: 6px; height: 44px; border-radius: 11px; background: rgba(255,255,255,.12);
  transform: translateY(calc(var(--hi, 0) * 44px)); opacity: var(--hio, 0);
  transition: transform .34s cubic-bezier(.3,1.35,.5,1), opacity .2s ease; pointer-events: none;
}
.pnv-a {
  position: relative; display: grid; grid-template-columns: 24px 1fr auto; align-items: center; gap: 8px;
  height: 44px; padding: 0 12px; border-radius: 11px; color: #fff; text-decoration: none; outline: none;
  opacity: 0; transform: translateY(-6px);
  transition: opacity .12s ease, transform .12s ease;
}
.pnv-panel[data-open] .pnv-a { opacity: 1; transform: none; transition: opacity .3s ease calc(var(--k) * 45ms + 60ms), transform .5s cubic-bezier(.3,1.35,.5,1) calc(var(--k) * 45ms + 60ms); }
.pnv-i, .pnv-n { font: 400 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .05em; text-transform: uppercase; }
.pnv-i { color: rgba(255,255,255,.5); }
.pnv-n { color: rgba(255,255,255,.62); }
.pnv-l { font-size: 15px; font-weight: 500; letter-spacing: -.015em; }
.pnv-a:focus-visible { box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.85); }

@media (prefers-reduced-motion: reduce) {
  .pnv-panel, .pnv-panel[data-open], .pnv-a, .pnv-panel[data-open] .pnv-a, .pnv-hl, .pnv-ico path { transition: opacity .12s linear, visibility 0s; transform: none; }
  .pnv-panel, .pnv-panel[data-open] { transform: translateX(-50%); }
  .pnv[data-layout="spread"] .pnv-panel, .pnv[data-layout="spread"] .pnv-panel[data-open] { transform: none; }
}
`;

export default function PillNav({
  brand = "Mantle",
  links = LINKS,
  backLabel = "Back",
  layout = "center",
  glass = "smoke",
  onBack,
  onNavigate,
  autoplay = true,
  sound = true,
}: Props) {
  const list = links.length ? links : LINKS;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const click = useClick(sound);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const lastTouch = useRef(-1e9);
  const visible = useRef(true);
  const reduced = useRef(false);
  const timers = useRef<number[]>([]);
  const demo = useRef(false);

  const clearDemo = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    demo.current = false;
  };
  const touch = () => {
    lastTouch.current = performance.now();
    if (demo.current) clearDemo();
  };

  const toggle = (next: boolean, user: boolean, focusBack = false) => {
    setOpen(next);
    if (!next) setHi(-1);
    if (user) click(next);
    if (!next && focusBack) btnRef.current?.focus();
  };

  /* close on a press outside (listener lives only while open) */
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setHi(-1);
      }
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s = () => {
      reduced.current = mq.matches;
    };
    s();
    mq.addEventListener("change", s);
    let io: IntersectionObserver | null = null;
    if (rootRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        visible.current = e.isIntersecting;
      });
      io.observe(rootRef.current);
    }
    return () => {
      mq.removeEventListener("change", s);
      io?.disconnect();
    };
  }, []);

  /* self-play: open, walk the links, close (silent). Remove `autoplay` in your app. */
  useEffect(() => {
    if (!autoplay) return;
    const iv = window.setInterval(() => {
      if (reduced.current || !visible.current || document.hidden || demo.current) return;
      if (performance.now() - lastTouch.current < 6000) return;
      demo.current = true;
      const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
      at(0, () => setOpen(true));
      list.forEach((_, k) => at(520 + k * 360, () => setHi(k)));
      at(520 + list.length * 360 + 500, () => {
        setOpen(false);
        setHi(-1);
      });
      at(520 + list.length * 360 + 700, () => {
        demo.current = false;
      });
    }, 5200);
    return () => {
      window.clearInterval(iv);
      clearDemo();
    };
  }, [autoplay, list]);

  const onRootKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (!open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      touch();
      toggle(false, true, true);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      touch();
      const cur = itemRefs.current.findIndex((el) => el === document.activeElement);
      const base = cur >= 0 ? cur : hi >= 0 ? hi : e.key === "ArrowDown" ? -1 : list.length;
      const nx = (base + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      itemRefs.current[nx]?.focus();
      setHi(nx);
    }
  };

  return (
    <div
      ref={rootRef}
      className="pnv"
      data-layout={layout}
      data-glass={glass}
      onKeyDown={onRootKey}
      onPointerDown={touch}
      onPointerMove={(e) => e.pointerType === "mouse" && touch()}
    >
      <style>{css}</style>
      <nav className="pnv-bar" aria-label="Main">
        <button type="button" className="pnv-pill" onClick={() => onBack?.()}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12 12 4.5 4.5M4.5 10.5v-6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
          {backLabel}
        </button>
        <span className="pnv-word">{brand}</span>
        <button
          ref={btnRef}
          type="button"
          className="pnv-pill"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => {
            touch();
            toggle(!open, true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !open) {
              e.preventDefault();
              touch();
              toggle(true, true);
              window.setTimeout(() => itemRefs.current[0]?.focus(), 30);
            }
          }}
        >
          Menu
          <svg className="pnv-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path className="a" d="M2.5 4.5h11" stroke="currentColor" strokeWidth="1.4" />
            <path className="b" d="M2.5 8h11" stroke="currentColor" strokeWidth="1.4" />
            <path className="c" d="M2.5 11.5h11" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </nav>
      <div
        id={id}
        className="pnv-panel"
        data-open={open ? "" : undefined}
        aria-hidden={!open}
        onPointerLeave={() => setHi(-1)}
        style={{ "--hi": Math.max(0, hi), "--hio": hi >= 0 ? 1 : 0 } as CSSProperties}
      >
        <span className="pnv-hl" aria-hidden="true" />
        {list.map((l, k) => (
          <a
            key={l.label}
            ref={(el) => {
              itemRefs.current[k] = el;
            }}
            className="pnv-a"
            href={l.href ?? "#"}
            tabIndex={open ? 0 : -1}
            style={{ "--k": k } as CSSProperties}
            onPointerEnter={() => setHi(k)}
            onFocus={() => setHi(k)}
            onClick={(e) => {
              e.preventDefault(); /* demo only: let the link navigate in your app */
              onNavigate?.(l);
              toggle(false, true, true);
            }}
          >
            <span className="pnv-i">{String(k + 1).padStart(2, "0")}</span>
            <span className="pnv-l">{l.label}</span>
            <span className="pnv-n">{l.note}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
