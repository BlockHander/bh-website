"use client";
// Construct Design · file-tree. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=file-tree

/**
 * FILE TREE
 *
 * A project's files with no box around them, hung on a thread. Open a folder
 * and its files drop out of it one after another, each on a spring, while
 * everything below is pushed down; close it and they are pulled back in.
 * Choose a file and the white pill glides to it and a coloured thread
 * stretches from the folder down to that file, so the path is something you
 * see move, not a breadcrumb you read. Closed folders say how many files
 * they hold.
 *
 * Left alone it browses itself (opens a folder, walks its files, moves to
 * the next) and stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FileTree tree={nodes} onOpen={(path) => open(path)} />
 *
 * Props
 *   tree      { name, children? }[] (children makes it a folder)   a small Next.js app
 *   open      folders open at first, by path                       ["app"]
 *   selected  the path chosen at first                             "app/page.tsx"
 *   accent    the thread and focus colour                          "#2563eb"
 *   single    opening a folder closes its siblings, so the tree
 *             keeps its height (false: any number open)            true
 *   autoplay  browse on its own while nobody is on it              true
 *   sound     soft clicks on open, close and choose (never from autoplay;
 *             silent under <html data-cd-mute="1">)                true
 *   onOpen    called with a file's path when it's chosen
 *   onToggle  called with (folder path, open) when a folder opens or closes
 *
 * Keyboard: Tab into the tree. ↑/↓ move, → opens a folder (or steps in),
 * ← closes it (or steps out), Home/End, Enter or Space opens a file or
 * toggles a folder. Reduced motion: no autoplay, rows change place at once.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from "react";

type TreeNode = { name: string; children?: TreeNode[] };

type Props = {
  tree?: TreeNode[];
  open?: string[];
  selected?: string;
  accent?: string;
  single?: boolean;
  autoplay?: boolean;
  sound?: boolean;
  onOpen?: (path: string) => void;
  onToggle?: (path: string, open: boolean) => void;
};

const TREE: TreeNode[] = [
  { name: "app", children: [{ name: "layout.tsx" }, { name: "page.tsx" }, { name: "globals.css" }] },
  { name: "components", children: [{ name: "button.tsx" }, { name: "dock.tsx" }, { name: "sheet.tsx" }] },
  { name: "package.json" },
];
const OPEN = ["app"];

const ROW = 34; // px, one row
const STEP = 18; // px, one level of indent

// A file's dot takes the colour of what it is.
const KIND: Record<string, string> = { tsx: "#2f80ff", ts: "#2f80ff", css: "#e5489b", json: "#e8a020", md: "#8a8a86", svg: "#16a34a" };

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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

/* ------------------------------------------------------------------ tree
   The tree is flattened once. Every node is always rendered; a node inside a
   closed folder simply sits ON that folder's row, invisible, so opening and
   closing are the same move played in two directions. */
type Flat = { path: string; name: string; depth: number; folder: boolean; parent: string | null; order: number; count: number };

function flatten(nodes: TreeNode[], parent: string | null, depth: number, out: Flat[]) {
  nodes.forEach((n, order) => {
    const path = parent ? `${parent}/${n.name}` : n.name;
    out.push({ path, name: n.name, depth, folder: !!n.children, parent, order, count: n.children?.length ?? 0 });
    if (n.children) flatten(n.children, path, depth + 1, out);
  });
  return out;
}

type Placed = Flat & { row: number; shown: boolean };

function place(flat: Flat[], open: Set<string>) {
  const at = new Map<string, Placed>();
  let next = 0;
  const rows = flat.map((n) => {
    const up = n.parent ? at.get(n.parent) : undefined;
    const shown = !up || (up.shown && open.has(up.path));
    const p: Placed = { ...n, shown, row: shown ? next++ : (up?.row ?? 0) };
    at.set(n.path, p);
    return p;
  });
  return { rows, at, count: next };
}

