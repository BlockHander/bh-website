"use client";
// Construct Design · context-menu. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=context-menu

/**
 * CONTEXT MENU
 *
 * A context menu that hangs from the exact point you pressed. Right-click a
 * file (or press and hold it, on a phone or with the mouse): a pin drops
 * where your pointer is and the menu swings out of it, small and crooked at
 * first, and settles like a sign on a nail. The highlight is ONE pill with
 * weight: it springs from row to row, stretches the faster it travels, tips
 * the whole menu a touch as it goes down, and shrinks to a ring when it
 * reaches the colour tags.
 *
 * Keep the button down, drag to an item and let go: it is chosen (the way
 * menus work on a Mac). Or click. What you pick visibly happens to the
 * file: it opens, grows a copy, takes a tag, gets a name box, or drops into
 * the trash (and comes back a moment later, so the next person can try).
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ContextMenu accent="#2f6bff" onAction={(action, file) => …} />
 *
 * Props
 *   files     the things on the desk: { name, ext }[]          three files
 *   accent    the highlight                                    "#2f6bff"
 *   hold      long-press time, ms                              450
 *   sound     a pop when it opens, a tick per row, a click     true
 *   autoplay  it opens and picks by itself while idle          true
 *   onAction  (action, file): "open" | "dup" | "rename" | "trash" | "tag:#hex"
 *
 * Self-play: while nobody is near (and it is on screen) a press lands on a
 * file, the menu swings out, the highlight walks down to an item and picks
 * it. Silent. It stops the moment a pointer or the keyboard arrives.
 * autoplay={false} turns it off. The files un-trash and un-copy themselves
 * after ~2 s; delete the `later(…)` lines in `apply` to keep the result.
 *
 * Keyboard: Tab to a file, Enter / Space / the Menu key / Shift+F10 opens
 * its menu; Up/Down move, Left/Right pick a tag, Enter chooses, Esc closes.
 * Reduced motion: no swing, no stretch, no self-play: it appears and the
 * highlight jumps.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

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

/* ── Idle ──────────────────────────────────────────────────────────────
   True while the component is on screen and nobody is pointing at it or
   has keyboard focus in it. The self-play runs only then. */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    let over = false;
    let focus = false;
    let t: ReturnType<typeof setTimeout> | undefined;
    const sync = (delay: number) => {
      clearTimeout(t);
      if (seen && !over && !focus) t = setTimeout(() => setIdle(true), delay);
      else setIdle(false);
    };
    const io = new IntersectionObserver(
      (entries) => {
        seen = entries.some((e) => e.isIntersecting);
        sync(900);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const enter = () => {
      if (over) return;
      over = true;
      sync(0);
    };
    const leave = () => {
      over = false;
      sync(2600);
    };
    const fin = (e: FocusEvent) => {
      if (!(e.target instanceof Element) || !e.target.matches(":focus-visible")) return;
      focus = true;
      sync(0);
    };
    const fout = () => {
      focus = false;
      sync(2600);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    return () => {
      clearTimeout(t);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

type FileItem = { name: string; ext: string };
type Props = {
  files?: FileItem[];
  accent?: string;
  hold?: number;
  sound?: boolean;
  autoplay?: boolean;
  onAction?: (action: string, file: FileItem) => void;
};

const FILES: FileItem[] = [
  { name: "Brand refresh", ext: "fig" },
  { name: "Q3 board deck", ext: "key" },
  { name: "Pricing model", ext: "xls" },
];
const TAGS = [
  ["Red", "#ff3b5c"],
  ["Yellow", "#ffc21a"],
  ["Green", "#19c37d"],
  ["Blue", "#2f6bff"],
  ["Grey", "#9b9ca1"],
] as const;
const ROWS = [
  { id: "open", label: "Open", key: "↵", said: "Opened" },
  { id: "dup", label: "Duplicate", key: "⌘D", said: "Duplicated" },
  { id: "rename", label: "Rename", key: "F2", said: "Renaming" },
  { id: "trash", label: "Move to Trash", key: "⌘⌫", said: "Moved to Trash:" },
] as const;

/* The menu's geometry, in one place: every row and tag is a "spot" the
   highlight can sit on. The pointer is hit-tested against these, so a
   press–drag–release works even while another element holds the pointer. */
const MW = 190;
const PAD = 5;
const ROW = 30;
const SEP = 9;
const TAGH = 36;
const MH = PAD * 2 + ROW * 4 + SEP * 2 + TAGH;
type Spot = { id: string; x: number; y: number; w: number; h: number; dot?: boolean };
const SPOTS: Spot[] = [
  ...[0, 1, 2].map((i) => ({ id: ROWS[i].id, x: PAD, y: PAD + ROW * i, w: MW - PAD * 2, h: ROW })),
  ...TAGS.map(([, hex], i) => ({ id: `tag:${hex}`, x: 11 + i * 28, y: PAD + ROW * 3 + SEP + 5, w: 26, h: 26, dot: true })),
  { id: "trash", x: PAD, y: PAD + ROW * 3 + SEP * 2 + TAGH, w: MW - PAD * 2, h: ROW },
];
const TRASH = SPOTS.length - 1;
const hit = (x: number, y: number) => SPOTS.findIndex((s) => (s.dot ? Math.abs(x - s.x - 13) < 14 && Math.abs(y - s.y - 13) < 16 : x >= 0 && x <= MW && y >= s.y && y < s.y + s.h));

type Menu = { file: number; x: number; y: number; px: number; py: number; how: "pointer" | "key" | "ghost"; out: boolean };

export default function ContextMenu({ files = FILES, accent = "#2f6bff", hold = 450, sound = true, autoplay = true, onAction }: Props) {
  const blip = useBlip(sound);
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const menuEl = useRef<HTMLDivElement>(null);
  const hlEl = useRef<HTMLDivElement>(null);
  const fileEls = useRef<(HTMLButtonElement | null)[]>([]);
  const [menu, setMenuState] = useState<Menu | null>(null);
  const menuRef = useRef<Menu | null>(null);
  const [hl, setHlState] = useState(-1);
  const hlRef = useRef(-1);
  const [sel, setSel] = useState(-1);
  const [tags, setTags] = useState<(string | null)[]>(() => files.map((_, i) => (i === 0 ? TAGS[2][1] : null)));
  const [fx, setFx] = useState<(string | null)[]>(() => files.map(() => null));
  const [pin, setPin] = useState<{ x: number; y: number; charge: boolean } | null>(null);
  const [said, setSaid] = useState("");
  // the press that opened the menu, while its button is still down
  const press = useRef<{ id: number; x: number; y: number; open: number; moved: boolean } | null>(null);
  const holdT = useRef(0);
  const timers = useRef<number[]>([]);
  const act = useRef(onAction);
  act.current = onAction;
  const list = useRef(files);
  list.current = files;
  // the springs: the highlight (x, y, w, h) and the menu itself (scale, swing)
  const ph = useRef({ x: 0, y: 0, w: 0, h: 0, vx: 0, vy: 0, vw: 0, vh: 0, seen: false, s: 0.45, vs: 0, rot: 0, vrot: 0 });
  const idle = useIdle(root, autoplay);

  const later = useCallback((fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
    return t;
  }, []);
  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(holdT.current);
    },
    [],
  );

  const setMenu = useCallback((m: Menu | null) => {
    menuRef.current = m;
    setMenuState(m);
  }, []);
  const setHl = useCallback(
    (i: number, quiet?: boolean) => {
      if (i === hlRef.current) return;
      hlRef.current = i;
      setHlState(i);
      if (i >= 0 && !quiet) blip({ f: 3200, noise: true, d: 0.01, g: 0.014 });
    },
    [blip],
  );

  const openAt = useCallback(
    (file: number, px: number, py: number, how: Menu["how"]) => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      // beside the pointer, pushed back inside the box; it still grows from the pointer
      const x = Math.max(6, Math.min(box.width - MW - 6, px + 8));
      const y = Math.max(6, Math.min(box.height - MH - 6, py + 8));
      Object.assign(ph.current, { s: 0.45, vs: 0, rot: px - x > MW / 2 ? 10 : -10, vrot: 0, seen: false });
      hlRef.current = how === "key" ? 0 : -1;
      setHlState(hlRef.current);
      setSel(file);
      setPin({ x: px, y: py, charge: false });
      setMenu({ file, x, y, px, py, how, out: false });
      if (how !== "ghost") blip({ f: 520, to: 880, d: 0.045, g: 0.04 });
    },
    [blip, setMenu],
  );

  const close = useCallback(
    (now?: boolean) => {
      const m = menuRef.current;
      if (!m || m.out) return;
      const done = () => {
        if (menuRef.current && menuRef.current !== out) return; // another one has opened since
        setMenu(null);
        setPin(null);
        setSel(-1);
        hlRef.current = -1;
        setHlState(-1);
        if (m.how === "key") fileEls.current[m.file]?.focus();
      };
      const out = { ...m, out: true };
      if (now) {
        menuRef.current = null;
        return done();
      }
      setMenu(out);
      later(done, 170);
    },
    [later, setMenu],
  );

  /* What a choice does to the file. Everything undoes itself after a moment
     so the next visitor finds three files again: remove the `later` calls to
     keep the result, and do the real work in onAction. */
  const apply = useCallback(
    (file: number, id: string) => {
      const f = list.current[file];
      if (!f) return;
      act.current?.(id, f);
      if (id.startsWith("tag:")) {
        const hex = id.slice(4);
        setTags((t) => t.map((v, i) => (i === file ? (v === hex ? null : hex) : v)));
        setSaid(`Tagged ${f.name}`);
        return;
      }
      setSaid(`${ROWS.find((r) => r.id === id)?.said ?? ""} ${f.name}`);
      setFx((v) => v.map((x, i) => (i === file ? id : x)));
      later(() => setFx((v) => v.map((x, i) => (i === file && x === id ? null : x))), id === "open" ? 700 : 2000);
    },
    [later],
  );

  const choose = useCallback(
    (i: number, quiet?: boolean) => {
      const m = menuRef.current;
      if (!m || m.out || i < 0) return;
      hlRef.current = i;
      setHlState(i);
      hlEl.current?.setAttribute("data-flash", "true");
      if (!quiet) {
        blip({ f: 660, d: 0.03, g: 0.04 });
        blip({ f: 990, d: 0.04, g: 0.04, at: 0.055 });
      }
      later(() => {
        if (menuRef.current !== m) return;
        close();
        apply(m.file, SPOTS[i].id);
      }, 150);
    },
    [apply, blip, close, later],
  );

  /* The springs run only while a menu is open. */
  const open = menu !== null;
  useEffect(() => {
    if (!open) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = ph.current;
    let raf = 0;
    let last = performance.now();
    const step = (t: number) => {
      const dt = Math.min(0.032, (t - last) / 1000);
      last = t;
      const m = menuRef.current;
      const spot = SPOTS[hlRef.current] as Spot | undefined;
      const el = menuEl.current;
      if (el && m) {
        // it grows out of the pin with a little too much, and swings to rest;
        // the highlight's weight tips it a touch
        const side = m.px - m.x > MW / 2 ? -1 : 1;
        const lean = spot && !m.out ? ((spot.y + spot.h / 2) / MH - 0.3) * 1.7 * side : 0;
        p.vs += (((m.out ? 0.55 : 1) - p.s) * 520 - p.vs * 28) * dt;
        p.s += p.vs * dt;
        p.vrot += ((lean - p.rot) * 190 - p.vrot * 11) * dt;
        p.rot += p.vrot * dt;
        if (reduce) Object.assign(p, { s: 1, rot: 0 });
        el.style.transform = `rotate(${p.rot.toFixed(3)}deg) scale(${Math.max(0.01, p.s).toFixed(4)})`;
      }
      const h = hlEl.current;
      if (h && spot) {
        if (!p.seen || reduce) Object.assign(p, { x: spot.x, y: spot.y, w: spot.w, h: spot.h, vx: 0, vy: 0, vw: 0, vh: 0, seen: true });
        else {
          // one spring per side of the pill
          p.vx += ((spot.x - p.x) * 620 - p.vx * 34) * dt;
          p.vy += ((spot.y - p.y) * 620 - p.vy * 34) * dt;
          p.vw += ((spot.w - p.w) * 620 - p.vw * 38) * dt;
          p.vh += ((spot.h - p.h) * 620 - p.vh * 38) * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.w += p.vw * dt;
          p.h += p.vh * dt;
        }
        // the faster it falls, the longer and thinner it gets
        const v = Math.abs(p.vy);
        h.style.transform = `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) scale(${(1 - Math.min(0.12, v / 5200)).toFixed(4)}, ${(1 + Math.min(0.5, v / 1300)).toFixed(4)})`;
        h.style.width = `${Math.max(4, p.w).toFixed(2)}px`;
        h.style.height = `${Math.max(4, p.h).toFixed(2)}px`;
        h.style.opacity = "1";
      } else if (h) {
        p.seen = false;
        h.style.opacity = "0";
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  // opened from the keyboard: the menu takes the focus
  useEffect(() => {
    if (menu?.how === "key" && !menu.out) menuEl.current?.focus();
  }, [menu]);

  /* SELF-PLAY: a press lands on a file, the menu swings out, the highlight
     walks down to an item and picks it. Delete this effect to remove it. */
  useEffect(() => {
    if (!idle) return;
    let dead = false;
    const ts: number[] = [];
    const wait = (ms: number) => new Promise<void>((res) => ts.push(window.setTimeout(res, ms)));
    const SCRIPT: [number, number[]][] = [
      [1, [0, 1]],
      [0, [1, 2, 6]],
      [2, [0, 1, 2, TRASH]],
      [1, [0, 1, 2, 4]],
      [0, [0]],
    ];
    void (async () => {
      for (let n = 0; !dead; n++) {
        const [f, path] = SCRIPT[n % SCRIPT.length];
        await wait(n ? 2300 : 500);
        const box = root.current?.getBoundingClientRect();
        const r = fileEls.current[f]?.getBoundingClientRect();
        if (dead || !box || !r) return;
        openAt(f, r.left - box.left + r.width * 0.6, r.top - box.top + 32, "ghost");
        await wait(560);
        for (const i of path) {
          if (dead) return;
          setHl(i, true);
          await wait(240);
        }
        await wait(120);
        if (dead) return;
        choose(path[path.length - 1], true);
      }
    })();
    return () => {
      dead = true;
      ts.forEach((t) => window.clearTimeout(t));
      if (menuRef.current?.how === "ghost") close(true);
    };
  }, [idle, openAt, setHl, choose, close]);

  const local = (e: { clientX: number; clientY: number }) => {
    const box = root.current?.getBoundingClientRect();
    return box ? { x: e.clientX - box.left, y: e.clientY - box.top } : { x: 0, y: 0 };
  };
  const spotAt = (e: { clientX: number; clientY: number }) => {
    const m = menuRef.current;
    if (!m || m.out) return -1;
    const p = local(e);
    return hit(p.x - m.x, p.y - m.y);
  };
  const fileOf = (t: EventTarget) => {
    const el = t instanceof Element ? t.closest("[data-file]") : null;
    return el ? Number(el.getAttribute("data-file")) : -1;
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    window.clearTimeout(holdT.current);
    press.current = null;
    if (e.target instanceof Element && e.target.closest(".ctm-menu")) return; // the item's own click handles it
    const m = menuRef.current;
    const f = fileOf(e.target);
    if (m) close(f >= 0);
    if (f < 0) {
      setSel(-1);
      return;
    }
    const p = local(e);
    const id = e.pointerId;
    const el = e.currentTarget;
    const go = () => {
      try {
        el.setPointerCapture(id); // so letting go anywhere is still heard
      } catch {
        /* the pointer is already gone */
      }
      openAt(f, p.x, p.y, "pointer");
      press.current = { id, x: p.x, y: p.y, open: performance.now(), moved: false };
    };
    if (e.button === 2 || (e.button === 0 && e.ctrlKey)) return go();
    if (e.button !== 0) return;
    // a plain press: select it, and start counting toward a long press
    setSel(f);
    setPin({ x: p.x, y: p.y, charge: true });
    press.current = { id, x: p.x, y: p.y, open: 0, moved: false };
    holdT.current = window.setTimeout(go, hold);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = press.current;
    const p = local(e);
    if (g && g.id === e.pointerId && !g.moved && Math.hypot(p.x - g.x, p.y - g.y) > 8) {
      g.moved = true;
      if (!g.open) {
        // it moved before the hold was up: not a long press
        window.clearTimeout(holdT.current);
        press.current = null;
        setPin(null);
      }
    }
    const m = menuRef.current;
    if (m && !m.out && m.how !== "ghost") setHl(spotAt(e));
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    window.clearTimeout(holdT.current);
    const g = press.current;
    press.current = null;
    if (!g || g.id !== e.pointerId) return;
    if (!g.open) return setPin((v) => (v?.charge ? null : v));
    // press, drag to an item, let go: chosen
    const i = spotAt(e);
    if (i >= 0 && g.moved && performance.now() - g.open > 220) choose(i);
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = hlRef.current;
    const dot = i >= 3 && i < TRASH;
    let to = i;
    if (e.key === "ArrowDown") to = i < 0 ? 0 : i < 3 ? i + 1 : dot ? TRASH : 0;
    else if (e.key === "ArrowUp") to = i <= 0 ? TRASH : i <= 3 ? i - 1 : dot ? 2 : 3;
    else if (e.key === "ArrowRight" && dot) to = Math.min(TRASH - 1, i + 1);
    else if (e.key === "ArrowLeft" && dot) to = Math.max(3, i - 1);
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = TRASH;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return choose(i);
    } else if (e.key === "Escape" || e.key === "Tab") {
      e.preventDefault();
      return close();
    } else return;
    e.preventDefault();
    setHl(to);
  };

  const row = (i: number, r: (typeof ROWS)[number]) => (
    <button key={r.id} id={`${uid}-${i}`} type="button" role="menuitem" tabIndex={-1} className="ctm-row" data-on={hl === i} data-danger={r.id === "trash"} style={{ top: SPOTS[i].y, "--i": i > 3 ? 4 : i } as CSSProperties} onClick={() => choose(i)}>
      <span>{r.label}</span>
      <kbd className="ctm-kbd">{r.key}</kbd>
    </button>
  );

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ctm"
        data-open={open && !menu?.out}
        style={{ "--accent": accent, "--hold": `${hold}ms` } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => {
          e.preventDefault();
          const f = fileOf(e.target);
          // the Menu key, or a long press the browser reported by itself
          if (f >= 0 && !menuRef.current) {
            const r = fileEls.current[f]?.getBoundingClientRect();
            const p = e.clientX || e.clientY || !r ? local(e) : local({ clientX: r.left + r.width * 0.6, clientY: r.top + 32 });
            openAt(f, p.x, p.y, e.clientX || e.clientY ? "pointer" : "key");
          }
        }}
      >
        <div className="ctm-files">
          {files.map((f, i) => (
            <button
              key={f.name}
              ref={(n) => void (fileEls.current[i] = n)}
              type="button"
              className="ctm-file"
              data-file={i}
              data-sel={sel === i}
              data-fx={fx[i] ?? ""}
              aria-haspopup="menu"
              aria-expanded={menu?.file === i && !menu.out}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " " || (e.key === "F10" && e.shiftKey)) {
                  e.preventDefault();
                  const box = root.current?.getBoundingClientRect();
                  const r = e.currentTarget.getBoundingClientRect();
                  if (box) openAt(i, r.left - box.left + r.width * 0.6, r.top - box.top + 32, "key");
                }
              }}
            >
              <span className="ctm-icon">
                <Doc ext={f.ext} twin />
                <Doc ext={f.ext} />
              </span>
              <span className="ctm-name">
                {tags[i] && <i className="ctm-tag" style={{ background: tags[i] ?? undefined }} />}
                {f.name}
              </span>
            </button>
          ))}
        </div>

        <p className="ctm-hint">Right-click a file, or press and hold</p>

        {pin && <span className="ctm-pin" data-charge={pin.charge} style={{ left: pin.x, top: pin.y }} aria-hidden />}

        {menu && (
          <div
            ref={menuEl}
            className="ctm-menu"
            role="menu"
            tabIndex={-1}
            aria-label={`Actions for ${files[menu.file]?.name ?? "file"}`}
            aria-activedescendant={hl >= 0 ? `${uid}-${hl}` : undefined}
            data-out={menu.out}
            style={{ left: menu.x, top: menu.y, transformOrigin: `${menu.px - menu.x}px ${menu.py - menu.y}px`, transform: "scale(0.45)" }}
            onKeyDown={onMenuKey}
          >
            <div ref={hlEl} className="ctm-hl" data-kind={hl === TRASH ? "danger" : SPOTS[hl]?.dot ? "dot" : "row"} onAnimationEnd={(e) => e.currentTarget.removeAttribute("data-flash")} />
            {ROWS.slice(0, 3).map((r, i) => row(i, r))}
            <span className="ctm-sep" style={{ top: PAD + ROW * 3 + SEP / 2 }} />
            {TAGS.map(([name, hex], k) => (
              <button
                key={hex}
                id={`${uid}-${3 + k}`}
                type="button"
                role="menuitemradio"
                aria-checked={tags[menu.file] === hex}
                aria-label={`${name} tag`}
                tabIndex={-1}
                className="ctm-dot"
                data-on={hl === 3 + k}
                style={{ left: SPOTS[3 + k].x, top: SPOTS[3 + k].y, "--c": hex } as CSSProperties}
                onClick={() => choose(3 + k)}
              />
            ))}
            <span className="ctm-sep" style={{ top: PAD + ROW * 3 + SEP + TAGH + SEP / 2 }} />
            {row(TRASH, ROWS[3])}
          </div>
        )}
        <span className="ctm-sr" role="status">
          {said}
        </span>
      </div>
    </>
  );
}

