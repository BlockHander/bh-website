"use client";
// Construct Design · command-menu. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=command-menu

/**
 * COMMAND MENU
 *
 * A ⌘K palette. Type and the commands filter as you go, the letters you
 * matched lit up; ↑ ↓ slide one highlight between them, scrolling the list
 * when it has to. Enter runs the command: the row flashes, the footer says
 * what happened, and the palette clears itself for the next one. Escape
 * folds it into a small "Search ⌘K" pill; press the pill to bring it back.
 * Left alone it plays itself: the highlight glides down, a query types in,
 * the list filters, a command runs. Silent, takes no focus, calls nothing,
 * and hands over the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CommandMenu accent="#d4f53c" onRun={(cmd) => actions[cmd.id]()} />
 *
 * Props
 *   accent      the colour of matches and the run flash   "#d4f53c"
 *   commands    { id, group, label, keys, done, icon, tint }  nine commands
 *               icon is one of "inbox" | "folder" | "gear" | "swap" |
 *               "plus" | "user" | "status" | "link" | "moon"
 *   onRun       called with the command when it is run
 *   sound       a tick as the highlight moves, a click on Enter  true
 *   autoplay    types and runs a command by itself while idle     true
 *
 * Keyboard: type to filter, ↑ ↓ (Home, End) move, Enter runs, Escape folds
 * it away, ⌘K or Ctrl+K inside it folds and unfolds. It is a combobox with
 * a listbox, so screen readers hear the active command and each result.
 * The palette resets itself 1.6s after a run, so the demo can be replayed.
 * Reduced motion: no glide, no scale; the highlight moves at once.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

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

/* -------------------------------------------------------------- self-play
   True while the block should demo itself: `on` is set, it is on screen,
   motion is allowed and nobody is using it. A pointer coming in, a touch or
   keyboard focus stops it at once; it returns `rest` ms after they leave.
   To drop the demo for good, pass autoplay={false} or delete this hook and
   the effect marked SELF-PLAY. */
function useSelfPlay(ref: RefObject<HTMLElement | null>, on: boolean, rest = 2500) {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) {
      setPlay(false);
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let busy = false;
    let t = 0;
    const sync = () => setPlay(seen && !busy && !mq.matches);
    const stop = () => {
      clearTimeout(t);
      busy = true;
      sync();
    };
    const leave = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        if (el.matches(":hover") || el.contains(document.activeElement)) return;
        busy = false;
        sync();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", stop);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("focusin", stop);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      io.disconnect();
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
      mq.removeEventListener("change", sync);
    };
  }, [ref, on, rest]);
  return play;
}

type IconName = "inbox" | "folder" | "gear" | "swap" | "plus" | "user" | "status" | "link" | "moon";
type Command = { id: string; group: string; label: string; keys: string[]; done: string; icon: IconName; tint: string };

