"use client";
// Construct Design · stratus. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stratus

/**
 * STRATUS · website hero
 *
 * The first screen of a planning tool that forecasts a company's next quarter:
 * "See next quarter before it happens". A rounded panel of early-morning sky,
 * deep blue at the top and gold where it meets a sea of cloud, and across it a
 * curved wall of small live interfaces standing on a cylinder in real 3D. The
 * ones in the middle face you; the ones at the ends turn away, shrink and sink
 * into the blue.
 *
 * The wall turns, slowly and without stopping. Each card that reaches the
 * middle comes forward and wakes up: it stops showing today and shows the
 * forecast (the revenue line draws on into next quarter, the cash bars grow,
 * the runway counts from 14.2 to 19.4 months, the scenario switch moves to
 * Push), then it goes back to today as it travels on. Clouds drift at two
 * depths behind the wall and one wisp passes in front of it.
 *
 * Drag the wall to spin it (it keeps its speed and settles on a card), point
 * at a card to bring it to the middle and hold it there, click one to pick it.
 * "Watch a forecast" sends the wall on four cards.
 *
 * One file, React only. The typefaces come from Google Fonts (loaded in the CSS).
 *
 *   <Stratus />
 *   <Stratus accent="#ff6b4a" speed={1.5} cta="Try it on your numbers" />
 *
 * Props
 *   brand    the wordmark                               "Stratus"
 *   cta      the main button                            "Start free"
 *   accent   the one accent (pills, the lit parts)      "#ffd23f"
 *   speed    how fast the wall turns (1 = as shown)     1
 *   sky      the sky photograph                         "/design/websites/stratus/sky.webp"
 *   cloud    a cloud cut-out (transparent)              "/design/websites/stratus/cloud.webp"
 *   wisp     a thin cloud cut-out (transparent)         "/design/websites/stratus/wisp.webp"
 *   face     the customer's portrait                    "/design/websites/stratus/face.webp"
 *   sound    a tiny tick when you pick a card           true
 *   onCta    called when the main button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Everything inside the panel is sized from one unit that follows the
 * panel's width and height, so it keeps its proportions on a short screen.
 * Responsive by container query: on a phone the nav folds to the logo and the
 * demo pill, the type is recomposed and the wall shows three cards, the outer
 * two cut by the panel's edge.
 * The wall and the clouds pause off screen and in a hidden tab. Reduced
 * motion: nothing turns or drifts, the middle card shows its forecast, and
 * arrows, clicks and the button still move the wall, in one step.
 * Keyboard: Tab to the wall, Left and Right turn it one card. Main button:
 * its arrow becomes a tick for 1.8 s, then resets (remove `setDone(false)`).
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  brand?: string;
  cta?: string;
  accent?: string;
  speed?: number;
  sky?: string;
  cloud?: string;
  wisp?: string;
  face?: string;
  sound?: boolean;
  onCta?: () => void;
};

/* The wall: eighteen places on a cylinder, twenty degrees apart, nine cards told twice. */
const KINDS = ["rev", "say", "hire", "face", "cash", "what", "scen", "run", "src"] as const;
type Kind = (typeof KINDS)[number];
const NAMES: Record<Kind, string> = {
  rev: "Revenue for the first quarter",
  say: "What Stratus says",
  hire: "Hiring plan",
  face: "A customer",
  cash: "Cash by month",
  what: "What if churn drops",
  scen: "Scenario",
  run: "Runway",
  src: "Sources in sync",
};
const SLOTS = 18;
const STEP = 360 / SLOTS;
const RADIUS = 66; // em
const PERIOD = 2.6; // seconds from one card in the middle to the next
const DWELL = 0.6; // how much the wall slows as a card passes the middle (0 = steady)
const W0 = STEP / (PERIOD * Math.sqrt(1 - DWELL * DWELL)); // degrees a second, before the dwell

const r2 = (n: number) => Math.round(n * 100) / 100;
const wrap = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/* Where a card stands for an angle from the middle (degrees): its transform, how visible, how veiled. */
function pose(theta: number) {
  const a = Math.abs(theta);
  const k = clamp01(1 - a / 15);
  const w = k * k * (3 - 2 * k); // 1 in the middle, 0 from fifteen degrees out
  return {
    transform: `rotateY(${r2(theta)}deg) translateZ(${r2(RADIUS + 4.6 * w)}em) scale(${r2(1 + 0.035 * w)})`,
    opacity: r2(clamp01((97 - a) / 12)),
    veil: r2(Math.min(0.52, Math.pow(clamp01((a - 14) / 72), 1.15) * 0.52)),
    far: a > 62 ? 2 : a > 42 ? 1 : 0,
    hidden: a > 99,
  };
}

/* Sound: one soft tick, made in the browser. Silent when `sound` is false,
   when <html data-cd-mute="1">, and until the visitor has interacted. */
