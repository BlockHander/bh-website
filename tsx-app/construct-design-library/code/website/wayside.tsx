"use client";
// Construct Design · wayside. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wayside

/**
 * WAYSIDE · website hero
 *
 * The first screen of a focus timer that works in stretches between stations.
 * The whole page is the window of an old cream-and-green railcar: enamel wall,
 * a brass frame, a leather strap under it, and the coast going by outside.
 * The page's words are written on the glass.
 *
 * The train is moving. Behind the frame the view is four pictures at four
 * distances, each sliding past at its own speed: the sea and a far headland
 * with a lighthouse (slow), the dunes (faster), telegraph poles with their
 * wires rising and falling (fast) and the trackside grass as a blur (fastest).
 * The carriage ticks over a rail joint about once a second, a faint reflection
 * of the carriage lies on the glass, and every few seconds the train goes
 * under a bridge: the glass goes dark for half a second, the reflection comes
 * up, the words turn to lamp light, and the day comes back. A band of light
 * keeps travelling through the headline's letters.
 *
 * Lean left or right (move the pointer) and the frame slides against the view,
 * the way it does when you move your head at a window. "Get a seat" punches a
 * ticket.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Wayside />
 *   <Wayside light="gold" speed={1.4} onJoin={(email) => addToList(email)} />
 *
 * Props
 *   brand      the wordmark                               "Wayside"
 *   headline   the sentence ("\n" breaks it)              "One thing done\nbefore the next station."
 *   line       the lines under it                         (see below)
 *   badge      the small line above it                    "12,400 people on board today"
 *   cta        the button in the email field              "Get a seat"
 *   railcar    the carriage wall, its window cut out      "/design/websites/wayside/railcar.webp"
 *   railcarTall the same wall with one tall window (phone) "/design/websites/wayside/railcar-tall.webp"
 *   coast      sea, sky and headland, made to repeat      "/design/websites/wayside/coast.webp"
 *   dunes      the dunes, cut out, made to repeat         "/design/websites/wayside/dunes.webp"
 *   verge      the trackside grass, cut out and blurred   "/design/websites/wayside/verge.webp"
 *   light      the time of day: "noon" | "gold" | "dusk"  "noon"
 *   speed      how fast the train goes, 1 is its own pace 1
 *   autoplay   the bridge, the lean and the clock run by themselves   true
 *   sound      two small clicks when a ticket is punched  true
 *   onJoin     called with the email when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the wall has one tall
 * window that fills the screen, with the words inside it.
 * Everything pauses off screen and in a hidden tab.
 * Keyboard: the links, the email field and the button are real ones (Tab,
 * Enter).
 * Reduced motion: the train stands in the same view, finished and still. The
 * button still punches the ticket, without travel.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The train itself never makes a sound.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";

type Props = {
  brand?: string;
  headline?: string;
  line?: string;
  badge?: string;
  cta?: string;
  railcar?: string;
  railcarTall?: string;
  coast?: string;
  dunes?: string;
  verge?: string;
  light?: "noon" | "gold" | "dusk";
  speed?: number;
  autoplay?: boolean;
  sound?: boolean;
  onJoin?: (email: string) => void;
};

/** The line: where the stretch you are on ends. */
const STOPS = ["Saltmarsh Halt", "Gull Point", "Lantern Bay", "Dunmore Sands"];
const STRETCH = 25 * 60; // seconds in one stretch
const START_LEFT = 18 * 60 + 42; // what the clock shows when the page opens

/** One trip under a bridge, in milliseconds: when the first one comes, how often, how long its shadow takes to cross,
    and when inside that crossing the glass is fully dark (the words turn to lamp light for that long). */
const BRIDGE = { first: 3800, every: 9000, pass: 1200, darkFrom: 250, darkTo: 880 };

/* ------------------------------------------------------------------ sound
   Two tiny synthesized clicks, made in the browser. Silent when `sound` is
   false, when <html data-cd-mute="1">, and until the visitor has interacted.
   Delete this hook and its call to make the page silent. */