export default function FileTree({
  tree = TREE,
  open: openAtFirst = OPEN,
  selected: selectedAtFirst = "app/page.tsx",
  accent = "#2563eb",
  single = true,
  autoplay = true,
  sound = true,
  onOpen,
  onToggle,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLDivElement>());
  /* a new thread colour is shown at once: the lit thread swells for a moment in it */
  const lit = useRef<HTMLElement>(null);
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    const el = lit.current;
    if (!el || !el.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = (v: string) => ({ borderLeftWidth: v, borderBottomWidth: v });
    el.animate([w("1.5px"), { ...w("3.5px"), offset: 0.25 }, w("1.5px")], { duration: 900, easing: "ease-out" });
  }, [accent]);
  const flat = useMemo(() => flatten(tree, null, 0, []), [tree]);
  const [open, setOpen] = useState(() => new Set(openAtFirst));
  const [selected, setSelected] = useState(selectedAtFirst);
  const [cursor, setCursor] = useState(selectedAtFirst);
  const [fresh, setFresh] = useState<string | null>(null); // the folder that just opened: its files drop one by one
  const { rows, at, count } = useMemo(() => place(flat, open), [flat, open]);
  // The height it keeps is fixed (its tallest state with one folder open), so
  // nothing above your pointer moves when a folder opens.
  const [reserve] = useState(() =>
    Math.max(place(flat, new Set(openAtFirst)).count, ...flat.filter((n) => n.folder && !n.parent).map((n) => place(flat, new Set([n.path])).count)),
  );
  const idle = useIdle(root, autoplay);

  const toggle = useCallback(
    (path: string, to?: boolean, quiet?: boolean) => {
      setOpen((was) => {
        const on = to ?? !was.has(path);
        if (on === was.has(path)) return was;
        const now = new Set(was);
        if (on) {
          // one open folder per level: its siblings close as it opens
          const up = flat.find((n) => n.path === path)?.parent ?? null;
          if (single) for (const n of flat) if (n.folder && n.parent === up) now.delete(n.path);
          now.add(path);
        } else now.delete(path);
        return now;
      });
      const on = to ?? !open.has(path);
      setFresh(on ? path : null);
      if (!quiet) {
        blip(on ? { f: 520, to: 780, d: 0.04, g: 0.03 } : { f: 460, to: 300, d: 0.035, g: 0.028 });
        onToggle?.(path, on);
      }
    },
    [open, blip, onToggle, flat, single],
  );

  const choose = useCallback(
    (path: string, quiet?: boolean) => {
      setSelected(path);
      setCursor(path);
      if (!quiet) {
        blip({ f: 2900, noise: true, d: 0.016, g: 0.035 });
        onOpen?.(path);
      }
    },
    [blip, onOpen],
  );

  // AUTOPLAY: one folder open at a time, walking its files. Remove this
  // effect (and useIdle) if you don't want the tree to browse by itself.
  const script = useMemo(() => {
    const steps: { open: string; file?: string }[] = [];
    for (const f of tree) {
      if (!f.children?.length) continue;
      steps.push({ open: f.name });
      for (const c of f.children.slice(0, 3)) if (!c.children) steps.push({ open: f.name, file: `${f.name}/${c.name}` });
    }
    return steps;
  }, [tree]);
  const stepAt = useRef(1);
  useEffect(() => {
    if (!idle || script.length === 0) return;
    const t = window.setInterval(() => {
      const s = script[stepAt.current++ % script.length];
      if (s.file) choose(s.file, true);
      else {
        setFresh(s.open);
        setOpen(new Set([s.open]));
      }
    }, 1150);
    return () => clearInterval(t);
  }, [idle, script, choose]);

  const visible = rows.filter((r) => r.shown);
  const focusOn = (path: string) => {
    setCursor(path);
    els.current.get(path)?.focus();
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const i = visible.findIndex((r) => r.path === cursor);
    const cur = visible[i] ?? visible[0];
    if (!cur) return;
    const go = (n: number) => focusOn(visible[Math.max(0, Math.min(visible.length - 1, n))].path);
    switch (e.key) {
      case "ArrowDown": go(i + 1); break;
      case "ArrowUp": go(i - 1); break;
      case "Home": go(0); break;
      case "End": go(visible.length - 1); break;
      case "ArrowRight":
        if (cur.folder && !open.has(cur.path)) toggle(cur.path, true);
        else if (cur.folder) go(i + 1);
        break;
      case "ArrowLeft":
        if (cur.folder && open.has(cur.path)) toggle(cur.path, false);
        else if (cur.parent) focusOn(cur.parent);
        break;
      case "Enter":
      case " ":
        if (cur.folder) toggle(cur.path);
        else choose(cur.path);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  // The pill sits on the chosen file, or on the closed folder that holds it.
  const sel = at.get(selected);
  const holder = sel?.parent ? at.get(sel.parent) : undefined;
  const threadOn = !!sel && sel.shown && !!holder;
  // If the cursor's row is hidden (its folder closed), Tab lands on the first row.
  const tabStop = at.get(cursor)?.shown ? cursor : visible[0]?.path;

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ftr"
        role="tree"
        aria-label="Files"
        style={{ "--accent": accent, height: reserve * ROW } as CSSProperties}
        onKeyDown={onKey}
      >
        <span
          className="ftr-pill"
          aria-hidden
          data-in={sel ? sel.shown : false}
          style={{ transform: `translateY(${(sel?.row ?? 0) * ROW}px)`, opacity: sel ? 1 : 0 }}
        />
        {/* one grey thread under every open folder */}
        {rows.map((r) => {
          if (!r.folder) return null;
          const on = r.shown && open.has(r.path);
          const span = on ? rows.filter((k) => k.shown && k.path.startsWith(r.path + "/")).length : 0;
          return (
            <i
              key={`t:${r.path}`}
              className="ftr-thread"
              aria-hidden
              style={{ left: r.depth * STEP + 17, top: (r.row + 1) * ROW - 4, height: Math.max(0, span * ROW - 8) }}
            />
          );
        })}
        {/* the lit thread: from the folder down to the chosen file, with an elbow into it */}
        <i
          ref={lit}
          className="ftr-lit"
          aria-hidden
          data-on={threadOn}
          style={{
            left: (holder?.depth ?? 0) * STEP + 17,
            top: ((holder?.row ?? 0) + 1) * ROW - 4,
            height: threadOn && sel && holder ? (sel.row - holder.row - 1) * ROW + ROW / 2 + 4 : 0,
          }}
        />
        {rows.map((r) => {
          const isOpen = r.folder && open.has(r.path);
          const ext = r.name.split(".").pop() ?? "";
          return (
            <div
              key={r.path}
              ref={(el) => {
                if (el) els.current.set(r.path, el);
                else els.current.delete(r.path);
              }}
              className="ftr-row"
              role="treeitem"
              aria-level={r.depth + 1}
              aria-expanded={r.folder ? isOpen : undefined}
              aria-selected={r.path === selected}
              aria-hidden={!r.shown}
              tabIndex={r.shown && r.path === tabStop ? 0 : -1}
              data-shown={r.shown}
              data-folder={r.folder}
              data-open={isOpen}
              data-sel={r.path === selected}
              style={
                {
                  "--y": `${r.row * ROW}px`,
                  "--pad": `${r.depth * STEP}px`,
                  "--wait": r.shown && r.parent === fresh ? `${r.order * 45 + 30}ms` : "0ms",
                } as CSSProperties
              }
              onClick={() => (r.folder ? (setCursor(r.path), toggle(r.path)) : choose(r.path))}
            >
              {r.folder ? (
                <>
                  <svg className="ftr-chev" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3.5 2l3 3-3 3" />
                  </svg>
                  <svg className="ftr-folder" width="18" height="16" viewBox="0 0 18 16" aria-hidden>
                    <path className="ftr-back" d="M1 3.2C1 2 2 1 3.2 1h3.1c.6 0 1.1.2 1.5.6l.9.9h6.1C16 2.5 17 3.5 17 4.7v8.1c0 1.2-1 2.2-2.200 2.200H3.2C2 15 1 14 1 12.800z" />
                    <path className="ftr-flap" d="M1 7.200C1 6 2 5 3.2 5h11.600C16 5 17 6 17 7.200v5.600c0 1.2-1 2.200-2.200 2.200H3.2C2 15 1 14 1 12.800z" />
                  </svg>
                </>
              ) : (
                <span className="ftr-dot" aria-hidden style={{ background: KIND[ext] ?? "#a3a3a0" }} />
              )}
              <span className="ftr-name">{r.name}</span>
              {r.folder && (
                <span className="ftr-count" aria-hidden>
                  {r.count}
                </span>
              )}
            </div>
          );
        })}
        <span className="ftr-sr" aria-live="polite">
          {selected}
        </span>
        {/* count keeps the live height available to your own CSS */}
        <span hidden data-rows={count} />
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. Comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLDivElement | null>, enabled: boolean) {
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
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    if (io) io.observe(el);
    else seen = true;
    const enter = () => { over = true; clearTimeout(t); update(); };
    const exit = () => { over = false; later(); };
    const fin = () => { focused = true; clearTimeout(t); update(); };
    const fout = (e: FocusEvent) => { focused = el.contains(e.relatedTarget as Node | null); later(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const css = `
.ftr {
  --accent: #2563eb;
  --spring: cubic-bezier(.3, 1.45, .5, 1);
  position: relative;
  width: 268px;
  max-width: 100%;
  font-family: inherit;
  font-size: 14.5px;
  line-height: 1;
  letter-spacing: -0.008em;
  color: #17181a;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* the chosen row's pill: one object that travels, never a background that swaps */
.ftr-pill {
  position: absolute; left: 0; right: 0; top: 2px; height: 30px;
  border-radius: 10px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .06), 0 1px 2px rgba(0, 0, 0, .05), 0 6px 14px -8px rgba(0, 0, 0, .18);
  transition: transform 520ms var(--spring), opacity 200ms ease, scale 520ms var(--spring);
}
.ftr-pill[data-in="false"] { scale: .96 .86; opacity: .55 !important; }

.ftr-row {
  position: absolute; left: 0; right: 0; top: 0; height: 34px;
  display: flex; align-items: center; gap: 8px;
  padding: 0 10px 0 calc(10px + var(--pad));
  border-radius: 10px;
  cursor: pointer;
  outline: none;
  transform: translateY(var(--y));
  transition: transform 560ms var(--spring) var(--wait), opacity 220ms ease var(--wait), visibility 0s;
}
/* inside a closed folder: tucked onto the folder's own row, small and gone */
.ftr-row[data-shown="false"] {
  opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateY(var(--y)) scale(.9);
  transition: transform 240ms cubic-bezier(.5, 0, .9, .5), opacity 150ms ease, visibility 0s 240ms;
}
.ftr-row:focus-visible { box-shadow: 0 0 0 2px var(--accent); }
.ftr-row[data-folder="false"] { padding-left: calc(28px + var(--pad)); }
.ftr-row[data-folder="false"]:hover .ftr-name { color: #17181a; }
.ftr-row:active .ftr-name { transform: scale(.97); }

.ftr-name {
  flex: 1; min-width: 0;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  padding: 3px 0;
  font-weight: 400;
  color: #5d5d5a;
  transform-origin: left center;
  transition: color 160ms ease, transform 200ms var(--spring);
}
.ftr-row[data-folder="true"] .ftr-name { font-weight: 500; color: #17181a; }
.ftr-row[data-sel="true"] .ftr-name { color: #17181a; font-weight: 500; }

.ftr-chev { flex: none; display: block; color: #a3a3a0; transition: transform 420ms var(--spring); }
.ftr-row[data-open="true"] .ftr-chev { transform: rotate(90deg); }

.ftr-folder { flex: none; display: block; overflow: visible; }
.ftr-back { fill: #c9c9c6; }
.ftr-flap { fill: #17181a; transform-origin: 9px 15px; transition: transform 460ms var(--spring); }
.ftr-row[data-open="true"] .ftr-flap { transform: skewX(-16deg) scaleY(.72); }

.ftr-dot {
  flex: none; display: block; width: 7px; height: 7px; border-radius: 50%;
  margin: 0 1px;
  transition: transform 420ms var(--spring);
}
.ftr-row[data-sel="true"] .ftr-dot { transform: scale(1.35); }

.ftr-count {
  flex: none;
  font-size: 12px; font-variant-numeric: tabular-nums;
  color: #a3a3a0;
  transition: opacity 180ms ease, transform 420ms var(--spring);
}
.ftr-row[data-open="true"] .ftr-count { opacity: 0; transform: translateY(8px) scale(.6); }

.ftr-thread, .ftr-lit {
  position: absolute; width: 0; pointer-events: none;
  border-left: 1.5px solid rgba(0, 0, 0, .1);
  transition: height 520ms var(--spring), top 560ms var(--spring), opacity 200ms ease;
}
.ftr-lit {
  width: 9px;
  border-left-color: var(--accent);
  border-bottom: 1.5px solid var(--accent);
  border-bottom-left-radius: 7px;
  opacity: 0;
}
.ftr-lit[data-on="true"] { opacity: 1; }

.ftr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ftr-pill, .ftr-row, .ftr-row[data-shown="false"], .ftr-name, .ftr-chev, .ftr-flap, .ftr-dot, .ftr-count, .ftr-thread, .ftr-lit { transition: opacity 120ms ease; }
}
`;
