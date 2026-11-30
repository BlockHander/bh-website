"use client";
// Construct Design · magnify-dock. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=magnify-dock

/**
 * MAGNIFY DOCK
 *
 * A desktop dock that swells under your pointer. Move along it: the icon
 * under you grows, its neighbours grow a little less, the falloff smooth
 * like the real thing, and the bar widens around them without a twitch.
 * A label floats over the one you're on. Click an app: it bounces twice
 * while it "opens", a running dot lights under it and its name takes the
 * menu bar. Click a running app to quit it, so the demo can be played again.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <MagnifyDock magnify={60} onLaunch={(app) => open(app.id)} />
 *
 * Props
 *   apps        the icons: { id, name, icon }             seven apps, drawn
 *               icon is one of "files" | "calendar" | "music" | "maps" |
 *               "weather" | "notes" | "terminal"
 *   running     ids running at first                      ["files", "music"]
 *   magnify     the size of the icon under the pointer    60 (px; rest is 38)
 *   wallpaper   "dusk" | "lagoon" | "graphite"            "lagoon"
 *   onLaunch    called with the app when it is opened
 *   sound       a faint tick as you pass each icon, a click and
 *               two soft landings when an app bounces open      true
 *   autoplay    while nobody is on it, an unseen pointer glides
 *               along the dock and opens or quits an app each pass,
 *               silently (it never calls onLaunch)                 true
 *
 * Keyboard: Tab into the dock, ← → (Home, End) move along it with the same
 * magnification, Enter or Space opens or quits. Reduced motion: no swelling,
 * no bounce and no autoplay; the label and the running dot still show.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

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


type Icon = "files" | "calendar" | "music" | "maps" | "weather" | "notes" | "terminal";
type App = { id: string; name: string; icon: Icon };

type Props = {
  apps?: App[];
  running?: string[];
  magnify?: number;
  wallpaper?: "dusk" | "lagoon" | "graphite";
  onLaunch?: (app: App) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const APPS: App[] = [
  { id: "files", name: "Harbor", icon: "files" },
  { id: "calendar", name: "Day", icon: "calendar" },
  { id: "music", name: "Tide", icon: "music" },
  { id: "maps", name: "Atlas", icon: "maps" },
  { id: "weather", name: "Sol", icon: "weather" },
  { id: "notes", name: "Kiln", icon: "notes" },
  { id: "terminal", name: "Shell", icon: "terminal" },
];

// Rest size, gap and the bar's side padding, in px. The pointer is measured
// against where the icons sit at rest, never against where they have grown
// to, so the bar can widen under the pointer without feeding back into itself.
const BASE = 38;
const GAP = 4;
const PAD = 6;
const BOUNCE_MS = 980;

const WALLPAPERS: Record<string, { sky: [string, string, string]; mid: string; sun: string; hills: [string, string, string] }> = {
  dusk: { sky: ["#c8402a", "#f08a45", "#fbd08c"], mid: "#e2643a", sun: "#fff1c2", hills: ["#c4482f", "#82202c", "#3a0e18"] },
  lagoon: { sky: ["#04545c", "#4fb5a5", "#d6edcf"], mid: "#178a86", sun: "#fff3c4", hills: ["#0a7f7a", "#065158", "#022b33"] },
  graphite: { sky: ["#18191b", "#5a5f66", "#a7adb3"], mid: "#36393e", sun: "#eef0f2", hills: ["#585d64", "#33363b", "#141517"] },
};

export default function MagnifyDock({
  apps = APPS,
  running = ["files", "music"],
  magnify = 60,
  wallpaper = "lagoon",
  onLaunch,
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  // True while the dock is playing by itself: no sound, no onLaunch, nothing announced.
  const auto = useRef(false);
  const uid = useId().replace(/:/g, "");
  const wall = WALLPAPERS[wallpaper] ?? WALLPAPERS.dusk;
  const [open, setOpen] = useState<string[]>(running);
  const [front, setFront] = useState<string>(running[running.length - 1] ?? apps[0]?.id ?? "");
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState(0);
  // A faint tick each time the pointer passes onto another icon.
  useEffect(() => {
    if (hover !== null && !auto.current) blip({ f: 3400, d: 0.01, g: 0.012, type: "triangle" });
  }, [hover, blip]);
  const [bouncing, setBouncing] = useState<string[]>([]);
  const [said, setSaid] = useState("");

  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const sizes = useRef<number[]>([]);
  const target = useRef<number | null>(null); // x of the pointer (or focus), in the box's own px
  const frame = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);
  const timers = useRef<number[]>([]);

  const max = Math.max(BASE, Math.min(72, magnify));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const t = timers.current;
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(frame.current);
      t.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Where icon i's centre is when nothing is magnified, from the box's left.
  const restCentre = useCallback(
    (i: number) => {
      const w = root.current?.offsetWidth ?? 0;
      const restW = apps.length * BASE + (apps.length - 1) * GAP + PAD * 2;
      return w / 2 - restW / 2 + PAD + i * (BASE + GAP) + BASE / 2;
    },
    [apps.length],
  );

  // One loop eases every icon toward its size. Smoothing (not a spring) is
  // what the real dock does: it follows the hand, it never wobbles.
  const tick = useCallback(
    (now: number) => {
      const dt = Math.min(48, now - (last.current || now));
      last.current = now;
      const k = 1 - Math.exp(-dt / 55);
      const x = target.current;
      const big = reduced.current ? BASE : max;
      const sigma = (BASE + GAP) * 1.1;
      let moving = false;
      apps.forEach((_, i) => {
        const d = x === null ? Infinity : x - restCentre(i);
        const want = BASE + (big - BASE) * Math.exp(-(d * d) / (2 * sigma * sigma));
        const cur = sizes.current[i] ?? BASE;
        const next = Math.abs(want - cur) < 0.05 ? want : cur + (want - cur) * k;
        if (next !== want) moving = true;
        sizes.current[i] = next;
        const el = els.current[i];
        if (el) el.style.setProperty("--s", `${next.toFixed(2)}px`);
      });
      frame.current = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last.current = 0;
    },
    [apps, max, restCentre],
  );

  const aim = useCallback(
    (x: number | null) => {
      target.current = x;
      if (!frame.current) frame.current = requestAnimationFrame(tick);
    },
    [tick],
  );

  // A new magnify value (from the controls) re-runs the loop once.
  useEffect(() => aim(target.current), [aim]);
  // ...and is shown at once: the middle icon swells to it for a moment, then the dock goes back to what it was doing.
  const peek = useRef(0);
  const peekX = useRef<number | null>(null);
  const shownMagnify = useRef(magnify);
  useEffect(() => {
    if (shownMagnify.current === magnify) return;
    shownMagnify.current = magnify;
    if (reduced.current || apps.length === 0) return;
    peek.current = performance.now() + 1400;
    if (auto.current || (target.current !== null && target.current !== peekX.current)) return; // the demo shows it; a person is on it
    const x = restCentre(Math.floor(apps.length / 2));
    peekX.current = x;
    aim(x);
    const id = window.setTimeout(() => {
      if (!auto.current && target.current === x && performance.now() >= peek.current) aim(null);
    }, 1450);
    timers.current.push(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [magnify]);

  const pointerX = (clientX: number) => {
    const el = root.current!;
    const r = el.getBoundingClientRect();
    const scale = r.width / (el.offsetWidth || 1); // the gallery may draw it smaller
    return (clientX - r.left) / scale;
  };

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const press = (i: number) => {
    const app = apps[i];
    const quiet = auto.current; // the idle demo pressing, not a person
    if (!app || bouncing.includes(app.id)) return;
    if (open.includes(app.id)) {
      // Quitting: so the next visitor can launch it again.
      if (!quiet) blip({ f: 700, to: 420, d: 0.05, g: 0.03 });
      setOpen((o) => o.filter((id) => id !== app.id));
      if (!quiet) setSaid(`${app.name} quit`);
      if (front === app.id) setFront(open.filter((id) => id !== app.id).slice(-1)[0] ?? "");
      return;
    }
    setFront(app.id);
    if (!quiet) setSaid(`Opening ${app.name}`);
    // a click, then a soft landing at the bottom of each of the two bounces
    if (!quiet) blip({ f: 2400, noise: true, d: 0.018, g: 0.04 });
    if (!reduced.current && !quiet) {
      blip({ f: 260, to: 170, d: 0.05, g: 0.045, at: (BOUNCE_MS * 0.5) / 1000 });
      blip({ f: 240, to: 160, d: 0.05, g: 0.03, at: BOUNCE_MS / 1000 });
    }
    if (reduced.current) {
      setOpen((o) => [...o, app.id]);
      onLaunch?.(app);
      return;
    }
    setBouncing((b) => [...b, app.id]);
    later(() => {
      setBouncing((b) => b.filter((id) => id !== app.id));
      setOpen((o) => (o.includes(app.id) ? o : [...o, app.id]));
      if (quiet) return;
      setSaid(`${app.name} is open`);
      onLaunch?.(app);
    }, BOUNCE_MS);
  };

  // IDLE DEMO. While it's on screen and nobody is on it, an unseen pointer
  // glides in from one side, the icons swell in a wave under it, it stops on
  // an app and opens (or quits) it, then glides out the other side. The next
  // pass comes back the other way, to another app. Remove with autoplay={false}.
  const idle = useIdle(root, autoplay);
  // the latest press / aim / restCentre, so the loop below never restarts mid-pass
  const live = useRef({ press, aim, restCentre });
  live.current = { press, aim, restCentre };
  const pass = useRef(0);
  useEffect(() => {
    if (!idle || apps.length === 0) return;
    auto.current = true;
    const n = apps.length;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const IN = 1500, STAY = 1650, OUT = 1300, REST = 900; // ms
    let raf = 0;
    let t0 = performance.now();
    let pressed = false;
    let shown: number | null = null;
    const show = (i: number | null) => {
      if (i !== shown) setHover((shown = i));
    };
    const loop = (now: number) => {
      const { aim, restCentre } = live.current;
      const stops = [3, 5, 1, 4, 2, 6, 0].filter((i) => i < n);
      const stop = stops[pass.current % stops.length] ?? 0;
      const ltr = pass.current % 2 === 0;
      const off = BASE * 2.6; // far enough off either end that everything is at rest
      const a = ltr ? restCentre(0) - off : restCentre(n - 1) + off;
      const b = ltr ? restCentre(n - 1) + off : restCentre(0) - off;
      const mid = restCentre(stop);
      const t = now - t0;
      let x: number | null;
      if (t < IN) x = a + (mid - a) * ease(t / IN);
      else if (t < IN + STAY) {
        x = mid;
        if (!pressed && t > IN + 260) {
          pressed = true;
          live.current.press(stop);
        }
      } else if (t < IN + STAY + OUT) x = mid + (b - mid) * ease((t - IN - STAY) / OUT);
      else x = null;
      if (t >= IN + STAY + OUT + REST) {
        pass.current += 1;
        pressed = false;
        t0 = now;
      }
      // the label shows over the icon the pointer is on
      let on: number | null = null;
      if (x !== null) for (let i = 0; i < n; i++) if (Math.abs(x - restCentre(i)) <= (BASE + GAP) / 2) on = i;
      if (now < peek.current) {
        x = restCentre(Math.floor(n / 2));
        on = Math.floor(n / 2);
      }
      show(on);
      aim(x);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      auto.current = false;
      setHover(null);
      live.current.aim(null);
    };
  }, [idle, apps.length]);

  const frontName = apps.find((a) => a.id === front)?.name ?? "Harbor";

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="mdk"
        style={
          {
            "--sky0": wall.sky[0],
            "--sky1": wall.sky[1],
            "--sky2": wall.sky[2],
            "--base": `${BASE}px`,
            "--gap": `${GAP}px`,
            "--pad": `${PAD}px`,
          } as CSSProperties
        }
      >
        <Wallpaper uid={uid} wall={wall} />

        <div className="mdk-menubar" aria-hidden>
          <span className="mdk-mark">
            <svg width="12" height="12" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 1 0 0 20V2z" fill="currentColor" />
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </span>
          <b key={frontName} className="mdk-front">
            {frontName}
          </b>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span className="mdk-clock">Fri 23 Oct 9:41</span>
        </div>

        <div
          className="mdk-bar"
          role="toolbar"
          aria-label="Dock"
          onPointerMove={(e) => {
            auto.current = false;
            aim(pointerX(e.clientX));
          }}
          onPointerLeave={() => {
            setHover(null);
            aim(null);
          }}
        >
          {apps.map((app, i) => {
            const isOpen = open.includes(app.id);
            const isBouncing = bouncing.includes(app.id);
            return (
              <button
                key={app.id}
                ref={(el) => {
                  els.current[i] = el;
                }}
                type="button"
                className="mdk-app"
                tabIndex={i === focus ? 0 : -1}
                data-hover={hover === i}
                data-bounce={isBouncing}
                aria-label={`${app.name}${isOpen ? ", running" : ""}`}
                onPointerEnter={() => setHover(i)}
                onClick={() => {
                  auto.current = false;
                  press(i);
                }}
                onFocus={(e) => {
                  setFocus(i);
                  if (e.currentTarget.matches(":focus-visible")) {
                    setHover(i);
                    aim(restCentre(i));
                  }
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                    setHover(null);
                    aim(null);
                  }
                }}
                onKeyDown={(e) => {
                  const to =
                    e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? apps.length - 1 : null;
                  if (to === null) return;
                  e.preventDefault();
                  const n = (to + apps.length) % apps.length;
                  els.current[n]?.focus();
                }}
              >
                <span className="mdk-lift">
                  <AppIcon icon={app.icon} uid={`${uid}${i}`} />
                </span>
                <span className="mdk-tip" aria-hidden>
                  {app.name}
                </span>
                <span className="mdk-dot" data-on={isOpen} aria-hidden />
              </button>
            );
          })}
        </div>
        <span className="mdk-sr" aria-live="polite">
          {said}
        </span>
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. It comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean) {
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
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            update();
          });
    if (io) io.observe(el);
    else seen = true;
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
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

function Wallpaper({ uid, wall }: { uid: string; wall: (typeof WALLPAPERS)[string] }) {
  return (
    <svg className="mdk-wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`${uid}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall.sky[0]} />
          <stop offset="0.34" stopColor={wall.mid} />
          <stop offset="0.62" stopColor={wall.sky[1]} />
          <stop offset="1" stopColor={wall.sky[2]} />
        </linearGradient>
        <radialGradient id={`${uid}glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={wall.sun} stopOpacity="0.55" />
          <stop offset="1" stopColor={wall.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${uid}sky)`} />
      <circle cx="262" cy="150" r="90" fill={`url(#${uid}glow)`} />
      <circle cx="262" cy="150" r="34" fill={wall.sun} />
      <path d="M0 168 C 60 140 110 150 170 162 S 300 128 400 146 V260 H0z" fill={wall.hills[0]} />
      <path d="M0 196 C 70 170 150 176 220 190 S 340 170 400 182 V260 H0z" fill={wall.hills[1]} />
      <path d="M0 222 C 90 206 170 212 250 222 S 360 210 400 214 V260 H0z" fill={wall.hills[2]} />
    </svg>
  );
}

/* Seven original app icons, each its own little product. Drawn on a
   100 × 100 grid with the squircle inside, so they scale crisply. */
