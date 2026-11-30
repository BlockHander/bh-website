"use client";
// Construct Design · cairn. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=cairn

/**
 * CAIRN · iPhone app screen (Travel)
 *
 * A walking journal that hands your year back one month at a time. Dark
 * ground, a column of landscape photographs, one per month, and on each the
 * month's name set huge at the bottom in frosted glass: a blurred, brightened
 * copy of the photo seen through the letters, a white lit edge on their top
 * left and a band of light that slides across them as the card moves.
 *
 *   the header     "2026 ⌄" opens a small glass year menu; the calendar jumps
 *                  to this month. Behind it, huge and blurred, stands the month
 *                  you have just scrolled past
 *   a month card   tap it: it grows in place and shows the distance, the
 *                  climb, the walks and their names. Tap again, swipe it
 *                  sideways or press Escape to close
 *   the … button   opens a small glass menu (Share month, Download GPX, Hide)
 *   the tab bar    Walks, Map, Year in a floating glass bar; the lit pill
 *                  slides to the tab you choose
 *
 * Left alone, the list drifts down by itself, the blurred title behind the
 * header changes with it, a card opens and closes, a menu opens and closes;
 * all silent, and paused for six seconds after any touch.
 *
 * One file, React only; Archivo and DM Sans from Google Fonts; six photographs.
 *
 *   <Cairn />
 *   <Cairn frost={12} pace={0.5} />
 *
 * Props
 *   photos   six pictures, January to June                 "/design/apps/cairn/<month>.webp"
 *   frost    how frosted the glass letters are, px of blur 9
 *   pace     how fast it drifts and plays by itself        1   (0 = still)
 *   sound    soft taps on open, close, menus and tabs      true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the year, the calendar, each card, its … button and the
 * tabs; Enter or Space opens; Escape closes a menu or an open card; arrows
 * move inside menus and along the tabs. Reduced motion: no drift, no sliding
 * light, no self-play; cards open without the spring.
 * DEMO: the self-play and the toasts that undo themselves are for the gallery.
 * Remove them in a real app.
 */

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

type Props = {
  photos?: string[];
  frost?: number;
  pace?: number;
  sound?: boolean;
};

type Month = {
  name: string;
  walks: number;
  km: number;
  up: number;
  tint: string; // the colour the photo leaves on the dark (the ghost title)
  stretch: number; // Archivo width axis, so long names keep the same height
  names: [string, number][];
};

const MONTHS: Month[] = [
  { name: "January", walks: 9, km: 41, up: 310, tint: "#b9a6c9", stretch: 74, names: [["Ice road loop", 6.4], ["Birch hollow", 3.8], ["Pike bay at dawn", 5.1], ["Old ferry track", 7.9]] },
  { name: "February", walks: 11, km: 58, up: 920, tint: "#9fb0ac", stretch: 66, names: [["Snowline to the hut", 9.2], ["Six pines", 4.4], ["Fox tracks", 5.6], ["Lantern ridge", 8.1]] },
  { name: "March", walks: 14, km: 86, up: 2140, tint: "#8796a8", stretch: 98, names: [["Gull point", 7.2], ["Cliff path north", 11.4], ["The blowhole", 4.9], ["Storm beach", 6.3]] },
  { name: "April", walks: 17, km: 103, up: 2860, tint: "#8fa78a", stretch: 100, names: [["Rain over Kell hill", 8.6], ["Sheepfold round", 5.2], ["Three stiles", 6.8], ["Wet ridge", 12.1]] },
  { name: "May", walks: 12, km: 74, up: 1180, tint: "#a3a19c", stretch: 100, names: [["Black beach", 5.5], ["Basalt steps", 7.4], ["Steam vents", 9.8], ["Moss field", 4.1]] },
  { name: "June", walks: 19, km: 96, up: 1420, tint: "#b59ac2", stretch: 100, names: [["Lavender rows", 4.6], ["Mill lane", 6.1], ["Dusk to the chapel", 7.7], ["Bee road", 3.9]] },
];
const PHOTOS = MONTHS.map((m) => `/design/apps/cairn/${m.name.toLowerCase()}.webp`);
const YEARS = [2026, 2025, 2024];
const YEAR_SCALE: Record<number, number> = { 2026: 1, 2025: 0.84, 2024: 0.67 };

const TOP = 124; // where the list starts, under the header
const CARD_H = 220;
const OPEN_H = 446;
const GAP = 14;
const WORD = 112; // the month's font size in px
const WORD_W = 333; // the widest a month may set
const SPRING = "cubic-bezier(.3,1.25,.5,1)";

