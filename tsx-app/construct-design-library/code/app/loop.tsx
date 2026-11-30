"use client";
// Construct Design · loop. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=loop

/**
 * LOOP · iPhone app screen (Social)
 *
 * A photo journal for six close friends, one print each a day, that you leaf
 * through as a pile of prints instead of scrolling a feed. Today's prints lie
 * in the middle of the screen with white borders, real edges and shadows. The
 * whole screen takes its colour from the print on top, and who took it, where
 * and what they wrote is set large on that colour.
 *
 * Flick the top print: it follows your finger, keeps the speed and direction
 * you gave it, spins off and tucks under the pile while the next one rises and
 * the colour flows over. Double-tap it (or press the heart) and a heart sticker
 * is slapped onto the print and stays on it. The fan button spreads the pile
 * like a hand of cards; tap any print to bring it to the top. The camera button
 * pulls your own empty print up; its shutter takes today's picture.
 *
 * Left alone it leafs itself every few seconds and friends' hearts land on
 * their own (silently). It stops the moment you touch it.
 *
 * One file, React only. System font.
 *
 *   <Loop />
 *   <Loop accent="#1f6bff" group="Flat 4B" />
 *
 * Props
 *   accent  the colour of the heart stickers                      "#ff2d55"
 *   group   the name of the loop                                  "Sunday lot"
 *   photos  the three pictures (2:3 or 3:4, portrait)              /design/apps/loop/…
 *   sound   paper flick, sticker slap, riffle, shutter            true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: focus the pile, ← → leaf, Enter or Space stamps, F fans; in the
 * fan Tab to a print and Enter brings it up. The three buttons do the same.
 * Reduced motion: prints change places without flying; nothing plays itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  group?: string;
  photos?: [string, string, string];
  sound?: boolean;
};

type Print = {
  id: string;
  kind: "photo" | "words" | "yours";
  by: string;
  where: string;
  time: string;
  line: string;
  photo?: number;
  alt?: string;
  field: string; // the screen's colour while this print is on top
  ink: string; // text on that colour
  tilt: number; // how it lies in the pile
  nudge: number;
  hearts: number;
};

const PRINTS: Print[] = [
  { id: "marta", kind: "photo", photo: 0, alt: "Hands peeling a clementine beside a striped bowl of them", by: "Marta", where: "Bologna", time: "16:40", line: "Nonna’s tree finally gave us clementines. Saving each of you a bag.", field: "#f0641a", ink: "#ffffff", tilt: -1.5, nudge: 0, hearts: 4 },
  { id: "jonas", kind: "photo", photo: 2, alt: "The wake of a ferry at pink dusk, a life ring on the rail", by: "Jonas", where: "Cacilhas ferry", time: "18:12", line: "Last boat back. The whole river went pink for about four minutes.", field: "#0f4c68", ink: "#ffffff", tilt: 4.5, nudge: 9, hearts: 5 },
  { id: "teo", kind: "words", by: "Teo", where: "Cais do Sodré", time: "18:31", line: "No photo today. I was on the other side of the river watching that boat leave.", field: "#e5335b", ink: "#ffffff", tilt: -5, nudge: -10, hearts: 2 },
  { id: "ines", kind: "photo", photo: 1, alt: "A terrier asleep on a white bed next to an open book", by: "Inês", where: "Porto", time: "08:05", line: "Otto has decided it is still Sunday. I’m not going to argue with him.", field: "#e3a92b", ink: "#1c1405", tilt: 6.5, nudge: 7, hearts: 6 },
  { id: "you", kind: "yours", by: "You", where: "Lisbon", time: "now", line: "Your print for today is still blank. The loop closes at midnight.", field: "#16171a", ink: "#ffffff", tilt: -7.5, nudge: -6, hearts: 0 },
];
const BY_ID = new Map(PRINTS.map((p) => [p.id, p]));
const N = PRINTS.length;

type Sticker = { k: number; x: number; y: number; r: number; quiet?: boolean };
const START_STICKERS: Record<string, Sticker[]> = {
  marta: [{ k: 1, x: 78, y: 14, r: 14, quiet: true }],
  jonas: [{ k: 2, x: 20, y: 80, r: -16, quiet: true }, { k: 3, x: 80, y: 22, r: 9, quiet: true }],
  ines: [{ k: 4, x: 74, y: 76, r: -8, quiet: true }],
};

export default function Loop({ accent = "#ff2d55", group = "Sunday lot", photos = ["/design/apps/loop/clementine.webp", "/design/apps/loop/dog.webp", "/design/apps/loop/ferry.webp"], sound = true }: Props) {
  const [order, setOrder] = useState<string[]>(() => PRINTS.map((p) => p.id));
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [fly, setFly] = useState<{ id: string; x: number; y: number; r: number } | null>(null);
  const [fan, setFan] = useState(false);
  const [stickers, setStickers] = useState<Record<string, Sticker[]>>(START_STICKERS);
  const [hearts, setHearts] = useState<Record<string, number>>(() => Object.fromEntries(PRINTS.map((p) => [p.id, p.hearts])));
  const [snap, setSnap] = useState<"idle" | "flash" | "done">("idle");
  const [left, setLeft] = useState(14 * 3600 + 18 * 60 + 52); // seconds to midnight at 9:41:08
  const root = useRef<HTMLDivElement>(null);
  const g = useRef<{ sx: number; sy: number; x: number; y: number; vx: number; vy: number; t: number; k: number } | null>(null);
  const lastTap = useRef(0);
  const hot = useRef(0); // when it was last touched (0 = never)
  const seed = useRef(7);
  const keyN = useRef(10);
  const beat = useRef(0);
  const timers = useRef<number[]>([]);
  const play = useSound(sound);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }, []);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const rnd = () => (seed.current = (seed.current * 48271) % 2147483647) / 2147483647;
  const touch = () => (hot.current = Date.now());

  const top = order[0];
  // The screen shows who is coming up as soon as the top print leaves.
  const shown = BY_ID.get(fly && order[1] ? order[1] : top) ?? PRINTS[0];
  const posted = PRINTS.filter((p) => p.kind !== "yours").length + (snap === "done" ? 1 : 0);

  const stamp = useCallback(
    (id: string, x: number, y: number, gesture: boolean) => {
      const p = BY_ID.get(id);
      if (!p || p.kind === "yours") return;
      const k = ++keyN.current;
      const r = (((k * 37) % 40) - 20) * 1;
      setStickers((s) => ({ ...s, [id]: [...(s[id] ?? []).slice(-5), { k, x, y, r }] }));
      setHearts((h) => ({ ...h, [id]: (h[id] ?? 0) + 1 }));
      play([{ f: 190, to: 90, d: 0.06, g: 0.06 }, { f: 2300, d: 0.02, g: 0.03, noise: true }], gesture);
    },
    [play]
  );

  // Send the top print off in a direction, at a speed, and tuck it under the pile.
  const leaf = useCallback(
    (ux: number, uy: number, speed: number, from: { x: number; y: number }, gesture: boolean) => {
      const id = order[0];
      if (fly || fan) return;
      const len = Math.hypot(ux, uy) || 1;
      const dx = ux / len, dy = uy / len;
      const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      play({ f: 700 + Math.min(1700, speed * 900), d: 0.06, g: 0.035 + Math.min(0.02, speed * 0.01), noise: true }, gesture);
      if (reduce) {
        setDrag(null);
        setOrder((o) => [...o.slice(1), o[0]]);
        return;
      }
      setFly({ id, x: from.x + dx * 470, y: from.y + dy * 470 - 30, r: dx * 24 + (dx >= 0 ? 10 : -10) + speed * dx * 8 });
      setDrag(null);
      later(() => {
        setOrder((o) => (o[0] === id ? [...o.slice(1), o[0]] : o));
        setFly(null);
      }, 260);
    },
    [order, fly, fan, later, play]
  );

  const bringUp = (id: string) => {
    setOrder((o) => [id, ...o.filter((x) => x !== id)]);
    setFan(false);
    play([{ f: 520, to: 760, d: 0.05, g: 0.04 }, { f: 1400, d: 0.03, g: 0.025, noise: true }]);
  };
  const toggleFan = () => {
    touch();
    if (fly) return;
    setFan((v) => !v);
    // a riffle: five quick paper ticks
    play([0, 1, 2, 3, 4].map((i) => ({ f: 1500 + i * 260, d: 0.018, g: 0.03, noise: true, at: i * 0.034 })));
  };
  const shutter = () => {
    touch();
    if (snap !== "idle") return;
    setSnap("flash");
    play([{ f: 3200, d: 0.02, g: 0.05, noise: true }, { f: 1500, d: 0.03, g: 0.04, noise: true, at: 0.07 }]);
    later(() => setSnap("done"), 420);
    later(() => setSnap("idle"), 3600); // the demo resets itself so the next visitor can try
  };

  /* ---- the finger on the top print ---- */
  const down = (e: RPointerEvent<HTMLDivElement>, id: string) => {
    touch();
    if (fan || fly || id !== order[0] || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const k = (root.current?.getBoundingClientRect().width ?? 393) / 393 || 1;
    g.current = { sx: e.clientX, sy: e.clientY, x: 0, y: 0, vx: 0, vy: 0, t: e.timeStamp, k };
    setDrag({ x: 0, y: 0 });
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = g.current;
    if (!s) return;
    const x = (e.clientX - s.sx) / s.k, y = (e.clientY - s.sy) / s.k;
    const dt = Math.max(1, e.timeStamp - s.t);
    s.vx = s.vx * 0.5 + ((x - s.x) / dt) * 0.5;
    s.vy = s.vy * 0.5 + ((y - s.y) / dt) * 0.5;
    s.x = x; s.y = y; s.t = e.timeStamp;
    setDrag({ x, y });
  };
  const up = (e: RPointerEvent<HTMLDivElement>, id: string) => {
    const s = g.current;
    g.current = null;
    if (!s) return;
    const dist = Math.hypot(s.x, s.y);
    const still = e.timeStamp - s.t > 90; // the finger stopped before letting go
    const speed = still ? 0 : Math.hypot(s.vx, s.vy);
    if (dist < 6) {
      setDrag(null);
      if (e.timeStamp - lastTap.current < 340) {
        const b = e.currentTarget.getBoundingClientRect();
        stamp(id, Math.max(12, Math.min(88, ((e.clientX - b.left) / b.width) * 100)), Math.max(10, Math.min(90, ((e.clientY - b.top) / b.height) * 100)), true);
        lastTap.current = 0;
      } else lastTap.current = e.timeStamp;
      return;
    }
    if (speed > 0.45 || dist > 120) leaf(speed > 0.45 ? s.vx : s.x, speed > 0.45 ? s.vy : s.y, Math.max(speed, 0.5), { x: s.x, y: s.y }, true);
    else {
      setDrag(null);
      play({ f: 300, to: 220, d: 0.04, g: 0.03 });
    }
  };
  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    touch();
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      leaf(e.key === "ArrowRight" ? 1 : -1, -0.25, 1, { x: 0, y: 0 }, true);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      stamp(order[0], 30 + rnd() * 40, 25 + rnd() * 45, true);
    } else if (e.key === "f" || e.key === "F") toggleFan();
  };

  /* ---- left alone, it leafs itself and friends' hearts land ---- */
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setLeft((v) => (v > 0 ? v - 1 : 0));
      if (hot.current && Date.now() - hot.current < 6000) return;
      if (fan) return;
      const n = ++beat.current;
      if (n % 5 === 2) stamp(order[0], 22 + rnd() * 56, 18 + rnd() * 60, false);
      if (n % 5 === 0) leaf(n % 10 === 0 ? -1 : 1, -0.32, 0.9, { x: 0, y: 0 }, false);
    }, 1000);
    return () => window.clearInterval(id);
  }, [fan, leaf, order, stamp]);

  const hh = Math.floor(left / 3600), mm = Math.floor((left % 3600) / 60);
  const pull = drag ? Math.min(1, Math.hypot(drag.x, drag.y) / 150) : fly ? 1 : 0;

  return (
    <div ref={root} className="lp-root" data-fan={fan} style={{ "--lp-field": shown.field, "--lp-ink": shown.ink, "--lp-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="lp-head">
        <div>
          <p className="lp-group">{group}</p>
          <p className="lp-date">Monday 17 November</p>
        </div>
        <p className="lp-count" aria-label={`${posted} of 6 posted today`}>
          <span className="lp-pips" aria-hidden>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} data-on={i < posted} />
            ))}
          </span>
          <Roll value={posted} /> of 6
        </p>
      </header>

      <div className="lp-pile" tabIndex={0} role="group" aria-label={`Today's prints. On top: ${shown.by}, ${shown.where}. Arrow keys leaf, Enter stamps, F fans.`} onKeyDown={keys}>
        <i className="lp-ground-shadow" aria-hidden />
        {PRINTS.map((p) => {
          const d = order.indexOf(p.id);
          const dragging = drag !== null && d === 0;
          const flying = fly?.id === p.id;
          let x = d === 0 ? 0 : p.nudge, y = d === 0 ? 0 : d * 7 - 2, r = d === 0 ? p.tilt * 0.25 : p.tilt, s = 1 - d * 0.035;
          if (d === 1 && pull) {
            x *= 1 - pull; y *= 1 - pull; r = r * (1 - pull) + p.tilt * 0.25 * pull; s += 0.035 * pull;
          }
          if (dragging && drag) {
            x = drag.x; y = drag.y; r = p.tilt * 0.25 + drag.x * 0.055; s = 1.035;
          }
          if (flying && fly) {
            x = fly.x; y = fly.y; r = fly.r; s = 1;
          }
          if (fan) {
            const a = (d - (N - 1) / 2) * 11.5;
            x = Math.sin((a * Math.PI) / 180) * 370; y = (1 - Math.cos((a * Math.PI) / 180)) * 370 - 6; r = a; s = 0.62;
          }
          const style = {
            transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`,
            zIndex: flying ? N + 2 : fan ? d + 1 : N - d,
            "--lp-delay": fan ? `${d * 38}ms` : "0ms",
            "--lp-dim": fan || d === 0 || flying ? 0 : Math.min(0.26, d * 0.09) * (d === 1 ? 1 - pull : 1),
            "--lp-sheen": `${(60 - (dragging && drag ? drag.x * 0.35 : 0)).toFixed(0)}%`,
          } as CSSProperties;
          const mine = stickers[p.id] ?? [];
          return (
            <div
              key={p.id}
              className="lp-print"
              data-kind={p.kind}
              data-top={d === 0 && !fan}
              data-held={dragging}
              data-fly={flying}
              style={style}
              onPointerDown={(e) => down(e, p.id)}
              onPointerMove={move}
              onPointerUp={(e) => up(e, p.id)}
              onPointerCancel={() => { g.current = null; setDrag(null); }}
            >
              {p.kind === "photo" ? (
                <img src={photos[p.photo ?? 0]} alt={p.alt} draggable={false} />
              ) : p.kind === "words" ? (
                <div className="lp-words">
                  <p>Missed the 18:10.</p>
                  <p>Again.</p>
                  <span>{p.by} · {p.time}</span>
                </div>
              ) : (
                <div className="lp-yours" data-snap={snap}>
                  <i className="lp-corner" /><i className="lp-corner" /><i className="lp-corner" /><i className="lp-corner" />
                  <p className="lp-y-k">{snap === "done" ? "Developing" : "Your Monday"}</p>
                  <p className="lp-y-big">
                    {snap === "done" ? "In the loop" : (<><Roll value={hh} />h <Roll value={mm} pad={2} />m</>)}
                  </p>
                  <p className="lp-y-sub">{snap === "done" ? "Posted at 9:41 · 5 of 6" : "left to add today’s print"}</p>
                  <button type="button" className="lp-shutter" aria-label="Take today's picture" tabIndex={d === 0 && !fan ? 0 : -1} onClick={shutter}>
                    <i />
                  </button>
                  <i className="lp-flash" />
                </div>
              )}
              <i className="lp-sheen" aria-hidden />
              {mine.map((h) => (
                <svg key={h.k} className="lp-heart" data-quiet={h.quiet ? "true" : undefined} viewBox="0 0 40 40" style={{ left: `${h.x}%`, top: `${h.y}%`, "--lp-r": `${h.r}deg` } as CSSProperties} aria-hidden>
                  <path d="M20 34.5c-1 0-13.5-7.6-13.5-17.3C6.5 12 10.3 8.5 14.5 8.5c2.3 0 4.3 1.1 5.5 2.9 1.2-1.8 3.2-2.9 5.5-2.9 4.2 0 8 3.5 8 8.7 0 9.7-12.5 17.3-13.5 17.3Z" />
                </svg>
              ))}
              {fan ? (
                <button type="button" className="lp-pick" aria-label={`Bring ${p.by}'s print to the top`} onClick={() => { touch(); bringUp(p.id); }}>
                  <span>{p.by}</span>
                </button>
              ) : null}
            </div>
          );
        })}
      </div>

      <section className="lp-words-on-field" key={fan ? "fan" : shown.id} aria-live="polite">
        {fan ? (
          <>
            <h2 className="lp-name">Today</h2>
            <p className="lp-line">Four prints in, two to come: Bea is still out, and yours is blank. Tap one to bring it up.</p>
          </>
        ) : (
          <>
            <div className="lp-name-row">
              <h2 className="lp-name">{shown.by}</h2>
              <p className="lp-meta">
                {shown.where}
                <span>{shown.time}</span>
              </p>
            </div>
            <p className="lp-line">{shown.line}</p>
          </>
        )}
      </section>

      <nav className="lp-bar" aria-label="Pile controls">
        <button type="button" className="lp-round" aria-pressed={fan} aria-label={fan ? "Gather the prints" : "Fan the prints out"} onClick={toggleFan}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <rect x="8.2" y="5.5" width="9" height="12.5" rx="1.8" transform="rotate(-16 8 19)" />
            <rect x="8.2" y="5.5" width="9" height="12.5" rx="1.8" />
            <rect x="8.2" y="5.5" width="9" height="12.5" rx="1.8" transform="rotate(16 17 19)" />
          </svg>
        </button>
        <button
          type="button"
          className="lp-love"
          aria-label={`Stamp a heart on ${shown.by}'s print, ${hearts[shown.id] ?? 0} so far`}
          disabled={shown.kind === "yours" || fan}
          onClick={() => { touch(); stamp(order[0], 24 + rnd() * 52, 20 + rnd() * 56, true); }}
        >
          <svg viewBox="0 0 40 40" aria-hidden>
            <path d="M20 34.5c-1 0-13.5-7.6-13.5-17.3C6.5 12 10.3 8.5 14.5 8.5c2.3 0 4.3 1.1 5.5 2.9 1.2-1.8 3.2-2.9 5.5-2.9 4.2 0 8 3.5 8 8.7 0 9.7-12.5 17.3-13.5 17.3Z" />
          </svg>
          <Roll value={hearts[shown.id] ?? 0} />
        </button>
        <button type="button" className="lp-round" aria-label="Bring your own print to the top" onClick={() => { touch(); if (!fly) bringUp("you"); }}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4 9.2c0-1.2 1-2.2 2.2-2.2h1.6l1.3-2h5.8l1.3 2h1.6c1.2 0 2.2 1 2.2 2.2v7.6c0 1.2-1 2.2-2.2 2.2H6.2C5 19 4 18 4 16.8Z" />
            <circle cx="12" cy="12.8" r="3.3" />
          </svg>
        </button>
      </nav>

      <div className="lp-home" aria-hidden />
    </div>
  );
}

