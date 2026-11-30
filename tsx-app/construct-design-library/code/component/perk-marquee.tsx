"use client";
// Construct Design · perk-marquee. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=perk-marquee

/**
 * PERK MARQUEE
 *
 * Bands of perk chips drifting sideways on black, fading out at both edges.
 * Each chip is a round icon well, a title and one grey line. The well of the
 * chip nearest the middle is lit, with a soft halo of its own colour; the
 * others wait dimmed. Point at a band and it slows to read. Grab it and it
 * follows your hand; throw it and it keeps your speed, ticking as each chip
 * crosses the middle, then settles back into its drift.
 *
 *   <PerkMarquee />
 *   <PerkMarquee rows={1} speed={40} perks={[{ title: "Offline maps", sub: "Whole countries, saved", tone: "#38d6ff" }]} />
 *
 * Props
 *   perks    { title, sub, tone, icon? }[]; icon is the inside of a 20×20 svg   six of a photo and video studio
 *   rows     1 or 2 bands (the second runs the other way)                      2
 *   speed    the drift, in points a second                                     24
 *   sound    a tick as a thrown chip crosses the middle                        true
 *
 * It fills the width it is given (up to 620px). Keyboard: Tab to a band, ← →
 * push it. Reduced motion: no drift; it still moves under the hand.
 */

import { useEffect, useRef, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";

type Perk = { title: string; sub: string; tone: string; icon?: ReactNode };
type Props = {
  perks?: Perk[];
  rows?: number;
  speed?: number;
  sound?: boolean;
};

const PERKS: Perk[] = [
  { title: "4K video, no watermark", sub: "Clean files, ready to post", tone: "#ff4d7e", icon: <path d="M5.5 4.5h9a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 13V7a2.5 2.5 0 0 1 2.5-2.5Zm3.2 3.1v4.8l4.1-2.4-4.1-2.4Z" fillRule="evenodd" /> },
  { title: "Front of the queue", sub: "Your renders start at once", tone: "#ffb020", icon: <path d="M11.2 2.4 4.6 11.3h4.2l-.7 6.3 6.6-9h-4.3l.8-6.2Z" /> },
  { title: "Prism 3 engine", sub: "Our sharpest model yet", tone: "#8f7bff", icon: <path d="M10 2.8 17.6 16H2.4L10 2.8Zm0 4L5.9 14h8.2L10 6.8Z" fillRule="evenodd" /> },
  { title: "Unlimited styles", sub: "Train it on your own shots", tone: "#38d6ff", icon: <path d="M10 2.6 17.5 6.8 10 11 2.5 6.8 10 2.6Zm-5.6 7.3L10 13l5.6-3.1 1.9 1.1L10 15.2 2.5 11l1.9-1.1Zm0 3.2L10 16.2l5.6-3.1 1.9 1.1-7.5 4.2-7.5-4.2 1.9-1.1Z" /> },
  { title: "200 GB studio", sub: "Every project, every device", tone: "#ff7a3c", icon: <path d="M6.3 15.8a3.9 3.9 0 0 1-.6-7.8 4.7 4.7 0 0 1 9.1 1.2 3.3 3.3 0 0 1-.5 6.6h-8Z" /> },
  { title: "Batches of 40", sub: "Queue a whole shoot at once", tone: "#5ee68a", icon: <path d="M3.5 3.5h5.6v5.6H3.5V3.5Zm7.4 0h5.6v5.6h-5.6V3.5Zm-7.4 7.4h5.6v5.6H3.5v-5.6Zm7.4 0h5.6v5.6h-5.6v-5.6Z" /> },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* A tick, synthesized. Silent until the first real gesture on this band and
   whenever the page is muted (html[data-cd-mute="1"]). */
function makeTick() {
  let ac: AudioContext | null = null;
  return {
    arm() {
      if (ac || typeof window === "undefined") return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) ac = new AC();
    },
    play() {
      if (!ac || ac.state !== "running" || document.documentElement.dataset.cdMute === "1") return;
      const t0 = ac.currentTime;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.022, t0 + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.02);
      g.connect(ac.destination);
      const osc = ac.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1900, t0);
      osc.connect(g);
      osc.start(t0);
      osc.stop(t0 + 0.03);
    },
    close() {
      void ac?.close();
      ac = null;
    },
  };
}

