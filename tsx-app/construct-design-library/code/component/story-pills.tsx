"use client";
// Construct Design · story-pills. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=story-pills

/**
 * STORY PILLS
 *
 * The row of chats at the top of a messaging app: capsule pills, each
 * holding two or three overlapping faces and a red unread badge. When a new
 * message lands, the badge pops and counts up one by one, and the pill hops
 * to the front of the row (the others slide over to make room). Tap a pill
 * and its badge shrinks away with a small spring. The row scrolls sideways.
 *
 * Left alone it plays by itself: messages arrive now and then, and once in a
 * while a pill is read. It stops for six seconds whenever someone touches it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StoryPills groups={[{ id: "crew", name: "Low Tide crew", faces: ["/a.jpg", "/b.jpg"], unread: 12 }]} onOpen={(id) => open(id)} />
 *
 * Props
 *   groups    { id, name, faces (2 or 3 picture URLs), unread }[]   five film chats
 *   accent    the badge colour                                   "#ff3b2f"
 *   ring      a coloured ring on the first pill (the chat you're in)  true
 *   names     the chat's name under each pill                    true
 *   onOpen    called with the id when a pill is pressed
 *   autoplay  messages arrive by themselves while nobody touches it   true
 *   sound     a pop when a badge clears                          true
 *
 * Keyboard: Tab into the row, Left / Right (and Home / End) move between
 * pills, Enter or Space opens one and clears its badge. Reduced motion: the
 * badge changes without popping and pills swap places without sliding.
 * DEMO: cleared badges fill up again as new messages "arrive"; in a real app
 * feed `unread` from your data and set autoplay={false}.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Group = { id: string; name: string; faces: string[]; unread: number };
type Props = {
  groups?: Group[];
  accent?: string;
  ring?: boolean;
  names?: boolean;
  onOpen?: (id: string) => void;
  autoplay?: boolean;
  sound?: boolean;
};

const P = "/design/components/story-pills/";
const GROUPS: Group[] = [
  { id: "crew", name: "Low Tide crew", faces: [P + "aurel.webp", P + "juno.webp"], unread: 12 },
  { id: "mika", name: "Mika Sato", faces: [P + "hands.webp", P + "mika.webp"], unread: 3 },
  { id: "floor", name: "Floor Work", faces: [P + "teo.webp", P + "ines.webp", P + "max.webp"], unread: 48 },
  { id: "max", name: "Max Ortega", faces: [P + "max.webp", P + "sea.webp"], unread: 0 },
  { id: "grain", name: "Grain club", faces: [P + "juno.webp", P + "aurel.webp", P + "mika.webp"], unread: 7 },
];

/* ------------------------------------------------------------------ sound
   A tiny synthesized pop, made in the browser. Silent when `sound` is false,
   when the page sets <html data-cd-mute="1">, and until the visitor has
   touched the page. The AudioContext is created on the first sound. */
function usePop(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number) => {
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
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.05);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

