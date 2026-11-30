"use client";
// Construct Design · app-sidebar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=app-sidebar

/**
 * APP SIDEBAR
 *
 * A sidebar on its own, as one object that folds into a rail. Press the pull
 * on its edge: it snaps narrow with a spring that overshoots, the labels and
 * counts leave first, unread counts become a dot on the icon, and in the
 * rail each icon gets a tooltip. Press it again and it springs open, the
 * labels a beat behind the width. Choose an item and the highlight glides to
 * it, stretching while it travels; press the workspace name to switch.
 *
 * Left alone it plays by itself: the selection walks down, it folds, walks
 * on, opens. It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AppSidebar tone="#18181b" onSelect={(id) => go(id)} />
 *
 * Props
 *   tone        the colour of the active item                "#18181b"
 *   collapsed   start folded into the rail                   false
 *   onSelect    called with the item's id when one is chosen
 *   sound       a soft tick on choose, a two-step slide on fold   true
 *
 * Keyboard: Tab to the items, ↑ ↓ move between them, Enter or Space
 * chooses; [ folds or unfolds the sidebar from anywhere inside it.
 * Reduced motion: the width and the highlight change without sliding.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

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
  tone?: string;
  collapsed?: boolean;
  onSelect?: (id: string) => void;
  sound?: boolean;
};

type Status = "todo" | "doing" | "done";
type Item = { id: string; label: string; icon: ReactNode; count?: number; unread?: boolean; dot?: string; rows: [string, string, Status][] };

const NAV: Item[] = [
  {
    id: "inbox",
    label: "Inbox",
    count: 3,
    unread: true,
    icon: <path d="M4 13.5 6.2 6.3A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.3L20 13.5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 13.5h4.5l1.2 2h4.6l1.2-2H20" />,
    rows: [
      ["FLD-148", "Checkout copy", "todo"],
      ["FLD-146", "Safari date picker", "doing"],
      ["FLD-139", "Invite flow QA", "done"],
    ],
  },
  {
    id: "issues",
    label: "My issues",
    count: 12,
    icon: (
      <>
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </>
    ),
    rows: [
      ["FLD-151", "Search empty state", "doing"],
      ["FLD-144", "Export rate limit", "todo"],
      ["FLD-140", "Dark mode tokens", "done"],
    ],
  },
  {
    id: "cycles",
    label: "Cycles",
    icon: <path d="M19 12a7 7 0 0 1-12.2 4.7M5 12a7 7 0 0 1 12.2-4.7M17.5 3.8v3.6h-3.6M6.5 20.2v-3.6h3.6" />,
    rows: [
      ["C-14", "Oct 20 – Nov 2", "doing"],
      ["C-15", "Nov 3 – Nov 16", "todo"],
      ["C-13", "Oct 6 – Oct 19", "done"],
    ],
  },
  {
    id: "drafts",
    label: "Drafts",
    count: 2,
    icon: <path d="M14.5 5.5l4 4M5 19l1-4.5L15.8 4.7a1.5 1.5 0 0 1 2.1 0l1.4 1.4a1.5 1.5 0 0 1 0 2.1L9.5 18z" />,
    rows: [
      ["FLD-153", "Onboarding list", "todo"],
      ["FLD-152", "Team billing", "todo"],
    ],
  },
];

const PROJECTS: Item[] = [
  {
    id: "web",
    label: "Website",
    dot: "#ff5a36",
    icon: null,
    rows: [
      ["WEB-31", "New pricing page", "doing"],
      ["WEB-28", "Hero illustration", "todo"],
      ["WEB-25", "Cookie banner", "done"],
    ],
  },
  {
    id: "ios",
    label: "iOS app",
    dot: "#16a3f5",
    icon: null,
    rows: [
      ["IOS-77", "Today widget", "doing"],
      ["IOS-74", "Haptics on save", "todo"],
      ["IOS-70", "TestFlight 2.3", "done"],
    ],
  },
  {
    id: "billing",
    label: "Billing",
    dot: "#2fbf71",
    icon: null,
    rows: [
      ["BIL-12", "Upgrade proration", "doing"],
      ["BIL-10", "Invoice footer", "todo"],
      ["BIL-9", "Webhook retries", "done"],
    ],
  },
];

const ALL = [...NAV, ...PROJECTS];

const WORKSPACES = [
  { name: "Fieldwork", colour: "#c8f031", ink: "#14210a" },
  { name: "Northwind", colour: "#ff5a36", ink: "#fff" },
];

export default function AppSidebar({ tone = "#18181b", collapsed = false, onSelect, sound = true }: Props) {
  const sing = useBlip(sound);
  const quiet = useRef(false); // the idle loop never makes a sound
  const blip = (b: Blip) => {
    if (!quiet.current) sing(b);
  };
  // Folding: two quick soft taps that step down (or up, unfolding), like a panel settling.
  const fold = (toRail: boolean) => {
    blip({ f: 2200, noise: true, d: 0.016, g: 0.03 });
    blip({ f: toRail ? 640 : 480, to: toRail ? 420 : 720, d: 0.05, g: 0.025, type: "triangle", at: 0.02 });
    setTip(null);
    setRail(toRail);
  };
  const ids = useId();
  const [rail, setRail] = useState(collapsed);
  const [active, setActive] = useState("inbox");
  const [ws, setWs] = useState(0);
  const [tip, setTip] = useState<{ id: string; top: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const btns = useRef(new Map<string, HTMLButtonElement>());
  const [glide, setGlide] = useState(false);

  useEffect(() => setRail(collapsed), [collapsed]);

  // The highlight is one element that moves to the active item.
  useLayoutEffect(() => {
    const b = btns.current.get(active);
    const nav = navRef.current;
    if (!b || !nav) return;
    nav.style.setProperty("--hy", `${b.offsetTop}px`);
    nav.style.setProperty("--hh", `${b.offsetHeight}px`);
    // It stretches the way it is going, then snaps back to size on landing.
    nav.dataset.go = "1";
    const t = window.setTimeout(() => delete nav.dataset.go, 150);
    return () => clearTimeout(t);
  }, [active]);
  // Only glide after the first paint, so it doesn't fly in on load.
  useEffect(() => {
    const t = requestAnimationFrame(() => setGlide(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const choose = (id: string) => {
    if (id !== active) blip({ f: 1400, to: 1150, d: 0.028, g: 0.028, type: "triangle" });
    setActive(id);
    onSelect?.(id);
  };

  const showTip = (id: string) => {
    const b = btns.current.get(id);
    if (!b || !root.current) return;
    const r = root.current.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    const scale = r.height / (root.current.offsetHeight || 1); // the gallery may draw it smaller
    setTip({ id, top: (br.top - r.top + br.height / 2) / scale });
  };

  const onNavKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const list = ALL.map((x) => btns.current.get(x.id)).filter(Boolean) as HTMLButtonElement[];
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    list[(i + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length].focus();
  };

  // Nobody touching it: walk the selection, fold, walk on, open.
  useIdle(
    root,
    (t) => {
      quiet.current = true;
      const k = t % 9;
      if (k === 4) fold(true);
      else if (k === 7) fold(false);
      else if (k !== 8) setActive(ALL[(ALL.findIndex((x) => x.id === active) + 1) % ALL.length].id);
    },
    1150,
  );
  const w = WORKSPACES[ws];
  const tipItem = tip ? ALL.find((x) => x.id === tip.id) : null;

  const navButton = (item: Item) => (
    <button
      key={item.id}
      ref={(el) => {
        if (el) btns.current.set(item.id, el);
        else btns.current.delete(item.id);
      }}
      type="button"
      className="asb-item"
      aria-current={active === item.id ? "page" : undefined}
      aria-label={rail ? `${item.label}${item.count ? `, ${item.count}` : ""}` : undefined}
      onClick={() => choose(item.id)}
      onPointerEnter={() => rail && showTip(item.id)}
      onPointerLeave={() => setTip(null)}
      onFocus={(e) => rail && e.currentTarget.matches(":focus-visible") && showTip(item.id)}
      onBlur={() => setTip(null)}
    >
      <span className="asb-icon">
        {item.dot ? (
          <i className="asb-dot" style={{ background: item.dot }} />
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {item.icon}
          </svg>
        )}
        {item.unread ? <i className="asb-badge" aria-hidden /> : null}
      </span>
      <span className="asb-label">{item.label}</span>
      {item.count ? <span className="asb-count">{item.count}</span> : null}
    </button>
  );

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="asb"
        data-rail={rail}
        data-glide={glide}
        style={{ "--tone": tone } as CSSProperties}
        onPointerEnter={() => {
          quiet.current = false;
        }}
        onFocus={() => {
          quiet.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "[" && !e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            fold(!rail);
          }
        }}
      >
        <aside className="asb-side" id={`${ids}side`}>
          <button
            type="button"
            className="asb-ws"
            aria-label={`Workspace: ${w.name}. Switch workspace`}
            onClick={() => {
              blip({ f: 2600, noise: true, d: 0.016, g: 0.03 });
              blip({ f: 880, d: 0.035, g: 0.022, type: "triangle", at: 0.015 });
              setWs((n) => (n + 1) % WORKSPACES.length);
            }}
          >
            <span key={ws} className="asb-logo" style={{ background: w.colour, color: w.ink }} aria-hidden>
              {w.name[0]}
            </span>
            <span className="asb-label asb-wsname" key={`n${ws}`}>
              {w.name}
            </span>
            <svg className="asb-label asb-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M8 9.5l4-4 4 4M8 14.5l4 4 4-4" />
            </svg>
          </button>

          <div className="asb-nav" ref={navRef} role="navigation" aria-label="Main" onKeyDown={onNavKey}>
            <span className="asb-hl" aria-hidden />
            {NAV.map(navButton)}
            <p className="asb-sec">
              <span className="asb-label">Projects</span>
            </p>
            {PROJECTS.map(navButton)}
          </div>
        </aside>

        <button
          type="button"
          className="asb-toggle"
          aria-label={rail ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!rail}
          aria-controls={`${ids}side`}
          onClick={() => fold(!rail)}
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path className="asb-arrow" d="M6.5 4.5 3 8l3.5 3.5" />
          </svg>
        </button>

        <div className="asb-tip" data-show={!!(rail && tip)} style={{ top: tip?.top ?? 0 }} aria-hidden>
          {tipItem?.label}
          {tipItem?.count ? <span>{tipItem.count}</span> : null}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------- idle */