type Props = {
  accent?: string;
  commands?: Command[];
  onRun?: (command: Command) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const COMMANDS: Command[] = [
  { id: "inbox", group: "Navigation", label: "Go to Inbox", keys: ["G", "I"], done: "Opened Inbox", icon: "inbox", tint: "#4aa8ff" },
  { id: "projects", group: "Navigation", label: "Go to Projects", keys: ["G", "P"], done: "Opened Projects", icon: "folder", tint: "#ffb340" },
  { id: "settings", group: "Navigation", label: "Open Settings", keys: ["⌘", ","], done: "Opened Settings", icon: "gear", tint: "#a1a1aa" },
  { id: "workspace", group: "Navigation", label: "Switch workspace", keys: ["⌘", "O"], done: "Switched to Northwind", icon: "swap", tint: "#ff7a59" },
  { id: "new", group: "Actions", label: "New issue", keys: ["C"], done: "Issue FLD-154 created", icon: "plus", tint: "#3ddc97" },
  { id: "assign", group: "Actions", label: "Assign to me", keys: ["I"], done: "Assigned to you", icon: "user", tint: "#4aa8ff" },
  { id: "status", group: "Actions", label: "Change status", keys: ["S"], done: "Moved to In progress", icon: "status", tint: "#ffb340" },
  { id: "link", group: "Actions", label: "Copy link", keys: ["⌘", "⇧", "C"], done: "Link copied", icon: "link", tint: "#a1a1aa" },
  { id: "theme", group: "Actions", label: "Toggle dark mode", keys: ["⌘", "⇧", "L"], done: "Dark mode on", icon: "moon", tint: "#ff7a59" },
];

/** Subsequence match: every typed letter in order. Returns the matched
 *  positions and a score that prefers runs and word starts. */
function match(label: string, q: string): { at: number[]; score: number } | null {
  if (!q) return { at: [], score: 0 };
  const l = label.toLowerCase();
  const at: number[] = [];
  let score = 0;
  let from = 0;
  for (const ch of q.toLowerCase()) {
    if (ch === " ") continue;
    const i = l.indexOf(ch, from);
    if (i < 0) return null;
    const prev = at[at.length - 1];
    score += prev === i - 1 ? 3 : 1; // a run
    if (i === 0 || l[i - 1] === " ") score += 2; // a word start
    at.push(i);
    from = i + 1;
  }
  return { at, score: score - at[0] * 0.1 };
}

const RESET_MS = 1600;
const FLASH_MS = 260;

export default function CommandMenu({ accent = "#d4f53c", commands = COMMANDS, onRun, sound = true, autoplay = true }: Props) {
  const blip = useBlip(sound);
  const tick = () => blip({ f: 3600, noise: true, d: 0.012, g: 0.018 });
  const ids = useId();
  const [open, setOpen] = useState(true);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"idle" | "flash" | "done">("idle");
  const [ran, setRan] = useState<Command | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const play = useSelfPlay(root, autoplay);
  // true while the demo is typing: the field shows the query with a caret of its own
  const [ghost, setGhost] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const rows = useRef(new Map<string, HTMLDivElement>());
  const timers = useRef<number[]>([]);
  const reduced = useRef(false);
  const moveFocus = useRef<"input" | "pill" | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const t = timers.current;
    return () => {
      mq.removeEventListener("change", on);
      t.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Results, grouped in the order the groups first appear, best match first.
  const results = useMemo(() => {
    const groups: { name: string; items: { cmd: Command; at: number[]; score: number }[] }[] = [];
    for (const cmd of commands) {
      const m = match(cmd.label, q.trim());
      if (!m) continue;
      let g = groups.find((x) => x.name === cmd.group);
      if (!g) groups.push((g = { name: cmd.group, items: [] }));
      g.items.push({ cmd, at: m.at, score: m.score });
    }
    if (q.trim()) for (const g of groups) g.items.sort((a, b) => b.score - a.score);
    return groups;
  }, [commands, q]);
  const flat = useMemo(() => results.flatMap((g) => g.items), [results]);
  const current = flat[Math.min(active, flat.length - 1)];

  // Every new query starts at the top.
  useEffect(() => setActive(0), [q]);

  // The highlight is one element: move it to the active row and keep the
  // row in view, its group header too when it is a group's first row.
  useLayoutEffect(() => {
    const box = list.current;
    const row = current ? rows.current.get(current.cmd.id) : null;
    if (!box) return;
    if (!row) {
      box.style.setProperty("--hl-o", "0");
      return;
    }
    box.style.setProperty("--hl-o", "1");
    box.style.setProperty("--hl-y", `${row.offsetTop}px`);
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    const first = results.some((g) => g.items[0]?.cmd.id === current.cmd.id);
    const want = first ? top - 30 : top - 4;
    if (want < box.scrollTop) box.scrollTo({ top: Math.max(0, want), behavior: reduced.current ? "auto" : "smooth" });
    else if (bottom + 22 > box.scrollTop + box.clientHeight)
      box.scrollTo({ top: bottom + 22 - box.clientHeight, behavior: reduced.current ? "auto" : "smooth" });
  }, [current, results]);

  // Focus follows open/close, but only when the person did it (never on load).
  useEffect(() => {
    const target = moveFocus.current === "input" ? input.current : moveFocus.current === "pill" ? pill.current : null;
    moveFocus.current = null;
    target?.focus({ preventScroll: true });
  }, [open]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  /* a new accent is shown at once: the highlighted row lights up in it and fades
     back (nothing runs, no onRun) */
  const shownAccent = useRef(accent);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    if (reduced.current) return;
    setLit((n) => n + 1);
    const t = window.setTimeout(() => setLit(0), 1000);
    return () => clearTimeout(t);
  }, [accent]);

  const run = (cmd: Command | undefined, demo = false) => {
    if (!cmd || phase !== "idle") return;
    if (!demo) {
      blip({ f: 2200, noise: true, d: 0.02, g: 0.045 });
      blip({ f: 740, to: 990, d: 0.055, g: 0.03, type: "triangle", at: 0.015 });
      onRun?.(cmd);
    }
    setRan(cmd);
    setPhase("flash");
    later(() => setPhase("done"), reduced.current ? 0 : FLASH_MS);
    // Done: clear it so the next visitor can try again. Remove in your app.
    later(() => {
      setPhase("idle");
      setQ("");
      setActive(0);
    }, FLASH_MS + RESET_MS);
  };

  const fold = (next: boolean, focus: boolean) => {
    if (focus) moveFocus.current = next ? "input" : "pill";
    blip(next ? { f: 1400, to: 2400, noise: true, d: 0.04, g: 0.025 } : { f: 2400, to: 1200, noise: true, d: 0.035, g: 0.02 });
    setOpen(next);
  };

  // SELF-PLAY: while idle, the highlight glides down two rows, a query types
  // itself (the first two letters of a command's last word), the highlight walks
  // to that command and it runs. Then the palette clears and it goes again
  // with the next command.
  const live = useRef({ flat, active, run, commands });
  live.current = { flat, active, run, commands };
  useEffect(() => {
    if (!play || !open) return;
    let t = 0;
    let round = 0;
    let dirty = false;
    const wait = (ms: number, fn: () => void) => {
      t = window.setTimeout(fn, ms);
    };
    const cycle = () => {
      const all = live.current.commands;
      if (!all.length) return;
      const target = all[(4 + round * 2) % all.length];
      round++;
      const query = (target.label.split(" ").pop() ?? target.label).slice(0, 2).toLowerCase();
      let i = 0;
      const walk = () => {
        const { flat, active, run } = live.current;
        const at = flat.findIndex((x) => x.cmd.id === target.id);
        if (at > active) {
          setActive(active + 1);
          wait(280, walk);
        } else
          wait(560, () => {
            setGhost(false);
            run(flat[Math.max(0, at)]?.cmd, true);
            wait(FLASH_MS + RESET_MS + 1500, cycle);
          });
      };
      const type = () => {
        i++;
        setGhost(true);
        setQ(query.slice(0, i));
        if (i < query.length) wait(140 + ((i * 53) % 70), type);
        else wait(700, walk);
      };
      dirty = true;
      setActive(1);
      wait(380, () => {
        setActive(2);
        wait(640, type);
      });
    };
    wait(1500, cycle);
    return () => {
      clearTimeout(t);
      if (!dirty) return;
      // hand over clean: no query, no pending reset from a demo run
      timers.current.forEach((id) => clearTimeout(id));
      timers.current = [];
      setGhost(false);
      setPhase("idle");
      setQ("");
      setActive(0);
    };
  }, [play, open]);

  const count = flat.length;

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="cmk"
        data-open={open}
        data-phase={phase}
        data-lit={(lit && phase === "idle") || undefined}
        style={{ "--accent": accent } as CSSProperties}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            fold(!open, true);
          }
        }}
      >
        <div className="cmk-panel" aria-hidden={!open}>
          <div className="cmk-field" data-ghost={ghost}>
            <svg className="cmk-glass" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4 4" />
            </svg>
            <input
              ref={input}
              className="cmk-input"
              tabIndex={open ? 0 : -1}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Type a command or search…"
              spellCheck={false}
              autoComplete="off"
              role="combobox"
              aria-label="Command"
              aria-expanded={count > 0}
              aria-controls={`${ids}list`}
              aria-autocomplete="list"
              aria-activedescendant={current ? `${ids}${current.cmd.id}` : undefined}
              onKeyDown={(e) => {
                const n = Math.max(1, count);
                if (e.key === "ArrowDown") {
                  tick();
                  setActive((a) => (a + 1) % n);
                } else if (e.key === "ArrowUp") {
                  tick();
                  setActive((a) => (a - 1 + n) % n);
                }
                // Home and End move the caret while there is text, the highlight when there isn't.
                else if (e.key === "Home" && (!q || e.ctrlKey)) setActive(0);
                else if (e.key === "End" && (!q || e.ctrlKey)) setActive(n - 1);
                else if (e.key === "Enter") run(current?.cmd);
                else if (e.key === "Escape") {
                  if (q) setQ("");
                  else fold(false, true);
                } else return;
                e.preventDefault();
              }}
            />
            {ghost ? (
              <span className="cmk-ghost" aria-hidden>
                {q}
                <i />
              </span>
            ) : null}
            <kbd className="cmk-esc" aria-hidden>
              esc
            </kbd>
          </div>

          <div ref={list} className="cmk-list" id={`${ids}list`} role="listbox" aria-label="Commands">
            <span className="cmk-hl" aria-hidden />
            {results.map((g) => (
              <div key={g.name} role="group" aria-labelledby={`${ids}g${g.name}`}>
                <p className="cmk-group" id={`${ids}g${g.name}`}>
                  {g.name}
                </p>
                {g.items.map(({ cmd, at }) => {
                  const on = current?.cmd.id === cmd.id;
                  return (
                    <div
                      key={cmd.id}
                      ref={(el) => {
                        if (el) rows.current.set(cmd.id, el);
                        else rows.current.delete(cmd.id);
                      }}
                      id={`${ids}${cmd.id}`}
                      className="cmk-row"
                      role="option"
                      aria-selected={on}
                      data-on={on}
                      data-ran={phase === "flash" && ran?.id === cmd.id}
                      onPointerMove={() => {
                        if (on || phase !== "idle") return;
                        tick();
                        setActive(flat.findIndex((x) => x.cmd.id === cmd.id));
                      }}
                      onPointerDown={(e) => e.preventDefault()}
                      onClick={() => run(cmd)}
                    >
                      <span className="cmk-tile" style={{ "--tint": cmd.tint } as CSSProperties}>
                        <Icon name={cmd.icon} />
                      </span>
                      <span className="cmk-label">
                        <Highlight text={cmd.label} at={at} />
                      </span>
                      <span className="cmk-keys" aria-label={`Shortcut ${cmd.keys.join(" ")}`}>
                        {cmd.keys.map((k, i) => (
                          <kbd key={i}>{k}</kbd>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
            {count === 0 ? (
              <p className="cmk-empty">
                No commands for “<b>{q.trim()}</b>”
              </p>
            ) : null}
          </div>

          <div className="cmk-foot">
            <span className="cmk-status" aria-live="polite">
              <span className="cmk-count" data-show={phase !== "done"}>
                {count} {count === 1 ? "result" : "results"}
              </span>
              <span className="cmk-done" data-show={phase === "done"}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {phase === "done" ? ran?.done : ""}
              </span>
            </span>
            <span className="cmk-run" aria-hidden>
              Run
              <kbd>↵</kbd>
            </span>
          </div>
        </div>

        <button
          ref={pill}
          type="button"
          className="cmk-pill"
          aria-hidden={open}
          tabIndex={open ? -1 : 0}
          onClick={() => fold(true, true)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4 4" />
          </svg>
          Search
          <span className="cmk-pill-keys" aria-hidden>
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </span>
        </button>
      </div>
    </>
  );
}

function Highlight({ text, at }: { text: string; at: number[] }) {
  if (!at.length) return <>{text}</>;
  const set = new Set(at);
  const out: ReactNode[] = [];
  let buf = "";
  let hit = false;
  const flush = (i: number) => {
    if (buf) out.push(hit ? <mark key={i} className="cmk-hit">{buf}</mark> : <span key={i}>{buf}</span>);
    buf = "";
  };
  for (let i = 0; i < text.length; i++) {
    const h = set.has(i);
    if (h !== hit) {
      flush(i);
      hit = h;
    }
    buf += text[i];
  }
  flush(text.length);
  return <>{out}</>;
}

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    inbox: <path d="M4 13.5 6.2 6.3A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.3L20 13.5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 13.5h4.5l1.2 2h4.6l1.2-2H20" />,
    folder: <path d="M4 8a2 2 0 0 1 2-2h3.6l2 2H18a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />,
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
      </>
    ),
    swap: <path d="M7 7.5h11l-3-3M17 16.5H6l3 3" />,
    plus: <path d="M12 5.5v13M5.5 12h13" />,
    user: (
      <>
        <circle cx="12" cy="9" r="3.5" />
        <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
      </>
    ),
    status: (
      <>
        <circle cx="12" cy="12" r="7.5" />
        <path d="M12 4.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
      </>
    ),
    link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
    moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />,
  };
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

const css = `
.cmk {
  --bg: #1a1a1d;
  --line: rgba(255,255,255,.075);
  --ink: #ececef;
  --mute: #85858d;
  display: grid;
  place-items: center;
  font-family: inherit;
  color: var(--ink);
}
.cmk > * { grid-area: 1 / 1; }

.cmk-panel {
  width: 380px;
  border-radius: 14px;
  background: var(--bg);
  box-shadow:
    0 0 0 1px rgba(0,0,0,.6),
    inset 0 0 0 1px rgba(255,255,255,.08),
    inset 0 1px 0 rgba(255,255,255,.06),
    0 30px 60px -20px rgba(0,0,0,.7),
    0 12px 24px -12px rgba(0,0,0,.5);
  overflow: hidden;
  transform-origin: 50% 0;
  transition: opacity 200ms ease, transform 340ms cubic-bezier(.3,1.25,.5,1), filter 200ms ease;
}
.cmk[data-open="false"] .cmk-panel {
  opacity: 0; pointer-events: none;
  transform: scale(.94) translateY(-10px);
  filter: blur(2px);
  transition: opacity 140ms ease, transform 180ms cubic-bezier(.4,0,1,1), filter 140ms ease;
}

.cmk-field { position: relative; display: flex; align-items: center; gap: 10px; height: 50px; padding: 0 12px 0 16px; box-shadow: inset 0 -1px 0 var(--line); }
.cmk-glass { flex: none; display: block; color: var(--mute); }
.cmk-input {
  flex: 1; min-width: 0; height: 100%;
  padding: 0; margin: 0; border: 0; outline: 0;
  background: transparent; color: var(--ink);
  font: inherit; font-size: 14.5px; letter-spacing: -0.005em;
  caret-color: var(--accent);
}
.cmk-input::placeholder { color: #6a6a72; }
/* the demo's typing: the same text drawn over the field, with a caret */
.cmk-field[data-ghost="true"] .cmk-input { color: transparent; }
.cmk-ghost {
  position: absolute; left: 42px; top: 0; height: 100%;
  display: flex; align-items: center;
  font-size: 14.5px; letter-spacing: -0.005em; white-space: pre;
  color: var(--ink); pointer-events: none;
}
.cmk-ghost i { width: 1.5px; height: 17px; margin-left: 1px; border-radius: 1px; background: var(--accent); }
.cmk kbd {
  display: inline-grid; place-items: center;
  min-width: 18px; height: 18px; padding: 0 5px;
  border-radius: 5px;
  background: rgba(255,255,255,.07);
  box-shadow: inset 0 -1px 0 rgba(0,0,0,.35), inset 0 0 0 1px rgba(255,255,255,.05);
  color: #a6a6ae;
  font-family: inherit; font-size: 10.5px; font-weight: 500; line-height: 1;
}
.cmk-esc { flex: none; }

.cmk-list {
  --hl-y: 0px; --hl-o: 0;
  position: relative;
  height: 196px;
  padding: 0 6px 18px;
  overflow-y: auto;
  scrollbar-width: none;
  overscroll-behavior: contain;
  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
  mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
}
.cmk-list::-webkit-scrollbar { display: none; }
.cmk-hl {
  position: absolute; left: 6px; right: 6px; top: 0;
  height: 36px;
  border-radius: 9px;
  background: rgba(255,255,255,.075);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.04);
  opacity: var(--hl-o);
  transform: translateY(var(--hl-y));
  transition: transform 300ms cubic-bezier(.3,1.5,.5,1), opacity 120ms ease;
  pointer-events: none;
}
.cmk[data-phase="flash"] .cmk-hl { animation: cmk-flash ${FLASH_MS}ms steps(1) both; }
@keyframes cmk-flash {
  0% { background: var(--accent); }
  33% { background: rgba(255,255,255,.075); }
  66% { background: var(--accent); }
}
.cmk-group { margin: 0; padding: 12px 10px 6px; font-size: 11px; font-weight: 500; color: var(--mute); letter-spacing: .01em; }
.cmk-row {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  height: 36px; padding: 0 8px;
  border-radius: 9px;
  font-size: 13.5px; font-weight: 500;
  color: #d4d4d9;
  cursor: default;
  user-select: none; -webkit-user-select: none;
  transition: color 120ms ease;
}
.cmk-row[data-on="true"] { color: #fff; }
.cmk-row[data-ran="true"] { color: #121212; animation: cmk-ink ${FLASH_MS}ms steps(1) both; }
@keyframes cmk-ink { 33% { color: #fff; } 66% { color: #121212; } }
.cmk[data-lit] .cmk-hl { animation: cmk-lit 1000ms ease-in both; }
@keyframes cmk-lit { 0%, 60% { background: var(--accent); } 100% { background: rgba(255,255,255,.075); } }
.cmk[data-lit] .cmk-row[data-on="true"] { animation: cmk-lit-ink 1000ms ease-in both; }
.cmk[data-lit] .cmk-row[data-on="true"] .cmk-hit { color: inherit; }
@keyframes cmk-lit-ink { 0%, 60% { color: #121212; } 100% { color: #fff; } }
.cmk-tile {
  flex: none; display: grid; place-items: center;
  width: 24px; height: 24px; border-radius: 7px;
  background: color-mix(in srgb, var(--tint) 18%, transparent);
  color: var(--tint);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tint) 22%, transparent);
}
.cmk-tile svg { display: block; }
.cmk-label { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cmk-hit { background: none; color: var(--accent); font-weight: 600; }
.cmk-row[data-ran="true"] .cmk-hit { color: inherit; }
.cmk-row[data-ran="true"] kbd { background: rgba(0,0,0,.12); box-shadow: none; color: inherit; }
.cmk-keys { flex: none; display: flex; gap: 3px; }

.cmk-empty { margin: 0; padding: 64px 0 0; text-align: center; font-size: 13px; color: var(--mute); }
.cmk-empty b { color: var(--ink); font-weight: 500; }

.cmk-foot {
  display: flex; align-items: center; justify-content: space-between;
  height: 38px; padding: 0 10px 0 16px;
  background: rgba(255,255,255,.02);
  box-shadow: inset 0 1px 0 var(--line);
  font-size: 12px; color: var(--mute);
}
.cmk-status { position: relative; display: grid; align-items: center; height: 100%; min-width: 0; }
.cmk-status > * { grid-area: 1 / 1; white-space: nowrap; }
.cmk-count { font-variant-numeric: tabular-nums; transition: opacity 120ms ease, transform 320ms cubic-bezier(.3,1.5,.5,1); }
.cmk-count[data-show="false"] { opacity: 0; transform: translateY(-8px); }
.cmk-done {
  display: inline-flex; align-items: center; gap: 6px;
  color: var(--accent); font-weight: 500;
  opacity: 0; transform: translateY(10px);
  transition: opacity 120ms ease, transform 160ms ease;
}
.cmk-done svg { display: block; flex: none; }
.cmk-done[data-show="true"] { opacity: 1; transform: none; transition: opacity 180ms ease, transform 380ms cubic-bezier(.3,1.5,.5,1); }
.cmk-run { display: inline-flex; align-items: center; gap: 7px; color: #c4c4ca; font-weight: 500; }

.cmk-pill {
  display: inline-flex; align-items: center; gap: 8px;
  height: 38px; padding: 0 8px 0 14px;
  border: 0; border-radius: 999px;
  background: var(--bg); color: #c4c4ca;
  font: inherit; font-size: 13px; font-weight: 500;
  cursor: pointer;
  box-shadow: 0 0 0 1px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.09), 0 12px 24px -12px rgba(0,0,0,.6);
  opacity: 0; pointer-events: none;
  transform: scale(.7) translateY(20px);
  transition: opacity 120ms ease, transform 160ms ease, background 140ms ease;
}
.cmk-pill svg { display: block; }
.cmk-pill-keys { display: flex; gap: 3px; margin-left: 4px; }
.cmk[data-open="false"] .cmk-pill {
  opacity: 1; pointer-events: auto; transform: none;
  transition: opacity 200ms ease 80ms, transform 420ms cubic-bezier(.3,1.5,.5,1) 60ms, background 140ms ease;
}
.cmk-pill:hover { background: #222226; color: #fff; }
.cmk[data-open="false"] .cmk-pill:active { transform: scale(.95); }
.cmk-pill:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .cmk-panel, .cmk[data-open="false"] .cmk-panel { transform: none; filter: none; transition: opacity 140ms ease; }
  .cmk-pill, .cmk[data-open="false"] .cmk-pill { transform: none; transition: opacity 140ms ease; }
  .cmk-hl { transition: none; }
  .cmk[data-phase="flash"] .cmk-hl, .cmk-row[data-ran="true"] { animation: none; }
  .cmk-count, .cmk-done, .cmk-done[data-show="true"], .cmk-count[data-show="false"] { transform: none; transition: opacity 120ms ease; }
}
`;