// A number whose digits roll like a counter.
function Roll({ value, pad = 1 }: { value: number; pad?: number }) {
  const s = String(Math.max(0, Math.round(value))).padStart(pad, "0");
  return (
    <span className="lp-roll" role="img" aria-label={s}>
      {s.split("").map((ch, i) => (
        <span key={s.length - i} className="lp-roll-d" aria-hidden>
          <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
            {"0123456789".split("").map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current || ctx.current.state === "closed") {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") {
        if (!gesture) return;
        void ac.resume();
      }
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const gn = ac.createGain();
        gn.gain.setValueAtTime(0.0001, t0);
        gn.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        gn.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.1;
          src.connect(bp).connect(gn);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(gn);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="lp-status" aria-hidden>
      <span className="lp-clock">9:41</span>
      <span className="lp-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="17" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.lp-root {
  --lp-spring: cubic-bezier(.3,1.36,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background-color: var(--lp-field); color: var(--lp-ink);
  background-image: radial-gradient(130% 70% at 18% 0%, rgba(255,255,255,.2), rgba(255,255,255,0) 62%), radial-gradient(120% 60% at 80% 108%, rgba(0,0,0,.26), rgba(0,0,0,0) 60%);
  transition: background-color .55s cubic-bezier(.3,.7,.3,1), color .4s ease;
  font-family: -apple-system, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
:where(.lp-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lp-root button:focus-visible { outline: 2px solid var(--lp-ink); outline-offset: 4px; }
.lp-pile:focus-visible { outline: 2px dashed color-mix(in srgb, var(--lp-ink) 70%, transparent); outline-offset: 12px; border-radius: 10px; }
.lp-root p, .lp-root h2 { margin: 0; }

.lp-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.lp-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.lp-sys { display: flex; gap: 6px; align-items: center; }
.lp-sys svg { fill: currentColor; display: block; }

.lp-head { position: absolute; top: 64px; left: 24px; right: 24px; display: flex; justify-content: space-between; align-items: flex-start; z-index: 2; }
.lp-group { font-size: 17px; font-weight: 650; letter-spacing: -.02em; }
.lp-date { font-size: 13px; font-weight: 500; opacity: .72; margin-top: 1px !important; }
.lp-count { font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; display: flex; align-items: center; gap: 4px; padding-top: 3px; }
.lp-pips { display: inline-flex; gap: 3px; margin-right: 6px; }
.lp-pips i { width: 5px; height: 12px; border-radius: 2px; background: currentColor; opacity: .28; transition: opacity .4s, transform .5s var(--lp-spring); }
.lp-pips i[data-on="true"] { opacity: 1; }

.lp-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.lp-roll-d { display: inline-block; height: 1.15em; line-height: 1.15; overflow: hidden; vertical-align: bottom; }
.lp-roll-d > span { display: flex; flex-direction: column; transition: transform .6s var(--lp-spring); }
.lp-roll-d i { display: block; height: 1.15em; font-style: normal; }

/* ---- the pile ---- */
.lp-pile { position: absolute; left: 45px; top: 118px; width: 303px; height: 396px; z-index: 3; border-radius: 8px; }
.lp-ground-shadow { position: absolute; left: -6px; right: -6px; bottom: -34px; height: 60px; border-radius: 50%; background: rgba(0,0,0,.34); filter: blur(22px); transition: opacity .5s; }
.lp-root[data-fan="true"] .lp-ground-shadow { opacity: 0; }
.lp-print {
  position: absolute; inset: 0; border-radius: 7px; background: #fdfdfb; padding: 10px;
  box-shadow: 0 1px 0 #e9e9e6, 0 2px 0 #d2d2ce, 0 3px 2px rgba(0,0,0,.22), 0 20px 28px -16px rgba(0,0,0,.5);
  transition: transform .62s var(--lp-spring) var(--lp-delay, 0ms), box-shadow .3s ease;
  touch-action: none; cursor: default; will-change: transform; backface-visibility: hidden;
}
.lp-print[data-top="true"] { cursor: grab; }
.lp-print[data-fly="true"] { transition: transform .3s cubic-bezier(.2,.7,.35,1); }
.lp-print[data-held="true"] { transition: box-shadow .3s ease; cursor: grabbing; box-shadow: 0 1px 0 #e9e9e6, 0 2px 0 #d2d2ce, 0 3px 2px rgba(0,0,0,.2), 0 44px 50px -22px rgba(0,0,0,.55); }
.lp-print::after { content: ""; position: absolute; inset: 0; border-radius: 7px; background: #0a0a0a; opacity: var(--lp-dim, 0); transition: opacity .5s ease; pointer-events: none; }
.lp-print img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 2px; pointer-events: none; -webkit-user-drag: none; background: #d8d8d4; }
.lp-sheen { position: absolute; inset: 10px; border-radius: 2px; pointer-events: none; mix-blend-mode: screen;
  background: linear-gradient(112deg, rgba(255,255,255,0) 34%, rgba(255,255,255,.2) 47%, rgba(255,255,255,0) 60%) var(--lp-sheen, 60%) 0 / 260% 100% no-repeat; }

.lp-words { height: 100%; border-radius: 2px; background: #121214; color: #fff; padding: 22px 20px 18px; display: flex; flex-direction: column; }
.lp-words p { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 50px; line-height: .96; font-weight: 700; letter-spacing: -.05em; }
.lp-words p + p { color: var(--lp-accent); margin-top: 6px !important; }
.lp-words span { margin-top: auto; font-size: 13px; font-weight: 500; opacity: .6; }

.lp-yours { position: relative; height: 100%; border-radius: 2px; background: #1d1e22; color: #fff; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  background-image: radial-gradient(80% 60% at 50% 40%, rgba(255,255,255,.09), rgba(255,255,255,0) 70%); }
.lp-corner { position: absolute; width: 18px; height: 18px; border: 2px solid rgba(255,255,255,.7); }
.lp-corner:nth-child(1) { left: 14px; top: 14px; border-right: 0; border-bottom: 0; border-radius: 4px 0 0 0; }
.lp-corner:nth-child(2) { right: 14px; top: 14px; border-left: 0; border-bottom: 0; border-radius: 0 4px 0 0; }
.lp-corner:nth-child(3) { left: 14px; bottom: 14px; border-right: 0; border-top: 0; border-radius: 0 0 0 4px; }
.lp-corner:nth-child(4) { right: 14px; bottom: 14px; border-left: 0; border-top: 0; border-radius: 0 0 4px 0; }
.lp-y-k { font-size: 13px; font-weight: 600; opacity: .6; margin-top: -34px !important; }
.lp-y-big { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 46px; font-weight: 700; letter-spacing: -.04em; line-height: 1.1; margin-top: 4px !important; font-variant-numeric: tabular-nums; }
.lp-yours[data-snap="done"] .lp-y-big { font-size: 38px; }
.lp-y-sub { font-size: 14px; font-weight: 500; opacity: .7; margin-top: 2px !important; }
.lp-shutter { position: absolute; left: 50%; bottom: 30px; width: 64px; height: 64px; margin-left: -32px; border-radius: 50%; box-shadow: inset 0 0 0 3px #fff; display: grid; place-items: center; transition: transform .3s var(--lp-spring); }
.lp-shutter i { width: 50px; height: 50px; border-radius: 50%; background: #fff; transition: transform .25s var(--lp-spring), background .3s; }
.lp-shutter:active i { transform: scale(.86); }
.lp-yours[data-snap="done"] .lp-shutter i { background: var(--lp-accent); transform: scale(.5); border-radius: 30%; }
.lp-flash { position: absolute; inset: 0; background: #fff; opacity: 0; pointer-events: none; }
.lp-yours[data-snap="flash"] .lp-flash { animation: lp-flash .42s ease-out; }
@keyframes lp-flash { 0% { opacity: 1; } 100% { opacity: 0; } }

.lp-heart { position: absolute; width: 58px; height: 58px; margin: -29px 0 0 -29px; overflow: visible; pointer-events: none; transform: rotate(var(--lp-r)); animation: lp-slap .42s var(--lp-spring) both; filter: drop-shadow(0 3px 3px rgba(0,0,0,.28)); }
.lp-heart[data-quiet="true"] { animation: none; }
.lp-heart path { fill: var(--lp-accent); stroke: #fff; stroke-width: 3.2; stroke-linejoin: round; paint-order: stroke; }
@keyframes lp-slap { 0% { transform: rotate(calc(var(--lp-r) - 18deg)) scale(2.5); opacity: 0; } 55% { transform: rotate(var(--lp-r)) scale(.84); opacity: 1; } 100% { transform: rotate(var(--lp-r)) scale(1); } }

.lp-pick { position: absolute; inset: 0; border-radius: 7px; display: flex; align-items: flex-end; justify-content: flex-start; padding: 0 0 20px 22px; }
.lp-pick span { font-size: 18px; font-weight: 650; color: #fff; padding: 5px 12px; border-radius: 16px; background: rgba(12,12,14,.62); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }

/* ---- who, where, what, set on the colour ---- */
.lp-words-on-field { position: absolute; left: 24px; right: 24px; top: 562px; z-index: 2; animation: lp-rise .62s var(--lp-spring) both; }
.lp-name-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.lp-name { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 52px; line-height: 1; font-weight: 700; letter-spacing: -.045em; }
.lp-meta { font-size: 14px; font-weight: 600; text-align: right; line-height: 1.25; white-space: nowrap; }
.lp-meta span { display: block; font-weight: 500; opacity: .7; font-variant-numeric: tabular-nums; }
.lp-line { margin-top: 12px !important; font-size: 18px; line-height: 1.34; font-weight: 500; letter-spacing: -.012em; opacity: .94; text-wrap: pretty; max-width: 330px; }
@keyframes lp-rise { from { opacity: 0; transform: translateY(22px); } }

/* ---- the floating controls (Liquid Glass) ---- */
.lp-bar { position: absolute; left: 0; right: 0; bottom: 44px; z-index: 4; display: flex; align-items: center; justify-content: center; gap: 14px; }
.lp-round, .lp-love {
  background: rgba(255,255,255,.16); -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.42), inset 0 0 0 .5px rgba(255,255,255,.26), inset 0 -8px 14px -8px rgba(255,255,255,.2), 0 10px 22px -10px rgba(0,0,0,.4);
  transition: transform .3s var(--lp-spring), background .25s ease, opacity .3s ease;
}
.lp-round { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; }
.lp-round svg { width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }
.lp-round:active, .lp-love:active { transform: scale(.92); }
.lp-round[aria-pressed="true"] { background: var(--lp-ink); color: var(--lp-field); }
.lp-love { height: 54px; min-width: 116px; padding: 0 22px 0 18px; border-radius: 27px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-size: 19px; font-weight: 650; letter-spacing: -.01em; background: #fff; color: #121214; }
.lp-love svg { width: 27px; height: 27px; }
.lp-love svg path { fill: var(--lp-accent); }
.lp-love:disabled { opacity: .38; cursor: default; }

.lp-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: currentColor; z-index: 9; transition: background .5s; }

@media (prefers-reduced-motion: reduce) {
  .lp-print, .lp-roll-d > span, .lp-root, .lp-round, .lp-love { transition: none !important; }
  .lp-heart, .lp-words-on-field, .lp-flash { animation: none !important; }
}
`;
