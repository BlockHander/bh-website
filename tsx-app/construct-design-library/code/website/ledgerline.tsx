"use client";
// Construct Design · ledgerline. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ledgerline

/**
 * LEDGERLINE · website hero
 *
 * The first screen of an invoicing app for freelancers, told by one invoice's
 * day. The scene is a sunlit green desk seen from above: the invoice lies in
 * a patch of window light as a real sheet of paper (every line of it is HTML),
 * a print of the delivered work and a steaming coffee beside it, a plant leaf
 * out of focus near the lens. A timeline at the foot of the screen is the day
 * (Sent 09:12 → Opened 11:03 → Paid 14:26 → In your account 16:05). The day
 * plays by itself and you can drag it: the patch of sun, with its window bars
 * and leaf shadows, travels across the desk and the paper, the shadows grow
 * longer, the morning cools and the afternoon warms. On the way the client
 * opens it, the PAID stamp lands on the paper with a thump, and the payout
 * rolls into the bank balance, digit by digit.
 * "Send it again" sends the invoice and plays the day with sound.
 *
 * One file, React only. The typefaces come from Google Fonts (loaded in the CSS).
 *
 *   <Ledgerline />
 *   <Ledgerline accent="#c6f24e" currency="$" />
 *
 * Props
 *   accent     the one owned colour (button, sun, track)   "#ffd83a"
 *   currency   the currency sign on every amount           "€"
 *   desk       the desk surface, seen from above           "/design/websites/ledgerline/desk.webp"
 *   print      the delivered photograph, as a print        "/design/websites/ledgerline/shot-bottle.webp"
 *   cup        the coffee, a transparent cut-out           "/design/websites/ledgerline/cup.webp"
 *   leaf       the plant near the lens, a cut-out          "/design/websites/ledgerline/leaf.webp"
 *   brand      the wordmark                                "Ledgerline"
 *   cta        the main button                             "Create your first invoice"
 *   sound      synthesized ticks, a stamp and a chime      true
 *   onCta      called when the button is pressed
 *
 * Keyboard: the timeline is a slider (←/→ step through the day, Home/End).
 * It plays the day on a loop: it rests on the payout for 2.6 s, eases back to
 * the morning and plays again; after a touch it waits 3.5 s before going on
 * from where you left it (remove the autoplay branch in the frame loop if you
 * want it to sit still). The light, the leaf shadows, the steam and a slow
 * drift of the camera never stop. Paused off screen and in a hidden tab.
 * Sound stays silent before any user gesture and when
 * <html data-cd-mute="1">, and only plays on a day you started yourself.
 * Reduced motion: no autoplay, no parallax, no rolling, no drift; it rests on
 * the payout and the timeline still works, instantly.
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query (recomposed for a 390px column).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  accent?: string;
  currency?: string;
  desk?: string;
  print?: string;
  cup?: string;
  leaf?: string;
  brand?: string;
  cta?: string;
  sound?: boolean;
  onCta?: () => void;
};

// One real-looking invoice: a photographer billing a ceramics studio, paid the same day.
const LINES = [
  { what: "Product photography, autumn collection", qty: "2 days", rate: 1200, amount: 2400 },
  { what: "Retouching, 38 images", qty: "38", rate: 35, amount: 1330 },
  { what: "Studio hire and props", qty: "1", rate: 550, amount: 550 },
];
const TOTAL = 4280;
const PAYOUT = 4237.2; // after the 1% fee
const BALANCE = 10412.35; // the business account before the payout

// The day: where each moment sits on the timeline, and its minute of the day (for the clock).
const STOPS = [
  { name: "Sent", time: "09:12", min: 552, status: "Sent 09:12" },
  { name: "Opened", time: "11:03", min: 663, status: "Opened 11:03" },
  { name: "Paid", time: "14:26", min: 866, status: "Paid 14:26" },
  { name: "In your account", time: "16:05", min: 965, status: "Paid 14:26" },
];
const LAST = STOPS.length - 1;

// The autoplay, as [milliseconds, from, to]. It starts on the payout, so the first paint is the payoff.
// It loops: the payout holds, the day eases back to the morning (no jump) and plays again.
const SCRIPT: [number, number, number][] = [
  [2600, 1, 1],
  [2000, 1, 0],
  [800, 0, 0],
  [1800, 0, 1 / 3],
  [1000, 1 / 3, 1 / 3],
  [1800, 1 / 3, 2 / 3],
  [1500, 2 / 3, 2 / 3],
  [1600, 2 / 3, 1],
];
const LOOP = SCRIPT.reduce((n, s) => n + s[0], 0);
// The last 300 ms of each step's rest, to pick the day up from where a visitor left it.
const REST = [2, 4, 6, 0].map((i) => SCRIPT.slice(0, i + 1).reduce((n, s) => n + s[0], 0) - 300);
const IDLE = 3500;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const money = (n: number, c: string) => `${c}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const clock = (p: number) => {
  const x = Math.max(0, Math.min(1, p)) * LAST;
  const i = Math.min(LAST - 1, Math.floor(x));
  const m = Math.round(STOPS[i].min + (STOPS[i + 1].min - STOPS[i].min) * (x - i));
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/* ------------------------------------------------------------------ sound
   Tiny synthesized notes, made in the browser (nothing to load). Silent when
   `sound` is false, when the page sets <html data-cd-mute="1">, and until the
   visitor has interacted with the page. The AudioContext is created on the
   first sound. To make the hero silent for good, delete this hook and its calls. */
type Note = { f: number; to?: number; at?: number; g?: number; d?: number; type?: OscillatorType };
function useNotes(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: Note[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const n of notes) {
          const t = a.currentTime + (n.at ?? 0);
          const len = Math.min(n.d ?? 0.05, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(n.g ?? 0.035, 0.06), t + 0.004);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + len);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = n.type ?? "sine";
          o.frequency.setValueAtTime(n.f, t);
          o.frequency.exponentialRampToValueAtTime(n.to ?? n.f * 0.94, t + len);
          o.connect(amp);
          o.start(t);
          o.stop(t + len + 0.01);
        }
      } catch {
        /* no audio, no problem */
      }
    },
    [on],
  );
}
// What each moment sounds like when you reach it going forward.
const SOUNDS: Note[][] = [
  [{ f: 520, to: 900, g: 0.03 }], // sent: a small upward flick
  [{ f: 740 }, { f: 988, at: 0.07, g: 0.028 }], // opened: two soft ticks
  [
    { f: 150, to: 62, g: 0.06, d: 0.06 }, // paid: the stamp hits the paper…
    { f: 1175, at: 0.08, g: 0.04, d: 0.055 }, // …and two bright notes answer
    { f: 1568, at: 0.16, g: 0.04, d: 0.06 },
  ],
  [
    { f: 1318, g: 0.04, d: 0.05 }, // in your account: a coin, a fifth up
    { f: 1976, at: 0.075, g: 0.04, d: 0.06 },
  ],
];

