"use client";
// Construct Design · search-live. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=search-live

/**
 * SEARCH LIVE
 *
 * A search with no box and no dropdown: the answer is the type itself. You
 * type, and the best match swells to headline size while the runners-up
 * shrink and fade beneath it; the letters you typed are inked inside every
 * result. Each keystroke re-ranks the list and the lines spring to their new
 * places and sizes. Arrow down (or run the pointer over the list) and the
 * big line moves with you, like a lens travelling down the page. Enter opens
 * the big one. Nothing found: the magnifier shakes its head.
 *
 * Left alone it types a few searches by itself, silently; it stops the
 * moment you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SearchLive items={[{ id: "1", title: "Invoices", meta: "Setting" }]} onOpen={(item) => go(item)} />
 *
 * Props
 *   items        { id, title, meta }[]                       a small workspace
 *   placeholder  the empty field                             "Search"
 *   recent       ids listed before anything is typed         the first four
 *   tone         matched letters, the caret, the focus line  "#17181a"
 *   autoplay     type by itself while nobody is using it     true
 *   sound        a tick when the best match changes or you move  true
 *   onOpen       called with the item chosen
 *
 * Keyboard: type to search, ↓/↑ move the big line, Enter opens it, Esc
 * clears. Reduced motion: lines change size and place at once, no demo.
 *
 * The demo: an opened result clears the field again after 1.4s so the next
 * visitor can try (remove the timeout in `open` to keep the query).
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files). Silent
   when `sound` is false, when the page sets <html data-cd-mute="1">, and
   until the visitor has interacted with the page. The AudioContext is
   created on the first sound, not before. Delete the hook and its calls to
   make the block silent for good. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-typing demo runs on it. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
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
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

type Item = { id: string; title: string; meta: string };
type Props = {
  items?: Item[];
  placeholder?: string;
  recent?: string[];
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onOpen?: (item: Item) => void;
};

const ITEMS: Item[] = [
  { id: "ppc", title: "Pricing page copy", meta: "Doc" },
  { id: "lc", title: "Launch checklist", meta: "Doc" },
  { id: "ml", title: "Mara Lind", meta: "Design lead" },
  { id: "inv", title: "Invoices", meta: "Billing" },
  { id: "q4", title: "Q4 pricing review", meta: "Doc" },
  { id: "pr", title: "Priya Raman", meta: "Engineer" },
  { id: "tm", title: "Team members", meta: "Setting" },
  { id: "bg", title: "Brand guidelines", meta: "Doc" },
  { id: "pl", title: "Private links", meta: "Setting" },
  { id: "il", title: "Invite link", meta: "Setting" },
];

/* Loose matching: every typed letter, in order. Runs of letters, starts of
   words and an early first hit score higher. Returns the matched positions. */
function match(title: string, q: string): { score: number; hits: number[] } | null {
  const t = title.toLowerCase();
  const typed = q.toLowerCase().trim();
  const s = typed.replace(/\s+/g, "");
  if (!s) return { score: 0, hits: [] };
  const sub = t.indexOf(typed);
  if (sub >= 0) {
    const hits = Array.from({ length: typed.length }, (_, i) => sub + i).filter((i) => t[i] !== " ");
    return { score: 100 - sub + (sub === 0 || t[sub - 1] === " " ? 30 : 0), hits };
  }
  const hits: number[] = [];
  let score = 0;
  let prev = -2;
  let j = 0;
  for (let i = 0; i < t.length && j < s.length; i++) {
    if (t[i] !== s[j]) continue;
    hits.push(i);
    score += i === prev + 1 ? 6 : 1;
    if (i === 0 || t[i - 1] === " ") score += 4;
    prev = i;
    j++;
  }
  if (j < s.length) return null;
  return { score: score - hits[0] * 0.3, hits };
}

function Letters({ text, hits }: { text: string; hits: number[] }) {
  if (!hits.length) return <>{text}</>;
  const set = new Set(hits);
  const out: { s: string; on: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const on = set.has(i);
    const last = out[out.length - 1];
    if (last && last.on === on) last.s += text[i];
    else out.push({ s: text[i], on });
  }
  return (
    <>
      {out.map((p, i) => (
        <span key={i} className={p.on ? "sl-hit" : undefined}>
          {p.s}
        </span>
      ))}
    </>
  );
}

const MAX = 4; //                         lines on show
const LINE = 44; //                       a full-size line, px
const SIZES = [1, 0.68, 0.54, 0.46]; //   by distance from the big line
const FADES = [1, 0.7, 0.5, 0.36];
const REST = 0.6; //                      every line, before anything is typed
const DEMO = ["pri", "team", "inv", "mar"];