// When nobody is touching the block it plays itself: `tick(n)` runs every
// `every` ms. It stops the moment a pointer or the keyboard arrives, starts
// again `rest` ms after they leave, pauses off screen and never runs under
// reduced motion. Delete the hook and its call to make it wait for a hand.
function useIdle(ref: { current: HTMLElement | null }, tick: (n: number) => void, every = 1800, rest = 2600) {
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
      if (seen && !held) timer = window.setInterval(() => fn.current(n++), every);
    };
    const take = () => {
      held = true;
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
  }, [ref, every, rest]);
}

const css = `
.asb {
  --side: 196px;
  --railw: 52px;
  --line: #ececec;
  position: relative;
  display: flex;
  height: 288px;
  color: #17181a;
  font-family: inherit;
  font-size: 13.5px;
  line-height: 1.2;
}

/* The sidebar: its width animates; everything inside keeps its own width
   and is simply cut off, so icons never move and labels never squash. */
.asb-side {
  flex: none;
  width: var(--side);
  overflow: hidden;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.05), 0 26px 44px -28px rgba(0,0,0,.4);
  /* a spring: it overshoots the rail by a few px and comes back */
  transition: width 560ms cubic-bezier(.3,1.5,.4,1);
}
.asb[data-rail="true"] .asb-side { width: var(--railw); }

.asb-label {
  white-space: nowrap;
  transition: opacity 160ms ease 140ms, transform 260ms cubic-bezier(.3,1.2,.5,1) 120ms;
}
.asb[data-rail="true"] .asb-label { opacity: 0; transform: translateX(-4px); transition: opacity 80ms ease, transform 80ms ease; }

.asb-ws {
  display: flex; align-items: center; gap: 9px;
  width: calc(var(--side) - 12px);
  height: 34px; margin: 8px 6px 4px; padding: 0 8px 0 9px;
  border: 0; border-radius: 9px;
  background: transparent; color: inherit; font: inherit;
  cursor: pointer;
  transition: background 140ms ease;
}
.asb-ws:hover { background: rgba(0,0,0,.05); }
.asb-ws:active .asb-logo { transform: scale(.9); }
.asb-ws:focus-visible { outline: 2px solid var(--tone); outline-offset: -2px; }
.asb-logo {
  flex: none;
  display: grid; place-items: center;
  width: 22px; height: 22px; border-radius: 6px;
  font-size: 12px; font-weight: 600; line-height: 1;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.4);
  transition: transform 200ms cubic-bezier(.3,1.5,.5,1);
  animation: asb-pop 340ms cubic-bezier(.3,1.5,.5,1);
}
@keyframes asb-pop { from { transform: scale(.6) rotate(-12deg); } }
.asb-wsname { font-weight: 500; letter-spacing: -0.01em; animation: asb-fade 260ms ease; }
.asb-chev { flex: none; margin-left: auto; color: #8a8a8a; display: block; }

.asb-nav { position: relative; padding: 0 6px; }
.asb-item {
  position: relative; z-index: 1;
  display: flex; align-items: center; gap: 10px;
  width: calc(var(--side) - 12px);
  height: 28px; padding: 0 9px 0 12px;
  border: 0; border-radius: 8px;
  background: transparent; color: #4a4a4a; font: inherit; font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: color 180ms ease, background 140ms ease;
}
.asb-item:hover { background: rgba(0,0,0,.045); }
.asb-item[aria-current="page"] { color: #fff; background: transparent; }
.asb-item:active .asb-icon { transform: scale(.88); }
.asb-item:focus-visible { outline: 2px solid var(--tone); outline-offset: -2px; }
.asb-icon { position: relative; flex: none; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms ease; }
.asb-icon svg { display: block; }
.asb-dot { display: block; width: 9px; height: 9px; border-radius: 3px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
.asb-item[aria-current="page"] .asb-dot { box-shadow: 0 0 0 1.5px rgba(255,255,255,.9); }
.asb-count {
  margin-left: auto;
  font-size: 11.5px; font-weight: 500; color: #8a8a8a;
  font-variant-numeric: tabular-nums;
  transition: opacity 160ms ease 140ms, color 180ms ease;
}
.asb-item[aria-current="page"] .asb-count { color: rgba(255,255,255,.7); }
.asb[data-rail="true"] .asb-count { opacity: 0; transition: opacity 80ms ease; }
.asb-badge {
  position: absolute; top: -3px; right: -4px;
  width: 7px; height: 7px; border-radius: 50%;
  background: #ff5a36; box-shadow: 0 0 0 2px #f7f7f7;
  opacity: 0; transform: scale(0);
  transition: opacity 120ms ease, transform 120ms ease;
}
.asb[data-rail="true"] .asb-badge { opacity: 1; transform: scale(1); transition: opacity 160ms ease 160ms, transform 360ms cubic-bezier(.3,1.8,.5,1) 160ms; }
.asb-item[aria-current="page"] .asb-badge { box-shadow: 0 0 0 2px var(--tone); }

.asb-sec { position: relative; margin: 0; height: 28px; padding: 12px 11px 0; box-sizing: border-box; font-size: 11px; font-weight: 500; color: #999999; }
.asb-sec::before {
  content: ""; position: absolute; left: 11px; right: 11px; top: 17px; height: 1px; background: #e6e6e6;
  opacity: 0; transition: opacity 120ms ease;
}
.asb[data-rail="true"] .asb-sec::before { opacity: 1; right: auto; width: 18px; transition: opacity 160ms ease 160ms; }

/* The highlight: one element, moved to the active item. */
.asb-hl {
  position: absolute; left: 6px; top: 0;
  width: calc(var(--side) - 12px); height: var(--hh, 28px);
  border-radius: 8px;
  background: var(--tone);
  box-shadow: 0 1px 2px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.12);
  transform: translateY(var(--hy, 0px));
}
.asb[data-glide="true"] .asb-hl { transition: transform 460ms cubic-bezier(.3,1.5,.4,1), width 560ms cubic-bezier(.3,1.5,.4,1), height 300ms cubic-bezier(.3,1.8,.5,1), margin 300ms cubic-bezier(.3,1.8,.5,1); }
.asb-nav[data-go] .asb-hl { height: calc(var(--hh, 28px) + 10px); margin-top: -5px; transition-duration: 460ms, 560ms, 110ms, 110ms; }
.asb[data-rail="true"] .asb-hl, .asb[data-rail="true"] .asb-item, .asb[data-rail="true"] .asb-ws { width: calc(var(--railw) - 12px); }
.asb[data-rail="true"] .asb-item, .asb[data-rail="true"] .asb-ws { transition: color 180ms ease, background 140ms ease, width 560ms cubic-bezier(.3,1.5,.4,1); }
.asb[data-rail="false"] .asb-item, .asb[data-rail="false"] .asb-ws { transition: color 180ms ease, background 140ms ease, width 560ms cubic-bezier(.3,1.5,.4,1); }

/* The pull on the edge: it rides the width and points where it will go. */
.asb-toggle {
  all: unset; box-sizing: border-box; position: relative; align-self: center; flex: none;
  width: 22px; height: 56px; margin-left: 6px; border-radius: 11px;
  display: grid; place-items: center; cursor: pointer; color: #9a9996;
  transition: background 160ms ease, color 160ms ease, transform 300ms cubic-bezier(.3,1.7,.5,1);
}
.asb-toggle::before {
  content: ""; position: absolute; left: 9px; top: 13px; width: 4px; height: 30px; border-radius: 4px; background: #cfcfcd;
  transition: opacity 140ms ease, transform 300ms cubic-bezier(.3,1.7,.5,1);
}
.asb-toggle svg { display: block; opacity: 0; transform: scale(.6); transition: opacity 140ms ease, transform 300ms cubic-bezier(.3,1.7,.5,1); }
.asb-toggle:hover, .asb-toggle:focus-visible { background: rgba(0,0,0,.06); color: #17181a; }
.asb-toggle:hover::before, .asb-toggle:focus-visible::before { opacity: 0; transform: scaleY(.4); }
.asb-toggle:hover svg, .asb-toggle:focus-visible svg { opacity: 1; transform: none; }
.asb-toggle:active { transform: scale(.88); }
.asb-toggle:focus-visible { outline: 2px solid var(--tone); outline-offset: 1px; }
.asb-arrow { transform-origin: 5px 8px; transition: transform 300ms cubic-bezier(.3,1.3,.5,1); }
.asb[data-rail="true"] .asb-arrow { transform: scaleX(-1); }

@keyframes asb-fade { from { opacity: 0; } }

/* Rail tooltips live in the window, so the folded sidebar can't clip them. */
.asb-tip {
  position: absolute; left: calc(var(--railw) + 6px); z-index: 3;
  display: flex; align-items: center; gap: 7px;
  height: 26px; margin-top: -13px; padding: 0 9px;
  border-radius: 7px;
  background: #17181a; color: #fff;
  font-size: 12px; font-weight: 500; white-space: nowrap;
  box-shadow: 0 6px 16px -6px rgba(0,0,0,.4);
  pointer-events: none;
  opacity: 0; transform: translateX(-4px);
  transition: opacity 90ms ease, transform 90ms ease;
}
.asb-tip span { color: rgba(255,255,255,.55); font-variant-numeric: tabular-nums; }
.asb-tip[data-show="true"] { opacity: 1; transform: none; transition: opacity 140ms ease, transform 240ms cubic-bezier(.3,1.5,.5,1), top 0s; }

@media (prefers-reduced-motion: reduce) {
  .asb-side, .asb[data-glide="true"] .asb-hl, .asb[data-rail] .asb-item, .asb[data-rail] .asb-ws, .asb-arrow { transition: none; }
  .asb-label, .asb[data-rail="true"] .asb-label { transform: none; transition: opacity 120ms ease; }
  .asb-logo, .asb-wsname { animation: none; }
  .asb-badge, .asb[data-rail="true"] .asb-badge, .asb-tip, .asb-tip[data-show="true"] { transform: none; transition: opacity 120ms ease; }
}
`;
