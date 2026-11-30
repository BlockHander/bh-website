"use client";
// Construct Design · stay. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stay

/**
 * STAY · iPhone app screen (Travel)
 *
 * A small hotel on Hydra, booked from one screen. The room's photos fill the
 * phone and you swipe through them (they also advance on their own, with a
 * progress bar per photo, like stories). A sheet sits low over the pictures:
 * the hotel, your dates and the total. Tap the dates and the same sheet grows
 * to a calendar where every night shows its own price; pick a check-in and a
 * check-out, the range fills, and the total rolls to the new amount.
 *
 * One file, React only. Onest from Google Fonts.
 *
 *   <Stay />
 *   <Stay accent="#0f6b4f" currency="$" />
 *
 * Props
 *   photos    three pictures of the room                     ["/design/apps/stay/room.webp", …terrace, …bath]
 *   accent    the selected range and the Reserve button      "#123fa8"
 *   currency  the currency sign                              "€"
 *   sound     ticks on dates, a chime when the range closes, a pop on save   true
 *
 * Root is the 393×852 screen. Keyboard: ←/→ on the gallery; every date is a
 * button (sold-out nights are disabled); Esc closes the calendar.
 * Reduced motion: photos don't advance on their own; the sheet doesn't spring.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  photos?: string[];
  accent?: string;
  currency?: string;
  sound?: boolean;
};

const LABELS = ["Sea room", "Terrace pool", "Bathroom"];
const ALTS = [
  "Whitewashed room with a linen bed, a deep blue throw and open blue shutters over the sea",
  "Stone terrace with a small plunge pool and two loungers over the sea at sunset",
  "Carved stone basin, round mirror and a small window with a blue shutter",
];
// Day index 0 = Sun 1 Nov 2026. Today is Tue 17 Nov (index 16).
const TODAY = 16;
const MONTHS = [
  { name: "November 2026", first: 0, days: 30, lead: 6 },
  { name: "December 2026", first: 30, days: 31, lead: 1 },
  { name: "January 2027", first: 61, days: 31, lead: 4 },
];
const SOLD = new Set([48, 49, 53]); // 19, 20, 24 Dec
const CLEANING = 35;

function price(i: number) {
  const dow = (i + 0) % 7; // 0 Sun … 6 Sat
  let p = 168 + ((i * 37) % 23) * 2;
  if (dow === 5 || dow === 6) p += 46;
  if (i >= 53 && i <= 61) p += 72; // the holidays
  if (i >= 62) p -= 18;
  return p;
}
function dayName(i: number) {
  const D = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const m = i < 30 ? 0 : i < 61 ? 1 : 2;
  const M = ["Nov", "Dec", "Jan"];
  return `${D[i % 7]} ${i - MONTHS[m].first + 1} ${M[m]}`;
}

export default function Stay({
  photos = ["/design/apps/stay/room.webp", "/design/apps/stay/terrace.webp", "/design/apps/stay/bath.webp"],
  accent = "#123fa8",
  currency = "€",
  sound = true,
}: Props) {
  const [slide, setSlide] = useState(0);
  const [drag, setDrag] = useState<{ x0: number; dx: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(1);
  const [range, setRange] = useState<{ a: number; b: number | null }>({ a: 33, b: 36 });
  const [saved, setSaved] = useState(false);
  const [cycle, setCycle] = useState(0);
  const play = useSound(sound);

  // Photos advance on their own unless you're holding one or the calendar is open.
  useEffect(() => {
    if (drag || open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setSlide((s) => (s + 1) % photos.length), 5000);
    return () => window.clearTimeout(id);
  }, [slide, drag, open, photos.length, cycle]);

  const go = useCallback(
    (n: number) => {
      const c = (n + photos.length) % photos.length;
      setSlide(c);
      setCycle((v) => v + 1);
      play({ f: 900 + c * 140, d: 0.02, g: 0.025, type: "triangle" });
    },
    [photos.length, play]
  );

  const nights = range.b === null ? 0 : range.b - range.a;
  let sum = 0;
  if (range.b !== null) for (let i = range.a; i < range.b; i++) sum += price(i);
  const total = nights ? sum + CLEANING : 0;
  const shown = useRolling(total);

  const pick = (i: number) => {
    if (range.b !== null || i <= range.a) {
      setRange({ a: i, b: null });
      play({ f: 1100, d: 0.025, g: 0.03, type: "triangle" });
      return;
    }
    for (let k = range.a; k < i; k++)
      if (SOLD.has(k)) {
        setRange({ a: i, b: null });
        play({ f: 1100, d: 0.025, g: 0.03, type: "triangle" });
        return;
      }
    setRange({ a: range.a, b: i });
    play([{ f: 1100, d: 0.03, g: 0.03, type: "triangle" }, { f: 1650, d: 0.045, g: 0.03, at: 0.06 }]);
  };

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const M = MONTHS[month];
  const dx = drag ? drag.dx : 0;
  const dates = range.b === null ? `${dayName(range.a)} – pick check-out` : `${dayName(range.a).replace(/ \w+$/, "")} – ${dayName(range.b)}`;

  return (
    <div className="st-root" style={{ "--st-accent": accent } as CSSProperties} data-open={open}>
      <style>{css}</style>

      <div
        className="st-gallery"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${LABELS[slide]}, photo ${slide + 1} of ${photos.length}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(slide + 1);
          if (e.key === "ArrowLeft") go(slide - 1);
        }}
        onPointerDown={(e) => {
          if (open) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag({ x0: e.clientX, dx: 0 });
        }}
        onPointerMove={(e) => {
          if (!drag) return;
          const b = e.currentTarget.getBoundingClientRect();
          const k = 393 / b.width;
          let d = (e.clientX - drag.x0) * k;
          if ((slide === 0 && d > 0) || (slide === photos.length - 1 && d < 0)) d *= 0.35; // rubber band at the ends
          setDrag({ ...drag, dx: d });
        }}
        onPointerUp={() => {
          if (!drag) return;
          if (drag.dx < -60 && slide < photos.length - 1) go(slide + 1);
          else if (drag.dx > 60 && slide > 0) go(slide - 1);
          setDrag(null);
        }}
        onPointerCancel={() => setDrag(null)}
      >
        <div className="st-track" data-drag={drag !== null} style={{ transform: `translateX(${-slide * 393 + dx}px)` }}>
          {photos.map((p, i) => (
            <div key={p} className="st-slide" data-on={i === slide}>
              <img src={p} alt={ALTS[i] ?? ""} draggable={false} />
            </div>
          ))}
        </div>
        <div className="st-shade" aria-hidden />
        <div className="st-bars" aria-hidden>
          {photos.map((p, i) => (
            <span key={p + cycle} data-s={i < slide ? "past" : i === slide ? (drag || open ? "hold" : "now") : "next"}>
              <i />
            </span>
          ))}
        </div>
        <p className="st-plabel" key={slide} aria-hidden>
          {LABELS[slide]}
          <span>
            {slide + 1}/{photos.length}
          </span>
        </p>
      </div>

      <StatusBar />
      <header className="st-top">
        <button type="button" className="st-glass st-round" aria-label="Back">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M14.5 5.5 8 12l6.5 6.5" />
          </svg>
        </button>
        <div className="st-top-r">
          <button type="button" className="st-glass st-round" aria-label="Share">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 14.5V3.8M8 7.5l4-4 4 4M6.5 11H5.8a1.3 1.3 0 0 0-1.3 1.3v6.9c0 .7.6 1.3 1.3 1.3h12.4c.7 0 1.3-.6 1.3-1.3v-6.9c0-.7-.6-1.3-1.3-1.3h-.7" />
            </svg>
          </button>
          <button
            type="button"
            className="st-glass st-round st-heart"
            aria-pressed={saved}
            aria-label="Save to trips"
            onClick={() => {
              setSaved((v) => !v);
              play(saved ? { f: 500, d: 0.03, g: 0.03 } : [{ f: 990, d: 0.03, g: 0.035 }, { f: 1480, d: 0.04, g: 0.03, at: 0.04 }]);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z" />
            </svg>
          </button>
        </div>
      </header>

      <div className="st-scrim" onClick={() => setOpen(false)} aria-hidden />
      <section className="st-sheet" aria-label="Booking">
        <div className="st-grab" />

        <div className="st-small" aria-hidden={open}>
          <div className="st-hotel">
            <div>
              <h1>Kallisti House</h1>
              <p className="st-where">Hydra, Greece · 4 min from the port</p>
            </div>
            <p className="st-rate">
              <svg viewBox="0 0 20 20" aria-hidden>
                <path d="m10 2.6 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.9l5-.7Z" />
              </svg>
              4.92
              <span>318 stays</span>
            </p>
          </div>
          <ul className="st-facts" aria-label="Room">
            <li>28 m²</li>
            <li>Sea view</li>
            <li>Queen bed</li>
            <li>Roof breakfast</li>
          </ul>
          <button type="button" className="st-dates" onClick={() => { setOpen(true); play({ f: 420, to: 640, d: 0.05, g: 0.035 }); }} tabIndex={open ? -1 : 0}>
            <span className="st-cal">
              <svg viewBox="0 0 24 24" aria-hidden>
                <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
                <path d="M8 3.5v4M16 3.5v4M4 10h16" />
              </svg>
            </span>
            <span className="st-dates-t">
              <b>{dates}</b>
              <small>{nights ? `${nights} night${nights > 1 ? "s" : ""}` : "Choose check-out"} · Sea room · 2 guests</small>
            </span>
            <svg className="st-chev" viewBox="0 0 24 24" aria-hidden>
              <path d="m9.5 6 6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="st-big" aria-hidden={!open}>
          <div className="st-big-head">
            <p className="st-big-title">When are you staying?</p>
            <button type="button" className="st-x" aria-label="Close calendar" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          </div>
          <div className="st-month">
            <button type="button" aria-label="Previous month" disabled={month === 0} tabIndex={open ? 0 : -1} onClick={() => { setMonth((m) => m - 1); play({ f: 700, d: 0.02, g: 0.025, type: "triangle" }); }}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M14.5 6 8.5 12l6 6" />
              </svg>
            </button>
            <p key={month}>{M.name}</p>
            <button type="button" aria-label="Next month" disabled={month === MONTHS.length - 1} tabIndex={open ? 0 : -1} onClick={() => { setMonth((m) => m + 1); play({ f: 800, d: 0.02, g: 0.025, type: "triangle" }); }}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="m9.5 6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <div className="st-week" aria-hidden>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="st-grid" key={month}>
            {Array.from({ length: M.lead }, (_, i) => (
              <span key={`l${i}`} />
            ))}
            {Array.from({ length: M.days }, (_, k) => {
              const i = M.first + k;
              const past = i < TODAY;
              const sold = SOLD.has(i);
              const isA = i === range.a;
              const isB = i === range.b;
              const inside = range.b !== null && i > range.a && i < range.b;
              const p = price(i);
              const cheap = p < 180;
              return (
                <button
                  key={i}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  className="st-day"
                  disabled={past || sold}
                  data-a={isA}
                  data-b={isB}
                  data-in={inside}
                  data-sold={sold}
                  data-edge={range.b !== null && (isA || isB) ? (isA ? "start" : "end") : undefined}
                  aria-pressed={isA || isB}
                  aria-label={`${dayName(i)}${sold ? ", sold out" : past ? "" : `, ${currency}${p}`}`}
                  onClick={() => pick(i)}
                >
                  <span className="st-dn">{k + 1}</span>
                  <span className="st-dp" data-cheap={cheap}>{past ? "" : sold ? "full" : `${p}`}</span>
                </button>
              );
            })}
          </div>
          <p className="st-legend">
            <i /> Lower than usual · prices per night in {currency}, taxes included
          </p>
          <div className="st-times">
            <p>
              <small>Check-in</small>
              {dayName(range.a)} · from 15:00
            </p>
            <p>
              <small>Check-out</small>
              {range.b === null ? "—" : `${dayName(range.b)} · by 11:00`}
            </p>
          </div>
        </div>

        <div className="st-pay">
          <div className="st-total" aria-live="polite">
            <p className="st-sum">
              {nights ? (
                <>
                  {currency}
                  {Math.round(shown).toLocaleString("en-US")}
                </>
              ) : (
                <span className="st-sum-wait">—</span>
              )}
            </p>
            <p className="st-sum-sub">{nights ? `${nights} nights · ${currency}${Math.round(sum / nights)} a night, all in` : "Pick your check-out"}</p>
          </div>
          <button
            type="button"
            className="st-cta"
            disabled={!nights}
            onClick={() => {
              if (open) {
                setOpen(false);
                play([{ f: 880, d: 0.035, g: 0.035 }, { f: 1320, d: 0.05, g: 0.03, at: 0.05 }]);
              } else play({ f: 660, to: 990, d: 0.05, g: 0.04 });
            }}
          >
            {open ? "Save dates" : "Reserve"}
          </button>
        </div>
        <p className="st-free">Free cancellation until 27 Nov</p>
      </section>
      <div className="st-home" aria-hidden />
    </div>
  );
}

// The total rolls to its new value.
function useRolling(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || start === target || target === 0) {
      from.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 600);
      const e = 1 - Math.pow(1 - k, 4);
      from.current = start + (target - start) * e;
      setV(from.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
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
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.2;
          src.connect(bp).connect(g);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(g);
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
    <div className="st-status" aria-hidden>
      <span className="st-clock">9:41</span>
      <span className="st-sys">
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
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400..800&display=swap');

.st-root {
  --st-ink: #121417;
  --st-ink2: #6a6d73;
  --st-ink3: #a2a5aa;
  --st-tile: #f2f3f5;
  --st-rule: rgba(18,20,23,.08);
  --st-spring: cubic-bezier(.3,1.25,.45,1);
  --st-face: "Onest", -apple-system, system-ui, sans-serif;
  position: relative; overflow: hidden; width: 393px; height: 852px; background: #0d0f12; color: var(--st-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; -webkit-font-smoothing: antialiased;
}
:where(.st-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.st-root button:focus-visible, .st-gallery:focus-visible { outline: 2px solid var(--st-accent); outline-offset: 2px; border-radius: 12px; }
.st-root p, .st-root h1 { margin: 0; }

.st-gallery { position: absolute; inset: 0 0 auto; height: 640px; overflow: hidden; touch-action: pan-y; cursor: grab; outline: none; }
.st-gallery:active { cursor: grabbing; }
.st-track { display: flex; height: 100%; transition: transform .6s var(--st-spring); will-change: transform; }
.st-track[data-drag="true"] { transition: none; }
.st-slide { flex: none; width: 393px; height: 100%; overflow: hidden; }
.st-slide img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(1.06); transition: transform 6s linear; user-select: none; -webkit-user-drag: none; }
.st-slide[data-on="true"] img { transform: scale(1); }
.st-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(0,0,0,.32), rgba(0,0,0,0) 130px), linear-gradient(0deg, rgba(0,0,0,.42), rgba(0,0,0,0) 160px); }
.st-bars { position: absolute; left: 20px; right: 20px; top: 470px; display: flex; gap: 4px; pointer-events: none; }
.st-bars span { flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,.35); overflow: hidden; }
.st-bars i { display: block; height: 100%; background: #fff; transform-origin: 0 50%; transform: scaleX(0); }
.st-bars span[data-s="past"] i { transform: scaleX(1); }
.st-bars span[data-s="now"] i { animation: st-fill 5s linear forwards; }
.st-bars span[data-s="hold"] i { transform: scaleX(.5); }
@keyframes st-fill { to { transform: scaleX(1); } }
.st-plabel { position: absolute; left: 20px; right: 20px; top: 440px; display: flex; justify-content: space-between; color: #fff; font-size: 13px; font-weight: 600; text-shadow: 0 1px 10px rgba(0,0,0,.4); animation: st-up .5s var(--st-spring); pointer-events: none; }
.st-plabel span { font-variant-numeric: tabular-nums; opacity: .8; }
@keyframes st-up { from { transform: translateY(6px); opacity: 0; } }

.st-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; color: #fff; transition: color .4s; }
.st-root[data-open="true"] .st-status { color: #fff; }
.st-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.st-sys { display: flex; gap: 6px; align-items: center; }
.st-sys svg { fill: currentColor; display: block; }
.st-glass { background: rgba(255,255,255,.22); -webkit-backdrop-filter: blur(20px) saturate(1.6); backdrop-filter: blur(20px) saturate(1.6); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.35), inset 0 1px 0 rgba(255,255,255,.3); color: #fff; }
.st-top { position: absolute; top: 58px; left: 16px; right: 16px; display: flex; justify-content: space-between; z-index: 3; }
.st-top-r { display: flex; gap: 10px; }
.st-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--st-spring), background .25s; }
.st-round:active { transform: scale(.9); }
.st-round svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.st-heart[aria-pressed="true"] { background: #fff; color: #e5484d; }
.st-heart[aria-pressed="true"] svg { fill: currentColor; animation: st-beat .45s var(--st-spring); }
@keyframes st-beat { 0% { transform: scale(.5); } 60% { transform: scale(1.2); } }

.st-scrim { position: absolute; inset: 0; z-index: 4; background: rgba(5,8,12,.42); opacity: 0; pointer-events: none; transition: opacity .4s; }
.st-root[data-open="true"] .st-scrim { opacity: 1; pointer-events: auto; }
.st-sheet {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 5; height: 356px; background: #fff; border-radius: 32px 32px 0 0;
  padding: 8px 20px 0; box-shadow: 0 -12px 40px -16px rgba(0,0,0,.35); transition: height .6s var(--st-spring); overflow: hidden;
}
.st-root[data-open="true"] .st-sheet { height: 690px; }
.st-grab { width: 36px; height: 5px; border-radius: 3px; background: #dcdde0; margin: 0 auto 14px; }

.st-small, .st-big { position: absolute; left: 20px; right: 20px; top: 27px; transition: opacity .3s ease, transform .5s var(--st-spring); }
.st-big { opacity: 0; transform: translateY(24px); pointer-events: none; }
.st-root[data-open="true"] .st-small { opacity: 0; transform: translateY(-16px); pointer-events: none; }
.st-root[data-open="true"] .st-big { opacity: 1; transform: none; pointer-events: auto; transition-delay: .08s; }

.st-hotel { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.st-hotel h1 { font-family: var(--st-face); font-size: 27px; font-weight: 650; letter-spacing: -.035em; line-height: 1.1; }
.st-where { margin-top: 4px !important; font-size: 14px; color: var(--st-ink2); }
.st-rate { display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 650; font-variant-numeric: tabular-nums; flex-direction: row; flex-wrap: wrap; justify-content: flex-end; max-width: 80px; margin-top: 4px !important; }
.st-rate svg { width: 15px; height: 15px; fill: var(--st-ink); }
.st-rate span { width: 100%; text-align: right; font-size: 12px; font-weight: 500; color: var(--st-ink2); }
.st-dates { margin-top: 14px; width: 100%; display: grid; grid-template-columns: 28px 1fr 20px; gap: 12px; align-items: center; text-align: left; padding: 12px 0 !important; border-top: 1px solid var(--st-rule); border-bottom: 1px solid var(--st-rule); transition: opacity .2s; }
.st-dates:active { opacity: .6; }
.st-cal { width: 28px; height: 28px; display: grid; place-items: center; color: var(--st-accent); }
.st-cal svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.st-dates-t b { display: block; font-size: 16px; font-weight: 650; letter-spacing: -.01em; }
.st-dates-t small { display: block; font-size: 13px; color: var(--st-ink2); margin-top: 2px; }
.st-facts { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 0; padding: 0; list-style: none; }
.st-facts li { font-size: 12.5px; font-weight: 550; color: var(--st-ink); padding: 5px 10px; border-radius: 13px; box-shadow: inset 0 0 0 1px var(--st-rule); }
.st-chev { width: 18px; height: 18px; fill: none; stroke: var(--st-ink3); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.st-big-head { display: flex; justify-content: space-between; align-items: center; }
.st-big-title { font-family: var(--st-face); font-size: 24px; font-weight: 650; letter-spacing: -.03em; }
.st-x { width: 36px; height: 36px; border-radius: 50%; background: var(--st-tile); display: grid; place-items: center; }
.st-x svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
.st-month { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; height: 44px; }
.st-month p { font-size: 16px; font-weight: 650; animation: st-up .4s var(--st-spring); }
.st-month button { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; }
.st-month button:disabled { opacity: .25; cursor: default; }
.st-month svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.st-week, .st-grid { display: grid; grid-template-columns: repeat(7, 1fr); }
.st-week { margin-top: 6px; }
.st-week span { text-align: center; font-size: 12px; font-weight: 600; color: var(--st-ink3); height: 24px; }
.st-grid { row-gap: 4px; animation: st-up .45s var(--st-spring); }
.st-day { position: relative; height: 54px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; z-index: 0; }
.st-day::before { content: ""; position: absolute; inset: 3px 0; z-index: -1; transition: background .2s; }
.st-day::after { content: ""; position: absolute; inset: 3px 2px; border-radius: 15px; z-index: -1; transform: scale(.6); opacity: 0; transition: transform .35s var(--st-spring), opacity .15s, background .2s; }
.st-day[data-in="true"]::before { background: color-mix(in oklab, var(--st-accent) 10%, #fff); }
.st-day[data-edge="start"]::before { background: color-mix(in oklab, var(--st-accent) 10%, #fff); left: 50%; }
.st-day[data-edge="end"]::before { background: color-mix(in oklab, var(--st-accent) 10%, #fff); right: 50%; }
.st-day[data-a="true"]::after, .st-day[data-b="true"]::after { background: var(--st-accent); transform: none; opacity: 1; }
.st-dn { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.st-dp { font-size: 10.5px; font-weight: 500; color: var(--st-ink2); font-variant-numeric: tabular-nums; height: 13px; }
.st-dp[data-cheap="true"] { color: #12855a; font-weight: 650; }
.st-day[data-a="true"] .st-dn, .st-day[data-b="true"] .st-dn, .st-day[data-a="true"] .st-dp, .st-day[data-b="true"] .st-dp { color: #fff; }
.st-day:disabled { cursor: default; }
.st-day:disabled .st-dn { color: #c9cbcf; }
.st-day[data-sold="true"] .st-dn { text-decoration: line-through; }
.st-day[data-sold="true"] .st-dp { color: #c9cbcf; }
.st-day:not(:disabled):active::after { opacity: 1; transform: scale(.92); background: var(--st-tile); }
.st-legend { margin-top: 12px !important; font-size: 12px; color: var(--st-ink2); display: flex; align-items: center; gap: 6px; }
.st-times { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; }
.st-times p { background: var(--st-tile); border-radius: 14px; padding: 9px 12px; font-size: 13.5px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.st-times small { display: block; font-size: 11.5px; font-weight: 500; color: var(--st-ink2); margin-bottom: 1px; }
.st-legend i { width: 8px; height: 8px; border-radius: 50%; background: #12855a; }

.st-pay { position: absolute; left: 20px; right: 20px; bottom: 58px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px solid var(--st-rule); }
.st-sum { font-family: var(--st-face); font-size: 28px; font-weight: 700; letter-spacing: -.035em; font-variant-numeric: tabular-nums; line-height: 1.1; }
.st-sum-wait { color: var(--st-ink3); }
.st-sum-sub { white-space: nowrap; font-size: 12.5px; color: var(--st-ink2); margin-top: 2px !important; font-variant-numeric: tabular-nums; }
.st-cta { height: 54px; padding: 0 28px; border-radius: 27px; background: var(--st-accent); color: #fff; font-size: 17px; font-weight: 650; letter-spacing: -.01em; flex: none; transition: transform .25s var(--st-spring), opacity .2s;  }
.st-cta:active { transform: scale(.95); }
.st-cta:disabled { opacity: .35; cursor: default; }
.st-free { position: absolute; left: 20px; bottom: 34px; font-size: 12px; color: #12855a; font-weight: 600; }
.st-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--st-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .st-bars span i, .st-plabel, .st-month p, .st-grid, .st-heart svg { animation: none !important; }
  .st-track, .st-sheet, .st-slide img, .st-small, .st-big { transition: opacity .2s; }
}
`;