// One rolling digit: a strip of 0–9 behind a window one digit tall.
function Digit({ d, i }: { d: number; i: number }) {
  return (
    <span className="ll-d" aria-hidden>
      <span className="ll-d-size">0</span>
      <span className="ll-d-strip" style={{ transform: `translateY(${-d * 10}%)`, transitionDelay: `${i * 45}ms` }}>
        {"0123456789".split("").map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
}
function Rolling({ n, c }: { n: number; c: string }) {
  const cents = Math.round(n * 100);
  const whole = String(Math.floor(cents / 100)).split("").map(Number);
  const dec = [Math.floor((cents % 100) / 10), cents % 10];
  return (
    <span className="ll-roll" role="img" aria-label={money(n, c)}>
      <span aria-hidden>{c}</span>
      {whole.map((d, i) => (
        <span key={i} aria-hidden>
          {i > 0 && (whole.length - i) % 3 === 0 && <span>,</span>}
          <Digit d={d} i={whole.length - i + 2} />
        </span>
      ))}
      <span aria-hidden>.</span>
      <Digit d={dec[0]} i={1} />
      <Digit d={dec[1]} i={0} />
    </span>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Plane = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M14 2 7.2 8.8M14 2 9.6 14l-2.4-5.2L2 6.4 14 2Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
const Eye = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="8" cy="8" r="1.9" fill="currentColor" />
  </svg>
);
const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="m3.2 8.4 3.1 3.1 6.5-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Ledgerline({
  accent = "#ffd83a",
  currency = "€",
  desk = "/design/websites/ledgerline/desk.webp",
  print = "/design/websites/ledgerline/shot-bottle.webp",
  cup = "/design/websites/ledgerline/cup.webp",
  leaf = "/design/websites/ledgerline/leaf.webp",
  brand = "Ledgerline",
  cta = "Create your first invoice",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const notes = useNotes(sound);
  const [step, setStep] = useState(LAST);
  const [sent, setSent] = useState(0); // counts the sends, to replay the little lift of the paper

  // Shared between the frame loop and the handlers (no re-render per frame).
  const live = useRef({ target: 1, shown: 1, vel: 0, dragging: false, touched: -1e9, step: LAST, auto: true, mine: false, at: 0, mx: 0, my: 0, tx: 0, ty: 0, drift: 0 });

  // Write the day to the page: the handle, the window light, the shadows, the clock.
  const paint = useCallback((p: number) => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty("--ll-p", p.toFixed(4));
    if (time.current) time.current.textContent = clock(p);
  }, []);

  const reach = useCallback(
    (p: number, loud: boolean) => {
      const s = live.current;
      const next = Math.max(0, Math.min(LAST, Math.floor(p * LAST + 0.03)));
      if (next === s.step) return;
      if (loud && next > s.step) notes(SOUNDS[next]);
      else if (loud) notes([{ f: 440, g: 0.022, d: 0.03 }]);
      s.step = next;
      setStep(next);
    },
    [notes],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const s = live.current;
    paint(s.shown);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let visible = true;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const idle = !s.dragging && now - s.touched > IDLE;
      if (idle) {
        // The day plays on its own. Coming back from a visitor's hand, pick it up where they left it.
        if (!s.auto) {
          s.auto = true;
          s.mine = false;
          s.at = REST[s.step];
        }
        s.at += dt * 1000;
        if (s.at >= LOOP) {
          s.at -= LOOP;
          s.mine = false;
        }
        let t = s.at;
        let p = 1;
        for (const [ms, from, to] of SCRIPT) {
          if (t < ms) {
            p = from + (to - from) * ease(t / ms);
            break;
          }
          t -= ms;
        }
        s.target = p;
        s.shown += (p - s.shown) * Math.min(1, dt * 14);
        s.vel = 0;
      } else if (s.dragging) {
        s.auto = false;
        s.shown += (s.target - s.shown) * Math.min(1, dt * 26);
      } else {
        // Let go: a spring to the nearest moment, with a little overshoot (k 120, damping 16).
        s.auto = false;
        const a = (s.target - s.shown) * 120 - s.vel * 16;
        s.vel += a * dt;
        s.shown += s.vel * dt;
      }
      const p = Math.max(0, Math.min(1, s.shown));
      paint(p);
      reach(p, idle ? s.mine : true);
      // The camera leans a degree or two toward the pointer, and never quite sits still:
      // a slow drift (13 s and 17 s) keeps the desk, the paper, the glass and the leaf parting.
      s.mx += (s.tx - s.mx) * Math.min(1, dt * 4);
      s.my += (s.ty - s.my) * Math.min(1, dt * 4);
      s.drift += dt;
      el.style.setProperty("--ll-mx", (s.mx + Math.sin(s.drift * 0.483) * 0.42).toFixed(4));
      el.style.setProperty("--ll-my", (s.my + Math.sin(s.drift * 0.37 + 1.3) * 0.34).toFixed(4));
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // Off screen or in a hidden tab: the frame loop stops and the CSS loops pause.
    let seen = true;
    const wake = () => {
      visible = seen && !document.hidden;
      el.toggleAttribute("data-asleep", !visible);
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
  }, [paint, reach]);

  // Under reduced motion there is no frame loop, so handlers paint directly.
  const setTarget = (p: number) => {
    const s = live.current;
    s.target = Math.max(0, Math.min(1, p));
    s.touched = performance.now();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.shown = s.target;
      paint(s.shown);
      reach(s.target, true);
    }
  };
  const fromPointer = (e: PointerEvent) => {
    const r = track.current?.getBoundingClientRect();
    return r ? (e.clientX - r.left) / r.width : 0;
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    live.current.dragging = true;
    setTarget(fromPointer(e));
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (live.current.dragging) setTarget(fromPointer(e));
  };
  const onUp = () => {
    const s = live.current;
    if (!s.dragging) return;
    s.dragging = false;
    setTarget(Math.round(s.target * LAST) / LAST); // settle on the nearest moment
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const now = Math.round(live.current.target * LAST);
    const to =
      e.key === "ArrowRight" || e.key === "ArrowUp" ? now + 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? now - 1 : e.key === "Home" ? 0 : e.key === "End" ? LAST : null;
    if (to === null) return;
    e.preventDefault();
    setTarget(Math.max(0, Math.min(LAST, to)) / LAST);
  };
  // Send it: back to 09:12, and the day plays through with its sounds.
  const send = () => {
    const s = live.current;
    notes(SOUNDS[0]);
    setSent((n) => n + 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.target = s.shown = 0;
      s.step = 0;
      setStep(0);
      paint(0);
      return;
    }
    s.dragging = false;
    s.touched = -1e9;
    s.auto = true;
    s.mine = true;
    s.at = REST[0] - 300;
    s.target = s.shown = 0;
    s.vel = 0;
    s.step = 0;
    setStep(0);
  };
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    live.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    live.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };

  const cur = STOPS[step];
  const paid = step >= 2;

  return (
    <div
      ref={root}
      className="ll-root"
      data-step={step}
      style={{ "--ll-accent": accent } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={() => {
        live.current.tx = 0;
        live.current.ty = 0;
      }}
    >
      <style>{css}</style>

      {/* The desk: one plane, seen from above and leaning away. Everything on it is flat on the wood. */}
      <div className="ll-stage">
        <div className="ll-desk">
          <div className="ll-wood" style={{ backgroundImage: `url("${desk}")` }} aria-hidden />
          <div className="ll-wood ll-wood-far" style={{ backgroundImage: `url("${desk}")` }} aria-hidden />
          <div className="ll-print" aria-hidden>
            <span style={{ backgroundImage: `url("${print}")` }} />
          </div>

          {/* The sun through the window: six panes of light with the bars between them and the
              plant's shadow in the upper ones. It multiplies what it falls on (colour-dodge), so the
              wood and the print glow. It travels and slants with the day. */}
          <div className="ll-light" aria-hidden>
            <div className="ll-window">
              <div className="ll-panes">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <span className="ll-frond">
                <i style={{ WebkitMaskImage: `url("${leaf}")`, maskImage: `url("${leaf}")` }} />
              </span>
            </div>
          </div>

          <div className="ll-cup" aria-hidden>
            <span style={{ backgroundImage: `url("${cup}")` }} />
            <i className="ll-glint" />
          </div>
          <div className="ll-cast" aria-hidden />
          <article className="ll-sheet" aria-label={`Invoice 0147 from Noor Haddad Photography to Casa Lume Ceramics, ${money(TOTAL, currency)}. ${cur.status}.`}>
            <div className="ll-sheet-in" key={sent} data-sent={sent > 0 ? "" : undefined}>
              <div className="ll-paper">
                <header className="ll-s-head">
                  <span className="ll-s-mark" aria-hidden />
                  <p className="ll-s-from">
                    <b>Noor Haddad</b>
                    <span>Photography</span>
                  </p>
                  <p className="ll-s-status" data-on={step}>
                    <i aria-hidden />
                    {cur.status}
                  </p>
                </header>

                <div className="ll-s-meta">
                  <p>
                    <span>Invoice</span>
                    <b>0147</b>
                  </p>
                  <dl>
                    <dt>Issued</dt>
                    <dd>18 Nov 2026</dd>
                    <dt>Due</dt>
                    <dd>On receipt</dd>
                  </dl>
                </div>

                <p className="ll-s-to">
                  <span>Billed to</span>
                  <b>Casa Lume Ceramics, S.L.</b>
                  Carrer de Sèneca 12, 08006 Barcelona
                </p>

                <div className="ll-s-table">
                  <p className="ll-s-th">
                    <span>Description</span>
                    <span>Qty</span>
                    <span>Rate</span>
                    <span>Amount</span>
                  </p>
                  {LINES.map((l) => (
                    <p key={l.what}>
                      <span>{l.what}</span>
                      <span>{l.qty}</span>
                      <span>{money(l.rate, currency)}</span>
                      <span>{money(l.amount, currency)}</span>
                    </p>
                  ))}
                </div>

                <div className="ll-s-sum">
                  <p>
                    <span>Subtotal</span>
                    <span>{money(TOTAL, currency)}</span>
                  </p>
                  <p>
                    <span>VAT, reverse charge</span>
                    <span>{money(0, currency)}</span>
                  </p>
                  <p className="ll-s-total">
                    <span>{paid ? "Paid in full" : "Total due"}</span>
                    <b>{money(TOTAL, currency)}</b>
                  </p>
                </div>

                <div className="ll-s-pay">
                  <span className="ll-s-btn" data-paid={paid ? "" : undefined}>
                    {paid ? (
                      <>
                        <Check /> Paid by card
                      </>
                    ) : (
                      <>
                        Pay {money(TOTAL, currency)} <Arrow />
                      </>
                    )}
                  </span>
                  <span>{paid ? "Visa ending 4162 · receipt sent" : "Card · Bank transfer · Apple Pay"}</span>
                </div>

                <p className="ll-s-foot">
                  <span>ledgerline.com/pay/nh-0147</span>
                  <span>NL91 INGB 0004 4417 62</span>
                </p>

                {/* The stamp: lands at 14:26. */}
                <span className="ll-ring" aria-hidden />
                <p className="ll-stamp" aria-hidden>
                  <b>Paid</b>
                  <span>18 Nov · 14:26</span>
                </p>

                {/* The same window again, as shade on the paper: white in the panes, a cool grey
                    outside them, multiplied over the sheet. So the paper is pure white in the sun. */}
                <div className="ll-shade" aria-hidden>
                  <div className="ll-window">
                    <div className="ll-panes">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <span className="ll-frond">
                      <i style={{ WebkitMaskImage: `url("${leaf}")`, maskImage: `url("${leaf}")` }} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <div className="ll-warm" aria-hidden />
          <div className="ll-cool" aria-hidden />
          <div className="ll-steam" aria-hidden>
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="ll-haze" aria-hidden />
      <div className="ll-leaf" style={{ backgroundImage: `url("${leaf}")` }} aria-hidden />
      <div className="ll-grain" aria-hidden />

      <header className="ll-nav">
        <a className="ll-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3 7.5h18M3 12h12M3 16.5h18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="19.5" cy="12" r="2.4" fill="var(--ll-accent)" />
          </svg>
          {brand}
        </a>
        <nav className="ll-links" aria-label="Main">
          <a href="#">How it works</a>
          <a href="#">Pricing</a>
          <a href="#">For studios</a>
        </nav>
        <a className="ll-login" href="#">
          Log in
        </a>
      </header>

      <div className="ll-copy">
        <h1 className="ll-title">
          <span>Invoices your clients</span> <span>pay the same day.</span>
        </h1>
        <p className="ll-sub">Send a proper invoice in a minute. Clients pay by card, bank transfer or Apple Pay, and the money lands within hours.</p>
        <div className="ll-actions">
          <button
            type="button"
            className="ll-btn"
            onClick={() => {
              notes([{ f: 880, g: 0.03, d: 0.035 }]);
              onCta?.();
            }}
          >
            {cta}
            <Arrow />
          </button>
          <p className="ll-fee">1% when you’re paid. Nothing before.</p>
        </div>
        <p className="ll-proof">
          <b>62%</b>
          <span>of invoices sent with Ledgerline are paid the day they go out.</span>
        </p>
      </div>

      {/* What happened to it, as it happens. */}
      <ul className="ll-log" aria-live="polite">
        <li className={step >= 0 ? "ll-on" : undefined}>
          <i>
            <Plane />
          </i>
          <span>Sent to marta@casalume.es</span>
          <time>09:12</time>
        </li>
        <li className={step >= 1 ? "ll-on" : undefined}>
          <i>
            <Eye />
          </i>
          <span>Marta opened it, saw all 38 photos</span>
          <time>11:03</time>
        </li>
        <li className={step >= 2 ? "ll-on" : undefined}>
          <i>
            <Check />
          </i>
          <span>Paid by card, Visa ending 4162</span>
          <time>14:26</time>
        </li>
      </ul>

      <aside className={step >= 3 ? "ll-bank ll-on" : "ll-bank"} aria-label="Your business account">
        <p className="ll-bank-top">
          <span>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M2 6.2 8 2.6l6 3.6M3.4 6.6v5.2M6.5 6.6v5.2M9.5 6.6v5.2M12.6 6.6v5.2M2 13.2h12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Business account
          </span>
          <time>16:05</time>
        </p>
        <p className="ll-bank-sum">
          <Rolling n={step >= 3 ? BALANCE + PAYOUT : BALANCE} c={currency} />
        </p>
        <p className="ll-bank-in">
          <b>+ {money(PAYOUT, currency)}</b>
          <span>Invoice 0147, after the 1% fee</span>
        </p>
      </aside>

      <div className="ll-foot">
        <button type="button" className="ll-send" onClick={send}>
          <Plane />
          Send it again
        </button>
        <p className="ll-clock" aria-hidden>
          <span>Wed 18 Nov</span>
          <span ref={time}>16:05</span>
        </p>
        <div
          className="ll-day"
          role="slider"
          tabIndex={0}
          aria-label="One invoice's day"
          aria-valuemin={0}
          aria-valuemax={LAST}
          aria-valuenow={step}
          aria-valuetext={`${cur.name}, ${cur.time}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
        >
          <div ref={track} className="ll-track">
            <span className="ll-rail" />
            <span className="ll-rail-on" />
            {STOPS.map((s, i) => (
              <span key={s.name} className={i <= step ? "ll-stop ll-on" : "ll-stop"} style={{ left: `${(i / LAST) * 100}%` }} data-end={i === LAST ? "" : undefined} data-start={i === 0 ? "" : undefined}>
                <i />
                <b>{s.time}</b>
                <em>{s.name}</em>
              </span>
            ))}
            <span className="ll-knob" />
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..900&family=JetBrains+Mono:wght@400;500&display=swap');

.ll-root {
  --ll-p: 1; --ll-mx: 0; --ll-my: 0; --ll-accent: #ffd83a;
  --ll-fg: #f6faf4; --ll-dim: rgba(236,246,238,.86); --ll-ink: #0b1712; --ll-deep: #06140e;
  --ll-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #2c6a49; color: var(--ll-fg);
  font-family: "Schibsted Grotesk", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ll-root a:focus-visible, .ll-root button:focus-visible, .ll-day:focus-visible { outline: 2px solid var(--ll-accent); outline-offset: 4px; border-radius: 8px; }

/* ------------------------------------------------------------ the desk */
.ll-stage { --ll-sx: 16em; --ll-sy: -1.5em; --ll-em: .66cqi; position: absolute; inset: 0; z-index: -4; perspective: 120cqi; perspective-origin: 60% 42%; }
.ll-desk {
  position: absolute; left: 50%; top: 50%; width: 170cqi; height: 140cqi; font-size: var(--ll-em);
  transform: translate(-50%, -50%) rotateX(calc(31deg - var(--ll-my) * 1.4deg)) rotateZ(calc(-9deg + var(--ll-mx) * 1.1deg));
  animation: ll-arrive 1.3s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes ll-arrive { from { opacity: 0; transform: translate(-50%, -48%) rotateX(34deg) rotateZ(-10deg) scale(1.04); } }
/* The wood as it looks in open shade. The sun is added on top, below. */
.ll-wood { position: absolute; inset: 0; background: #2c6a49 50% 50% / cover no-repeat; filter: hue-rotate(24deg) saturate(.6) brightness(.74); }
.ll-wood-far {
  filter: hue-rotate(24deg) saturate(.6) brightness(.74) blur(.45cqi);
  -webkit-mask: linear-gradient(180deg, #000 0%, #000 24%, transparent 44%);
          mask: linear-gradient(180deg, #000 0%, #000 24%, transparent 44%);
}

/* The sun. Colour-dodge multiplies what is under it (light × surface), so the wood and the print
   glow where it falls. Coordinates are in em from a point 20em above the paper's centre:
   the patch slides 22em and slants 12° more through the day. */
.ll-light { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: color-dodge; }
.ll-window {
  position: absolute; left: calc(50% + var(--ll-sx)); top: calc(50% + var(--ll-sy) - 20em); width: 0; height: 0; will-change: transform;
  transform: translate(calc((.5 - var(--ll-p)) * 22em), calc((var(--ll-p) - .5) * 4em)) skewX(calc(-8deg - var(--ll-p) * 12deg));
}
.ll-panes { position: absolute; left: 0; top: 0; width: 0; height: 0; filter: blur(1em); }
.ll-panes i { position: absolute; background: rgb(110,101,78); }
.ll-panes i:nth-child(1) { left: -19em; top: -66em; width: 72em; height: 42em; }
.ll-panes i:nth-child(2) { left: 55.6em; top: -66em; width: 46em; height: 42em; }
.ll-panes i:nth-child(3) { left: -19em; top: -21.4em; width: 72em; height: 58.9em; }
.ll-panes i:nth-child(4) { left: 55.6em; top: -21.4em; width: 46em; height: 58.9em; }
.ll-panes i:nth-child(5) { left: -19em; top: 39.9em; width: 72em; height: 56em; }
.ll-panes i:nth-child(6) { left: 55.6em; top: 39.9em; width: 46em; height: 56em; }
/* The plant's shadow, cut from the same leaf picture, swaying in the upper panes. */
.ll-frond { position: absolute; left: 9em; top: -47em; width: 46em; height: 46em; filter: blur(.8em); opacity: .7; transform-origin: 100% 0; animation: ll-sway 5.5s ease-in-out infinite alternate; will-change: transform; }
.ll-frond i { position: absolute; inset: 0; background: #000; -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; -webkit-mask-position: center; mask-position: center; }
@keyframes ll-sway { from { transform: rotate(-3deg); } to { transform: rotate(3.4deg) translate(.6em, .4em); } }
/* The paper's own shade: the same window, turned back by the sheet's 2.5° and by its drift, so
   the edge of the light runs unbroken from the wood onto the paper. */
.ll-shade { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none; mix-blend-mode: multiply; background: #cdd8d2; }
.ll-shade .ll-window {
  left: calc(50% - .87em); top: calc(50% - 19.98em);
  transform: rotate(-2.5deg) translate(calc((.5 - var(--ll-p)) * 22em - var(--ll-mx) * .9em), calc((var(--ll-p) - .5) * 4em - var(--ll-my) * .7em)) skewX(calc(-8deg - var(--ll-p) * 12deg));
}
.ll-shade .ll-panes i { background: #fff; }
.ll-shade .ll-frond { opacity: .9; }
.ll-shade .ll-frond i { background: #c2cfc8; }
/* Morning is cool, the afternoon turns to gold. */
.ll-warm, .ll-cool { position: absolute; inset: 0; pointer-events: none; }
.ll-warm { background: linear-gradient(100deg, rgba(255,150,40,.04), rgba(255,176,60,.2)); opacity: calc(var(--ll-p) * var(--ll-p)); mix-blend-mode: soft-light; }
.ll-cool { background: rgba(140,200,255,.14); opacity: calc((1 - var(--ll-p)) * (1 - var(--ll-p))); mix-blend-mode: soft-light; }

/* Things on the desk. The sun is up and to the right, so every shadow falls down-left and
   grows longer through the day. Each thing slides a little over the wood as the camera moves:
   the taller it stands, the more. */
.ll-print {
  position: absolute; left: calc(50% + var(--ll-sx) + 30em); top: calc(50% + var(--ll-sy) - 15em); width: 21em; height: 26em;
  transform: translate(calc(-50% + var(--ll-mx) * .5em), calc(-50% + var(--ll-my) * .4em)) rotate(8deg); padding: 1.1em; box-sizing: border-box; background: #dde4df; border-radius: .25em;
  box-shadow: calc(-.5em - var(--ll-p) * 2.2em) calc(1.3em - var(--ll-p) * .4em) 1.5em rgba(4,30,19,.4), 0 .1em .3em rgba(4,30,19,.32);
}
.ll-print span { display: block; width: 100%; height: 100%; background: #999 50% 50% / cover no-repeat; filter: brightness(.84); }
.ll-cup, .ll-steam { position: absolute; left: calc(50% + var(--ll-sx) + 35em); top: calc(50% + var(--ll-sy) + 11em); }
.ll-cup {
  width: 13em; height: 13em; border-radius: 50%;
  transform: translate(calc(-50% + var(--ll-mx) * 1.3em), calc(-50% + var(--ll-my) * 1em)) rotate(24deg);
  box-shadow: calc(-.9em - var(--ll-p) * 3.6em) calc(1.9em - var(--ll-p) * .6em) 1.4em rgba(4,30,19,.5);
}
.ll-cup span { display: block; width: 100%; height: 100%; border-radius: 50%; background: 50% 50% / 108% 108% no-repeat; clip-path: circle(47.5%); }
/* The sun on the coffee and on the rim: it slides round as the day goes, and shimmers. */
.ll-glint {
  position: absolute; inset: 0; border-radius: 50%; pointer-events: none; mix-blend-mode: screen;
  background: radial-gradient(1.5em 1em at calc(50% + var(--ll-p) * 7%) calc(41% + var(--ll-p) * 5%), rgba(255,252,236,.95), rgba(255,252,236,0) 72%);
  animation: ll-glint 2.8s ease-in-out infinite alternate;
}
.ll-glint::after {
  content: ""; position: absolute; left: 50%; top: 50%; width: 8.2em; height: 8.2em; margin: -4.1em; box-sizing: border-box; border-radius: 50%;
  border: .32em solid transparent; border-top-color: rgba(255,253,240,.9); filter: blur(.12em); transform: rotate(calc(34deg - var(--ll-p) * 44deg));
}
@keyframes ll-glint { from { opacity: .62; } to { opacity: 1; } }
.ll-steam { width: 0; height: 0; transform: translate(calc(var(--ll-mx) * 1.6em), calc(var(--ll-my) * 1.2em)); pointer-events: none; }
.ll-steam i {
  position: absolute; left: -3em; top: -8em; width: 6em; height: 10em; border-radius: 50%; opacity: 0;
  background: radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0)); filter: blur(.5em);
  animation: ll-steam 4.5s linear infinite; will-change: transform, opacity;
}
.ll-steam i:nth-child(2) { left: -1.8em; animation-delay: -1.5s; }
.ll-steam i:nth-child(3) { left: -4em; animation-delay: -3s; }
@keyframes ll-steam {
  0% { opacity: 0; transform: translate(0, 3em) scale(.4) rotate(-8deg); }
  20% { opacity: .8; }
  60% { opacity: .45; }
  100% { opacity: 0; transform: translate(3em, -8em) scale(1.35) rotate(16deg); }
}

.ll-cast {
  position: absolute; left: calc(50% + var(--ll-sx)); top: calc(50% + var(--ll-sy)); width: 46em; height: 63em;
  transform: translate(calc(-50% - .6em - var(--ll-p) * 2.4em), calc(-50% + 2.1em - var(--ll-p) * .5em)) rotate(2.5deg);
  background: rgba(4,30,19,.5); filter: blur(1.5em); border-radius: 2em;
}
.ll-sheet {
  position: absolute; left: calc(50% + var(--ll-sx)); top: calc(50% + var(--ll-sy)); width: 46em; height: 63em;
  transform: translate(calc(-50% + var(--ll-mx) * .9em), calc(-50% + var(--ll-my) * .7em)) rotate(2.5deg);
  color: var(--ll-ink);
}
.ll-sheet-in { width: 100%; height: 100%; transition: transform .5s cubic-bezier(.3,1.5,.5,1); }
.ll-sheet:hover .ll-sheet-in { transform: translateY(-.7em) scale(1.012); }
.ll-sheet-in[data-sent] { animation: ll-send .9s cubic-bezier(.3,1.3,.5,1) both; }
@keyframes ll-send { 0% { transform: translate(0, 0) rotate(0); } 28% { transform: translate(1.4em, -3.2em) rotate(-2.2deg) scale(1.03); } 100% { transform: none; } }
.ll-paper {
  position: relative; width: 100%; height: 100%; box-sizing: border-box; padding: 3.3em 3.5em 2.8em;
  display: flex; flex-direction: column; border-radius: .45em;
  background: linear-gradient(118deg, #ffffff 0%, #fdfefc 60%, #f5f8f5 100%);
  box-shadow: 0 .12em .4em rgba(4,30,19,.3), inset 0 0 0 1px rgba(255,255,255,.5);
}
.ll-root[data-step="2"] .ll-paper, .ll-root[data-step="3"] .ll-paper { animation: ll-press .5s cubic-bezier(.3,1.6,.5,1); }
@keyframes ll-press { 0% { transform: scale(1); } 22% { transform: scale(.978); } 100% { transform: scale(1); } }
.ll-paper p, .ll-paper dl, .ll-paper dd { margin: 0; }

.ll-s-head { display: flex; align-items: center; gap: 1.1em; }
.ll-s-mark { width: 3.5em; height: 3.5em; border-radius: 50%; background: radial-gradient(circle at 64% 36%, #fff 0 19%, transparent 20%), var(--ll-ink); flex: none; }
.ll-s-from { display: flex; flex-direction: column; line-height: 1.15; }
.ll-s-from b { font-size: 1.65em; font-weight: 700; letter-spacing: -.02em; }
.ll-s-from span { font-size: 1.15em; color: rgba(11,23,18,.56); }
.ll-s-status {
  margin-left: auto !important; display: inline-flex; align-items: center; gap: .6em; height: 2.5em; padding: 0 1em 0 .85em; border-radius: 2em;
  font: 500 1.02em var(--ll-mono); background: #edf1ed; color: var(--ll-ink); white-space: nowrap; transition: background .3s, color .3s;
}
.ll-s-status i { width: .7em; height: .7em; border-radius: 50%; background: #7d8a84; transition: background .3s; }
.ll-s-status[data-on="1"] i { background: #f0a020; }
.ll-s-status[data-on="2"], .ll-s-status[data-on="3"] { background: #0c9a5b; color: #fff; }
.ll-s-status[data-on="2"] i, .ll-s-status[data-on="3"] i { background: #fff; }

.ll-s-meta { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 3.2em; }
.ll-s-meta p { display: flex; flex-direction: column; }
.ll-s-meta span, .ll-s-to span, .ll-s-th { font-size: .92em; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; color: rgba(11,23,18,.5); }
.ll-s-meta b { font-size: 3em; font-weight: 600; letter-spacing: -.035em; line-height: 1.05; }
.ll-s-meta dl { display: grid; grid-template-columns: auto auto; gap: .35em 1.4em; font-size: 1.12em; }
.ll-s-meta dt { color: rgba(11,23,18,.5); }
.ll-s-meta dd { text-align: right; font-weight: 500; }
.ll-s-to { display: flex; flex-direction: column; gap: .2em; margin-top: 2.2em !important; font-size: 1.12em; color: rgba(11,23,18,.62); }
.ll-s-to span { font-size: .82em; }
.ll-s-to b { font-size: 1.16em; font-weight: 600; color: var(--ll-ink); }

.ll-s-table { margin-top: 2.4em; }
.ll-s-table p { display: grid; grid-template-columns: 1fr 5.4em 7.4em 8.4em; align-items: center; height: 3.25em; font-size: 1.12em; border-top: 1px solid rgba(11,23,18,.1); }
.ll-s-table p span:not(:first-child) { text-align: right; }
.ll-s-table p span:first-child { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ll-s-table .ll-s-th { height: 2.4em; font-size: .92em; border-top: 0; }
.ll-s-sum { margin-top: .2em; padding-top: 1.1em; border-top: 1px solid rgba(11,23,18,.1); display: flex; flex-direction: column; gap: .5em; align-items: flex-end; }
.ll-s-sum p { display: flex; justify-content: space-between; width: 23em; font-size: 1.12em; color: rgba(11,23,18,.62); }
.ll-s-sum .ll-s-total { align-items: baseline; margin-top: .5em; color: var(--ll-ink); font-weight: 600; }
.ll-s-total b { font-size: 2.5em; font-weight: 700; letter-spacing: -.035em; line-height: 1; }

.ll-s-pay { display: flex; align-items: center; gap: 1.3em; margin-top: 2em; font-size: 1.05em; color: rgba(11,23,18,.56); }
.ll-s-btn {
  display: inline-flex; align-items: center; gap: .65em; height: 3.25em; padding: 0 1.35em; border-radius: .9em;
  font-size: 1.14em; font-weight: 600; color: #fff; background: var(--ll-ink); white-space: nowrap; transition: background .3s;
}
.ll-s-btn svg { width: 1.15em; height: 1.15em; }
.ll-s-btn[data-paid] { background: #0c9a5b; }
.ll-s-foot { display: flex; justify-content: space-between; margin-top: auto !important; padding-top: 1.2em; border-top: 1px solid rgba(11,23,18,.1); font: 400 .92em var(--ll-mono); color: rgba(11,23,18,.5); }

.ll-stamp {
  position: absolute; left: 3em; top: 39.4em; display: flex; flex-direction: column; align-items: center; gap: .25em;
  padding: .7em 1.5em .75em; border: .3em solid #0c9a5b; border-radius: 1em; color: #0c9a5b;
  transform: rotate(-11deg) scale(2.1); opacity: 0; transition: opacity .12s, transform .12s; pointer-events: none;
  box-shadow: inset 0 0 0 .12em #fff, inset 0 0 0 .24em rgba(12,154,91,.5);
}
.ll-stamp b { font-size: 3.15em; font-weight: 800; letter-spacing: .1em; line-height: 1; text-transform: uppercase; margin-right: -.1em; }
.ll-stamp span { font: 500 1em var(--ll-mono); letter-spacing: .04em; }
.ll-root[data-step="2"] .ll-stamp, .ll-root[data-step="3"] .ll-stamp {
  opacity: .9; transform: rotate(-11deg) scale(1); transition: opacity .1s, transform .42s cubic-bezier(.2,1.8,.35,1);
}
.ll-ring { position: absolute; left: 11em; top: 43.4em; width: 2em; height: 2em; margin: -1em; border-radius: 50%; border: .2em solid rgba(12,154,91,.55); opacity: 0; pointer-events: none; }
.ll-root[data-step="2"] .ll-ring, .ll-root[data-step="3"] .ll-ring { animation: ll-ring .7s cubic-bezier(.2,.7,.3,1) .05s; }
@keyframes ll-ring { from { opacity: .9; transform: scale(1); } to { opacity: 0; transform: scale(16); } }

/* ------------------------------------------------------------ air and lens */
/* The point of light: the sun itself, just out of frame at the top right. A soft green base
   under the timeline is the only darkening left. */
.ll-haze {
  position: absolute; inset: 0; z-index: -3; pointer-events: none;
  background:
    radial-gradient(23cqi 15cqi at 77% -2%, rgba(255,254,244,1), rgba(255,251,228,.62) 42%, rgba(255,246,210,0) 78%),
    radial-gradient(54cqi 38cqi at 82% -12%, rgba(255,248,220,.8), rgba(255,238,176,.32) 42%, rgba(255,238,176,0) 72%),
    linear-gradient(180deg, rgba(8,44,30,0) 72%, rgba(8,44,30,.46) 100%);
}
.ll-leaf {
  position: absolute; z-index: -2; right: -19cqi; top: -25cqi; width: 42cqi; height: 42cqi; pointer-events: none;
  background: 50% 50% / contain no-repeat; filter: blur(.62cqi) brightness(.8) saturate(1.05);
  transform: translate(calc(var(--ll-mx) * -2.6cqi), calc(var(--ll-my) * -1.7cqi)) rotate(196deg);
  animation: ll-leaf 6s ease-in-out infinite alternate;
}
@keyframes ll-leaf { from { rotate: -1.6deg; } to { rotate: 2.2deg; } }
.ll-grain {
  position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .1; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.1 -.1'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ------------------------------------------------------------ nav and copy */
.ll-nav { position: absolute; inset: 26px 44px auto; display: flex; align-items: center; gap: 44px; z-index: 3; }
.ll-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-size: 20px; font-weight: 700; letter-spacing: -.03em; }
.ll-brand svg { width: 24px; height: 24px; }
.ll-links { display: flex; gap: 30px; font-size: 14.5px; }
.ll-links a, .ll-login { color: var(--ll-dim); text-decoration: none; transition: color .2s; }
.ll-links a:hover, .ll-login:hover { color: var(--ll-fg); }
.ll-login { margin-left: auto; font-size: 14.5px; font-weight: 500; }

.ll-copy { position: absolute; left: 44px; top: 13.5%; width: min(42cqi, 620px); z-index: 2; transform: translate(calc(var(--ll-mx) * -.45cqi), calc(var(--ll-my) * -.3cqi)); text-shadow: 0 1px 18px rgba(6,40,26,.4); }
/* The only shade left behind the words: a soft green one, no veil. */
.ll-copy::before { content: ""; position: absolute; z-index: -1; inset: -24% -14% -22% -30%; pointer-events: none; background: radial-gradient(closest-side, rgba(8,46,31,.36), rgba(8,46,31,.2) 56%, rgba(8,46,31,0)); }
.ll-title { margin: 0; font-size: clamp(38px, 4.15cqi, 72px); font-weight: 600; line-height: 1; letter-spacing: -.04em; }
.ll-title span { display: block; animation: ll-in 1.1s cubic-bezier(.2,.8,.2,1) both; }
.ll-title span + span { animation-delay: .08s; }
@keyframes ll-in { from { opacity: 0; transform: translateY(18px); filter: blur(6px); } }
.ll-sub { margin: 22px 0 0; max-width: 430px; font-size: 16.5px; line-height: 1.5; color: var(--ll-dim); text-wrap: pretty; animation: ll-in 1.1s .18s cubic-bezier(.2,.8,.2,1) both; }
.ll-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 20px; margin-top: 28px; animation: ll-in 1.1s .26s cubic-bezier(.2,.8,.2,1) both; }
.ll-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 22px; border: 0; border-radius: 14px; cursor: pointer;
  font: inherit; font-size: 15.5px; font-weight: 600; color: var(--ll-ink); background: var(--ll-accent); text-shadow: none;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), 0 10px 30px -12px var(--ll-accent);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), filter .2s;
}
.ll-btn svg { width: 16px; height: 16px; transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.ll-btn:hover { filter: brightness(1.06); }
.ll-btn:hover svg { transform: translateX(3px); }
.ll-btn:active { transform: scale(.97); }
.ll-fee { margin: 0; font-size: 14px; color: var(--ll-dim); }
.ll-proof { display: flex; align-items: center; gap: 14px; margin: 30px 0 0; max-width: 330px; font-size: 13.5px; line-height: 1.4; color: var(--ll-dim); animation: ll-in 1.1s .34s cubic-bezier(.2,.8,.2,1) both; }
.ll-proof b { font-size: 34px; font-weight: 600; letter-spacing: -.04em; color: var(--ll-fg); }

/* ------------------------------------------------------------ what happened */
.ll-log {
  position: absolute; z-index: 2; left: 44px; bottom: 122px; margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; align-items: flex-start;
  transform: translate(calc(var(--ll-mx) * -.45cqi), calc(var(--ll-my) * -.3cqi));
}
.ll-log li {
  display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 13px 0 7px; border-radius: 12px; white-space: nowrap;
  font-size: 13.5px; font-weight: 500; color: var(--ll-fg);
  background: rgba(9,50,34,.62); -webkit-backdrop-filter: blur(16px) saturate(1.4); backdrop-filter: blur(16px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.16), 0 12px 26px -14px rgba(3,24,15,.55);
  opacity: 0; transform: translateY(10px) scale(.94); transition: opacity .16s, transform .16s;
}
.ll-log li.ll-on { opacity: 1; transform: none; transition: opacity .25s, transform .5s cubic-bezier(.3,1.5,.5,1); }
.ll-log i { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 8px; background: rgba(255,255,255,.1); }
.ll-log li:nth-child(3) i { background: var(--ll-accent); color: var(--ll-ink); }
.ll-log svg { width: 14px; height: 14px; }
.ll-log time { margin-left: 4px; font: 400 12px var(--ll-mono); color: var(--ll-dim); }

.ll-bank {
  position: absolute; z-index: 2; right: 44px; bottom: 122px; width: clamp(204px, 16.4cqi, 250px); box-sizing: border-box; margin: 0; padding: 14px 16px 14px; border-radius: 18px;
  background: rgba(9,50,34,.66); -webkit-backdrop-filter: blur(20px) saturate(1.4); backdrop-filter: blur(20px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.18), 0 26px 50px -24px rgba(3,24,15,.6);
  opacity: 0; transform: translate(calc(var(--ll-mx) * -.45cqi), calc(var(--ll-my) * -.3cqi + 16px)) scale(.94);
  transition: opacity .16s, transform .16s;
}
.ll-bank.ll-on { opacity: 1; transform: translate(calc(var(--ll-mx) * -.45cqi), calc(var(--ll-my) * -.3cqi)); transition: opacity .3s, transform .6s cubic-bezier(.3,1.5,.5,1); }
.ll-bank p { margin: 0; }
.ll-bank-top { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; color: var(--ll-dim); }
.ll-bank-top span { display: inline-flex; align-items: center; gap: 7px; }
.ll-bank-top svg { width: 15px; height: 15px; }
.ll-bank-top time { font: 400 12px var(--ll-mono); }
.ll-bank-sum { margin-top: 8px !important; font-size: clamp(26px, 2.15cqi, 31px); font-weight: 600; letter-spacing: -.04em; line-height: 1.1; }
.ll-bank-in { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin-top: 10px !important; padding-top: 11px; border-top: 1px solid rgba(255,255,255,.1); font-size: 12.5px; color: var(--ll-dim); }
.ll-bank-in b { font-size: 14px; font-weight: 600; color: var(--ll-accent); }

.ll-roll { display: inline-flex; align-items: flex-start; }
.ll-roll > span { display: inline-flex; }
.ll-d { position: relative; display: inline-block; overflow: hidden; height: 1.1em; }
.ll-d-size { visibility: hidden; }
.ll-d-strip { position: absolute; left: 0; right: 0; top: 0; display: flex; flex-direction: column; align-items: center; transition: transform 1s cubic-bezier(.2,.9,.2,1); }
.ll-d-strip span { display: block; height: 1.1em; }

/* ------------------------------------------------------------ the day */
.ll-foot { position: absolute; left: 44px; right: 44px; bottom: 30px; z-index: 3; display: flex; align-items: flex-end; gap: 26px; }
.ll-send {
  display: inline-flex; align-items: center; gap: 9px; height: 42px; padding: 0 16px 0 13px; border: 0; border-radius: 13px; cursor: pointer; flex: none;
  font: inherit; font-size: 14px; font-weight: 600; color: var(--ll-fg);
  background: rgba(255,255,255,.1); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.14);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.ll-send svg { width: 15px; height: 15px; transition: transform .3s cubic-bezier(.3,1.4,.5,1); }
.ll-send:hover { background: rgba(255,255,255,.16); }
.ll-send:hover svg { transform: translate(2px, -2px); }
.ll-send:active { transform: scale(.96); }
.ll-clock { margin: 0 0 3px; display: flex; flex-direction: column; gap: 1px; flex: none; width: 92px; font-size: 12px; color: var(--ll-dim); }
.ll-clock span + span { font: 500 20px var(--ll-mono); letter-spacing: -.03em; color: var(--ll-fg); }

.ll-day { flex: 1; min-width: 0; padding: 46px 12px 14px; cursor: ew-resize; touch-action: none; border-radius: 10px; -webkit-user-select: none; user-select: none; }
.ll-track { position: relative; height: 2px; }
.ll-rail, .ll-rail-on { position: absolute; left: 0; top: 0; height: 2px; border-radius: 2px; }
.ll-rail { right: 0; background: rgba(255,255,255,.2); }
.ll-rail-on { width: calc(var(--ll-p) * 100%); background: var(--ll-accent); }
.ll-stop { position: absolute; top: 0; display: flex; flex-direction: column; align-items: center; gap: 1px; width: 0; white-space: nowrap; font-size: 13px; color: var(--ll-dim); transform: translateY(-44px); }
.ll-stop[data-start] { align-items: flex-start; }
.ll-stop[data-end] { align-items: flex-end; }
.ll-stop b { font: 500 12px var(--ll-mono); color: var(--ll-fg); }
.ll-stop em { font-style: normal; }
.ll-stop i { position: absolute; left: -3.5px; top: 41.5px; width: 7px; height: 7px; border-radius: 50%; background: #5d7268; transition: background .2s, transform .4s cubic-bezier(.3,1.6,.5,1); }
.ll-stop.ll-on i { background: var(--ll-accent); transform: scale(1.2); }
.ll-stop.ll-on { color: var(--ll-fg); }
.ll-knob {
  position: absolute; left: calc(var(--ll-p) * 100%); top: 1px; width: 22px; height: 22px; margin: -11px; border-radius: 50%;
  background: var(--ll-accent); box-shadow: 0 0 0 5px rgba(255,216,58,.16), 0 0 26px 2px var(--ll-accent), inset 0 1px 0 rgba(255,255,255,.6);
  transition: transform .25s cubic-bezier(.3,1.5,.5,1);
}
.ll-day:hover .ll-knob { transform: scale(1.12); }
.ll-day:active .ll-knob { transform: scale(.94); }

@container (max-width: 1180px) {
  .ll-links { display: none; }
  .ll-proof { display: none; }
}

/* Phone: the copy on top, the paper under it, and the day in a glass sheet along the bottom.
   The sheet's top row is the news: the latest event, then the account once the money is in. */
@container (max-width: 640px) {
  .ll-stage { --ll-sx: 1.5em; --ll-sy: 12em; --ll-em: 1.36cqi; perspective: 300cqi; perspective-origin: 50% 60%; }
  .ll-desk { width: 420cqi; height: 460cqi; transform: translate(-50%, -50%) rotateX(calc(24deg - var(--ll-my) * 1deg)) rotateZ(calc(-7deg + var(--ll-mx) * .8deg)); }
  .ll-wood { background-size: 240cqi auto; background-repeat: repeat; }
  .ll-print { left: calc(50% + var(--ll-sx) - 27em); top: calc(50% + var(--ll-sy) - 21em); transform: translate(-50%, -50%) rotate(-9deg); }
  .ll-cup, .ll-steam { left: calc(50% + var(--ll-sx) - 34em); top: calc(50% + var(--ll-sy) + 14em); }
  .ll-panes i:nth-child(-n+2) { display: none; }
  .ll-frond { left: 2em; top: -40em; width: 40em; height: 40em; }
  .ll-haze {
    background:
      radial-gradient(80cqi 50cqi at 104% 36%, rgba(255,248,220,.6), rgba(255,238,176,.2) 46%, rgba(255,238,176,0) 72%),
      linear-gradient(180deg, rgba(8,44,30,.62) 0%, rgba(8,44,30,.5) 30%, rgba(8,44,30,0) 44%);
  }
  .ll-leaf { right: -43cqi; top: 15%; width: 62cqi; height: 62cqi; filter: blur(1.3cqi) brightness(.8) saturate(1.05); }
  .ll-nav { inset: 18px 20px auto; }
  .ll-copy { left: 20px; right: 20px; top: 70px; width: auto; transform: none; }
  .ll-copy::before { display: none; }
  .ll-title { font-size: 9.8cqi; text-wrap: balance; }
  .ll-title span { display: inline; }
  .ll-sub { margin-top: 12px; font-size: 14.5px; line-height: 1.45; }
  .ll-actions { margin-top: 16px; gap: 8px 14px; }
  .ll-btn { height: 48px; padding: 0 18px; font-size: 15px; }
  .ll-fee { font-size: 12.5px; flex-basis: 100%; }
  .ll-foot {
    left: 10px; right: 10px; bottom: 10px; flex-wrap: wrap; gap: 0 12px; align-items: center; box-sizing: border-box; padding: 58px 12px 12px; border-radius: 24px;
    background: rgba(9,50,34,.66); -webkit-backdrop-filter: blur(22px) saturate(1.4); backdrop-filter: blur(22px) saturate(1.4);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.16), 0 20px 40px -20px rgba(3,24,15,.6);
  }
  .ll-log { left: 22px; right: 22px; bottom: 128px; z-index: 4; transform: none; }
  .ll-log li { display: none; height: 38px; padding: 0 10px 0 7px; font-size: 13px; background: rgba(255,255,255,.08); -webkit-backdrop-filter: none; backdrop-filter: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); align-self: stretch; }
  .ll-log time { margin-left: auto; }
  .ll-root[data-step="0"] .ll-log li:nth-child(1), .ll-root[data-step="1"] .ll-log li:nth-child(2), .ll-root[data-step="2"] .ll-log li:nth-child(3) { display: flex; }
  .ll-bank {
    left: 22px; right: 22px; bottom: 128px; width: auto; height: 38px; z-index: 4; box-sizing: border-box; padding: 0 12px; border-radius: 13px;
    display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 10px;
    background: rgba(255,255,255,.08); -webkit-backdrop-filter: none; backdrop-filter: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
    transform: translateY(8px);
  }
  .ll-bank.ll-on { transform: none; }
  .ll-bank-top { grid-column: 1; grid-row: 1; font-size: 12px; }
  .ll-bank-top time, .ll-bank-in span { display: none; }
  .ll-bank-sum { grid-column: 2; grid-row: 1; margin-top: 0 !important; font-size: 19px; }
  .ll-bank-in { display: none; }
  .ll-send { height: 38px; font-size: 13px; order: 2; margin-top: 2px; }
  .ll-clock { order: 3; flex-direction: row; align-items: baseline; gap: 8px; width: auto; margin: 0 0 0 auto; }
  .ll-clock span + span { font-size: 16px; }
  .ll-day { order: 1; flex: 0 0 100%; box-sizing: border-box; padding: 44px 10px 16px; }
  .ll-stop { font-size: 11.5px; }
  .ll-stop b { font-size: 11px; }
  .ll-stop[data-end] em { font-size: 0; }
  .ll-stop[data-end] em::after { content: "Landed"; font-size: 11.5px; }
}
/* Off screen or in a hidden tab, every loop waits. */
.ll-root[data-asleep] .ll-frond, .ll-root[data-asleep] .ll-steam i, .ll-root[data-asleep] .ll-glint, .ll-root[data-asleep] .ll-leaf { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .ll-desk, .ll-title span, .ll-sub, .ll-actions, .ll-proof, .ll-leaf, .ll-frond, .ll-glint, .ll-paper, .ll-ring, .ll-sheet-in[data-sent] { animation: none !important; }
  .ll-steam { display: none; }
  .ll-log li, .ll-bank, .ll-stamp, .ll-d-strip, .ll-sheet-in, .ll-knob { transition: none !important; }
}
`;