function useTick(on: boolean) {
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
      const t = a.currentTime;
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(1480, t);
      o.frequency.exponentialRampToValueAtTime(820, t + 0.04);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

/* A number that counts between today (a) and the forecast (b) as its card wakes and sleeps. */
function Count({ a, b, dec = 0, pre = "", suf = "" }: { a: number; b: number; dec?: number; pre?: string; suf?: string }) {
  return (
    <i data-a={a} data-b={b} data-dec={dec} data-pre={pre} data-suf={suf}>
      {pre + a.toFixed(dec) + suf}
    </i>
  );
}

const Check = () => (
  <svg viewBox="0 0 12 12" aria-hidden>
    <path d="M2.6 6.3 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* The nine cards. Each shows today when asleep and the forecast when awake (data-awake on the card). */
function CardBody({ kind, face }: { kind: Kind; face: string }): ReactNode {
  switch (kind) {
    case "rev":
      return (
        <>
          <span className="stt-lab">Revenue · Q1</span>
          <span className="stt-num">
            <Count a={3.96} b={4.82} dec={2} pre="€" suf="M" />
          </span>
          <span className="stt-tag">
            <b>Booked so far</b>
            <b>Forecast</b>
          </span>
          <svg className="stt-rev" viewBox="0 0 142 70" preserveAspectRatio="none" aria-hidden>
            <path className="stt-rev-g" d="M0 17.5H142M0 35H142M0 52.5H142" />
            <path className="stt-rev-area" d="M84 37C99 31 113 22 139 9V70H84Z" />
            <path className="stt-rev-now" d="M3 60C17 57 27 59 42 50S66 44 84 37" />
            <path className="stt-rev-next" pathLength={1} d="M84 37C99 31 113 22 139 9" />
            <path className="stt-rev-split" d="M84 4V70" />
          </svg>
          <span className="stt-rev-dot" />
        </>
      );
    case "say":
      return (
        <>
          <span className="stt-lab">Stratus says</span>
          <p className="stt-say">
            You are heading for <em>€4.8M</em>, not the €5.4M in the plan.
          </p>
          <span className="stt-foot">
            <i className="stt-pulse" />
            Read at 06:40
          </span>
        </>
      );
    case "hire":
      return (
        <>
          <span className="stt-lab">Hiring plan</span>
          <ul className="stt-hire">
            {[
              ["Account exec", "Jan"],
              ["Data engineer", "Feb"],
              ["Support lead", "Mar"],
              ["Designer", "Apr"],
            ].map(([role, month]) => (
              <li key={role}>
                <i>
                  <Check />
                </i>
                <span>{role}</span>
                <b>{month}</b>
              </li>
            ))}
          </ul>
          <span className="stt-fit">
            <b>2 of 4 funded</b>
            <b>All four fit</b>
          </span>
        </>
      );
    case "face":
      return (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="stt-photo" src={face} alt="" draggable={false} />
          <span className="stt-quote">Within 2% last quarter</span>
          <span className="stt-who">
            <b>Maya Okafor</b>
            <span>CFO at Tessel</span>
          </span>
        </>
      );
    case "cash":
      return (
        <>
          <span className="stt-lab">Cash</span>
          <span className="stt-num stt-num-s">
            <Count a={1.92} b={1.31} dec={2} pre="€" suf="M" />
          </span>
          <span className="stt-tag">
            <b>In the bank today</b>
            <b>Low point, February</b>
          </span>
          <div className="stt-bars" aria-hidden>
            {[
              ["O", 5.6, 0],
              ["N", 6.6, 0],
              ["D", 5.9, 0],
              ["J", 4.9, 1],
              ["F", 3.5, 1],
              ["M", 5.2, 1],
            ].map(([m, h, next], i) => (
              <span key={m} data-next={next ? "true" : undefined} style={{ "--h": `${h}em`, "--d": `${i * 70}ms` } as CSSProperties}>
                <i />
                <b>{m}</b>
              </span>
            ))}
          </div>
        </>
      );
    case "what":
      return (
        <>
          <span className="stt-lab">What if</span>
          <span className="stt-what-q">Churn drops to</span>
          <span className="stt-num">
            <Count a={2.1} b={1.4} dec={1} suf="%" />
          </span>
          <span className="stt-slide" aria-hidden>
            <i />
            <b />
          </span>
          <span className="stt-gain">+€310k by June</span>
        </>
      );
    case "scen":
      return (
        <>
          <span className="stt-lab">Scenario</span>
          <span className="stt-seg" aria-hidden>
            <i />
            <b>Lean</b>
            <b>Base</b>
            <b>Push</b>
          </span>
          <span className="stt-num">
            <Count a={4.8} b={5.3} dec={1} pre="€" suf="M" />
          </span>
          <span className="stt-under">
            <Count a={11} b={2} suf="% under plan" />
          </span>
          <span className="stt-meter" aria-hidden>
            <i />
          </span>
        </>
      );
    case "run":
      return (
        <>
          <span className="stt-lab">Runway</span>
          <span className="stt-num stt-num-l">
            <Count a={14.2} b={19.4} dec={1} />
          </span>
          <span className="stt-run-u">months at this burn</span>
          <span className="stt-ticks" aria-hidden>
            {Array.from({ length: 22 }, (_, i) => (
              <i key={i} data-t={i < 14 ? "now" : i < 19 ? "next" : "none"} style={{ "--d": `${(i - 14) * 60}ms` } as CSSProperties} />
            ))}
          </span>
        </>
      );
    case "src":
      return (
        <>
          <span className="stt-lab">Sources</span>
          <ul className="stt-src">
            {["Billing", "Pipeline", "Payroll", "Bank"].map((s) => (
              <li key={s}>
                <span>{s}</span>
                <i>
                  <Check />
                </i>
              </li>
            ))}
          </ul>
          <span className="stt-sync">
            <Count a={3} b={4} suf=" of 4 in sync" />
          </span>
        </>
      );
  }
}

type Mode = "auto" | "to" | "drag" | "coast";

export default function Stratus({
  brand = "Stratus",
  cta = "Start free",
  accent = "#ffd23f",
  speed = 1,
  sky = "/design/websites/stratus/sky.webp",
  cloud = "/design/websites/stratus/cloud.webp",
  wisp = "/design/websites/stratus/wisp.webp",
  face = "/design/websites/stratus/face.webp",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const arcRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const sayRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const tick = useTick(sound);
  const tickRef = useRef(tick);
  tickRef.current = tick;
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const nudgeRef = useRef<(cards: number) => void>(() => {});

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1800); // demo: the button resets itself
    return () => clearTimeout(t);
  }, [done]);

  /* The wall. */
  useEffect(() => {
    const el = root.current;
    const arc = arcRef.current;
    const ring = ringRef.current;
    if (!el || !arc || !ring) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(ring.querySelectorAll<HTMLElement>(".stt-card"));
    const veils = cards.map((c) => c.querySelector<HTMLElement>(".stt-veil"));
    const counts = cards.map((c) =>
      Array.from(c.querySelectorAll<HTMLElement>("i[data-a]")).map((n) => ({
        el: n,
        a: Number(n.dataset.a),
        b: Number(n.dataset.b),
        dec: Number(n.dataset.dec ?? 0),
        pre: n.dataset.pre ?? "",
        suf: n.dataset.suf ?? "",
        cur: Number(n.dataset.a),
        shown: n.textContent ?? "",
      })),
    );
    const awake = cards.map(() => false);
    const far = cards.map(() => -1);
    const gone = cards.map(() => false);

    const s = {
      rot: 0,
      mode: "auto" as Mode,
      target: 0,
      vel: 0,
      ramp: 1,
      resumeAt: 0,
      hover: -1,
      hx: 0,
      hy: 0,
      px: 0,
      py: 0,
      tx: 0,
      ty: 0,
      pointerAt: -1e9,
    };
    let dragId = -1;
    let dragX0 = 0;
    let dragRot0 = 0;
    let dragK = 0.1;
    let dragMoved = 0;
    let dragLastX = 0;
    let dragLastT = 0;
    let downCard = -1;

    const paint = (dt: number, snap: boolean) => {
      for (let i = 0; i < cards.length; i++) {
        const th = wrap(i * STEP + s.rot);
        const a = Math.abs(th);
        const c = cards[i];
        const p = pose(th);
        if (p.hidden !== gone[i]) {
          gone[i] = p.hidden;
          c.style.visibility = p.hidden ? "hidden" : "visible";
        }
        if (!p.hidden) {
          c.style.transform = p.transform;
          c.style.opacity = String(p.opacity);
          const v = veils[i];
          if (v) v.style.opacity = String(p.veil);
          if (p.far !== far[i]) {
            far[i] = p.far;
            c.dataset.far = String(p.far);
          }
        }
        const up = awake[i] ? a < 24 : a < 9;
        if (up !== awake[i]) {
          awake[i] = up;
          c.dataset.awake = up ? "true" : "false";
        }
        for (const n of counts[i]) {
          const goal = awake[i] ? n.b : n.a;
          if (n.cur === goal) continue;
          n.cur = snap || Math.abs(goal - n.cur) < Math.pow(10, -n.dec) * 0.4 ? goal : n.cur + (goal - n.cur) * (1 - Math.exp(-dt * 4.2));
          const text = n.pre + n.cur.toFixed(n.dec) + n.suf;
          if (text !== n.shown) {
            n.shown = text;
            n.el.textContent = text;
          }
        }
      }
    };

    const nearest = (i: number) => {
      const t0 = -i * STEP;
      return t0 + Math.round((s.rot - t0) / 360) * 360;
    };
    const say = (i: number) => {
      const k = KINDS[((i % KINDS.length) + KINDS.length) % KINDS.length];
      if (sayRef.current) sayRef.current.textContent = NAMES[k];
    };
    const go = (target: number, hold: number) => {
      s.target = target;
      s.mode = "to";
      s.resumeAt = performance.now() + hold;
      if (still) {
        s.rot = target;
        paint(0, true);
      }
    };

    let raf = 0;
    let last = 0;
    let live = false;
    let seen = false;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (s.mode === "auto") {
        s.ramp = Math.min(1, s.ramp + dt * 1.4);
        const w = W0 * speedRef.current * (1 - DWELL * Math.cos((2 * Math.PI * s.rot) / STEP));
        s.rot -= w * dt * s.ramp;
      } else if (s.mode === "to") {
        s.rot += (s.target - s.rot) * (1 - Math.exp(-dt * 7));
        if (s.hover < 0 && now > s.resumeAt && Math.abs(s.target - s.rot) < 0.4) {
          s.mode = "auto";
          s.ramp = 0;
        }
      } else if (s.mode === "coast") {
        s.rot += s.vel * dt;
        s.vel *= Math.exp(-dt * 2.4);
        if (Math.abs(s.vel) < 9) {
          s.target = Math.round(s.rot / STEP) * STEP;
          s.mode = "to";
        }
      }
      /* the sky, the clouds and the wall part a little: under the pointer, or by themselves */
      if (now - s.pointerAt > 2200) {
        s.tx = Math.sin(now * 0.00023) * 0.7;
        s.ty = Math.cos(now * 0.00017) * 0.5;
      }
      s.px += (s.tx - s.px) * (1 - Math.exp(-dt * 3));
      s.py += (s.ty - s.py) * (1 - Math.exp(-dt * 3));
      if (skyRef.current) skyRef.current.style.transform = `translate3d(${r2(-s.px * 1.1)}em,${r2(-s.py * 0.7)}em,0)`;
      if (backRef.current) backRef.current.style.transform = `translate3d(${r2(-s.px * 2.2)}em,${r2(-s.py * 1)}em,0)`;
      if (frontRef.current) frontRef.current.style.transform = `translate3d(${r2(-s.px * 4.4)}em,${r2(-s.py * 1.6)}em,0)`;
      ring.style.transform = `translateZ(-${RADIUS}em) rotateX(${r2(-1 - s.py * 1.2)}deg) rotateY(${r2(s.px * 1.6)}deg)`;
      paint(dt, false);
    };
    const start = () => {
      if (raf || still) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const sync = () => {
      const on = seen && !document.hidden;
      if (on === live) return;
      live = on;
      el.dataset.live = on ? "true" : "false";
      if (on) start();
      else stop();
    };
    const io = new IntersectionObserver(([x]) => {
      seen = x.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    paint(0, true);
    if (still) el.dataset.live = "false";

    /* the pointer */
    const scale = () => {
      const w0 = arc.offsetWidth || 1;
      return arc.getBoundingClientRect().width / w0 || 1; // the gallery shows the page scaled
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      s.tx = clamp01((e.clientX - r.left) / r.width) * 2 - 1;
      s.ty = clamp01((e.clientY - r.top) / r.height) * 2 - 1;
      s.pointerAt = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      dragId = e.pointerId;
      dragX0 = dragLastX = e.clientX;
      dragLastT = performance.now();
      dragRot0 = s.rot;
      dragMoved = 0;
      s.vel = 0;
      const u = parseFloat(getComputedStyle(ring).fontSize) || 10;
      dragK = 57.3 / (RADIUS * u * scale());
      const c = (e.target as HTMLElement).closest<HTMLElement>(".stt-card");
      downCard = c ? cards.indexOf(c) : -1;
      arc.setPointerCapture(e.pointerId);
    };
    const onDrag = (e: PointerEvent) => {
      if (e.pointerId !== dragId) return;
      const dx = e.clientX - dragX0;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      if (dragMoved < 5) return;
      s.mode = "drag";
      s.hover = -1;
      s.rot = dragRot0 + dx * dragK;
      const now = performance.now();
      const dtm = Math.max(1, now - dragLastT);
      s.vel = s.vel * 0.6 + (((e.clientX - dragLastX) * dragK) / dtm) * 1000 * 0.4;
      dragLastX = e.clientX;
      dragLastT = now;
      arc.dataset.drag = "true";
      if (still) paint(0, true);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== dragId) return;
      dragId = -1;
      arc.dataset.drag = "false";
      try {
        arc.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
      if (dragMoved < 5) {
        if (downCard >= 0) {
          tickRef.current();
          say(downCard);
          go(nearest(downCard), 6000);
        }
        return;
      }
      s.resumeAt = performance.now() + 6000;
      if (still || Math.abs(s.vel) < 20) go(Math.round(s.rot / STEP) * STEP, 6000);
      else {
        s.vel = Math.max(-420, Math.min(420, s.vel));
        s.mode = "coast";
      }
    };
    const onEnter = (i: number) => (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || dragId >= 0 || s.mode === "drag" || s.mode === "coast") return;
      /* a card sliding under a still pointer must not start a chain: only a pointer that moved picks a new one */
      if (s.hover >= 0 && Math.hypot(e.clientX - s.hx, e.clientY - s.hy) < 28) return;
      s.hover = i;
      s.hx = e.clientX;
      s.hy = e.clientY;
      go(nearest(i), 1200);
    };
    const onLeave = () => {
      if (s.hover < 0) return;
      s.hover = -1;
      s.resumeAt = Math.max(s.resumeAt, performance.now() + 1200);
    };
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const base = s.mode === "to" ? s.target : Math.round(s.rot / STEP) * STEP;
      const t = base - d * STEP;
      tickRef.current();
      say(Math.round(-t / STEP));
      go(t, 6000);
    };
    nudgeRef.current = (n: number) => {
      const base = s.mode === "to" ? s.target : Math.round(s.rot / STEP) * STEP;
      go(base - n * STEP, 2600);
    };
    const enters = cards.map((_, i) => onEnter(i));
    cards.forEach((c, i) => c.addEventListener("pointerenter", enters[i]));
    el.addEventListener("pointermove", onMove);
    arc.addEventListener("pointerdown", onDown);
    arc.addEventListener("pointermove", onDrag);
    arc.addEventListener("pointerup", onUp);
    arc.addEventListener("pointercancel", onUp);
    arc.addEventListener("pointerleave", onLeave);
    arc.addEventListener("keydown", onKey);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cards.forEach((c, i) => c.removeEventListener("pointerenter", enters[i]));
      el.removeEventListener("pointermove", onMove);
      arc.removeEventListener("pointerdown", onDown);
      arc.removeEventListener("pointermove", onDrag);
      arc.removeEventListener("pointerup", onUp);
      arc.removeEventListener("pointercancel", onUp);
      arc.removeEventListener("pointerleave", onLeave);
      arc.removeEventListener("keydown", onKey);
      nudgeRef.current = () => {};
    };
  }, []);

  return (
    <div ref={root} className="stt-root" data-live="true" style={{ "--stt-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <div className="stt-hero">
        <div className="stt-stage">
          <div ref={skyRef} className="stt-sky" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sky} alt="" draggable={false} />
          </div>
          <div ref={backRef} className="stt-back" aria-hidden>
            <span className="stt-cl stt-cl-far">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cloud} alt="" draggable={false} />
            </span>
            <span className="stt-cl stt-cl-mid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cloud} alt="" draggable={false} />
            </span>
          </div>

          <header className="stt-nav">
            <a className="stt-brand" href="#" onClick={(e) => e.preventDefault()}>
              <svg viewBox="0 0 26 22" aria-hidden>
                <rect x="6" y="1" width="14" height="4.4" rx="2.2" />
                <rect x="1" y="8.8" width="20" height="4.4" rx="2.2" />
                <rect x="8" y="16.6" width="17" height="4.4" rx="2.2" />
              </svg>
              {brand}
            </a>
            <nav aria-label="Main">
              {["Product", "Forecasts", "Customers", "Pricing"].map((l) => (
                <a key={l} href="#" onClick={(e) => e.preventDefault()}>
                  {l}
                </a>
              ))}
            </nav>
            <a className="stt-demo" href="#" onClick={(e) => e.preventDefault()}>
              Book a demo
            </a>
          </header>

          <div className="stt-copy">
            <h1>
              See next quarter
              <span>before it happens</span>
            </h1>
            <p>Stratus reads your pipeline, your hiring and your cash, and shows the quarter you are actually heading for.</p>
            <div className="stt-acts">
              <button type="button" className="stt-watch" onClick={() => nudgeRef.current(4)}>
                <svg viewBox="0 0 10 12" aria-hidden>
                  <path d="M1 1.2v9.6L9 6z" />
                </svg>
                Watch a forecast
              </button>
              <button
                type="button"
                className="stt-cta"
                data-done={done}
                onClick={() => {
                  tick();
                  setDone(true);
                  onCta?.();
                }}
              >
                <span>{done ? "You're in" : cta}</span>
                <i aria-hidden>
                  <svg viewBox="0 0 14 14">
                    <path className="stt-cta-go" d="M4 10 10 4M5 4h5v5" />
                    <path className="stt-cta-ok" d="M3 7.4 5.8 10l5.2-6" />
                  </svg>
                </i>
              </button>
            </div>
          </div>

          <div
            ref={arcRef}
            className="stt-arc"
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Nine forecast cards on a turning wall. Left and Right arrows turn it one card."
          >
            <div ref={ringRef} className="stt-ring" style={{ transform: `translateZ(-${RADIUS}em) rotateX(-1deg) rotateY(0deg)` }}>
              {Array.from({ length: SLOTS }, (_, i) => {
                const kind = KINDS[i % KINDS.length];
                const p = pose(wrap(i * STEP));
                return (
                  <div
                    key={i}
                    className="stt-card"
                    data-kind={kind}
                    data-awake="false"
                    data-far={p.far}
                    aria-hidden={i >= KINDS.length}
                    style={{ transform: p.transform, opacity: p.opacity, visibility: p.hidden ? "hidden" : "visible" }}
                  >
                    <div className="stt-in">{CardBody({ kind, face })}</div>
                    <span className="stt-veil" style={{ opacity: p.veil }} />
                  </div>
                );
              })}
            </div>
          </div>

          <div ref={frontRef} className="stt-front" aria-hidden>
            <span className="stt-cl stt-cl-near">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={wisp} alt="" draggable={false} />
            </span>
          </div>

          <p className="stt-rate">
            <span className="stt-stars" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} viewBox="0 0 12 12">
                  <path d="M6 .8 7.5 4.3l3.8.3-2.9 2.5.9 3.7L6 8.8 2.7 10.8l.9-3.7L.7 4.6l3.8-.3z" />
                </svg>
              ))}
            </span>
            4.8 out of 5 from 3,200 finance teams
          </p>
          <span ref={sayRef} className="stt-sr" aria-live="polite" />
        </div>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap");