/** A sheet of paper with a folded corner and its extension. */
function Doc({ ext, twin }: { ext: string; twin?: boolean }) {
  return (
    <svg className={twin ? "ctm-doc ctm-twin" : "ctm-doc"} viewBox="0 0 44 54" aria-hidden>
      <path d="M7 1.500h20.500L42.500 16.500V46a6.500 6.500 0 0 1-6.500 6.500H7A6.500 6.500 0 0 1 .500 46V8A6.500 6.500 0 0 1 7 1.500z" fill="#fff" stroke="rgba(0,0,0,.14)" />
      <path d="M27.500 1.500v9a6 6 0 0 0 6 6h9z" fill="#e3e3e5" stroke="rgba(0,0,0,.14)" strokeLinejoin="round" />
      <path d="M8 24h20M8 30h27M8 36h14" stroke="#dcdcdf" strokeWidth="2.400" strokeLinecap="round" />
      <text x="8" y="47.500" className="ctm-ext">
        {ext.toUpperCase()}
      </text>
    </svg>
  );
}

const css = `
.ctm {
  --accent: #2f6bff;
  position: relative;
  width: min(100%, 400px);
  height: 290px;
  font-family: inherit;
  color: #17181a;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
.ctm-files { position: absolute; left: 0; right: 0; top: 30px; display: flex; justify-content: space-evenly; }
.ctm-file {
  position: relative;
  display: flex; flex-direction: column; align-items: center; gap: 7px;
  width: 112px; padding: 6px 0;
  border: 0; border-radius: 12px; background: none;
  font: inherit; color: inherit; cursor: default;
  touch-action: none;
  transition: opacity 200ms ease;
}
.ctm-file:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.ctm[data-open="true"] .ctm-file[data-sel="false"] { opacity: .38; }
.ctm-icon { position: relative; width: 52px; height: 64px; transition: transform 220ms cubic-bezier(.3, 1.5, .5, 1); }
.ctm-file:active .ctm-icon, .ctm-file[data-sel="true"] .ctm-icon { transform: scale(.94); }
.ctm-doc { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, .07)); transition: transform 520ms cubic-bezier(.3, 1.5, .5, 1), opacity 160ms ease; }
.ctm-ext { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 8px; font-weight: 600; letter-spacing: .04em; fill: #17181a; }
.ctm-twin { opacity: 0; }
.ctm-name { display: inline-flex; align-items: center; gap: 5px; padding: 2px 7px; border-radius: 6px; font-size: 12.5px; font-weight: 500; line-height: 17px; white-space: nowrap; transition: background 120ms ease, color 120ms ease; }
.ctm-file[data-sel="true"] .ctm-name { background: #17181a; color: #fff; }
.ctm-tag { width: 7px; height: 7px; border-radius: 50%; animation: ctm-pop 420ms cubic-bezier(.3, 1.9, .5, 1); }
@keyframes ctm-pop { from { transform: scale(0); } }

/* what a choice does to the file */
.ctm-file[data-fx="open"] .ctm-doc:not(.ctm-twin) { animation: ctm-open 640ms cubic-bezier(.3, 1.4, .5, 1); }
@keyframes ctm-open { 35% { transform: translateY(-8px) scale(1.3); } }
.ctm-file[data-fx="dup"] .ctm-twin { opacity: 1; transform: translate(17px, -6px) rotate(9deg); }
.ctm-file[data-fx="dup"] .ctm-doc:not(.ctm-twin) { transform: translate(-7px, 2px) rotate(-5deg); }
.ctm-file[data-fx="trash"] .ctm-doc:not(.ctm-twin) { transform: translateY(52px) rotate(16deg) scale(.45); opacity: 0; transition: transform 340ms cubic-bezier(.5, 0, .9, .4), opacity 200ms ease 140ms; }
.ctm-file[data-fx="trash"] .ctm-name { opacity: .35; text-decoration: line-through; }
.ctm-file[data-fx="rename"] .ctm-name { background: #fff; color: #17181a; box-shadow: 0 0 0 2px var(--accent); }
.ctm-file[data-fx="rename"] .ctm-name::after { content: ""; width: 1.5px; height: 13px; margin-left: -3px; background: var(--accent); animation: ctm-caret 900ms steps(1) infinite; }
@keyframes ctm-caret { 50% { opacity: 0; } }

.ctm-hint { position: absolute; left: 0; right: 0; bottom: 14px; margin: 0; text-align: center; font-size: 12px; color: #8a8a8d; transition: opacity 200ms ease; }
.ctm[data-open="true"] .ctm-hint { opacity: 0; }

/* the nail it hangs from: exactly where you pressed */
.ctm-pin { position: absolute; z-index: 3; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #17181a; box-shadow: 0 0 0 2px #fff; pointer-events: none; animation: ctm-pop 300ms cubic-bezier(.3, 1.9, .5, 1); }
/* held down: a ring closes in on it until the menu opens */
.ctm-pin[data-charge="true"]::after { content: ""; position: absolute; inset: -14px; border-radius: 50%; border: 2px solid #17181a; animation: ctm-charge var(--hold) cubic-bezier(.4, 0, .8, .6) both; }
@keyframes ctm-charge { from { transform: scale(1.5); opacity: 0; } to { transform: scale(.36); opacity: 1; } }

.ctm-menu {
  position: absolute; z-index: 2;
  width: ${MW}px; height: ${MH}px;
  border-radius: 14px;
  background: #17181a;
  box-shadow: 0 18px 40px -12px rgba(0, 0, 0, .45), 0 3px 8px rgba(0, 0, 0, .18), inset 0 0 0 1px rgba(255, 255, 255, .08);
  color: #fff;
  outline: none;
  will-change: transform;
  transition: opacity 150ms ease;
}
.ctm-menu[data-out="true"] { opacity: 0; pointer-events: none; }
.ctm-hl { position: absolute; left: 0; top: 0; width: 0; height: 0; border-radius: 9px; background: var(--accent); opacity: 0; pointer-events: none; transition: background 140ms ease, opacity 90ms ease; will-change: transform; }
.ctm-hl[data-kind="danger"] { background: #ff3b4e; }
.ctm-hl[data-kind="dot"] { background: rgba(255, 255, 255, .16); border-radius: 13px; }
.ctm-hl[data-flash="true"] { animation: ctm-flash 150ms steps(1); }
@keyframes ctm-flash { 0% { opacity: .25; } 40% { opacity: 1; } 70% { opacity: .25; } }
.ctm-row {
  position: absolute; left: ${PAD}px; width: ${MW - PAD * 2}px; height: ${ROW}px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 11px; border: 0; background: none;
  font: inherit; font-size: 13.5px; font-weight: 500; color: rgba(255, 255, 255, .92); text-align: left;
  cursor: default; outline: none;
  animation: ctm-in 300ms cubic-bezier(.3, 1.4, .5, 1) both; animation-delay: calc(60ms + var(--i) * 26ms);
}
.ctm-row[data-danger="true"] { color: #ff7684; }
.ctm-row[data-on="true"] { color: #fff; }
.ctm-kbd { font: inherit; font-size: 12px; font-variant-numeric: tabular-nums; color: rgba(255, 255, 255, .4); transition: color 120ms ease; }
.ctm-row[data-on="true"] .ctm-kbd { color: rgba(255, 255, 255, .85); }
@keyframes ctm-in { from { opacity: 0; transform: translateY(7px); } }
.ctm-sep { position: absolute; left: 14px; right: 14px; height: 1px; margin-top: -.5px; background: rgba(255, 255, 255, .1); }
.ctm-dot { position: absolute; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 50%; background: none; cursor: default; outline: none; animation: ctm-in 300ms cubic-bezier(.3, 1.4, .5, 1) both; animation-delay: 140ms; }
.ctm-dot::before { content: ""; position: absolute; inset: 6px; border-radius: 50%; background: var(--c); transition: transform 260ms cubic-bezier(.3, 1.9, .5, 1); }
.ctm-dot[data-on="true"]::before { transform: scale(1.22); }
.ctm-dot[aria-checked="true"]::after { content: ""; position: absolute; inset: 10.5px; border-radius: 50%; background: #17181a; }
.ctm-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ctm-row, .ctm-dot, .ctm-pin, .ctm-tag, .ctm-pin::after { animation: none !important; }
  .ctm-doc, .ctm-icon { transition: opacity 160ms ease; }
}
`;