const ACTIONS = [
  { id: "share", label: "Share month", d: "M12 14.5V3.8M8.2 7.3 12 3.5l3.8 3.8M6.5 11v7.2c0 .9.7 1.6 1.6 1.6h7.8c.9 0 1.6-.7 1.6-1.6V11" },
  { id: "gpx", label: "Download GPX", d: "M12 3.8v10.7M8.2 11 12 14.8l3.8-3.8M5.5 19.6h13" },
  { id: "hide", label: "Hide month", d: "M3.5 12s3.2-5.6 8.5-5.6 8.5 5.6 8.5 5.6-3.2 5.6-8.5 5.6S3.5 12 3.5 12ZM12 14.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8ZM4.5 4.5l15 15" },
] as const;
type Action = (typeof ACTIONS)[number]["id"];

const TABS = [
  { id: "walks", label: "Walks" },
  { id: "map", label: "Map" },
  { id: "year", label: "Year" },
] as const;

const fmt = (n: number) => n.toLocaleString("en-US");
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.004);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------- the glass word
   Two SVGs over the photo. The first is drawn once and stays still: a soft
   shadow outside the letters, then, clipped to the letters, a blurred and
   brightened copy of the same photo in its own colours (a little magnified,
   like thick glass), a light white veil, a soft lit edge on the top left and
   a faint rim. The second holds only a band of
   light, clipped to the same letters, that slides with --crn-p (where the card
   is on screen), so only that cheap layer repaints while the list moves. */