.stt-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;
  background:#fff;color:#fff;font-family:"Albert Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;
  --stt-ink:#0b1d3f;--stt-mono:"DM Mono",ui-monospace,"SF Mono",Menlo,monospace}
.stt-root *{box-sizing:border-box}
.stt-hero{position:absolute;inset:.7cqi;border-radius:2cqi;overflow:hidden;container-type:size;
  background:linear-gradient(180deg,#0a3aa8 0%,#1556c8 34%,#3f8ae6 56%,#8fc1f1 66%,#f4d6a6 70%,#c9cfe0 82%,#93a6cc 100%)}
.stt-stage{position:absolute;inset:0;font-size:min(.704cqi,1.136cqh)}
.stt-sky,.stt-back,.stt-front{position:absolute;inset:0;pointer-events:none;will-change:transform}
.stt-sky{inset:-3em;z-index:0}
.stt-sky img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%;animation:stt-pan 46s ease-in-out infinite alternate}
.stt-back{z-index:1}
.stt-front{z-index:4}
.stt-cl{position:absolute;left:0;width:100%;display:block;animation:stt-drift linear infinite}
.stt-cl img{display:block;margin:0 auto;height:auto}
.stt-cl-far{top:52%;animation-duration:150s;animation-delay:-96s;opacity:.86}
.stt-cl-far img{width:17%}
.stt-cl-mid{top:67.5%;animation-duration:84s;animation-delay:-30s;opacity:.95}
.stt-cl-mid img{width:34%;transform:scaleX(-1)}
.stt-cl-near{top:72%;animation-duration:44s;animation-delay:-13s;opacity:.7}
.stt-cl-near img{width:52%;filter:blur(.15em)}
@keyframes stt-drift{from{transform:translate3d(72%,0,0)}to{transform:translate3d(-72%,0,0)}}
@keyframes stt-pan{from{transform:translate3d(-1.2em,0,0) scale(1.02)}to{transform:translate3d(1.2em,-.6em,0) scale(1.05)}}
.stt-root[data-live="false"] .stt-cl,.stt-root[data-live="false"] .stt-sky img,.stt-root[data-live="false"] .stt-pulse{animation-play-state:paused}

/* nav */
.stt-nav{position:absolute;z-index:6;left:3em;right:3em;top:2.5em;height:4.4em;display:flex;align-items:center;justify-content:space-between}
.stt-nav a{color:inherit;text-decoration:none}
.stt-brand{display:flex;align-items:center;gap:.5em;font-size:2.15em;font-weight:500;letter-spacing:-.025em}
.stt-brand svg{width:1.1em;height:.93em;fill:#fff}
.stt-nav nav{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:4.6em;font:500 1.22em/1 var(--stt-mono);letter-spacing:.13em;text-transform:uppercase}
.stt-nav nav a{opacity:.86;transition:opacity .2s}
.stt-nav nav a:hover{opacity:1}
.stt-demo{font:500 1.22em/1 var(--stt-mono);letter-spacing:.11em;text-transform:uppercase;color:var(--stt-ink)!important;background:var(--stt-accent);
  padding:1.05em 1.5em;border-radius:99em;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.stt-demo:hover{transform:scale(1.04)}
.stt-nav a:focus-visible,.stt-acts button:focus-visible,.stt-arc:focus-visible{outline:.2em solid #fff;outline-offset:.3em}

/* words */
.stt-copy{position:absolute;z-index:5;left:0;right:0;top:12.4%;display:flex;flex-direction:column;align-items:center;text-align:center;pointer-events:none}
.stt-copy h1{margin:0;font-weight:300;font-size:7.1em;line-height:1.05;letter-spacing:-.04em}
.stt-copy h1 span{display:block;color:rgba(214,232,255,.74)}
.stt-copy p{margin:1.25em 0 0;max-width:34em;font-size:1.82em;line-height:1.42;font-weight:400;color:rgba(255,255,255,.92);text-wrap:balance}
.stt-acts{display:flex;gap:1.2em;margin-top:2.9em;pointer-events:auto}
.stt-acts button{font:inherit;border:0;cursor:pointer;height:3.1em;font-size:1.62em;font-weight:500;letter-spacing:-.005em;border-radius:99em;display:flex;align-items:center;
  transition:transform .3s cubic-bezier(.3,1.5,.5,1),background .25s}
.stt-acts button:hover{transform:translateY(-.1em)}
.stt-acts button:active{transform:scale(.96)}
.stt-watch{gap:.62em;padding:0 1.35em 0 1.2em;color:#fff;background:rgba(6,30,92,.42);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);-webkit-backdrop-filter:blur(.8em);backdrop-filter:blur(.8em)}
.stt-watch:hover{background:rgba(6,30,92,.58)}
.stt-watch svg{width:.6em;height:.72em;fill:currentColor}
.stt-cta{gap:.75em;padding:0 .36em 0 1.35em;color:var(--stt-ink);background:var(--stt-accent)}
.stt-cta i{width:2.38em;height:2.38em;border-radius:50%;background:var(--stt-ink);display:grid;place-items:center;transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
.stt-cta:hover i{transform:rotate(45deg)}
.stt-cta svg{width:.95em;height:.95em;fill:none;stroke:var(--stt-accent);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.stt-cta-ok{opacity:0}
.stt-cta[data-done="true"] i{transform:none}
.stt-cta[data-done="true"] .stt-cta-go{opacity:0}
.stt-cta[data-done="true"] .stt-cta-ok{opacity:1}

/* the wall */
.stt-arc{position:absolute;z-index:3;left:0;right:0;top:calc(65.2% - 13.5em);height:27em;perspective:220em;perspective-origin:50% 50%;touch-action:pan-y;cursor:grab;outline-offset:-.5em!important;border-radius:2.4em;user-select:none;-webkit-user-select:none}
.stt-arc[data-drag="true"]{cursor:grabbing}
.stt-ring{position:absolute;left:50%;top:50%;width:0;height:0;font-size:1.09em;transform-style:preserve-3d;will-change:transform}
.stt-card{position:absolute;left:-8.5em;top:-10.6em;width:17em;height:21.2em;backface-visibility:hidden;will-change:transform,opacity;color:var(--stt-ink)}
.stt-in{position:absolute;inset:0;border-radius:1.7em;overflow:hidden;background:#fff;padding:1.45em 1.45em 1.3em;display:flex;flex-direction:column;
  box-shadow:0 1.6em 3.2em -1.6em rgba(4,24,84,.55),0 .1em .3em rgba(4,24,84,.12);transition:box-shadow .5s}
.stt-card[data-awake="true"] .stt-in{box-shadow:0 2.6em 4.6em -1.8em rgba(4,24,84,.7),0 .1em .3em rgba(4,24,84,.14)}
.stt-card[data-far="1"] .stt-in{filter:blur(.05em)}
.stt-card[data-far="2"] .stt-in{filter:blur(.11em)}
.stt-veil{position:absolute;inset:0;border-radius:1.7em;background:linear-gradient(180deg,#0d3fae,#2a66cf);pointer-events:none}
.stt-in i{font-style:normal}
.stt-lab{font:500 .98em/1 var(--stt-mono);letter-spacing:.1em;text-transform:uppercase;color:#7b879b}
.stt-num{display:block;margin-top:.26em;font-size:3.5em;line-height:1.06;font-weight:400;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.stt-num-s{font-size:3.2em}
.stt-num-l{font-size:5.4em;line-height:1;margin-top:.16em;font-weight:300}
.stt-tag{position:relative;display:block;height:1.9em;margin-top:.5em}
.stt-tag b{position:absolute;left:0;top:0;font-size:1.02em;font-weight:500;line-height:1.9;padding:0 .75em;border-radius:99em;white-space:nowrap;background:#eef1f6;color:#5d6a80;
  transition:opacity .45s,transform .55s cubic-bezier(.2,.9,.3,1)}
.stt-tag b+b{background:var(--stt-accent);color:var(--stt-ink);opacity:0;transform:translateY(.5em)}
.stt-card[data-awake="true"] .stt-tag b{opacity:0;transform:translateY(-.5em)}
.stt-card[data-awake="true"] .stt-tag b+b{opacity:1;transform:none}

/* revenue */
.stt-rev{position:absolute;left:0;right:0;bottom:0;width:100%;height:8.6em;overflow:visible}
.stt-rev path{fill:none;vector-effect:non-scaling-stroke}
.stt-rev-g{stroke:#edf0f5;stroke-width:1}
.stt-rev-split{stroke:#c9d1de;stroke-width:1;stroke-dasharray:2 3}
.stt-rev-now{stroke:var(--stt-ink);stroke-width:2;stroke-linecap:round}
.stt-rev-next{stroke:#1f6bff;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)}
.stt-rev path.stt-rev-area{fill:var(--stt-accent);opacity:0;transition:opacity .7s .15s}
.stt-card[data-awake="true"] .stt-rev-next{stroke-dashoffset:0}
.stt-card[data-awake="true"] .stt-rev-area{opacity:.5}
.stt-rev-dot{position:absolute;left:59.2%;bottom:4.05em;width:.9em;height:.9em;margin:0 0 -.45em -.45em;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 .22em var(--stt-ink)}

/* the sentence */
.stt-card[data-kind="say"] .stt-in{background:#081a3f;color:#fff}
.stt-card[data-kind="say"] .stt-lab{color:rgba(255,255,255,.5)}
.stt-say{margin:.75em 0 0;font-size:1.92em;line-height:1.2;letter-spacing:-.025em;font-weight:400}
.stt-say em{font-style:normal;white-space:nowrap;background:linear-gradient(var(--stt-accent),var(--stt-accent)) 0 100%/0 .09em no-repeat;transition:color .5s,background-size .7s cubic-bezier(.4,0,.2,1)}
.stt-card[data-awake="true"] .stt-say em{color:var(--stt-accent);background-size:100% .09em}
.stt-foot{margin-top:auto;display:flex;align-items:center;gap:.6em;font:500 .98em/1 var(--stt-mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.stt-pulse{width:.62em;height:.62em;border-radius:50%;background:var(--stt-accent);animation:stt-pulse 1.8s ease-in-out infinite}
@keyframes stt-pulse{50%{opacity:.25;transform:scale(.7)}}

/* hiring */
.stt-hire,.stt-src{list-style:none;margin:1.05em 0 0;padding:0;display:flex;flex-direction:column}
.stt-hire li{display:flex;align-items:center;gap:.7em;height:2.72em;border-top:1px solid #edf0f5;font-size:1.16em;font-weight:500;letter-spacing:-.01em;transition:opacity .5s}
.stt-hire li:first-child{border-top:0}
.stt-hire li span{flex:1;white-space:nowrap}
.stt-hire li b{font:500 .86em/1 var(--stt-mono);color:#8b96a8;letter-spacing:.04em}
.stt-hire li i{width:1.36em;height:1.36em;border-radius:50%;background:var(--stt-ink);color:#fff;display:grid;place-items:center;transition:background .45s,color .45s,box-shadow .45s}
.stt-hire li i svg{width:.82em;height:.82em;transition:opacity .4s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.stt-hire li:nth-child(n+3){opacity:.42}
.stt-hire li:nth-child(n+3) i{background:transparent;box-shadow:inset 0 0 0 1.5px #9aa5b6}
.stt-hire li:nth-child(n+3) i svg{opacity:0;transform:scale(.3)}
.stt-card[data-awake="true"] .stt-hire li{opacity:1}
.stt-card[data-awake="true"] .stt-hire li:nth-child(n+3) i{background:var(--stt-accent);color:var(--stt-ink);box-shadow:none}
.stt-card[data-awake="true"] .stt-hire li:nth-child(n+3) i svg{opacity:1;transform:none}
.stt-card[data-awake="true"] .stt-hire li:nth-child(4),.stt-card[data-awake="true"] .stt-hire li:nth-child(4) i,.stt-card[data-awake="true"] .stt-hire li:nth-child(4) i svg{transition-delay:.18s}
.stt-fit{position:relative;margin-top:auto;height:1.5em;font-size:1.06em;font-weight:500;color:#6a778c}
.stt-fit b{position:absolute;left:0;top:0;font-weight:inherit;white-space:nowrap;transition:opacity .4s}
.stt-fit b+b{opacity:0;color:var(--stt-ink)}
.stt-card[data-awake="true"] .stt-fit b{opacity:0}
.stt-card[data-awake="true"] .stt-fit b+b{opacity:1}

/* the customer */
.stt-card[data-kind="face"] .stt-in{padding:0;background:#274a8f}
.stt-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;transform:scale(1.04);transition:transform 1.2s cubic-bezier(.2,.8,.3,1)}
.stt-card[data-awake="true"] .stt-photo{transform:scale(1.12)}
.stt-card[data-kind="face"] .stt-in::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(180deg,rgba(6,22,60,0),rgba(6,22,60,.82))}
.stt-who{position:absolute;z-index:1;left:1.3em;right:1em;bottom:1.15em;display:flex;flex-direction:column;gap:.2em;color:#fff}
.stt-who b{font-size:1.36em;font-weight:500;letter-spacing:-.02em}
.stt-who span{font-size:1.04em;opacity:.78}
.stt-quote{position:absolute;z-index:1;left:1.2em;top:1.2em;font-size:1.02em;font-weight:600;line-height:2;padding:0 .8em;border-radius:99em;background:var(--stt-accent);color:var(--stt-ink);white-space:nowrap;
  opacity:0;transform:translateY(-.6em) scale(.9);transform-origin:0 50%;transition:opacity .4s,transform .55s cubic-bezier(.3,1.5,.5,1)}
.stt-card[data-awake="true"] .stt-quote{opacity:1;transform:none}

/* cash */
.stt-bars{margin-top:auto;display:flex;align-items:flex-end;gap:.62em;height:8.4em}
.stt-bars span{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:.5em;height:100%}
.stt-bars i{display:block;width:100%;height:var(--h);border-radius:.42em;background:var(--stt-ink);transform-origin:50% 100%}
.stt-bars b{font:500 .86em/1 var(--stt-mono);color:#97a2b3}
.stt-bars span[data-next] i{background:repeating-linear-gradient(-45deg,#1f6bff 0 .26em,#6ea0ff .26em .52em);transform:scaleY(.1);opacity:.55;
  transition:transform .7s cubic-bezier(.3,1.35,.5,1) var(--d),opacity .4s var(--d)}
.stt-card[data-awake="true"] .stt-bars span[data-next] i{transform:none;opacity:1}

/* what if */
.stt-card[data-kind="what"] .stt-in{color:#fff;background:linear-gradient(160deg,rgba(74,146,255,.94),rgba(22,92,222,.94));box-shadow:inset 0 0 0 1px rgba(255,255,255,.34),0 1.6em 3.2em -1.6em rgba(4,24,84,.55)}
.stt-card[data-kind="what"] .stt-lab{color:rgba(255,255,255,.66)}
.stt-what-q{margin-top:1.1em;font-size:1.3em;font-weight:500;letter-spacing:-.01em;opacity:.92}
.stt-card[data-kind="what"] .stt-num{margin-top:.06em;font-size:4.5em;font-weight:300}
.stt-slide{position:relative;display:block;height:.42em;margin-top:1.5em;border-radius:99em;background:rgba(255,255,255,.28)}
.stt-slide i{position:absolute;left:0;top:0;bottom:0;width:70%;border-radius:99em;background:#fff;transition:width .8s cubic-bezier(.3,1.2,.4,1)}
.stt-slide b{position:absolute;left:70%;top:50%;width:1.5em;height:1.5em;margin:-.75em 0 0 -.75em;border-radius:50%;background:#fff;box-shadow:0 .2em .6em rgba(4,24,84,.4);transition:left .8s cubic-bezier(.3,1.2,.4,1)}
.stt-card[data-awake="true"] .stt-slide i{width:36%}
.stt-card[data-awake="true"] .stt-slide b{left:36%}
.stt-gain{align-self:flex-start;margin-top:auto;font-size:1.08em;font-weight:600;line-height:2;padding:0 .8em;border-radius:99em;background:var(--stt-accent);color:var(--stt-ink);white-space:nowrap;
  opacity:0;transform:translateY(.5em);transition:opacity .4s .25s,transform .55s cubic-bezier(.3,1.5,.5,1) .25s}
.stt-card[data-awake="true"] .stt-gain{opacity:1;transform:none}

/* scenario */
.stt-seg{position:relative;display:grid;grid-template-columns:repeat(3,1fr);margin-top:1em;height:2.5em;padding:.24em;border-radius:99em;background:#eef1f6}
.stt-seg i{position:absolute;left:.24em;top:.24em;bottom:.24em;width:calc((100% - .48em)/3);border-radius:99em;background:var(--stt-ink);transform:translateX(100%);transition:transform .6s cubic-bezier(.3,1.3,.4,1)}
.stt-seg b{position:relative;display:grid;place-items:center;font-size:1.02em;font-weight:500;color:#5d6a80;transition:color .35s}
.stt-seg b:nth-of-type(2){color:#fff}
.stt-card[data-awake="true"] .stt-seg i{transform:translateX(200%)}
.stt-card[data-awake="true"] .stt-seg b:nth-of-type(2){color:#5d6a80}
.stt-card[data-awake="true"] .stt-seg b:nth-of-type(3){color:#fff}
.stt-card[data-kind="scen"] .stt-num{margin-top:.5em;font-size:4em}
.stt-under{font-size:1.1em;font-weight:500;color:#6a778c;font-variant-numeric:tabular-nums}
.stt-meter{position:relative;display:block;margin-top:auto;height:.5em;border-radius:99em;background:#eef1f6;overflow:hidden}
.stt-meter i{position:absolute;inset:0;border-radius:99em;background:#1f6bff;transform-origin:0 50%;transform:scaleX(.89);transition:transform .8s cubic-bezier(.3,1.2,.4,1),background .5s}
.stt-card[data-awake="true"] .stt-meter i{transform:scaleX(.98)}

/* runway */
.stt-card[data-kind="run"] .stt-in{background:var(--stt-accent)}
.stt-card[data-kind="run"] .stt-lab{color:rgba(11,29,63,.6)}
.stt-run-u{font-size:1.14em;font-weight:500;margin-top:.3em;opacity:.8}
.stt-ticks{margin-top:auto;display:flex;align-items:flex-end;gap:.26em;height:3.6em}
.stt-ticks i{flex:1;height:100%;border-radius:.2em;background:var(--stt-ink);transform-origin:50% 100%}
.stt-ticks i[data-t="none"]{opacity:.16;transform:scaleY(.34)}
.stt-ticks i[data-t="next"]{opacity:.16;transform:scaleY(.34);transition:transform .5s cubic-bezier(.3,1.5,.5,1) var(--d),opacity .3s var(--d)}
.stt-card[data-awake="true"] .stt-ticks i[data-t="next"]{opacity:1;transform:none}

/* sources */
.stt-card[data-kind="src"] .stt-in{background:#e9f1ff}
.stt-src li{display:flex;align-items:center;justify-content:space-between;height:2.72em;border-top:1px solid rgba(11,29,63,.09);font-size:1.16em;font-weight:500;letter-spacing:-.01em}
.stt-src li:first-child{border-top:0}
.stt-src li i{width:1.36em;height:1.36em;border-radius:50%;background:#1f6bff;color:#fff;display:grid;place-items:center;transition:background .4s,box-shadow .4s}
.stt-src li i svg{width:.82em;height:.82em;transition:opacity .35s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.stt-src li:last-child i{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(11,29,63,.3)}
.stt-src li:last-child i svg{opacity:0;transform:scale(.3)}
.stt-card[data-awake="true"] .stt-src li:last-child i{background:#1f6bff;box-shadow:none}
.stt-card[data-awake="true"] .stt-src li:last-child i svg{opacity:1;transform:none}
.stt-sync{margin-top:auto;font-size:1.06em;font-weight:500;color:#52607a;font-variant-numeric:tabular-nums}

/* rating */
.stt-rate{position:absolute;z-index:5;left:0;right:0;top:83.4%;margin:0;display:flex;flex-direction:column-reverse;align-items:center;gap:.7em;font-size:1.5em;font-weight:500;color:#fff;text-shadow:0 .05em .9em rgba(8,36,110,.55);pointer-events:none}
.stt-stars{display:flex;gap:.3em}
.stt-stars svg{width:1.05em;height:1.05em;fill:var(--stt-accent);filter:drop-shadow(0 .05em .3em rgba(8,36,110,.4))}
.stt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

@container (max-width:900px){
  .stt-stage{font-size:min(1.16cqi,1.136cqh)}
  .stt-nav nav{gap:2.6em}
}
@container (max-width:640px){
  .stt-hero{inset:1.6cqi;border-radius:6cqi}
  .stt-stage{font-size:min(2.38cqi,1.1cqh)}
  .stt-nav{left:2.2em;right:2.2em;top:2.2em}
  .stt-nav nav{display:none}
  .stt-brand{font-size:2.3em}
  .stt-demo{font-size:1.16em}
  .stt-copy{top:12.6%;padding:0 2.4em}
  .stt-copy h1{font-size:4.9em;line-height:1.06}
  .stt-copy p{font-size:1.72em;max-width:21em;margin-top:1em}
  .stt-acts{margin-top:2.2em;gap:.9em}
  .stt-acts button{font-size:1.58em}
  .stt-arc{top:calc(66.5% - 13.5em)}
  .stt-ring{font-size:1em}
  .stt-rate{top:85%;font-size:1.5em}
  .stt-cl-far img{width:38%}
  .stt-cl-mid img{width:70%}
  .stt-cl-near img{width:110%}
  .stt-cl-far{top:55%}
  .stt-cl-mid{top:70%}
  .stt-cl-near{top:76%}
}
@media (prefers-reduced-motion:reduce){
  .stt-cl,.stt-sky img,.stt-pulse{animation:none!important}
  .stt-cl-far{transform:translate3d(-26%,0,0)}
  .stt-cl-mid{transform:translate3d(24%,0,0)}
  .stt-cl-near{transform:translate3d(-18%,0,0)}
  .stt-root *{transition-duration:1ms!important;transition-delay:0s!important}
}
`;