function AppIcon({ icon, uid }: { icon: Icon; uid: string }) {
  const g = (n: string) => `${uid}${n}`;
  const u = (n: string) => `url(#${g(n)})`;
  const tile = (fill: string, extra?: ReactNode) => (
    <>
      <rect x="4" y="4" width="92" height="92" rx="22" fill={fill} />
      {extra}
      <rect x="4.5" y="4.5" width="91" height="91" rx="21.5" fill="none" stroke="rgba(255,255,255,.28)" />
    </>
  );
  let body: ReactNode = null;
  switch (icon) {
    case "files":
      body = (
        <>
          <defs>
            <linearGradient id={g("f")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3fc1f0" />
              <stop offset="1" stopColor="#0a84c6" />
            </linearGradient>
          </defs>
          {tile(u("f"))}
          <path d="M22 34a6 6 0 0 1 6-6h16l7 7h21a6 6 0 0 1 6 6v4H22z" fill="#d5f1ff" />
          <rect x="22" y="40" width="56" height="34" rx="6" fill="#fff" />
          <rect x="22" y="40" width="56" height="5" fill="#e3f5ff" />
        </>
      );
      break;
    case "calendar":
      body = (
        <>
          {tile("#fff")}
          <path d="M4 26a22 22 0 0 1 22-22h48a22 22 0 0 1 22 22v8H4z" fill="#f2433a" />
          <text x="50" y="27" textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff" letterSpacing="2">
            OCT
          </text>
          <text x="50" y="80" textAnchor="middle" fontSize="44" fontWeight="600" fill="#1d1d1f" letterSpacing="-2">
            23
          </text>
        </>
      );
      break;
    case "music":
      body = (
        <>
          <defs>
            <linearGradient id={g("m")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff8a3d" />
              <stop offset="1" stopColor="#ff3d6e" />
            </linearGradient>
          </defs>
          {tile("#141416")}
          <circle cx="50" cy="50" r="30" fill="none" stroke={u("m")} strokeWidth="5" />
          <circle cx="50" cy="50" r="19" fill="none" stroke={u("m")} strokeWidth="5" opacity=".7" />
          <circle cx="50" cy="50" r="8" fill={u("m")} />
        </>
      );
      break;
    case "maps":
      body = (
        <>
          {tile("#9fdc8c")}
          <path d="M4 62 C 28 54 44 70 66 60 S 90 50 96 54 V74 a22 22 0 0 1-22 22H26A22 22 0 0 1 4 74z" fill="#5ab4f2" />
          <path d="M30 4 L 52 96" stroke="#fff" strokeWidth="7" />
          <path d="M4 40 L 96 30" stroke="#ffd34d" strokeWidth="6" />
          <path d="M66 20a13 13 0 0 1 13 13c0 10-13 22-13 22s-13-12-13-22a13 13 0 0 1 13-13z" fill="#ff4f3f" stroke="#fff" strokeWidth="3" />
          <circle cx="66" cy="33" r="4.5" fill="#fff" />
        </>
      );
      break;
    case "weather":
      body = (
        <>
          <defs>
            <linearGradient id={g("w")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2d8cff" />
              <stop offset="1" stopColor="#7cc6ff" />
            </linearGradient>
          </defs>
          {tile(u("w"))}
          <circle cx="60" cy="38" r="17" fill="#ffd23f" />
          <path d="M28 74a14 14 0 0 1 3-27.6A18 18 0 0 1 65 50a12 12 0 0 1 0 24z" fill="#fff" />
        </>
      );
      break;
    case "notes":
      body = (
        <>
          {tile("#ffd23f")}
          <path d="M26 72 L 62 30 L 72 39 L 36 81 L 24 84z" fill="#1d1d1f" />
          <path d="M62 30 L 67 24 a5 5 0 0 1 7 0 l3 3 a5 5 0 0 1 0 7 L 72 39z" fill="#ff6a3d" />
          <path d="M26 72 L 36 81 L 24 84z" fill="#ffd23f" opacity=".55" />
        </>
      );
      break;
    case "terminal":
      body = (
        <>
          <defs>
            <clipPath id={g("t")}>
              <rect x="4" y="4" width="92" height="92" rx="22" />
            </clipPath>
          </defs>
          {tile("#1b1d20", <rect x="4" y="4" width="92" height="19" fill="#34383d" clipPath={u("t")} />)}
          <circle cx="19" cy="13.5" r="3.2" fill="#ff5f57" />
          <circle cx="29" cy="13.5" r="3.2" fill="#febc2e" />
          <circle cx="39" cy="13.5" r="3.2" fill="#28c840" />
          <path d="M26 44 L 40 54 L 26 64" fill="none" stroke="#3ef08a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 66 H 70" stroke="#3ef08a" strokeWidth="7" strokeLinecap="round" />
        </>
      );
      break;
  }
  return (
    <svg className="mdk-icon" viewBox="0 0 100 100" aria-hidden>
      {body}
    </svg>
  );
}

const css = `
.mdk {
  position: relative;
  width: 400px;
  height: 260px;
  border-radius: 18px;
  overflow: hidden;
  isolation: isolate;
  font-family: inherit;
  color: #fff;
  background: var(--sky1);
  box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 24px 48px -28px rgba(0,0,0,.55);
  -webkit-tap-highlight-color: transparent;
}
.mdk-wall { position: absolute; inset: 0; width: 100%; height: 100%; display: block; z-index: -1; }

.mdk-menubar {
  display: flex; align-items: center; gap: 13px;
  height: 24px; padding: 0 12px;
  font-size: 11.5px; line-height: 1; letter-spacing: -0.005em;
  background: rgba(0,0,0,.16);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  box-shadow: inset 0 -1px 0 rgba(255,255,255,.08);
  text-shadow: 0 1px 1px rgba(0,0,0,.18);
  white-space: nowrap;
}
.mdk-menubar span { opacity: .92; }
.mdk-mark { display: grid; place-items: center; }
.mdk-mark svg { display: block; }
.mdk-front { font-weight: 600; animation: mdk-in 260ms cubic-bezier(.3,1.3,.5,1); }
.mdk-clock { margin-left: auto; font-variant-numeric: tabular-nums; }
@keyframes mdk-in { from { opacity: 0; transform: translateY(5px); } }

/* The bar: a fixed height, icons sit on its floor and grow up out of it.
   Its width is just its icons, so it widens with them, from the centre. */
.mdk-bar {
  position: absolute; left: 50%; bottom: 8px;
  transform: translateX(-50%);
  display: flex; align-items: flex-end; gap: var(--gap);
  height: calc(var(--base) + 13px);
  padding: 0 var(--pad) 8px;
  box-sizing: border-box;
  border-radius: 16px;
  background: rgba(255,255,255,.26);
  -webkit-backdrop-filter: blur(18px) saturate(1.6); backdrop-filter: blur(18px) saturate(1.6);
  box-shadow:
    inset 0 0 0 1px rgba(255,255,255,.32),
    inset 0 1px 0 rgba(255,255,255,.4),
    0 0 0 1px rgba(0,0,0,.12),
    0 12px 28px -12px rgba(0,0,0,.55);
  touch-action: pan-y;
}
.mdk-bar::before { content: ""; position: absolute; left: 0; right: 0; bottom: 100%; height: 34px; } /* keeps the hover alive above the bar */

.mdk-app {
  --s: var(--base);
  position: relative;
  flex: none;
  width: var(--s); height: var(--s);
  padding: 0; margin: 0; border: 0;
  background: none; color: inherit; font: inherit;
  cursor: default;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.mdk-lift { display: block; width: 100%; height: 100%; transform-origin: 50% 100%; transition: transform 160ms ease; }
.mdk-app:active .mdk-lift { transform: scale(.94); filter: brightness(.82); }
.mdk-icon { display: block; width: 100%; height: 100%; filter: drop-shadow(0 2px 2.5px rgba(0,0,0,.28)); }
.mdk-icon text { font-family: inherit; }
.mdk-app:focus-visible .mdk-lift::after {
  content: ""; position: absolute; inset: -3px; border-radius: 28%;
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(0,0,0,.35);
}
.mdk-lift { position: relative; }

/* Launch: two bounces, the second lower, landing soft. */
.mdk-app[data-bounce="true"] .mdk-lift { animation: mdk-bounce ${BOUNCE_MS}ms cubic-bezier(.3,0,.4,1); }
@keyframes mdk-bounce {
  0%   { transform: translateY(0); }
  22%  { transform: translateY(-24px); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  44%  { transform: translateY(0) scale(1.03, .96); animation-timing-function: cubic-bezier(.2,.6,.4,1); }
  64%  { transform: translateY(-13px); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  84%  { transform: translateY(0) scale(1.02, .98); }
  100% { transform: translateY(0); }
}

.mdk-tip {
  position: absolute; left: 50%; bottom: calc(100% + 10px);
  padding: 5px 9px 6px;
  border-radius: 7px;
  background: rgba(28,28,30,.86);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), 0 6px 16px -6px rgba(0,0,0,.5);
  font-size: 12px; font-weight: 500; line-height: 1; white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, 4px);
  transition: opacity 90ms ease, transform 90ms ease;
}
.mdk-tip::after {
  content: ""; position: absolute; left: 50%; top: 100%;
  margin-left: -5px;
  border: 5px solid transparent; border-top-color: rgba(28,28,30,.86);
}
.mdk-app[data-hover="true"] .mdk-tip {
  opacity: 1; transform: translate(-50%, 0);
  transition: opacity 140ms ease 40ms, transform 220ms cubic-bezier(.3,1.4,.5,1) 40ms;
}

.mdk-dot {
  position: absolute; left: 50%; top: calc(100% + 3px);
  width: 4px; height: 4px; margin-left: -2px;
  border-radius: 50%;
  background: rgba(255,255,255,.95);
  box-shadow: 0 0 4px rgba(255,255,255,.6);
  opacity: 0; transform: scale(0);
  transition: opacity 160ms ease, transform 160ms ease;
}
.mdk-dot[data-on="true"] { opacity: 1; transform: scale(1); transition: opacity 200ms ease, transform 360ms cubic-bezier(.3,1.6,.5,1); }

.mdk-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .mdk-app[data-bounce="true"] .mdk-lift { animation: none; }
  .mdk-front { animation: none; }
  .mdk-tip, .mdk-app[data-hover="true"] .mdk-tip { transform: translate(-50%, 0); transition: opacity 120ms ease; }
  .mdk-dot, .mdk-dot[data-on="true"] { transform: none; transition: opacity 160ms ease; }
}
`;