/* One band: the chips set twice so it can loop. Each frame every chip is told
   how near the middle it is (--pmq-g, 0 to 1) and its icon glows by that much. */
function Band({ perks, dir, speed, sound, label }: { perks: Perk[]; dir: 1 | -1; speed: number; sound: boolean; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const s = useRef({ x: dir < 0 ? -150 : -40, v: 0, drag: false, id: -1, lastX: 0, lastT: 0, vel: 0, scale: 1, hover: false, push: 0, moved: false, cruise: 0, sound });
  const tick = useRef<ReturnType<typeof makeTick> | null>(null);
  useEffect(() => {
    s.current.cruise = dir * speed;
    s.current.sound = sound;
  }, [dir, speed, sound]);
  useEffect(() => {
    const el = box.current, tr = track.current;
    if (!el || !tr) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chips = Array.from(tr.children) as HTMLElement[];
    const st = s.current;
    const ticker = (tick.current = makeTick());
    const glow: number[] = chips.map(() => -1);
    let W = 0, half = 0, centres: number[] = [];
    let raf = 0, prev = 0, visible = false, near = -1;
    const place = () => {
      if (half > 0) st.x = ((st.x % half) - half) % half;
      tr.style.transform = `translate3d(${st.x.toFixed(2)}px,0,0)`;
      let best = -1, bestG = 0;
      for (let i = 0; i < chips.length; i++) {
        const d = Math.abs(centres[i] + st.x - W / 2);
        const q = clamp(1 - d / 150, 0, 1);
        const g = q * q * (3 - 2 * q);
        if (g > bestG) {
          bestG = g;
          best = i;
        }
        if (Math.abs(g - glow[i]) > 0.015) {
          glow[i] = g;
          chips[i].style.setProperty("--pmq-g", g.toFixed(3));
        }
      }
      if (best !== near) {
        if (near !== -1 && st.moved && st.sound && (st.drag || Math.abs(st.v) > 70)) ticker.play();
        near = best;
      }
    };
    const measure = () => {
      W = el.clientWidth;
      half = tr.scrollWidth / 2;
      centres = chips.map((c) => c.offsetLeft + c.offsetWidth / 2);
      if (!raf) place();
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      if (!st.drag) {
        const cruise = reduced ? 0 : st.cruise * (st.hover ? 0.22 : 1);
        st.v += st.push;
        st.push = 0;
        st.v += (cruise - st.v) * Math.min(1, dt * (Math.abs(st.v) > 80 ? 1.5 : 3.2));
        st.x += st.v * dt;
      }
      place();
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) {
        prev = 0;
        raf = requestAnimationFrame(frame);
      } else if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(tr);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      ticker.close();
      tick.current = null;
    };
  }, [perks.length]);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current, el = box.current;
    if (!el) return;
    if (st.sound) tick.current?.arm();
    st.drag = true;
    st.moved = true;
    st.id = e.pointerId;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
    st.vel = 0;
    st.v = 0;
    st.scale = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1; // a scaled parent must not change the feel
    el.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || e.pointerId !== st.id) return;
    const dx = (e.clientX - st.lastX) / st.scale;
    const dt = Math.max(1, e.timeStamp - st.lastT) / 1000;
    st.x += dx;
    st.vel = st.vel * 0.6 + (dx / dt) * 0.4;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || e.pointerId !== st.id) return;
    st.drag = false;
    st.v = e.timeStamp - st.lastT > 90 ? 0 : clamp(st.vel, -2600, 2600);
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    if (s.current.sound) tick.current?.arm();
    s.current.moved = true;
    s.current.push += e.key === "ArrowLeft" ? -520 : 520;
  };
  return (
    <div
      ref={box}
      className="pmq-band"
      role="group"
      aria-label={label}
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") s.current.hover = true;
      }}
      onPointerLeave={() => {
        s.current.hover = false;
      }}
      onKeyDown={key}
    >
      <div ref={track} className="pmq-track">
        {[0, 1].map((copy) =>
          perks.map((p, i) => (
            <div key={`${copy}-${i}`} className="pmq-chip" aria-hidden={copy === 1} style={{ "--pmq-c": p.tone } as CSSProperties}>
              <span className="pmq-well">
                <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden>
                  {p.icon ?? <circle cx="10" cy="10" r="3.4" />}
                </svg>
              </span>
              <span className="pmq-chip-t">
                <b>{p.title}</b>
                <i>{p.sub}</i>
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );
}

export default function PerkMarquee({ perks = PERKS, rows = 2, speed = 24, sound = true }: Props) {
  const two = Math.round(rows) >= 2 && perks.length > 1;
  // the second band starts half-way round the list, so the same chip is never above itself
  const turn = Math.ceil(perks.length / 2);
  const second = [...perks.slice(turn), ...perks.slice(0, turn)];
  return (
    <div className="pmq-root">
      <style>{css}</style>
      <Band perks={perks} dir={-1} speed={speed} sound={sound} label="What you get. Arrow keys push the band." />
      {two ? <Band perks={second} dir={1} speed={speed * 0.72} sound={sound} label="More of what you get. Arrow keys push the band." /> : null}
    </div>
  );
}

const css = `
.pmq-root {
  --pmq-ink2: #8d8d92; --pmq-chip: #19191b;
  position: relative; display: grid; gap: 12px; width: 100%; max-width: 620px;
  color: #f6f6f7; font-family: inherit; line-height: 1.2; text-align: left;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
.pmq-root, .pmq-root * { box-sizing: border-box; }
.pmq-band {
  position: relative; height: 66px; overflow: hidden; touch-action: pan-y; cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 11%, #000 89%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 11%, #000 89%, transparent 100%);
}
.pmq-band:active { cursor: grabbing; }
.pmq-band:focus-visible { outline: 2px solid #fff; outline-offset: -2px; border-radius: 22px; }
.pmq-track { display: flex; width: max-content; height: 100%; will-change: transform; }
.pmq-chip {
  --pmq-g: 0; flex: none; display: flex; align-items: center; gap: 12px; height: 66px; margin-right: 12px; padding: 0 22px 0 13px;
  border-radius: 22px; background: var(--pmq-chip); box-shadow: inset 0 0 0 1px rgba(255,255,255,.045), inset 0 1px 0 rgba(255,255,255,.05);
}
.pmq-well {
  position: relative; isolation: isolate; flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: #17110a;
  background: radial-gradient(circle at 50% 32%, color-mix(in srgb, var(--pmq-c) 62%, #fff) 0, var(--pmq-c) 64%);
  /* every well keeps its colour; the one in the middle is the only one fully lit */
  filter: brightness(calc(.6 + var(--pmq-g) * .4)); transform: scale(calc(.92 + var(--pmq-g) * .08));
}
.pmq-well::before {
  content: ""; position: absolute; inset: -9px; border-radius: 50%; z-index: -1;
  background: radial-gradient(circle, var(--pmq-c) 0, transparent 68%); opacity: calc(var(--pmq-g) * .85); filter: blur(5px);
}
.pmq-well svg { display: block; position: relative; }
.pmq-chip-t { display: grid; gap: 3px; white-space: nowrap; }
.pmq-chip-t b { font-size: 15.5px; font-weight: 600; letter-spacing: -.005em; color: #f4f4f5; }
.pmq-chip-t i { font-size: 12.5px; font-style: normal; color: var(--pmq-ink2); }
`;