export default function StoryPills({ groups = GROUPS, accent = "#ff3b2f", ring = true, names = true, onOpen, autoplay = true, sound = true }: Props) {
  const rootEl = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const pop = usePop(sound);
  const [order, setOrder] = useState(() => groups.map((g) => g.id));
  const [unread, setUnread] = useState<Record<string, number>>(() => Object.fromEntries(groups.map((g) => [g.id, g.unread])));
  const [bump, setBump] = useState<Record<string, number>>({}); // a key per pop, to replay the animation
  const [focus, setFocus] = useState(0);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const unreadRef = useRef(unread);
  unreadRef.current = unread;
  const touched = useRef(-1e9);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  /* the groups prop may change; keep order and counts in step with it */
  const sig = groups.map((g) => `${g.id}:${g.unread}`).join("|");
  const latest = useRef(groups);
  latest.current = groups;
  useEffect(() => {
    setOrder(latest.current.map((g) => g.id));
    setUnread(Object.fromEntries(latest.current.map((g) => [g.id, g.unread])));
  }, [sig]);

  useEffect(() => {
    const el = rootEl.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const t = timers.current;
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      t.forEach(clearTimeout);
    };
  }, []);

  /* ---- FLIP: when the order changes, every pill starts where it was and slides to where it is */
  const prev = useRef<Record<string, number>>({});
  useLayoutEffect(() => {
    const r = rail.current;
    if (!r) return;
    const now: Record<string, number> = {};
    r.querySelectorAll<HTMLElement>("[data-id]").forEach((el) => (now[el.dataset.id as string] = el.offsetLeft));
    if (!calm)
      r.querySelectorAll<HTMLElement>("[data-id]").forEach((el) => {
        const id = el.dataset.id as string;
        const dx = (prev.current[id] ?? now[id]) - now[id];
        if (!dx) return;
        el.style.transition = "none";
        el.style.transform = `translateX(${Math.round(dx)}px)`;
        el.style.zIndex = dx > 0 ? "2" : ""; // the one hopping to the front passes over the others
        void el.offsetWidth;
        el.style.transition = "";
        el.style.transform = "";
      });
    prev.current = now;
  }, [order, calm]);

  /* ---- a message arrives: the badge counts up one by one, and the pill hops to the front */
  const arrive = useCallback((id: string, n: number) => {
    for (let k = 0; k < n; k++)
      timers.current.push(
        setTimeout(() => {
          setUnread((u) => ({ ...u, [id]: (u[id] ?? 0) + 1 }));
          setBump((b) => ({ ...b, [id]: (b[id] ?? 0) + 1 }));
        }, 140 + k * 150),
      );
    setOrder((o) => [id, ...o.filter((x) => x !== id)]);
    // bring the row back to its start so the hop is seen (only if it was near the start already)
    const r = rail.current;
    if (r && r.scrollLeft < 120) r.scrollTo({ left: 0, behavior: "smooth" });
  }, []);

  const clear = useCallback(
    (id: string, quiet = false) => {
      setUnread((u) => ({ ...u, [id]: 0 }));
      if (!quiet) {
        pop(1240, 880);
        onOpen?.(id);
      }
    },
    [pop, onOpen],
  );

  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let n = 0;
    const tick = () => {
      if (performance.now() - touched.current < 6000) return;
      const ids = order;
      const s = n++;
      if (s % 3 === 2) {
        const withUnread = ids.filter((id) => (unreadRef.current[id] ?? 0) > 0);
        const id = withUnread[withUnread.length - 1];
        if (id) clear(id, true);
      } else {
        const id = ids[[3, 2, 4, 1][s % 4] % ids.length];
        arrive(id, (s % 3) + 1);
      }
    };
    const id = setInterval(tick, 2600);
    return () => clearInterval(id);
  }, [autoplay, live, calm, order, arrive, clear]);
  const move = (e: RKeyboardEvent) => {
    const last = order.length - 1;
    const to = e.key === "ArrowRight" ? Math.min(last, focus + 1) : e.key === "ArrowLeft" ? Math.max(0, focus - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    setFocus(to);
    const el = rail.current?.querySelectorAll<HTMLElement>("[data-id]")[to];
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: calm ? "auto" : "smooth" });
  };

  const byId = Object.fromEntries(groups.map((g) => [g.id, g]));

  return (
    <div
      ref={rootEl}
      className="kpl-root"
      data-live={live}
      style={{ "--kpl-accent": accent } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
      onWheelCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div ref={rail} className="kpl-rail" role="list" aria-label="Chats" onKeyDown={move}>
        {order.map((id, i) => {
          const g = byId[id];
          if (!g) return null;
          const n = unread[id] ?? 0;
          return (
            <div key={id} role="listitem" className="kpl-item">
              <button
                type="button"
                data-id={id}
                className="kpl-pill"
                data-ring={ring && id === groups[0]?.id}
                tabIndex={i === focus ? 0 : -1}
                aria-label={`${g.name}, ${n ? `${n} unread` : "no unread messages"}`}
                onFocus={() => setFocus(i)}
                onClick={() => clear(id)}
              >
                <span className="kpl-faces" aria-hidden>
                  {g.faces.slice(0, 3).map((f, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={k} src={f} alt="" width={52} height={52} draggable={false} />
                  ))}
                </span>
                <span className="kpl-badge" data-on={n > 0} aria-hidden>
                  <span key={bump[id] ?? 0} className={bump[id] ? "kpl-num kpl-pop" : "kpl-num"}>
                    {n > 99 ? "99+" : n || ""}
                  </span>
                </span>
                {names && <span className="kpl-name">{g.name}</span>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const css = `
.kpl-root { --kpl-accent: #ff3b2f; --kpl-pill: #1d1d1e; --kpl-ground: #121212; --kpl-spring: cubic-bezier(.3,1.35,.5,1);
  width: 100%; max-width: 560px; font-family: inherit; color: #fff; -webkit-font-smoothing: antialiased; }
.kpl-root[data-live="false"] * { animation-play-state: paused !important; }
.kpl-rail { display: flex; gap: 14px; padding: 16px 22px 8px; overflow-x: auto; overflow-anchor: none; scrollbar-width: none;
  -webkit-mask: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 36px), transparent); mask: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 36px), transparent); }
.kpl-rail::-webkit-scrollbar { display: none; }
.kpl-item { flex: none; position: relative; }
.kpl-pill { position: relative; z-index: 0; display: grid; justify-items: center; gap: 8px; padding: 0; margin: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer;
  -webkit-tap-highlight-color: transparent; border-radius: 34px; transition: transform 520ms var(--kpl-spring); }
.kpl-pill:focus-visible { outline: none; }
.kpl-pill:focus-visible .kpl-faces { outline: 2px solid #fff; outline-offset: 3px; }
.kpl-faces { display: flex; padding: 6px; border-radius: 40px; background: var(--kpl-pill); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); transition: transform 380ms var(--kpl-spring); }
.kpl-pill[data-ring="true"] .kpl-faces { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--kpl-accent) 80%, #fff); }
.kpl-pill:active .kpl-faces { transform: scale(.94); transition-duration: 90ms; }
.kpl-faces img { display: block; width: 64px; height: 64px; border-radius: 50%; object-fit: cover; background: #2a2a2a; }
.kpl-faces img + img { margin-left: -16px; box-shadow: 0 0 0 3px var(--kpl-pill); }
.kpl-badge { position: absolute; right: -4px; top: -8px; display: grid; place-items: center; transform: scale(0); transition: transform 240ms cubic-bezier(.5,0,.75,0); }
.kpl-badge[data-on="true"] { transform: scale(1); transition: transform 480ms var(--kpl-spring); }
.kpl-num { min-width: 25px; height: 25px; padding: 0 7px; box-sizing: border-box; border-radius: 13px; background: var(--kpl-accent); color: #fff; box-shadow: 0 0 0 3px var(--kpl-ground);
  display: grid; place-items: center; font-size: 12.5px; font-weight: 700; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.kpl-pop { animation: kpl-pop 420ms var(--kpl-spring); }
@keyframes kpl-pop { 0% { transform: scale(1); } 35% { transform: scale(1.42) translateY(-2px); } 100% { transform: scale(1); } }
.kpl-name { max-width: 160px; font-size: 13px; font-weight: 500; letter-spacing: -.01em; color: #8b8b8f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
@media (prefers-reduced-motion: reduce) {
  .kpl-pop { animation: none; }
  .kpl-badge, .kpl-badge[data-on="true"], .kpl-pill, .kpl-faces { transition-duration: 1ms; }
}
`;