function GlassWord({ word, src, stretch, frost }: { word: string; src: string; stretch: number; frost: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  // the veil goes with the blur: clearer glass under 9px, milkier over it
  const milk = Math.max(0.25, Math.min(2.2, frost / 9));
  const text = (extra?: Record<string, string | number>) => (
    <text x="50%" y="100%" dy="0.035em" textAnchor="middle" className="crn-type" style={{ fontStretch: `${stretch}%` }} {...extra}>
      {word}
    </text>
  );
  return (
    <>
      <svg className="crn-word" width="100%" height="100%" aria-hidden>
        <defs>
          <clipPath id={`${id}c`}>{text()}</clipPath>
          <filter id={`${id}f`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={frost} />
            <feColorMatrix type="matrix" values=".78 .04 .04 0 .2  .04 .78 .04 0 .2  .04 .04 .78 0 .21  0 0 0 1 0" />
          </filter>
          <filter id={`${id}e`} x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation=".6" />
          </filter>
          <filter id={`${id}s`} x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.4" stopColor="#fff" stopOpacity={0.36 * milk} />
            <stop offset="0.75" stopColor="#fff" stopOpacity={0.26 * milk} />
            <stop offset="1" stopColor="#fff" stopOpacity={0.22 * milk} />
          </linearGradient>
        </defs>
        <g filter={`url(#${id}s)`} opacity=".3" transform="translate(0 3)">
          {text({ fill: "#000" })}
        </g>
        <g clipPath={`url(#${id}c)`}>
          <image href={src} x="-6%" y="-10%" width="112%" height="120%" preserveAspectRatio="xMidYMid slice" filter={`url(#${id}f)`} />
          <rect width="100%" height="100%" fill={`url(#${id}w)`} />
          {text({ fill: "none", stroke: "#fff", strokeOpacity: 0.55, strokeWidth: 1.6, transform: "translate(.5 .9)", filter: `url(#${id}e)` })}
          {text({ fill: "none", stroke: "#fff", strokeOpacity: 0.3, strokeWidth: 1.2 })}
        </g>
      </svg>
      <svg className="crn-word crn-shine" width="100%" height="100%" aria-hidden>
        <defs>
          <clipPath id={`${id}k`}>{text()}</clipPath>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0.38" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity=".55" />
            <stop offset="0.62" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${id}k)`}>
          <rect className="crn-band" x="-100%" width="300%" height="100%" fill={`url(#${id}b)`} />
        </g>
      </svg>
    </>
  );
}

/* ------------------------------------------------------------------ icons */
function Icon({ d, size = 20, fill = false }: { d: string; size?: number; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={fill ? "crn-fill" : "crn-line"}>
      <path d={d} fillRule="evenodd" />
    </svg>
  );
}
const TAB_ICON: Record<(typeof TABS)[number]["id"], string> = {
  // three stacked stones
  walks: "M12 15.2c4.6 0 8 1.5 8 3.3S16.6 21.8 12 21.8 4 20.3 4 18.5s3.4-3.3 8-3.3ZM12.3 8.9c3.3 0 5.8 1.1 5.8 2.6s-2.5 2.6-5.8 2.6-5.8-1.1-5.8-2.6 2.5-2.6 5.8-2.6ZM11.6 2.6c2.2 0 3.9.9 3.9 2.2S13.8 7 11.6 7 7.7 6.1 7.7 4.8s1.7-2.2 3.9-2.2Z",
  // a folded map
  map: "M3 6.4 8.4 4v14.2L3 20.6ZM9.8 4.1l4.4 1.8v14.2l-4.4-1.8ZM15.6 5.8 21 3.4v14.2l-5.4 2.4Z",
  // a square with three bars cut out of it
  year: "M8.2 3h7.6A5.2 5.2 0 0 1 21 8.2v7.6a5.2 5.2 0 0 1-5.2 5.2H8.2A5.2 5.2 0 0 1 3 15.8V8.2A5.2 5.2 0 0 1 8.2 3ZM7.6 11.2v5.6h2V11.2ZM11 7.6v9.2h2V7.6ZM14.4 13v3.8h2V13Z",
};

export default function Cairn({ photos = PHOTOS, frost = 9, pace = 1, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [menu, setMenu] = useState<number | null>(null);
  const [yearMenu, setYearMenu] = useState(false);
  const [year, setYear] = useState(2026);
  const [tab, setTab] = useState(2);
  const [ghost, setGhost] = useState(0); // the month scrolled past (-1: none)
  const [was, setWas] = useState(-1); // the one before it, sinking away
  const [toast, setToast] = useState<{ n: number; text: string } | null>(null);
  const touched = useRef(-1e9);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const later = useCallback((name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  }, []);
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

  const scale = YEAR_SCALE[year] ?? 1;
  const month = (i: number) => {
    const m = MONTHS[i];
    return { ...m, walks: Math.max(1, Math.round(m.walks * scale)), km: Math.round(m.km * scale), up: Math.round((m.up * scale) / 10) * 10 };
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* ------------------------------------------------ scrolling: one loop does it all
     `pos` is our own copy of scrollTop (fractional, so a slow drift does not
     stall on whole pixels). If the list was moved by a finger or a wheel, we
     take its value back. A glide is an eased move to a target. */
  const pos = useRef(CARD_H + GAP);
  const wrote = useRef(-1);
  const glide = useRef<{ from: number; to: number; t0: number; ms: number } | null>(null);
  const hold = useRef(0); // the drift waits until this time
  const ghostNow = useRef(0);
  const glideTo = useCallback((to: number, ms = 700) => {
    const el = list.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    glide.current = { from: el.scrollTop, to: Math.max(0, Math.min(max, to)), t0: performance.now(), ms };
  }, []);

  const measure = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const vh = el.clientHeight;
    const st = el.scrollTop;
    let past = -1;
    cards.current.forEach((c, i) => {
      if (!c) return;
      const top = c.offsetTop - st; // top of the card within the screen
      if (top + c.offsetHeight * 0.45 < TOP) past = i;
      const p = Math.max(-1, Math.min(1, (top + c.offsetHeight / 2 - vh / 2) / (vh / 2)));
      c.style.setProperty("--crn-p", String(r3(p)));
    });
    if (past !== ghostNow.current) {
      setWas(ghostNow.current);
      ghostNow.current = past;
      setGhost(past);
    }
  }, []);

  // open on February, with January just scrolled past (before the first paint)
  useIsoLayout(() => {
    const el = list.current;
    if (!el) return;
    el.scrollTop = pos.current;
    wrote.current = el.scrollTop;
    hold.current = performance.now() + 2600; // hold the opening composition a moment
    measure();
  }, [measure]);

  const busy = useRef(false); // a card or a menu is open: no drift
  busy.current = open !== null || menu !== null || yearMenu;
  const paceRef = useRef(pace);
  paceRef.current = pace;

  useEffect(() => {
    const el = list.current;
    if (!el || !live) return;
    let raf = 0;
    let last = performance.now();
    let atEnd = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (Math.abs(el.scrollTop - wrote.current) > 1.5) {
        pos.current = el.scrollTop; // a finger or a wheel moved it
        glide.current = null;
      }
      const max = el.scrollHeight - el.clientHeight;
      const g = glide.current;
      if (g) {
        const k = Math.min(1, (now - g.t0) / g.ms);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos.current = g.from + (g.to - g.from) * e;
        if (k >= 1) glide.current = null;
        el.scrollTop = pos.current;
        wrote.current = el.scrollTop;
      } else if (!calm && paceRef.current > 0 && !busy.current && now - touched.current > 6000 && now > hold.current) {
        if (pos.current >= max - 0.5) {
          if (!atEnd) atEnd = now;
          if (now - atEnd > 1800) {
            atEnd = 0;
            glideTo(CARD_H + GAP, 2600); // back up to February
          }
        } else {
          pos.current = Math.min(max, pos.current + 15 * paceRef.current * dt);
          el.scrollTop = pos.current;
          wrote.current = el.scrollTop;
        }
      }
      measure();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, measure, glideTo]);

  /* ------------------------------------------------ the things you can do */
  const openNow = useRef<number | null>(null);
  openNow.current = open;
  const toggle = useCallback(
    (i: number, quiet = false) => {
      setMenu(null);
      setYearMenu(false);
      const next = openNow.current === i ? null : i;
      openNow.current = next;
      setOpen(next);
      if (!quiet) blip(next === null ? [{ f: 360, to: 210, d: 0.06, g: 0.04 }] : [{ f: 210, to: 360, d: 0.06, g: 0.04 }, { f: 1180, d: 0.02, g: 0.015, at: 0.05 }]);
      if (next !== null) {
        // bring the card up under the header so it has room to grow
        const c = cards.current[i];
        if (c) glideTo(c.offsetTop - TOP, 620);
      }
    },
    [blip, glideTo],
  );
  const openMenu = useCallback(
    (i: number | null, quiet = false) => {
      setMenu(i);
      setYearMenu(false);
      if (!quiet) blip([{ f: i === null ? 900 : 1250, d: 0.025, g: 0.03 }]);
    },
    [blip],
  );
  const act = useCallback(
    (i: number, a: Action) => {
      const m = MONTHS[i].name;
      setMenu(null);
      blip([{ f: 820, to: 1100, d: 0.04, g: 0.03 }]);
      const text = a === "share" ? `${m} link copied` : a === "gpx" ? `${month(i).walks} routes saved as GPX` : `${m} hidden from your year`;
      setToast((t) => ({ n: (t?.n ?? 0) + 1, text }));
      later("toast", 2100, () => setToast(null)); // DEMO: nothing is really hidden
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [blip, later, year],
  );

  /* ------------------------------------------------ alive when nobody is there */
  useEffect(() => {
    if (!live || calm || pace <= 0) return;
    let n = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const el = list.current;
      if (!el) return;
      // the card nearest the middle of the screen
      const mid = el.scrollTop + el.clientHeight * 0.42;
      let best = 0;
      cards.current.forEach((c, i) => {
        const b = cards.current[best];
        if (c && b && Math.abs(c.offsetTop + CARD_H / 2 - mid) < Math.abs(b.offsetTop + CARD_H / 2 - mid)) best = i;
      });
      const s = n++ % 2;
      hold.current = performance.now() + 4200;
      if (s === 0) {
        toggle(best, true);
        later("auto", 3000, () => {
          setOpen(null);
          hold.current = performance.now() + 900;
        });
      } else {
        openMenu(best, true);
        later("auto", 1900, () => setMenu(null));
      }
    };
    const id = setInterval(play, 7400 / Math.max(0.25, pace));
    return () => clearInterval(id);
  }, [live, calm, pace, toggle, openMenu, later]);

  /* ------------------------------------------------ swipe an open card to close it */
  const swipe = useRef<{ x: number; y: number; i: number } | null>(null);
  const down = (i: number) => (e: RPointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, i };
  };
  const up = (e: RPointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s || open !== s.i) return false;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4) {
      toggle(s.i);
      return true;
    }
    return false;
  };
  const swiped = useRef(false);

  const onKey = (e: RKeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (menu !== null) openMenu(null);
    else if (yearMenu) setYearMenu(false);
    else if (open !== null) toggle(open);
  };
  const menuKeys = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const at = items.indexOf(document.activeElement as HTMLButtonElement);
    items[(at + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
  };
  // focus the first item when a menu opens from the keyboard
  const menuRef = useRef<HTMLDivElement | null>(null);
  const viaKey = useRef(false);
  useEffect(() => {
    if ((menu !== null || yearMenu) && viaKey.current) menuRef.current?.querySelector("button")?.focus();
    viaKey.current = false;
  }, [menu, yearMenu]);

  const tabKeys = (e: RKeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (tab + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(next);
    blip([{ f: 760, d: 0.02, g: 0.025 }]);
    (e.currentTarget.querySelectorAll("button")[next] as HTMLButtonElement | undefined)?.focus();
  };

  const ghostName = ghost >= 0 ? MONTHS[ghost].name : "";
  const ghostTint = ghost >= 0 ? MONTHS[ghost].tint : "#888";

  return (
    <div
      ref={root}
      className="crn-root"
      data-live={live}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onWheelCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
      onKeyDown={onKey}
    >
      <style>{css}</style>

      {/* ---- the month you scrolled past, huge and blurred behind the header ---- */}
      <div className="crn-ghost" aria-hidden>
        {was >= 0 && was !== ghost ? (
          <span key={`out-${was}-${ghost}`} className="crn-ghost-word crn-out" style={{ color: MONTHS[was].tint, fontStretch: `${Math.max(84, MONTHS[was].stretch)}%` }}>
            {MONTHS[was].name}
          </span>
        ) : null}
        <span key={ghostName} className="crn-ghost-word" style={{ color: ghostTint, fontStretch: `${ghost >= 0 ? Math.max(84, MONTHS[ghost].stretch) : 100}%` }}>
          {ghostName}
        </span>
      </div>

      {/* ---- the months ---- */}
      <div ref={list} className="crn-list" role="list" aria-label={`${year}, month by month`}>
        {MONTHS.map((_, i) => {
          const m = month(i);
          const isOpen = open === i;
          return (
            <div
              key={m.name}
              role="listitem"
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="crn-card"
              data-open={isOpen}
              style={{ height: isOpen ? OPEN_H : CARD_H } as CSSProperties}
              onPointerDown={down(i)}
              onPointerUp={(e) => {
                swiped.current = up(e);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="crn-photo" src={photos[i] ?? PHOTOS[i]} alt="" draggable={false} decoding="async" />
              <span className="crn-shade" aria-hidden />
              <GlassWord word={m.name} src={photos[i] ?? PHOTOS[i]} stretch={m.stretch} frost={frost} />
              <button
                type="button"
                className="crn-hit"
                aria-expanded={isOpen}
                aria-label={`${m.name}: ${m.walks} walks, ${m.km} kilometres. ${isOpen ? "Close" : "Open"}`}
                onClick={() => {
                  if (swiped.current) return void (swiped.current = false);
                  toggle(i);
                }}
              />
              <span className="crn-pill crn-glass">{m.walks} walks</span>
              <button
                type="button"
                className="crn-more crn-glass"
                aria-haspopup="menu"
                aria-expanded={menu === i}
                aria-label={`More for ${m.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") viaKey.current = true;
                }}
                onClick={() => openMenu(menu === i ? null : i)}
              >
                <svg viewBox="0 0 20 4" width="14" height="4" aria-hidden>
                  <circle cx="2" cy="2" r="1.8" />
                  <circle cx="10" cy="2" r="1.8" />
                  <circle cx="18" cy="2" r="1.8" />
                </svg>
              </button>
              <div
                ref={menu === i ? menuRef : undefined}
                className="crn-menu crn-pane"
                role="menu"
                aria-label={`${m.name} actions`}
                data-on={menu === i}
                aria-hidden={menu !== i}
                onKeyDown={menuKeys}
              >
                {ACTIONS.map((a) => (
                  <button key={a.id} type="button" role="menuitem" tabIndex={menu === i ? 0 : -1} className="crn-item" data-tone={a.id} onClick={() => act(i, a.id)}>
                    <Icon d={a.d} size={18} />
                    <span>{a.label}</span>
                  </button>
                ))}
              </div>

              {/* what opens */}
              <div className="crn-detail" aria-hidden={!isOpen}>
                <div className="crn-stats crn-pane">
                  <p>
                    <b>{m.km}</b>
                    <span>km</span>
                  </p>
                  <p>
                    <b>{fmt(m.up)}</b>
                    <span>m up</span>
                  </p>
                  <p>
                    <b>{m.walks}</b>
                    <span>walks</span>
                  </p>
                </div>
                <ul className="crn-names">
                  {m.names.map(([n, km]) => (
                    <li key={n} className="crn-glass">
                      {n}
                      <i>{km.toFixed(1)} km</i>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- the header ---- */}
      <header className="crn-head">
        <button
          type="button"
          className="crn-year"
          aria-haspopup="menu"
          aria-expanded={yearMenu}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") viaKey.current = true;
          }}
          onClick={() => {
            setMenu(null);
            setYearMenu((v) => !v);
            blip([{ f: yearMenu ? 900 : 1250, d: 0.025, g: 0.03 }]);
          }}
        >
          <span className="crn-year-n">{year}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="crn-line crn-chev">
            <path d="M6.5 9.5 12 15l5.5-5.5" />
          </svg>
        </button>
        <button
          type="button"
          className="crn-cal"
          aria-label="Jump to this month"
          onClick={() => {
            const c = cards.current[MONTHS.length - 1];
            setOpen(null);
            if (c) glideTo(c.offsetTop - TOP, 900);
            blip([{ f: 640, to: 960, d: 0.04, g: 0.03 }]);
          }}
        >
          <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden className="crn-line">
            <path d="M7.5 3.5v3M16.5 3.5v3M3.8 10h16.4M7 5.2h10a3.2 3.2 0 0 1 3.2 3.2v9a3.2 3.2 0 0 1-3.2 3.2H7a3.2 3.2 0 0 1-3.2-3.2v-9A3.2 3.2 0 0 1 7 5.2Z" />
          </svg>
        </button>
        <div ref={yearMenu ? menuRef : undefined} className="crn-years crn-pane" role="menu" aria-label="Year" data-on={yearMenu} aria-hidden={!yearMenu} onKeyDown={menuKeys}>
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              role="menuitemradio"
              aria-checked={y === year}
              tabIndex={yearMenu ? 0 : -1}
              className="crn-item"
              onClick={() => {
                setYear(y);
                setYearMenu(false);
                setOpen(null);
                blip([{ f: 980, d: 0.025, g: 0.03 }]);
              }}
            >
              <span>{y}</span>
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden className="crn-line crn-tick">
                <path d="M5.5 12.5 10 17l8.5-9.5" />
              </svg>
            </button>
          ))}
        </div>
      </header>

      {/* ---- a short confirmation ---- */}
      <p className="crn-toast crn-pane" role="status" data-on={!!toast} key={toast?.n ?? 0}>
        {toast?.text ?? ""}
      </p>

      {/* ---- the floating tab bar ---- */}
      <nav className="crn-tabs" role="tablist" aria-label="Cairn" onKeyDown={tabKeys}>
        <span className="crn-lit" style={{ transform: `translateX(${tab * 76}px)` }} aria-hidden />
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            className="crn-tab"
            onClick={() => {
              setTab(i);
              blip([{ f: 760, d: 0.02, g: 0.025 }]);
            }}
          >
            <Icon d={TAB_ICON[t.id]} size={22} fill />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>

      <StatusBar />
      <span className="crn-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="crn-status" aria-hidden>
      <span className="crn-clock">9:41</span>
      <span className="crn-sys">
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
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,600..900&family=DM+Sans:opsz,wght@9..40,400..700&display=swap');

.crn-root {
  --crn-ground: #0d0e0f; --crn-ink: #f4f4f2; --crn-dim: rgba(244,244,242,.56);
  --crn-spring: ${SPRING}; --crn-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: var(--crn-ink);
  background: radial-gradient(120% 60% at 50% 0%, #17181a 0%, var(--crn-ground) 60%);
  font-family: "DM Sans", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.crn-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.crn-root button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.crn-root p, .crn-root ul { margin: 0; padding: 0; list-style: none; }
.crn-root[data-live="false"] * { animation-play-state: paused !important; }

.crn-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.crn-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.crn-sys { display: flex; gap: 6px; align-items: center; }
.crn-sys svg { fill: currentColor; display: block; }
.crn-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; pointer-events: none; }

.crn-line { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; display: block; }
.crn-fill { fill: currentColor; display: block; }
.crn-type { font-family: "Archivo", "Inter Tight", "Helvetica Neue", Arial, sans-serif; font-weight: 800; font-size: ${WORD}px; letter-spacing: -.035em; }

/* the ghost: the month you scrolled past */
.crn-ghost { position: absolute; left: 0; right: 0; top: 50px; height: 84px; z-index: 0; pointer-events: none; overflow: hidden;
  -webkit-mask: linear-gradient(to bottom, transparent, #000 12px); mask: linear-gradient(to bottom, transparent 0, transparent 4px, #000 12px); }
.crn-ghost-word { position: absolute; left: 18px; top: 4px; white-space: nowrap; font-family: "Archivo", "Inter Tight", "Helvetica Neue", Arial, sans-serif; font-weight: 800; font-size: 70px; line-height: 1; letter-spacing: -.04em;
  opacity: .5; filter: blur(4px); animation: crn-ghost-in 900ms var(--crn-out) both; }
.crn-out { animation: crn-ghost-out 520ms cubic-bezier(.4,0,.8,.4) both; }
@keyframes crn-ghost-out { from { opacity: .5; transform: none; filter: blur(4px); } to { opacity: 0; transform: translateY(-18px) scale(1.03); filter: blur(14px); } }
@keyframes crn-ghost-in { from { opacity: 0; transform: translateY(26px) scale(.96); filter: blur(18px); } to { opacity: .5; transform: none; filter: blur(4px); } }

/* the header */
.crn-head { position: absolute; left: 0; right: 0; top: 76px; height: 46px; z-index: 5; pointer-events: none; }
.crn-year { pointer-events: auto; position: absolute; left: 18px; top: 0; height: 46px; padding: 0 6px; display: flex; align-items: center; gap: 6px; border-radius: 14px; }
.crn-year-n { font-size: 27px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.crn-chev { margin-top: 3px; opacity: .9; transition: transform 320ms var(--crn-spring); }
.crn-year[aria-expanded="true"] .crn-chev { transform: rotate(180deg); }
.crn-cal { pointer-events: auto; position: absolute; right: 16px; top: 1px; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 14px; transition: transform 200ms var(--crn-out); }
.crn-cal:active, .crn-year:active { transform: scale(.94); }

/* the list */
.crn-list { position: absolute; inset: 0; z-index: 1; overflow-y: auto; overflow-x: hidden; padding: ${TOP}px 20px 132px; display: flex; flex-direction: column; gap: ${GAP}px;
  scrollbar-width: none; overscroll-behavior: contain;
  -webkit-mask: linear-gradient(to bottom, transparent ${TOP - 6}px, #000 ${TOP}px); mask: linear-gradient(to bottom, transparent ${TOP - 6}px, #000 ${TOP}px); }
.crn-list::-webkit-scrollbar { display: none; }

/* a month */
.crn-card { --crn-p: 0; position: relative; flex: none; width: 100%; border-radius: 26px; overflow: hidden; background: #1a1b1d; isolation: isolate; touch-action: pan-y;
  box-shadow: 0 18px 40px -24px rgba(0,0,0,.9); transform: translateZ(0); }
.crn-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); pointer-events: none; z-index: 6; }
.crn-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 700ms var(--crn-out); }
.crn-card[data-open="true"] .crn-photo { transform: scale(1.03); }
.crn-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to bottom, rgba(0,0,0,.16), transparent 30%, transparent 62%, rgba(0,0,0,.18)); }
.crn-word { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; display: block; }
.crn-shine { mix-blend-mode: plus-lighter; opacity: .8; }
.crn-band { transform: translateX(calc(var(--crn-p) * -150px)); }
.crn-hit { position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.crn-card:has(.crn-hit:active) { transform: scale(.985); transition: height 560ms var(--crn-spring), transform 120ms ease; }
.crn-card { transition: height 560ms var(--crn-spring), transform 380ms var(--crn-spring); }
.crn-root .crn-hit:focus-visible { outline-offset: -4px; border-radius: 26px; }

/* glass: pills, buttons, chips */
.crn-glass { background: linear-gradient(160deg, rgba(255,255,255,.2), rgba(255,255,255,.06)); -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.5), inset 0 1px 0 rgba(255,255,255,.55), 0 4px 14px -6px rgba(0,0,0,.35); }
.crn-pill { position: absolute; left: 16px; top: 16px; z-index: 2; height: 30px; padding: 0 14px; border-radius: 15px; display: flex; align-items: center; font-size: 15px; font-weight: 500; letter-spacing: -.005em; pointer-events: none; text-shadow: 0 1px 6px rgba(0,0,0,.18); font-variant-numeric: tabular-nums; }
.crn-more { position: absolute; right: 16px; top: 16px; z-index: 3; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; transition: transform 300ms var(--crn-spring); }
.crn-more::before { content: ""; position: absolute; inset: -7px; border-radius: 50%; }
.crn-more svg { fill: #fff; display: block; }
.crn-more:active { transform: scale(.9); }
.crn-more[aria-expanded="true"] { background: rgba(255,255,255,.34); }

/* a glass pane (menus, stats, toast) */
.crn-pane { background: linear-gradient(160deg, rgba(48,50,54,.5), rgba(22,23,26,.42)); -webkit-backdrop-filter: blur(22px) saturate(1.6); backdrop-filter: blur(22px) saturate(1.6);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.22), 0 18px 40px -18px rgba(0,0,0,.6); }
.crn-menu { position: absolute; right: 14px; top: 54px; z-index: 4; width: 196px; padding: 6px; border-radius: 20px; display: grid;
  transform-origin: 92% 0; transform: scale(.4) translateY(-14px); opacity: 0; pointer-events: none; visibility: hidden;
  transition: transform 260ms var(--crn-out), opacity 160ms ease, visibility 0s linear 260ms; }
.crn-menu[data-on="true"] { transform: none; opacity: 1; pointer-events: auto; visibility: visible; transition: transform 460ms var(--crn-spring), opacity 140ms ease, visibility 0s; }
.crn-item { display: flex; align-items: center; gap: 11px; height: 42px; padding: 0 12px; border-radius: 14px; font-size: 15.5px; font-weight: 500; letter-spacing: -.005em; transition: background-color 160ms; }
.crn-item:hover, .crn-item:focus-visible { background: rgba(255,255,255,.1); }
.crn-item:active { background: rgba(255,255,255,.16); }
.crn-item .crn-line { stroke-width: 1.6; opacity: .92; }
.crn-item[data-tone="hide"] { color: #ffb3a8; }
.crn-menu .crn-item + .crn-item { margin-top: 1px; }

/* what opens */
.crn-detail { position: absolute; left: 12px; right: 12px; bottom: 104px; z-index: 2; display: grid; gap: 10px; pointer-events: none;
  opacity: 0; transform: translateY(18px); filter: blur(6px); transition: opacity 180ms ease, transform 300ms var(--crn-out), filter 200ms ease; }
.crn-card[data-open="true"] .crn-detail { opacity: 1; transform: none; filter: none; transition: opacity 320ms ease 160ms, transform 560ms var(--crn-spring) 120ms, filter 320ms ease 160ms; }
.crn-stats { display: grid; grid-template-columns: 1fr 1.25fr 1fr; border-radius: 20px; padding: 14px 4px 13px; }
.crn-stats p { display: flex; align-items: baseline; justify-content: center; gap: 4px; position: relative; }
.crn-stats p + p::before { content: ""; position: absolute; left: 0; top: 4px; bottom: 4px; width: 1px; background: rgba(255,255,255,.16); }
.crn-stats b { font-family: "Archivo", "Inter Tight", "Helvetica Neue", Arial, sans-serif; font-weight: 700; font-size: 30px; letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; }
.crn-stats span { font-size: 13.5px; color: rgba(255,255,255,.7); font-weight: 500; }
.crn-names { display: flex; gap: 7px; overflow: hidden; -webkit-mask: linear-gradient(to right, #000 82%, transparent); mask: linear-gradient(to right, #000 82%, transparent); }
.crn-names li { flex: none; height: 32px; padding: 0 12px; border-radius: 16px; display: flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 500; white-space: nowrap; }
.crn-names i { font-style: normal; color: rgba(255,255,255,.66); font-variant-numeric: tabular-nums; }

/* year menu */
.crn-years { pointer-events: auto; position: absolute; left: 16px; top: 50px; width: 168px; padding: 6px; border-radius: 20px; display: grid;
  transform-origin: 14% 0; transform: scale(.5) translateY(-10px); opacity: 0; visibility: hidden;
  transition: transform 240ms var(--crn-out), opacity 150ms ease, visibility 0s linear 240ms; }
.crn-years[data-on="true"] { transform: none; opacity: 1; visibility: visible; transition: transform 460ms var(--crn-spring), opacity 140ms ease, visibility 0s; }
.crn-years .crn-tick { opacity: 0; transition: opacity 160ms; }
.crn-years .crn-item { justify-content: space-between; font-size: 17px; font-variant-numeric: tabular-nums; }
.crn-years [aria-checked="true"] .crn-tick { opacity: 1; }

/* toast */
.crn-toast { position: absolute; left: 50%; bottom: 104px; z-index: 6; height: 40px; padding: 0 18px; border-radius: 20px; display: flex; align-items: center; white-space: nowrap; font-size: 14.5px; font-weight: 500;
  transform: translate(-50%, 16px) scale(.92); opacity: 0; pointer-events: none; transition: transform 240ms var(--crn-out), opacity 180ms ease; }
.crn-toast[data-on="true"] { transform: translate(-50%, 0); opacity: 1; transition: transform 520ms var(--crn-spring), opacity 160ms ease; }

/* the tab bar */
.crn-tabs { position: absolute; left: 50%; bottom: 30px; z-index: 7; width: 236px; height: 58px; margin-left: -118px; padding: 4px; border-radius: 29px; display: flex;
  background: linear-gradient(160deg, rgba(40,41,44,.66), rgba(18,19,21,.6)); -webkit-backdrop-filter: blur(20px) saturate(1.5); backdrop-filter: blur(20px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.18), 0 16px 34px -14px rgba(0,0,0,.75); }
.crn-lit { position: absolute; left: 4px; top: 4px; width: 76px; height: 50px; border-radius: 25px; background: linear-gradient(170deg, rgba(255,255,255,.2), rgba(255,255,255,.1));
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.22); transition: transform 480ms var(--crn-spring); }
.crn-tab { position: relative; flex: none; width: 76px; height: 50px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: rgba(255,255,255,.5); border-radius: 25px; transition: color 240ms ease, transform 200ms var(--crn-out); }
.crn-tab[aria-selected="true"] { color: #fff; }
.crn-tab span { font-size: 12px; font-weight: 500; letter-spacing: .005em; }
.crn-tab:active { transform: scale(.94); }

@media (prefers-reduced-motion: reduce) {
  .crn-card, .crn-photo, .crn-detail, .crn-toast, .crn-lit, .crn-chev { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .crn-menu, .crn-years { transition: none !important; }
  .crn-ghost-word { animation: none; }
  .crn-out { display: none; }
  .crn-band { transform: none; }
}
`;