function usePunch(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      [
        { at: 0, f: 1500, to: 420, d: 0.03 },
        { at: 0.085, f: 900, to: 260, d: 0.045 },
      ].forEach((b) => {
        const t = a.currentTime + b.at;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.05, t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + b.d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "square";
        o.frequency.setValueAtTime(b.f, t);
        o.frequency.exponentialRampToValueAtTime(b.to, t + b.d);
        o.connect(amp);
        o.start(t);
        o.stop(t + b.d + 0.01);
      });
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** One telegraph pole, drawn as it looks at speed: soft at the edges. */
function Pole({ at }: { at: number }) {
  return (
    <span className="wys-pole" style={{ "--wys-at": at } as CSSProperties}>
      <b />
      <b />
    </span>
  );
}

export default function Wayside({
  brand = "Wayside",
  headline = "One thing done\nbefore the next station.",
  line = "Wayside turns your work into a journey. Pick one task, pick a stretch, and the world stays outside the glass until you arrive.",
  badge = "12,400 people on board today",
  cta = "Get a seat",
  railcar = "/design/websites/wayside/railcar.webp",
  railcarTall = "/design/websites/wayside/railcar-tall.webp",
  coast = "/design/websites/wayside/coast.webp",
  dunes = "/design/websites/wayside/dunes.webp",
  verge = "/design/websites/wayside/verge.webp",
  light = "noon",
  speed = 1,
  autoplay = true,
  sound = true,
  onJoin,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const fieldId = useId();
  const [live, setLive] = useState(true); // on screen, tab showing
  const [bridge, setBridge] = useState(false); // a bridge's shadow is crossing the glass
  const [dark, setDark] = useState(false); // the glass is fully dark
  const [trip, setTrip] = useState({ left: START_LEFT, stop: 0 }); // seconds to the next station, and which one
  const { left, stop } = trip;
  const [email, setEmail] = useState("");
  const [punched, setPunched] = useState(false);
  const punch = usePunch(sound);
  const k = Math.min(2.5, Math.max(0.3, speed || 1));

  // On screen, and the tab showing: otherwise everything waits.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let seen = true;
    const sync = () => setLive(seen && !document.hidden);
    const io = new IntersectionObserver(([x]) => {
      seen = x.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // The lean: the pointer is your head at the window. Left alone, the carriage sways it for you.
  useEffect(() => {
    const el = root.current;
    if (!el || !live) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let want = 0;
    let have = 0;
    let shown = 99;
    let touched = -1e9;
    const t0 = performance.now();
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      want = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      touched = performance.now();
    };
    const leave = () => {
      touched = performance.now() - 4500; // the sway comes back a moment after the pointer has gone
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const t = (now - t0) / 1000;
      const own = autoplay && now - touched > 6000;
      const aim = own ? 0.62 * Math.sin(t * 0.52) + 0.24 * Math.sin(t * 1.31 + 1) : want;
      have += (aim - have) * (own ? 0.03 : 0.085);
      const v = Math.round(have * 1000) / 1000;
      if (v !== shown) {
        shown = v;
        el.style.setProperty("--wys-lean", String(v));
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [live, autoplay]);

  // The bridge: every few seconds the glass goes dark for a moment.
  useEffect(() => {
    if (!live || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const go = () => {
      setBridge(true);
      timers.length = 0;
      timers.push(
        window.setTimeout(() => setDark(true), BRIDGE.darkFrom / k),
        window.setTimeout(() => setDark(false), BRIDGE.darkTo / k),
        window.setTimeout(() => setBridge(false), BRIDGE.pass / k),
        window.setTimeout(go, BRIDGE.every / k),
      );
    };
    timers.push(window.setTimeout(go, BRIDGE.first));
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      setBridge(false);
      setDark(false);
    };
  }, [live, autoplay, k]);

  // The clock to the next station.
  useEffect(() => {
    if (!live || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setTrip((t) => (t.left > 1 ? { left: t.left - 1, stop: t.stop } : { left: STRETCH, stop: (t.stop + 1) % STOPS.length }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [live, autoplay]);

  // A punched ticket shows for a moment, then the field is back for the next visitor (remove this to keep it).
  useEffect(() => {
    if (!punched) return;
    const id = window.setTimeout(() => {
      setPunched(false);
      setEmail("");
    }, 2800);
    return () => window.clearTimeout(id);
  }, [punched]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (punched) return;
    setPunched(true);
    punch();
    onJoin?.(email);
  };

  const vars = {
    "--wys-car": `url("${railcar}")`,
    "--wys-car-tall": `url("${railcarTall}")`,
    "--wys-coast": `url("${coast}")`,
    "--wys-dunes": `url("${dunes}")`,
    "--wys-verge": `url("${verge}")`,
    "--wys-d-coast": `${r2(114.7 / k)}s`,
    "--wys-d-dunes": `${r2(12.95 / k)}s`,
    "--wys-d-poles": `${r2(4.5 / k)}s`,
    "--wys-d-verge": `${r2(2.46 / k)}s`,
    "--wys-d-joint": `${r2(1.18 / Math.sqrt(k))}s`,
    "--wys-d-bridge": `${r2(BRIDGE.pass / k / 1000)}s`,
  } as CSSProperties;

  const lines = headline.split("\n");
  const done = Math.round((1 - left / STRETCH) * 1000) / 10;

  return (
    <section ref={root} className="wys-root" data-live={live} data-bridge={bridge} data-dark={dark} data-light={light} data-punched={punched} style={vars}>
      <style>{css}</style>
      <div className="wys-stage">
        <div className="wys-scene">
          <div className="wys-joint">
            <div className="wys-car">
              {/* what is outside: four distances, each passing at its own speed */}
              <div className="wys-view" aria-hidden>
                <div className="wys-world">
                  <div className="wys-l wys-coast">
                    <i />
                  </div>
                  <div className="wys-l wys-dunes">
                    <i />
                  </div>
                  <div className="wys-l wys-poles">
                    <i>
                      {[0, 3600].map((o) => (
                        <span key={o} className="wys-span" style={{ "--wys-o": o } as CSSProperties}>
                          <svg viewBox="0 0 3600 200" preserveAspectRatio="none">
                            <path d="M-300 30 Q600 104 1500 30 Q2400 104 3300 30 Q4200 104 5100 30" />
                            <path d="M-300 42 Q600 122 1500 42 Q2400 122 3300 42 Q4200 122 5100 42" />
                            <path d="M-300 62 Q600 148 1500 62 Q2400 148 3300 62 Q4200 148 5100 62" />
                          </svg>
                          <Pole at={1500} />
                          <Pole at={3300} />
                        </span>
                      ))}
                    </i>
                  </div>
                  <div className="wys-l wys-verge">
                    <i />
                  </div>
                  <span className="wys-tone" />
                </div>
                <span className="wys-bridge" />
                <span className="wys-mirror" />
                <span className="wys-sheen" />
              </div>
              <div className="wys-wall" aria-hidden />

              {/* the page, written on the glass */}
              <div className="wys-pane">
                <header className="wys-nav">
                  <a className="wys-brand" href="#" onClick={(e) => e.preventDefault()} aria-label={brand}>
                    <svg viewBox="0 0 28 28" aria-hidden>
                      <path d="M3 21 C8 9 20 9 25 21" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                      <path d="M7.4 21.6 L9 18.4 M12.4 21.6 L12.8 17 M15.6 21.6 L15.2 17 M20.6 21.6 L19 18.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="14" cy="6.2" r="2.3" fill="currentColor" />
                    </svg>
                    <span>{brand}</span>
                  </a>
                  <nav className="wys-links" aria-label="Main">
                    <a href="#" onClick={(e) => e.preventDefault()}>How it works</a>
                    <a href="#" onClick={(e) => e.preventDefault()}>Stretches</a>
                    <a href="#" onClick={(e) => e.preventDefault()}>Teams</a>
                    <a href="#" onClick={(e) => e.preventDefault()}>Journal</a>
                  </nav>
                  <a className="wys-board" href="#" onClick={(e) => e.preventDefault()}>
                    Board now
                  </a>
                </header>

                <p className="wys-badge">
                  <i />
                  {badge}
                </p>
                <h1 className="wys-h1">
                  {lines.map((l, i) => (
                    <span key={i}>{l}</span>
                  ))}
                </h1>
                <p className="wys-line">{line}</p>

                <form className="wys-field" onSubmit={submit}>
                  <label className="wys-sr" htmlFor={fieldId}>
                    Your email
                  </label>
                  <input
                    id={fieldId}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={punched}
                  />
                  <span className="wys-ticket" aria-hidden={!punched}>
                    <b>Seat 14A</b> is yours. First stop {STOPS[stop]}.
                  </span>
                  <button type="submit" className="wys-go">
                    <span>{cta}</span>
                    <span aria-hidden>
                      <svg viewBox="0 0 16 16">
                        <path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      On board
                    </span>
                  </button>
                  <i className="wys-chad" aria-hidden />
                </form>
                <p className="wys-live" aria-live="off">
                  <i />
                  <span>Stretch {stop + 2} of 5</span>
                  <span className="wys-track">
                    <b style={{ width: `${done}%` }} />
                  </span>
                  <span>
                    <b>{clock(left)}</b> to {STOPS[stop]}
                  </span>
                </p>
                <p className="wys-sr" role="status">
                  {punched ? "Ticket punched. Seat 14A is yours." : ""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap");

.wys-root {
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #e9e2cb; color: #0f232b;
  font-family: "Onest", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
  --wys-lean: 0;
  --wys-ink: #0f232b;
}
.wys-root *, .wys-root *::before, .wys-root *::after { box-sizing: border-box; }
.wys-root a { color: inherit; text-decoration: none; }
.wys-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* THE STAGE: the wall is a 3:2 picture laid over the page like a cover, a little
   oversize so it can lean. Every measure inside is a share of its width:
   --wys-u is one design pixel of the world, --wys-t one of the type. */
.wys-stage {
  position: absolute; inset: 0;
  --wys-h: max(640px, var(--design-h, 100svh));
  --wys-sw: max(103.5cqi, calc(var(--wys-h) * 1.5525));
  --wys-sh: calc(var(--wys-sw) / 1.5);
  --wys-u: calc(var(--wys-sw) / 1490.4);
  --wys-t: var(--wys-u);
  /* the window in the wall, as shares of the picture */
  --wys-wx: 16.54%; --wys-ww: 66.73%; --wys-wy: 10.55%; --wys-wh: 58.69%;
  /* the horizon, from the top of the view */
  --wys-hz: calc(var(--wys-u) * 378);
  /* how far above the horizon the wires hang */
  --wys-wire: 392;
  /* where the reflection of the far wall lies: half a window along, and lifted to the view's own top */
  --wys-mx: 41%; --wys-my: -0.0955;
  --wys-wall: var(--wys-car);
}
.wys-scene {
  position: absolute;
  left: calc((100cqi - var(--wys-sw)) / 2);
  top: calc((var(--wys-h) - var(--wys-sh)) * 0.3);
  width: var(--wys-sw); height: var(--wys-sh);
}
.wys-joint, .wys-car { position: absolute; inset: 0; }
.wys-joint { animation: wys-joint var(--wys-d-joint) linear infinite; will-change: transform; }
.wys-car { transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * -13), 0, 0); will-change: transform; }
.wys-wall { position: absolute; inset: 0; background: var(--wys-wall) center / 100% 100% no-repeat; pointer-events: none; }

/* THE VIEW: a band behind the wall, as tall as the windows. */
.wys-view {
  position: absolute; left: 0; right: 0;
  top: calc(var(--wys-wy) - 1%); height: calc(var(--wys-wh) + 2%);
  overflow: hidden; background: #9cc7e6;
}
.wys-world { position: absolute; inset: 0; }
.wys-l { position: absolute; left: calc(var(--wys-u) * -40); right: calc(var(--wys-u) * -40); pointer-events: none; will-change: transform; }
.wys-l > i { position: absolute; left: 0; top: 0; height: 100%; display: block; background-repeat: repeat-x; will-change: transform; animation: wys-run linear infinite; }

.wys-coast { top: calc(var(--wys-hz) - var(--wys-u) * 515); height: calc(var(--wys-u) * 780); transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * 13), 0, 0); }
.wys-coast > i { --wys-w: calc(var(--wys-u) * 1376); width: calc(100% + var(--wys-w)); background-image: var(--wys-coast); background-size: var(--wys-w) 100%; animation-duration: var(--wys-d-coast); }

.wys-dunes { top: calc(var(--wys-hz) + var(--wys-u) * 16); height: calc(var(--wys-u) * 384); transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * 11.5), 0, 0); }
.wys-dunes > i { --wys-w: calc(var(--wys-u) * 1100.8); width: calc(100% + var(--wys-w)); background-image: var(--wys-dunes); background-size: var(--wys-w) 100%; animation-duration: var(--wys-d-dunes); }

.wys-verge { top: calc(var(--wys-hz) - var(--wys-u) * 52); height: calc(var(--wys-u) * 440); transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * 8.5), 0, 0); }
.wys-verge > i { --wys-w: calc(var(--wys-u) * 1376); width: calc(100% + var(--wys-w)); background-image: var(--wys-verge); background-size: var(--wys-w) 100%; animation-duration: var(--wys-d-verge); }

/* telegraph poles and their wires: two to a span, the span passes twice */
.wys-poles { top: 0; bottom: 0; transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * 9.5), 0, 0); }
.wys-poles > i { --wys-w: calc(var(--wys-u) * 3600); width: calc(var(--wys-w) * 2); animation-duration: var(--wys-d-poles); }
.wys-span { position: absolute; top: 0; bottom: 0; left: calc(var(--wys-u) * var(--wys-o)); width: calc(var(--wys-u) * 3600); }
.wys-span svg { position: absolute; left: 0; top: calc(var(--wys-hz) - var(--wys-u) * var(--wys-wire)); width: 100%; height: calc(var(--wys-u) * 200); overflow: visible; }
.wys-span path { fill: none; stroke: rgba(22, 30, 30, 0.5); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
.wys-pole {
  position: absolute; top: calc(var(--wys-hz) - var(--wys-u) * (var(--wys-wire) - 18)); bottom: 0;
  left: calc(var(--wys-u) * (var(--wys-at) - 17)); width: calc(var(--wys-u) * 34);
  background: linear-gradient(90deg, rgba(52, 40, 30, 0) 0%, rgba(52, 40, 30, 0.86) 34%, rgba(38, 30, 24, 0.9) 66%, rgba(38, 30, 24, 0) 100%);
}
.wys-pole b {
  position: absolute; left: 50%; top: calc(var(--wys-u) * 8); width: calc(var(--wys-u) * 150); height: calc(var(--wys-u) * 8);
  margin-left: calc(var(--wys-u) * -75); border-radius: 99px;
  background: linear-gradient(90deg, rgba(46, 36, 28, 0), rgba(46, 36, 28, 0.82) 22%, rgba(46, 36, 28, 0.82) 78%, rgba(46, 36, 28, 0));
}
.wys-pole b + b { top: calc(var(--wys-u) * 40); width: calc(var(--wys-u) * 118); margin-left: calc(var(--wys-u) * -59); }

/* the time of day lies over the world, under the glass */
.wys-tone { position: absolute; inset: 0; opacity: 0; pointer-events: none; }
.wys-root[data-light="gold"] .wys-tone { opacity: 1; background: linear-gradient(105deg, rgba(255, 176, 74, 0.62), rgba(255, 138, 92, 0.3) 46%, rgba(255, 214, 150, 0.16)); mix-blend-mode: soft-light; }
.wys-root[data-light="gold"] .wys-world { filter: saturate(1.12) sepia(0.22); }
.wys-root[data-light="dusk"] .wys-tone { opacity: 1; background: linear-gradient(180deg, rgba(34, 40, 96, 0.72), rgba(120, 70, 120, 0.5) 55%, rgba(250, 150, 110, 0.34) 64%, rgba(20, 30, 60, 0.74)); mix-blend-mode: multiply; }
.wys-root[data-light="dusk"] .wys-world { filter: saturate(0.85) brightness(0.92); }
.wys-root[data-light="dusk"] { --wys-ink: #fbf3df; }
.wys-root[data-light="dusk"] .wys-wall { filter: brightness(0.72) saturate(0.9); }

/* the bridge: one wide shadow, sent across each time data-dark turns on */
.wys-bridge {
  position: absolute; top: 0; bottom: 0; left: 100%; width: 300%;
  background: linear-gradient(90deg, rgba(7, 12, 11, 0), rgba(7, 12, 11, 0.9) 7%, rgba(9, 15, 13, 0.93) 93%, rgba(7, 12, 11, 0));
  transform: translate3d(0, 0, 0); will-change: transform; pointer-events: none;
}
.wys-root[data-bridge="true"] .wys-bridge { animation: wys-bridge var(--wys-d-bridge) linear both; }
/* the carriage, mirrored in the glass: faint by day, clear in the dark */
.wys-mirror {
  position: absolute; left: var(--wys-mx); top: calc(var(--wys-sh) * var(--wys-my)); width: 100%; height: var(--wys-sh);
  background:
    radial-gradient(calc(var(--wys-u) * 150) calc(var(--wys-u) * 60) at 22% 13%, rgba(255, 226, 170, 0.95), rgba(255, 226, 170, 0) 100%),
    radial-gradient(calc(var(--wys-u) * 150) calc(var(--wys-u) * 60) at 78% 13%, rgba(255, 226, 170, 0.95), rgba(255, 226, 170, 0) 100%),
    var(--wys-wall) center / 100% 100% no-repeat;
  transform: scaleX(-1); opacity: 0.06; filter: blur(calc(var(--wys-u) * 2.4)) saturate(0.85);
  transition: opacity 0.2s ease; pointer-events: none;
}
.wys-root[data-dark="true"] .wys-mirror { opacity: 0.42; }
.wys-sheen {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(112deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0) 72%, rgba(255, 255, 255, 0.07) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 34%);
}

/* THE PANE: the words, laid exactly over the window. */
.wys-pane {
  position: absolute; left: var(--wys-wx); width: var(--wys-ww); top: var(--wys-wy); height: var(--wys-wh);
  color: var(--wys-ink); transition: color 0.16s ease;
  display: flex; flex-direction: column; align-items: center; text-align: center;
}
.wys-root[data-dark="true"] .wys-pane { --wys-ink: #f6e9c8; }

.wys-nav {
  position: relative; width: 100%; height: calc(var(--wys-t) * 44); margin-top: calc(var(--wys-t) * 22);
  padding: 0 calc(var(--wys-t) * 34); display: flex; align-items: center; justify-content: space-between;
}
.wys-brand { display: inline-flex; align-items: center; gap: calc(var(--wys-t) * 9); font-size: calc(var(--wys-t) * 19); font-weight: 600; letter-spacing: -0.02em; }
.wys-brand svg { width: calc(var(--wys-t) * 26); height: calc(var(--wys-t) * 26); }
.wys-links {
  position: absolute; left: 50%; top: 0; height: 100%; transform: translateX(-50%);
  display: flex; align-items: center; gap: calc(var(--wys-t) * 4); padding: 0 calc(var(--wys-t) * 8);
  border-radius: 99px; background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.2));
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 calc(var(--wys-t) * 8) calc(var(--wys-t) * 24) calc(var(--wys-t) * -12) rgba(12, 40, 60, 0.35);
}
.wys-links a { padding: calc(var(--wys-t) * 8) calc(var(--wys-t) * 20); border-radius: 99px; font-size: calc(var(--wys-t) * 14); font-weight: 500; white-space: nowrap; color: color-mix(in srgb, var(--wys-ink) 86%, transparent); transition: background 0.2s ease; }
.wys-links a:hover { background: rgba(255, 255, 255, 0.4); }
.wys-root .wys-board {
  display: inline-flex; align-items: center; height: calc(var(--wys-t) * 36); padding: 0 calc(var(--wys-t) * 18);
  border-radius: 99px; background: #fbf6e6; color: #10231c; font-size: calc(var(--wys-t) * 13.5); font-weight: 600;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) inset, 0 calc(var(--wys-t) * 6) calc(var(--wys-t) * 18) calc(var(--wys-t) * -8) rgba(12, 40, 60, 0.5);
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.wys-board:hover { transform: translateY(-1px); }
.wys-root a:focus-visible, .wys-root button:focus-visible { outline: 2px solid var(--wys-ink); outline-offset: 3px; }

.wys-badge {
  margin: calc(var(--wys-t) * 46) 0 0; height: calc(var(--wys-t) * 26); padding: 0 calc(var(--wys-t) * 13) 0 calc(var(--wys-t) * 11);
  display: inline-flex; align-items: center; gap: calc(var(--wys-t) * 7);
  border-radius: 99px; font-size: calc(var(--wys-t) * 12); font-weight: 500; letter-spacing: 0.005em;
  color: #fff; background: linear-gradient(180deg, rgba(40, 70, 90, 0.42), rgba(40, 70, 90, 0.56));
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.32);
}
.wys-badge i { width: calc(var(--wys-t) * 6); height: calc(var(--wys-t) * 6); border-radius: 50%; background: #c8f27a; box-shadow: 0 0 0 calc(var(--wys-t) * 3) rgba(200, 242, 122, 0.25); animation: wys-pulse 1.8s ease-in-out infinite; }

/* a band of light travels through the letters */
.wys-h1 {
  margin: calc(var(--wys-t) * 14) 0 0; font-size: calc(var(--wys-t) * 66); line-height: 1.04; font-weight: 500; letter-spacing: -0.038em;
  color: var(--wys-ink);
  background: linear-gradient(100deg, currentColor 0%, currentColor 36%, color-mix(in srgb, currentColor 34%, transparent) 50%, currentColor 64%, currentColor 100%) 0 0 / 240% 100%;
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  animation: wys-glint var(--wys-d-poles) linear infinite;
  padding-bottom: 0.08em;
}
.wys-h1 span { display: block; white-space: nowrap; }
.wys-line {
  margin: calc(var(--wys-t) * 14) 0 0; max-width: calc(var(--wys-t) * 610); font-size: calc(var(--wys-t) * 17.5); line-height: 1.42; font-weight: 400; letter-spacing: -0.008em;
  color: color-mix(in srgb, var(--wys-ink) 84%, transparent); text-wrap: balance;
}

.wys-field {
  position: relative; margin-top: calc(var(--wys-t) * 26); width: calc(var(--wys-t) * 512); max-width: calc(100% - var(--wys-t) * 36); height: calc(var(--wys-t) * 52);
  display: flex; align-items: center; padding: 0 calc(var(--wys-t) * 7) 0 calc(var(--wys-t) * 24);
  border-radius: 99px; background: linear-gradient(180deg, rgba(22, 48, 62, 0.52), rgba(16, 38, 50, 0.66));
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 calc(var(--wys-t) * 14) calc(var(--wys-t) * 30) calc(var(--wys-t) * -14) rgba(6, 24, 34, 0.6);
}
.wys-field input {
  flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: none; padding: 0;
  font: inherit; font-size: calc(var(--wys-t) * 15.5); color: #fff; transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.wys-field input::placeholder { color: rgba(255, 255, 255, 0.78); }
.wys-field:focus-within { box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.85), 0 calc(var(--wys-t) * 14) calc(var(--wys-t) * 30) calc(var(--wys-t) * -14) rgba(6, 24, 34, 0.6); }
.wys-ticket {
  position: absolute; left: calc(var(--wys-t) * 24); right: calc(var(--wys-t) * 130); top: 0; height: 100%; display: flex; align-items: center;
  font-size: calc(var(--wys-t) * 14.5); color: rgba(255, 255, 255, 0.86); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: left;
  opacity: 0; transform: translateY(calc(var(--wys-t) * 8)); transition: opacity 0.25s ease, transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1); pointer-events: none;
}
.wys-ticket b { font-weight: 600; color: #fff; margin-right: 0.3em; }
.wys-go {
  position: relative; flex: none; height: calc(var(--wys-t) * 38); min-width: calc(var(--wys-t) * 112); padding: 0 calc(var(--wys-t) * 20);
  border: 0; border-radius: 99px; cursor: pointer; overflow: hidden;
  background: #fbf6e6; color: #10231c; font: inherit; font-size: calc(var(--wys-t) * 14); font-weight: 600;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) inset, 0 calc(var(--wys-t) * 4) calc(var(--wys-t) * 12) calc(var(--wys-t) * -4) rgba(0, 0, 0, 0.45);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s ease;
}
.wys-go:hover { transform: scale(1.03); }
.wys-go:active { transform: scale(0.96); }
.wys-go span { display: flex; align-items: center; justify-content: center; gap: calc(var(--wys-t) * 6); white-space: nowrap; transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1), opacity 0.25s ease; }
.wys-go span + span { position: absolute; inset: 0; transform: translateY(110%); opacity: 0; }
.wys-go svg { width: calc(var(--wys-t) * 14); height: calc(var(--wys-t) * 14); }
/* the punched hole, and the bit of card that falls out of it */
.wys-chad { position: absolute; right: calc(var(--wys-t) * 140); top: 50%; width: calc(var(--wys-t) * 9); height: calc(var(--wys-t) * 9); margin-top: calc(var(--wys-t) * -4.5); border-radius: 50%; background: #fbf6e6; opacity: 0; pointer-events: none; }
.wys-root[data-punched="true"] .wys-field input { opacity: 0; transform: translateY(calc(var(--wys-t) * -8)); }
.wys-root[data-punched="true"] .wys-ticket { opacity: 1; transform: none; transition-delay: 0.1s; }
.wys-root[data-punched="true"] .wys-go { background: #c8f27a; }
.wys-root[data-punched="true"] .wys-go span { transform: translateY(-110%); opacity: 0; }
.wys-root[data-punched="true"] .wys-go span + span { transform: none; opacity: 1; }
.wys-root[data-punched="true"] .wys-chad { animation: wys-chad 0.9s cubic-bezier(0.3, 0, 0.7, 1) 0.12s both; }

.wys-live {
  margin: calc(var(--wys-t) * 15) 0 0; height: calc(var(--wys-t) * 28); padding: 0 calc(var(--wys-t) * 14) 0 calc(var(--wys-t) * 12);
  display: inline-flex; align-items: center; gap: calc(var(--wys-t) * 10);
  border-radius: 99px; background: rgba(12, 30, 40, 0.5); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
  font-size: calc(var(--wys-t) * 12); font-weight: 500; color: rgba(255, 255, 255, 0.92); white-space: nowrap;
}
.wys-live > i { width: calc(var(--wys-t) * 6); height: calc(var(--wys-t) * 6); border-radius: 50%; background: #ffd166; }
.wys-live b { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-weight: 500; font-variant-numeric: tabular-nums; letter-spacing: 0.01em; }
.wys-track { position: relative; width: calc(var(--wys-t) * 86); height: calc(var(--wys-t) * 3); border-radius: 9px; background: rgba(255, 255, 255, 0.26); overflow: hidden; }
.wys-track b { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 9px; background: #ffd166; transition: width 1s linear; }

/* Everything waits off screen. */
.wys-root[data-live="false"] *, .wys-root[data-live="false"] *::before, .wys-root[data-live="false"] *::after { animation-play-state: paused !important; }

@keyframes wys-run { to { transform: translate3d(calc(var(--wys-w) * -1), 0, 0); } }
@keyframes wys-glint { from { background-position: 100% 0; } to { background-position: -71.5% 0; } }
@keyframes wys-bridge { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-134%, 0, 0); } }
@keyframes wys-pulse { 50% { box-shadow: 0 0 0 calc(var(--wys-t) * 5) rgba(200, 242, 122, 0); } }
/* da-dum: two wheels over one joint */
@keyframes wys-joint {
  0%, 100% { transform: translate3d(0, 0, 0); }
  4% { transform: translate3d(0, calc(var(--wys-u) * 1.5), 0); }
  9% { transform: translate3d(0, calc(var(--wys-u) * -0.5), 0); }
  13% { transform: translate3d(0, 0, 0); }
  19% { transform: translate3d(0, calc(var(--wys-u) * 1.1), 0); }
  24% { transform: translate3d(0, calc(var(--wys-u) * -0.3), 0); }
  29% { transform: translate3d(0, 0, 0); }
}
@keyframes wys-chad {
  0% { opacity: 1; transform: translate3d(0, 0, 0) scale(0.4); }
  18% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  100% { opacity: 0; transform: translate3d(calc(var(--wys-t) * -14), calc(var(--wys-t) * 70), 0) rotate(160deg) scale(0.9); }
}

/* A NARROWER WINDOW: the nav gives up its links first. */
@container (max-width: 1040px) {
  .wys-links { display: none; }
}

/* PHONE: one tall window fills the screen, the words inside it. */
@container (max-width: 640px) {
  .wys-stage {
    --wys-sw: max(150cqi, calc(var(--wys-h) * 0.693));
    --wys-sh: calc(var(--wys-sw) * 1.5);
    --wys-u: calc(var(--wys-sw) / 1000);
    --wys-t: calc(var(--wys-sw) / 585);
    --wys-wx: 19.34%; --wys-ww: 60.25%; --wys-wy: 11.52%; --wys-wh: 58.14%;
    --wys-hz: calc(var(--wys-u) * 506);
    --wys-wire: 560;
    --wys-mx: 48%; --wys-my: -0.1052;
    --wys-wall: var(--wys-car-tall);
  }
  .wys-car { transform: translate3d(calc(var(--wys-lean) * var(--wys-u) * -9), 0, 0); }
  .wys-nav { margin-top: calc(var(--wys-t) * 16); height: calc(var(--wys-t) * 36); padding: 0 calc(var(--wys-t) * 18); }
  .wys-brand { font-size: calc(var(--wys-t) * 16.5); gap: calc(var(--wys-t) * 7); }
  .wys-brand svg { width: calc(var(--wys-t) * 22); height: calc(var(--wys-t) * 22); }
  .wys-board { height: calc(var(--wys-t) * 32); padding: 0 calc(var(--wys-t) * 14); font-size: calc(var(--wys-t) * 12.5); }
  .wys-badge { margin-top: calc(var(--wys-t) * 22); height: calc(var(--wys-t) * 24); font-size: calc(var(--wys-t) * 11); }
  .wys-h1 { margin-top: calc(var(--wys-t) * 12); font-size: calc(var(--wys-t) * 33); line-height: 1.05; letter-spacing: -0.035em; padding: 0 calc(var(--wys-t) * 14) 0.08em; }
  .wys-h1 span { white-space: normal; text-wrap: balance; }
  .wys-line { margin-top: calc(var(--wys-t) * 12); padding: 0 calc(var(--wys-t) * 20); font-size: calc(var(--wys-t) * 13.5); line-height: 1.42; }
  .wys-field { margin-top: calc(var(--wys-t) * 20); width: calc(100% - var(--wys-t) * 32); max-width: none; height: calc(var(--wys-t) * 48); padding-left: calc(var(--wys-t) * 18); }
  .wys-field input { font-size: calc(var(--wys-t) * 14.5); }
  .wys-ticket { left: calc(var(--wys-t) * 18); right: calc(var(--wys-t) * 112); font-size: calc(var(--wys-t) * 12.5); }
  .wys-go { height: calc(var(--wys-t) * 36); min-width: calc(var(--wys-t) * 98); padding: 0 calc(var(--wys-t) * 15); font-size: calc(var(--wys-t) * 13); }
  .wys-chad { right: calc(var(--wys-t) * 118); }
  .wys-live { margin-top: calc(var(--wys-t) * 12); font-size: calc(var(--wys-t) * 11); gap: calc(var(--wys-t) * 8); }
  .wys-track { width: calc(var(--wys-t) * 44); }
}

@media (prefers-reduced-motion: reduce) {
  .wys-l > i, .wys-joint, .wys-h1, .wys-badge i, .wys-bridge { animation: none !important; }
  .wys-root[data-punched="true"] .wys-chad { animation: none !important; opacity: 0; }
  .wys-root *, .wys-root *::before { transition-duration: 1ms !important; transition-delay: 0s !important; }
}
`;