export default function SearchLive({
  items = ITEMS,
  placeholder = "Search",
  recent,
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onOpen,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState("");
  const [demo, setDemo] = useState(""); //   what the idle demo has "typed"
  const [act, setAct] = useState(-1); //     the big line (-1: none yet)
  const [opened, setOpened] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  const q = typed || demo;
  const has = q.trim() !== "";

  // Rank. Nothing typed: the recent ones, in their own order.
  const ranked: { item: Item; hits: number[] }[] = [];
  if (has) {
    const scored: { item: Item; hits: number[]; score: number }[] = [];
    for (const item of items) {
      const m = match(item.title, q);
      if (m) scored.push({ item, hits: m.hits, score: m.score });
    }
    scored.sort((a, b) => b.score - a.score);
    for (const s of scored.slice(0, MAX)) ranked.push({ item: s.item, hits: s.hits });
  } else {
    const ids = recent ?? items.slice(0, MAX).map((i) => i.id);
    for (const id of ids.slice(0, MAX)) {
      const item = items.find((i) => i.id === id);
      if (item) ranked.push({ item, hits: [] });
    }
  }
  const on = Math.min(act, ranked.length - 1);
  const none = has && ranked.length === 0;

  // Where each line sits and how big it is: the big one at full size, the
  // others smaller the further they are from it.
  const place = new Map<string, { y: number; s: number; o: number; k: number }>();
  let y = 0;
  ranked.forEach((r, k) => {
    const dist = on < 0 ? -1 : Math.min(Math.abs(k - on), SIZES.length - 1);
    const s = dist < 0 ? REST : SIZES[dist];
    place.set(r.item.id, { y, s, o: dist < 0 ? 0.86 : FADES[dist], k });
    y += LINE * s + 2;
  });
  const end = y;

  const topId = has && ranked[0] ? ranked[0].item.id : "";
  const real = typed !== "";
  useEffect(() => {
    if (real && topId) blip({ f: 1500, to: 1150, d: 0.022, g: 0.022, type: "triangle" });
  }, [topId, real, blip]);
  useEffect(() => {
    if (!none) return;
    setShake((n) => n + 1);
    if (real) blip({ f: 190, to: 140, d: 0.05, g: 0.035 });
  }, [none, real, blip]);

  // THE DEMO: type a word, walk down the list, rub it out, next word.
  useEffect(() => {
    if (!idle) return;
    let t = 0;
    let w = 0;
    const next = () => {
      const word = DEMO[w++ % DEMO.length];
      let i = 0;
      const type = () => {
        i++;
        setDemo(word.slice(0, i));
        setAct(0);
        t = window.setTimeout(i < word.length ? type : step1, i < word.length ? 210 : 1250);
      };
      const step1 = () => {
        setAct(1);
        t = window.setTimeout(step2, 820);
      };
      const step2 = () => {
        setAct(2);
        t = window.setTimeout(erase, 980);
      };
      const erase = () => {
        i--;
        setDemo(word.slice(0, i));
        setAct(i > 0 ? 0 : -1);
        t = window.setTimeout(i > 0 ? erase : next, i > 0 ? 80 : 1000);
      };
      t = window.setTimeout(type, 600);
    };
    next();
    return () => {
      clearTimeout(t);
      setDemo("");
      setAct(-1);
    };
  }, [idle]);

  const resetT = useRef(0);
  useEffect(() => () => clearTimeout(resetT.current), []);
  const open = (item: Item) => {
    if (opened) return;
    setOpened(item.id);
    blip({ f: 660, d: 0.05, g: 0.04 });
    blip({ f: 990, d: 0.06, g: 0.04, at: 0.07 });
    onOpen?.(item);
    // demo reset: clear the field so the next visitor can try
    clearTimeout(resetT.current);
    resetT.current = window.setTimeout(() => {
      setOpened(null);
      setTyped("");
      setAct(-1);
    }, 1400);
  };

  const move = (to: number) => {
    if (!ranked.length) return;
    const n = Math.max(0, Math.min(ranked.length - 1, to));
    if (n !== on) blip({ f: 1250, d: 0.016, g: 0.016, type: "triangle" });
    setAct(n);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(on + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(on - 1);
    } else if (e.key === "Enter") {
      const r = ranked[Math.max(0, on)];
      if (r) open(r.item);
    } else if (e.key === "Escape") {
      setTyped("");
      setAct(-1);
    }
  };

  const vars = { "--sl-tone": tone, "--sl-end": `${end}px` } as CSSProperties;

  return (
    <div className="sl-root" ref={root} style={vars} data-has={has || undefined} data-demo={demo !== "" || undefined}>
      <style>{css}</style>

      <label className="sl-field">
        <svg key={shake} className="sl-lens" data-shake={shake > 0 && none ? "" : undefined} width="22" height="22" viewBox="0 0 22 22" aria-hidden>
          <circle cx="9.5" cy="9.5" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14.2 14.2 19 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="sl-box">
          <input
            ref={input}
            className="sl-input"
            type="text"
            value={typed}
            placeholder={demo ? "" : placeholder}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            role="combobox"
            aria-label={placeholder}
            aria-expanded={ranked.length > 0}
            aria-controls={`${uid}-list`}
            aria-autocomplete="list"
            aria-activedescendant={on >= 0 && ranked[on] ? `${uid}-${ranked[on].item.id}` : undefined}
            onChange={(e) => {
              setTyped(e.target.value);
              setAct(e.target.value.trim() ? 0 : -1);
            }}
            onKeyDown={onKey}
          />
          {demo && (
            <span className="sl-ghost" aria-hidden>
              {demo}
              <i className="sl-caret" />
            </span>
          )}
        </span>
        <button
          type="button"
          className="sl-clear"
          aria-label="Clear search"
          data-on={typed ? "" : undefined}
          tabIndex={typed ? 0 : -1}
          onClick={() => {
            setTyped("");
            setAct(-1);
            input.current?.focus();
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
            <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <span className="sl-rule" aria-hidden />
      </label>

      <div
        className="sl-list"
        id={`${uid}-list`}
        role="listbox"
        aria-label="Results"
        onPointerLeave={() => {
          if (!has) setAct(-1);
        }}
      >
        {items.map((item) => {
          const p = place.get(item.id);
          const r = p ? ranked[p.k] : undefined;
          const big = !!p && p.k === on;
          const style: CSSProperties = p
            ? { transform: `translate3d(0, ${p.y}px, 0) scale(${p.s})`, opacity: p.o, transitionDelay: `${p.k * 22}ms` }
            : { transform: `translate3d(0, ${end + 14}px, 0) scale(${SIZES[3]})`, opacity: 0 };
          return (
            <div
              key={item.id}
              id={`${uid}-${item.id}`}
              className="sl-row"
              role={p ? "option" : undefined}
              aria-selected={p ? big : undefined}
              aria-hidden={p ? undefined : true}
              data-in={p ? "" : undefined}
              data-big={big ? "" : undefined}
              data-open={opened === item.id ? "" : undefined}
              style={style}
              onPointerMove={() => {
                if (p && p.k !== on) move(p.k);
              }}
              onClick={() => p && open(item)}
            >
              <span className="sl-in">
                <span className="sl-title">
                  <Letters text={item.title} hits={r ? r.hits : []} />
                </span>
                <span className="sl-meta">{item.meta}</span>
                <span className="sl-key" aria-hidden>
                  <svg className="sl-ret" width="14" height="14" viewBox="0 0 14 14">
                    <path d="M11 3v4.2a1.6 1.6 0 0 1-1.6 1.6H3.2M5.6 6.2 3 8.8l2.6 2.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg className="sl-ok" width="14" height="14" viewBox="0 0 14 14">
                    <path d="M2.8 7.4 5.8 10.4 11.4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </div>
          );
        })}
        <p className="sl-none" data-on={none ? "" : undefined} aria-live="polite">
          {none ? `Nothing for “${q.trim().slice(0, 18)}”` : ""}
        </p>
      </div>
    </div>
  );
}

const css = `
.sl-root {
  --sl-ink: #17181a;
  --sl-dim: #a9a9a6;
  --sl-spring: cubic-bezier(.3, 1.4, .45, 1);
  width: min(100%, 336px);
  font-family: inherit;
  color: var(--sl-ink);
  -webkit-font-smoothing: antialiased;
  text-align: left;
}

/* the field: a line of big type on a rule, no box */
.sl-field {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  cursor: text;
}
.sl-lens { flex: none; color: var(--sl-dim); transition: color 200ms; transform-origin: 45% 45%; }
.sl-root[data-has] .sl-lens, .sl-field:focus-within .sl-lens { color: var(--sl-ink); }
.sl-lens[data-shake] { animation: sl-no 420ms cubic-bezier(.3, .7, .4, 1); }
.sl-box { position: relative; flex: 1; min-width: 0; height: 100%; display: flex; align-items: center; }
.sl-input, .sl-ghost {
  font: inherit;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: var(--sl-ink);
}
.sl-input {
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: none;
  caret-color: var(--sl-tone);
  appearance: none;
}
.sl-input::placeholder { color: #bcbcb9; opacity: 1; }
.sl-ghost { position: absolute; left: 0; top: 50%; transform: translateY(-50%); white-space: pre; pointer-events: none; }
.sl-caret {
  display: inline-block;
  width: 2px;
  height: 1.05em;
  margin-left: 2px;
  vertical-align: -0.16em;
  border-radius: 1px;
  background: var(--sl-tone);
  animation: sl-blink 1s steps(1) infinite;
}
.sl-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  border-radius: 2px;
  background: rgba(23, 24, 26, 0.12);
  overflow: hidden;
}
.sl-rule::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--sl-tone);
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 260ms cubic-bezier(.4, 0, .2, 1);
}
.sl-field:focus-within .sl-rule::after, .sl-root[data-demo] .sl-rule::after {
  transform: scaleX(1);
  transition: transform 560ms var(--sl-spring);
}
.sl-clear {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(23, 24, 26, 0.08);
  color: #5d5d5b;
  cursor: pointer;
  opacity: 0;
  transform: scale(0.4);
  pointer-events: none;
  transition: transform 160ms ease-in, opacity 120ms, background 150ms;
}
.sl-clear[data-on] { opacity: 1; transform: none; pointer-events: auto; transition: transform 380ms var(--sl-spring), opacity 140ms, background 150ms; }
.sl-clear:hover { background: rgba(23, 24, 26, 0.14); }
.sl-clear:active { transform: scale(0.9); }
.sl-clear:focus-visible { outline: 2px solid var(--sl-tone); outline-offset: 2px; }

/* the results: every item is always there; rank decides place, size, ink */
.sl-list { position: relative; height: 138px; margin-top: 16px; }
.sl-row {
  position: absolute;
  left: 0;
  top: 0;
  height: 44px;
  transform-origin: 0 0;
  white-space: nowrap;
  pointer-events: none;
  cursor: pointer;
  will-change: transform, opacity;
  transition: transform 180ms ease-in, opacity 140ms ease-in;
}
.sl-row[data-in] {
  pointer-events: auto;
  transition: transform 560ms var(--sl-spring), opacity 260ms ease-out;
}
.sl-in { display: inline-flex; align-items: baseline; gap: 12px; height: 44px; line-height: 44px; transform-origin: 0 50%; }
.sl-title { font-size: 26px; font-weight: 500; letter-spacing: -0.025em; color: var(--sl-ink); transition: color 220ms; }
.sl-root[data-has] .sl-title { color: var(--sl-dim); }
.sl-hit { color: var(--sl-tone); }
.sl-root[data-has] .sl-row[data-big] .sl-title { color: #77777a; }
.sl-root[data-has] .sl-row[data-big] .sl-hit { color: var(--sl-tone); }
.sl-meta {
  font-size: 13px;
  font-weight: 400;
  color: #8d8d8a;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 120ms, transform 160ms ease-in;
}
.sl-row[data-big] .sl-meta { opacity: 1; transform: none; transition: opacity 240ms 90ms, transform 460ms var(--sl-spring) 90ms; }
.sl-key {
  position: relative;
  align-self: center;
  width: 22px;
  height: 22px;
  margin-left: -2px;
  border-radius: 7px;
  background: rgba(23, 24, 26, 0.07);
  color: #5d5d5b;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 100ms, transform 140ms ease-in, background 200ms, color 200ms;
}
.sl-key svg { position: absolute; left: 4px; top: 4px; transition: opacity 140ms, transform 300ms var(--sl-spring); }
.sl-ok { opacity: 0; transform: scale(0.3); }
.sl-root[data-has] .sl-row[data-big] .sl-key { opacity: 1; transform: none; transition: opacity 200ms 140ms, transform 420ms var(--sl-spring) 140ms, background 200ms, color 200ms; }
.sl-row[data-open] .sl-key { background: var(--sl-tone); color: #fff; }
.sl-row[data-open] .sl-ret { opacity: 0; transform: scale(0.3); }
.sl-row[data-open] .sl-ok { opacity: 1; transform: none; }
.sl-row[data-open] .sl-in { animation: sl-pop 520ms var(--sl-spring); }
.sl-row[data-open] .sl-title { color: var(--sl-ink) !important; }

.sl-none {
  position: absolute;
  left: 0;
  top: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #8d8d8a;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 120ms, transform 160ms;
  pointer-events: none;
}
.sl-none[data-on] { opacity: 1; transform: none; transition: opacity 220ms 80ms, transform 460ms var(--sl-spring) 80ms; }

@keyframes sl-blink { 50% { opacity: 0; } }
@keyframes sl-pop { 0% { transform: scale(1); } 35% { transform: scale(0.95); } 100% { transform: scale(1); } }
@keyframes sl-no {
  0%, 100% { transform: rotate(0); }
  20% { transform: rotate(-16deg); }
  45% { transform: rotate(13deg); }
  70% { transform: rotate(-8deg); }
  88% { transform: rotate(4deg); }
}
@media (prefers-reduced-motion: reduce) {
  .sl-row, .sl-row[data-in], .sl-meta, .sl-key, .sl-key svg, .sl-none, .sl-clear, .sl-rule::after { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .sl-lens[data-shake], .sl-row[data-open] .sl-in, .sl-caret { animation: none; }
}
`;
