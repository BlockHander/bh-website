"use client";
// Construct Design · relay. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=relay

/**
 * RELAY · website hero
 *
 * The first screen of an AI support agent for online shops. The promise is
 * "every customer answered in under a minute", and the page lets you watch it
 * happen: above a sea of morning cloud, the support queue floats in the air in
 * depth. Waiting tickets come out of the sunlight far away, small and hazy;
 * the one in focus opens and the agent works it in front of you (it reads the
 * order, checks the policy, writes the reply, a thin meter fills toward the
 * one-minute mark and stops well short of it); the answered ticket then
 * speeds past the lens and out of frame, and the whole queue moves one place
 * closer.
 *
 * Click any waiting ticket to have the agent answer it now: a soft click when
 * you pick it, two small rising notes when it is resolved. The sky, the
 * clouds and the tickets sit on different planes and part a little under the
 * pointer.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Relay />
 *   <Relay accent="#ff5a3c" speed={1.5} cta="Start free" />
 *
 * Props
 *   accent     the "resolved" colour                  "#0b9f63"
 *   speed      how fast the agent works (1 = as shown) 1
 *   brand      the wordmark                           "Relay"
 *   cta        the main button                        "Connect your inbox"
 *   sky        the background plate                   "/design/websites/relay/sky.webp"
 *   cloud      a cloud cut-out (transparent)          "/design/websites/relay/cloud.webp"
 *   kettle     product photo, kettle orders           "/design/websites/relay/kettle.webp"
 *   grinder    product photo, grinder orders          "/design/websites/relay/grinder.webp"
 *   sound      tiny synthesized clicks on interaction true
 *   onCta      called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the ticket takes the full
 * width and the queue peeks in above it. The loop pauses off screen and in a
 * hidden tab. Reduced motion: the first ticket is shown resolved and nothing
 * moves (picking a waiting ticket shows it resolved).
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  accent?: string;
  speed?: number;
  brand?: string;
  cta?: string;
  sky?: string;
  cloud?: string;
  kettle?: string;
  grinder?: string;
  sound?: boolean;
  onCta?: () => void;
};

type Ticket = {
  who: string;
  tint: string; // avatar ground
  via: string;
  subject: string;
  body: string;
  item: string;
  order: string;
  status: string;
  pic: "kettle" | "grinder";
  steps: [string, string][]; // [where the agent looked, what it found or did]
  reply: string;
  secs: number; // how long the agent took, in real seconds
  stamp: string;
  after: string;
  handoff?: boolean;
};

const TICKETS: Ticket[] = [
  {
    who: "Priya Natarajan",
    tint: "#d9e7ff",
    via: "Email",
    subject: "Kettle arrived with a cracked lid",
    body: "The lid on my pour-over kettle came cracked. Can I get a new one before Friday? It's a gift.",
    item: "Pour-over kettle 1.2 L",
    order: "#48213 · €64.00",
    status: "Delivered Tue",
    pic: "kettle",
    steps: [
      ["Order", "#48213 delivered Tuesday, photo attached"],
      ["Policy", "Damaged on arrival: replace, no return"],
      ["Action", "Express replacement booked, arrives Thursday"],
    ],
    reply: "So sorry, Priya. A new kettle left by express just now and arrives Thursday, in time for Friday. Keep the cracked one, no need to send it back.",
    secs: 41,
    stamp: "Resolved in 41 s",
    after: "Sent by email",
  },
  {
    who: "Tomás Herrera",
    tint: "#ffe1d2",
    via: "Chat",
    subject: "Wrong flat number on my order",
    body: "I just ordered the grinder but typed 3ºA instead of 3ºB. Can you fix it before it ships?",
    item: "Flat-burr grinder",
    order: "#48390 · €189.00",
    status: "Packing",
    pic: "grinder",
    steps: [
      ["Order", "#48390 paid 4 minutes ago, not shipped"],
      ["Policy", "Address edits allowed until the label prints"],
      ["Action", "Address set to Embajadores 54, 3ºB"],
    ],
    reply: "Done, Tomás. Order #48390 now goes to 3ºB and still ships tomorrow morning.",
    secs: 18,
    stamp: "Resolved in 18 s",
    after: "Sent in chat",
  },
  {
    who: "Aiko Tanaka",
    tint: "#d8f1e2",
    via: "Chat",
    subject: "Tracking hasn't moved since Saturday",
    body: "My kettle has been stuck in Rotterdam for three days. Is it lost?",
    item: "Pour-over kettle 1.2 L",
    order: "#48377 · €64.00",
    status: "In transit",
    pic: "kettle",
    steps: [
      ["Order", "#48377 shipped Friday with DHL"],
      ["Carrier", "Scanned at Rotterdam hub 06:12 today"],
      ["Action", "Delivery window booked for tomorrow"],
    ],
    reply: "It's moving again, Aiko. Your kettle left the Rotterdam hub at 06:12 and arrives tomorrow before noon. Here's the live tracking link.",
    secs: 22,
    stamp: "Resolved in 22 s",
    after: "Sent in chat",
  },
  {
    who: "Jonas Weber",
    tint: "#ffedc4",
    via: "Email",
    subject: "40 grinders for our cafés",
    body: "We run four cafés in Hamburg and want 40 grinders before March. Is there trade pricing?",
    item: "Flat-burr grinder × 40",
    order: "Quote · about €7,560",
    status: "Trade",
    pic: "grinder",
    steps: [
      ["Policy", "Trade orders over €2,000 go to a person"],
      ["Handoff", "Summary and stock check written for Mara"],
    ],
    reply: "Thanks, Jonas. Trade orders get a person: Mara in Sales has your details and will email a quote today.",
    secs: 12,
    stamp: "Handed to Mara in 12 s",
    after: "With a summary",
    handoff: true,
  },
  {
    who: "Marcus Bell",
    tint: "#dceff5",
    via: "Email",
    subject: "Charged twice for one grinder",
    body: "My card shows two payments of €189 for a single order. Please refund one of them.",
    item: "Flat-burr grinder",
    order: "#48402 · €189.00",
    status: "Paid twice",
    pic: "grinder",
    steps: [
      ["Order", "#48402 has two captures of €189.00"],
      ["Policy", "Duplicate charge: refund in full, under €250"],
      ["Action", "€189.00 refunded to Visa ending 4471"],
    ],
    reply: "Sorry about that, Marcus. The second €189 is refunded to your Visa ending 4471 and shows in two to three days.",
    secs: 27,
    stamp: "Resolved in 27 s",
    after: "Sent by email",
  },
  {
    who: "Ellen Marsh",
    tint: "#e7e9ee",
    via: "Email",
    subject: "Grinder came with an EU plug",
    body: "I'm in Leeds and the grinder arrived with a two-pin plug. Do I need to send it back?",
    item: "Flat-burr grinder",
    order: "#48411 · €189.00",
    status: "Delivered Mon",
    pic: "grinder",
    steps: [
      ["Order", "#48411 shipped to Leeds, United Kingdom"],
      ["Policy", "Wrong plug: send the right lead, keep the unit"],
      ["Action", "UK power lead posted, two days by Royal Mail"],
    ],
    reply: "Our mistake, Ellen. A UK power lead is in the post and arrives in two days. Nothing to send back.",
    secs: 31,
    stamp: "Resolved in 31 s",
    after: "Sent by email",
  },
];
const N = TICKETS.length;
const mod = (n: number, m: number) => ((n % m) + m) % m;

// One ticket's timeline, in ms at speed 1.
const T_STEP0 = 760;
const T_STEP = 640;
const T_CHAR = 15;
const T_HOLD = 1900;
const plan = (tk: Ticket) => {
  const typeAt = T_STEP0 + tk.steps.length * T_STEP + 160;
  const stampAt = typeAt + tk.reply.length * T_CHAR + 260;
  return { typeAt, stampAt, end: stampAt + T_HOLD };
};
const BASE = 1284;

/* Where a ticket sits for each place in the queue, slot −2 … 6:
   [x, y] as a share of the hero's width and height (the card's centre),
   scale, blur (px), opacity, and how far it parts under the pointer (px).
   Slot 0 is in focus; 1+ wait, further away; −1 has just been answered: it
   accelerates past the lens and out of frame (it never rests in view). */
type Pose = [number, number, number, number, number, number];
const WIDE: Pose[] = [
  [-0.7, 1.6, 2.4, 18, 0, 80],
  [-0.5, 1.42, 2.1, 14, 0, 60],
  [0.5, 0.729, 1, 0, 1, 14],
  [0.832, 0.618, 0.7, 0, 1, 9],
  [0.888, 0.462, 0.5, 0.3, 0.97, 6],
  [0.925, 0.362, 0.35, 0.9, 0.9, 4.5],
  [0.906, 0.294, 0.24, 1.5, 0.74, 3.2],
  [0.88, 0.25, 0.16, 2.1, 0.5, 2.4],
  [0.858, 0.224, 0.1, 3, 0, 1.6],
];
const TALL: Pose[] = [
  [-0.9, 1.5, 2, 16, 0, 44],
  [-0.7, 1.36, 1.8, 12, 0, 28],
  [0.5, 0.722, 1, 0, 1, 8],
  [0.665, 0.447, 0.56, 0, 1, 5],
  [0.86, 0.398, 0.38, 0.4, 0.94, 4],
  [0.955, 0.362, 0.26, 1, 0.82, 3],
  [0.94, 0.337, 0.18, 1.6, 0.62, 2.2],
  [0.905, 0.32, 0.12, 2.2, 0.4, 1.6],
  [0.88, 0.31, 0.08, 3, 0, 1],
];

type Card = { id: number; seq: number; slot: number };

/* Sound: a tiny synthesized click or note, made in the browser. Silent when
   `sound` is false, when <html data-cd-mute="1">, and until the visitor has
   interacted. Delete this hook and its calls to make the hero silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.004);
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
        /* no sound is fine */
      }
    },
    [on],
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function Relay({
  accent = "#0b9f63",
  speed = 1,
  brand = "Relay",
  cta = "Connect your inbox",
  sky = "/design/websites/relay/sky.webp",
  cloud = "/design/websites/relay/cloud.webp",
  kettle = "/design/websites/relay/kettle.webp",
  grinder = "/design/websites/relay/grinder.webp",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 1440, h: 900 });
  // Eight tickets in the air: one just answered (slot −1), one in focus (0), six waiting.
  const [cards, setCards] = useState<Card[]>(() => Array.from({ length: 8 }, (_, i) => ({ id: i, seq: i - 1, slot: i - 1 })));
  const [e, setE] = useState(() => plan(TICKETS[0]).stampAt + 400); // ms into the ticket in focus (server: resolved frame)
  const [done, setDone] = useState(1);
  const clock = useRef({ at: plan(TICKETS[0]).stampAt + 400, stamped: true, mine: false, still: false, nextId: 8, nextSeq: 7 });
  const cardsRef = useRef(cards);
  cardsRef.current = cards;
  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([x]) => setBox({ w: Math.round(x.contentRect.width), h: Math.round(x.contentRect.height) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The clock (the agent working, the queue moving up) and the pointer parallax, in one loop.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const c = clock.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      c.still = true;
      return;
    }
    // Join the first ticket mid-reply, so the first "resolved" lands about two seconds in.
    c.at = Math.max(0, plan(TICKETS[0]).stampAt - 1900);
    c.stamped = false;
    setDone(0);
    setE(c.at);
    let visible = true;
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
    });
    io.observe(el);
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    const move = (ev: PointerEvent) => {
      if (ev.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      tx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((ev.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible && !document.hidden) {
        if (Math.abs(tx - px) + Math.abs(ty - py) > 0.001) {
          px += (tx - px) * 0.06;
          py += (ty - py) * 0.06;
          el.style.setProperty("--rl-px", px.toFixed(4));
          el.style.setProperty("--rl-py", py.toFixed(4));
        }
        c.at += dt * Math.max(0.25, speed);
        const cur = cardsRef.current.find((x) => x.slot === 0);
        const tk = TICKETS[mod(cur?.seq ?? 0, N)];
        const p = plan(tk);
        if (!c.stamped && c.at >= p.stampAt) {
          c.stamped = true;
          setDone((d) => d + 1);
          // Two small rising notes: only for a ticket the visitor picked.
          if (c.mine) {
            blipRef.current({ f: 880, to: 990, d: 0.05, g: 0.045 });
            blipRef.current({ f: 1320, to: 1480, d: 0.055, g: 0.04, at: 0.07 });
          }
        }
        if (c.at >= p.end) {
          // Answered: everything moves one place closer, a new ticket appears far away.
          c.at = 0;
          c.stamped = false;
          c.mine = false;
          const fresh: Card = { id: c.nextId++, seq: c.nextSeq++, slot: 6 };
          setCards((cs) => [...cs.map((x) => ({ ...x, slot: x.slot - 1 })).filter((x) => x.slot >= -2), fresh]);
        }
        setE(c.at);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [speed]);

  // A new "resolved" colour after it opened: the ticket in focus runs on to its resolved moment, where the colour is (no sound).
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    const c = clock.current;
    if (c.still || c.stamped) return;
    const cur = cardsRef.current.find((x) => x.slot === 0);
    c.at = Math.max(c.at, plan(TICKETS[mod(cur?.seq ?? 0, N)]).stampAt - 250);
    setE(c.at);
  }, [accent]);

  // Pick a waiting ticket: it comes into focus now, and the ones it jumped step back.
  const answer = (id: number) => {
    const c = clock.current;
    const target = cardsRef.current.find((x) => x.id === id);
    if (!target || target.slot < 1) return;
    blip({ f: 3000, d: 0.018, g: 0.04, noise: true });
    blip({ f: 540, to: 400, d: 0.03, g: 0.035, at: 0.004 });
    const from = target.slot;
    setCards((cs) => cs.map((x) => (x.id === id ? { ...x, slot: 0 } : x.slot >= 0 && x.slot < from ? { ...x, slot: x.slot + 1 } : x)));
    c.mine = true;
    if (c.still) {
      c.at = plan(TICKETS[mod(target.seq, N)]).stampAt + 400;
      c.stamped = true;
      setDone((d) => d + 1);
    } else {
      c.at = 0;
      c.stamped = false;
    }
    setE(c.at);
  };

  const phone = box.w < 700;
  const poses = phone ? TALL : WIDE;
  const k = phone ? Math.min(1.15, box.w / 390) : Math.max(0.5, Math.min(1.15, box.w / 1440, box.h / 880));
  const pics = { kettle, grinder };
  const count = BASE + done;

  return (
    <div ref={root} className="rl-root" style={{ "--rl-ok": accent } as CSSProperties}>
      <style>{css}</style>

      {/* Far plane: the sky, a far cloud, the sun. */}
      <img className="rl-sky" src={sky} alt="" draggable={false} />
      <div className="rl-air" aria-hidden />
      <div className="rl-rays" aria-hidden />
      <img className="rl-cloud rl-cloud-far" src={cloud} alt="" draggable={false} />

      <header className="rl-nav">
        <a className="rl-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 26 26" aria-hidden>
            <path d="M4 7.5h12.5a4.5 4.5 0 0 1 0 9H9" />
            <path d="M12.5 12.5 8.5 16.5l4 4" />
          </svg>
          {brand}
        </a>
        <nav className="rl-links" aria-label="Main">
          <a href="#">How it works</a>
          <a href="#">Integrations</a>
          <a href="#">Customers</a>
          <a href="#">Pricing</a>
        </nav>
        <a className="rl-signin" href="#">
          Sign in
        </a>
        <a className="rl-start" href="#">
          Start free
        </a>
      </header>

      <div className="rl-copy">
        <h1 className="rl-title">Every customer answered in under a&nbsp;minute.</h1>
        <p className="rl-sub">
          {brand} reads the order, checks your policy and sends the reply
          <span className="rl-more">: refunds, address changes, late parcels. Anything else reaches your team with a summary</span>.
        </p>
        <div className="rl-actions">
          <button
            type="button"
            className="rl-btn"
            onClick={() => {
              blip({ f: 3000, d: 0.018, g: 0.04, noise: true });
              onCta?.();
            }}
          >
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <p className="rl-works">Works with Zendesk, Intercom, Front and Gmail</p>
        </div>
        {/* One piece of evidence: the shop's numbers, counted as the queue clears. */}
        <ul className="rl-stats" aria-label="Ostro Coffee, today">
          <li className="rl-stats-top">
            <i aria-hidden />
            Live at Ostro Coffee
          </li>
          <li>
            <b>{count.toLocaleString("en-GB")}</b> answered today
          </li>
          <li>
            <b>38 s</b> median reply
          </li>
          <li>
            <b>92%</b> closed without a person
          </li>
        </ul>
      </div>


      {/* The queue, in depth. */}
      <div className="rl-stage">
        <i className="rl-shade" aria-hidden />
        {cards.map((cd) => {
          const tk = TICKETS[mod(cd.seq, N)];
          const pose = poses[Math.max(0, Math.min(poses.length - 1, cd.slot + 2))];
          const mode = cd.slot === 0 ? "now" : cd.slot < 0 ? "done" : "wait";
          const p = plan(tk);
          const at = mode === "now" ? e : mode === "done" ? p.end : -1;
          const stepsShown = tk.steps.filter((_, n) => at >= T_STEP0 + n * T_STEP).length;
          const typed = at < p.typeAt ? 0 : Math.min(tk.reply.length, Math.floor((at - p.typeAt) / T_CHAR));
          const typing = mode === "now" && at >= p.typeAt && typed < tk.reply.length;
          const stamped = at >= p.stampAt;
          const secs = stamped ? tk.secs : mode === "now" ? Math.floor(tk.secs * Math.min(1, at / p.stampAt)) : 0;
          const state = stamped
            ? tk.handoff
              ? "Handed over"
              : "Resolved"
            : typed > 0
              ? "Writing the reply"
              : stepsShown > 1
                ? tk.steps[stepsShown - 1][0] === "Action"
                  ? "Fixing it"
                  : "Checking the policy"
                : "Reading the order";
          const wait = cd.slot * 7 + (cd.id % 5) + Math.floor(e / 1000);
          const canPick = mode === "wait" && cd.slot <= (phone ? 2 : 3);
          const st = {
            transform: `translate3d(${(pose[0] * box.w).toFixed(1)}px, ${(pose[1] * box.h).toFixed(1)}px, 0) translate(-50%, -50%) scale(${(pose[2] * k).toFixed(4)})`,
            opacity: pose[4],
            filter: `blur(${pose[3]}px)`,
            zIndex: 20 - cd.slot,
            "--rl-d": pose[5],
            "--rl-i": cd.id % 7,
          } as CSSProperties;
          return (
            <div key={cd.id} className="rl-slot" style={st} data-mode={mode} aria-hidden={cd.slot > 3 || cd.slot < 0 || undefined}>
              <div className="rl-par">
                <article className={`rl-card${stamped ? " rl-stamped" : ""}${tk.handoff ? " rl-handoff" : ""}`}>
                  <header className="rl-head">
                    <span className="rl-ava" style={{ background: tk.tint }} aria-hidden>
                      {initials(tk.who)}
                    </span>
                    <span className="rl-id">
                      <b>{tk.who}</b>
                      <small>
                        {tk.via} · {tk.subject}
                      </small>
                    </span>
                    {mode === "wait" ? (
                      <span className="rl-wait rl-mono">
                        <span className="rl-wait-t">waiting 0:{String(Math.min(59, wait)).padStart(2, "0")}</span>
                        <span className="rl-wait-go">Answer now</span>
                      </span>
                    ) : (
                      <span className="rl-timer rl-mono">
                        <i aria-hidden />
                        0:{String(secs).padStart(2, "0")}
                      </span>
                    )}
                  </header>
                  <div className="rl-meter" aria-hidden>
                    <i style={{ transform: `scaleX(${(secs / 60).toFixed(4)})` }} />
                    <span className="rl-mono">1 min</span>
                  </div>
                  <p className="rl-msg">{tk.body}</p>
                  <div className="rl-work">
                    <div>
                      <div className={`rl-order${mode === "now" && stepsShown < 2 && !stamped ? " rl-scan" : ""}`}>
                        <span className="rl-thumb">
                          <img src={pics[tk.pic]} alt="" draggable={false} />
                        </span>
                        <span className="rl-item">
                          <b>{tk.item}</b>
                          <small className="rl-mono">{tk.order}</small>
                        </span>
                        <span className="rl-chip">{tk.status}</span>
                      </div>
                      <p className="rl-agent">
                        <svg viewBox="0 0 26 26" aria-hidden>
                          <path d="M4 7.5h12.5a4.5 4.5 0 0 1 0 9H9" />
                          <path d="M12.5 12.5 8.5 16.5l4 4" />
                        </svg>
                        {brand}
                        <span className="rl-state">{state}</span>
                      </p>
                      <ul className="rl-steps">
                        {tk.steps.map(([src, text], n) => (
                          <li key={text} className={n < stepsShown ? "rl-step rl-in" : "rl-step"}>
                            <svg viewBox="0 0 16 16" aria-hidden>
                              <path d="M4 8.4l2.6 2.6L12 5.2" />
                            </svg>
                            <span className="rl-src rl-mono">{src}</span>
                            <span className="rl-step-t">{text}</span>
                          </li>
                        ))}
                      </ul>
                      <p className={typed > 0 ? "rl-reply rl-on" : "rl-reply"}>
                        {tk.reply.slice(0, typed)}
                        {typing && <i className="rl-caret" aria-hidden />}
                        <span className="rl-ghost" aria-hidden>
                          {tk.reply.slice(typed)}
                        </span>
                      </p>
                      <p className="rl-foot">
                        <span className={`rl-stamp${stamped ? " rl-show" : ""}`} role={mode === "now" ? "status" : undefined}>
                          <svg viewBox="0 0 16 16" aria-hidden>
                            <path d="M4 8.4l2.6 2.6L12 5.2" />
                          </svg>
                          {tk.stamp}
                        </span>
                        <span className="rl-after">{stamped ? tk.after : ""}</span>
                      </p>
                    </div>
                  </div>
                </article>
                {canPick && <button type="button" className="rl-hit" onClick={() => answer(cd.id)} aria-label={`Answer ${tk.who} now: ${tk.subject}`} />}
              </div>
            </div>
          );
        })}
      </div>

      <p className="rl-hint" aria-hidden>
        <svg viewBox="0 0 16 16">
          <path d="M8 13V3M4 7l4-4 4 4" />
        </svg>
        Pick a waiting ticket. {brand} answers it now.
      </p>

      {/* Near plane: a cloud passing the lens. */}
      <img className="rl-cloud rl-cloud-near" src={cloud} alt="" draggable={false} />
      <img className="rl-cloud rl-cloud-near rl-cloud-left" src={cloud} alt="" draggable={false} />
      <div className="rl-grain" aria-hidden />
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');

.rl-root {
  --rl-ok: #0b9f63; --rl-ink: #0b1b33; --rl-mute: rgba(11,27,51,.58); --rl-line: rgba(11,27,51,.08);
  --rl-px: 0; --rl-py: 0;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #1c6bd0; color: #fff;
  font-family: "Onest", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.rl-mono { font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; letter-spacing: 0; }

/* Far plane */
.rl-sky {
  position: absolute; z-index: -5; left: -2%; top: -2%; width: 104%; height: 104%; max-width: none; object-fit: cover; object-position: 50% 100%;
  transform-origin: 0% 100%;
  transform: translate3d(calc(var(--rl-px) * -9px), calc(var(--rl-py) * -5px), 0) scale(1.1);
  animation: rl-fade 1.6s ease-out both;
}
@keyframes rl-fade { from { opacity: 0; } }
.rl-air {
  position: absolute; inset: 0; z-index: -4; pointer-events: none;
  background:
    radial-gradient(46% 56% at 100% 0%, rgba(255,255,255,.5), rgba(255,255,255,.12) 45%, rgba(255,255,255,0) 72%),
    linear-gradient(180deg, rgba(5,44,122,.42), rgba(5,44,122,.12) 34%, rgba(5,44,122,0) 52%),
    linear-gradient(0deg, rgba(255,255,255,.34), rgba(255,255,255,0) 20%);
}
.rl-rays {
  position: absolute; z-index: -3; right: -30%; top: -60%; width: 130%; height: 220%; pointer-events: none; mix-blend-mode: screen; opacity: .6;
  background: conic-gradient(from 196deg at 76% 30%,
    rgba(255,255,255,0) 0deg, rgba(255,255,255,.2) 5deg, rgba(255,255,255,0) 11deg,
    rgba(255,255,255,.12) 17deg, rgba(255,255,255,0) 24deg, rgba(255,255,255,.18) 31deg,
    rgba(255,255,255,0) 39deg, rgba(255,255,255,.1) 46deg, rgba(255,255,255,0) 54deg, rgba(255,255,255,0) 360deg);
  -webkit-mask-image: radial-gradient(60% 60% at 76% 30%, #000, rgba(0,0,0,.5) 45%, transparent 78%);
  mask-image: radial-gradient(60% 60% at 76% 30%, #000, rgba(0,0,0,.5) 45%, transparent 78%);
  filter: blur(10px); transform-origin: 76% 30%;
  animation: rl-sway 16s ease-in-out infinite alternate;
}
@keyframes rl-sway { from { transform: rotate(-2deg); } to { transform: rotate(2.5deg); } }
.rl-cloud { position: absolute; pointer-events: none; user-select: none; height: auto; max-width: none; }
.rl-cloud-far {
  z-index: -2; left: -8%; top: 55%; width: 54cqi; opacity: .78; filter: blur(1.5px);
  transform: translate3d(calc(var(--rl-px) * -16px), calc(var(--rl-py) * -8px), 0);
  animation: rl-drift-a 70s ease-in-out infinite alternate;
}
.rl-cloud-near {
  z-index: 40; right: -45%; bottom: -31%; width: 78cqi; opacity: .92; filter: blur(7px);
  transform: translate3d(calc(var(--rl-px) * -64px), calc(var(--rl-py) * -30px), 0);
  animation: rl-drift-b 46s ease-in-out infinite alternate;
}
@keyframes rl-drift-a { from { margin-left: 0; } to { margin-left: 7cqi; } }
@keyframes rl-drift-b { from { margin-right: 0; } to { margin-right: 9cqi; } }
.rl-cloud-left {
  right: auto; left: -44%; bottom: -30%; width: 72cqi; opacity: .9; filter: blur(9px);
  transform: translate3d(calc(var(--rl-px) * -76px), calc(var(--rl-py) * -34px), 0) scaleX(-1);
  animation: rl-drift-c 58s ease-in-out infinite alternate;
}
@keyframes rl-drift-c { from { margin-left: 0; } to { margin-left: -8cqi; } }
.rl-grain {
  position: absolute; inset: 0; z-index: 41; pointer-events: none; opacity: .11; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Nav */
.rl-nav { position: absolute; inset: 22px 40px auto; display: flex; align-items: center; gap: 36px; z-index: 30; }
.rl-brand { display: inline-flex; align-items: center; gap: 8px; color: #fff; text-decoration: none; font-size: 21px; font-weight: 700; letter-spacing: -.03em; }
.rl-brand svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.rl-links { display: flex; gap: 28px; font-size: 14.5px; font-weight: 500; }
.rl-links a, .rl-signin { color: rgba(255,255,255,.84); text-decoration: none; transition: color .2s; }
.rl-links a:hover, .rl-signin:hover { color: #fff; }
.rl-signin { margin-left: auto; font-size: 14.5px; font-weight: 500; }
.rl-start {
  display: inline-flex; align-items: center; height: 38px; padding: 0 16px; margin-left: -14px; border-radius: 99px;
  background: var(--rl-ink); color: #fff; font-size: 14px; font-weight: 600; text-decoration: none;
  box-shadow: 0 1px 0 rgba(255,255,255,.16) inset, 0 10px 22px -12px rgba(6,30,80,.8);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.rl-start:hover { background: #142a4d; }
.rl-start:active { transform: scale(.96); }
.rl-root a:focus-visible, .rl-root button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 8px; }

/* Headline, centred */
.rl-copy { position: absolute; left: 50%; top: 9.6%; width: min(960px, 92cqi); transform: translateX(-50%); z-index: 25; text-align: center; }
.rl-title {
  margin: 0; font-weight: 600; font-size: clamp(34px, 4.3cqi, 68px); line-height: 1.03; letter-spacing: -.04em; text-wrap: balance;
  text-shadow: 0 1px 30px rgba(6,44,122,.35);
  animation: rl-in 1s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes rl-in { from { opacity: 0; transform: translateY(16px); } }
.rl-sub {
  margin: 18px auto 0; max-width: 640px; font-size: 16.5px; line-height: 1.5; color: rgba(255,255,255,.9); text-wrap: pretty;
  animation: rl-in 1s .08s cubic-bezier(.2,.8,.2,1) both;
}
.rl-actions { display: flex; align-items: center; justify-content: center; gap: 18px; margin-top: 24px; animation: rl-in 1s .16s cubic-bezier(.2,.8,.2,1) both; }
.rl-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 20px 0 22px; border: 0; border-radius: 99px; cursor: pointer;
  background: #fff; color: var(--rl-ink); font: inherit; font-size: 15.5px; font-weight: 600; letter-spacing: -.01em;
  box-shadow: 0 1px 0 #fff inset, 0 16px 30px -14px rgba(6,40,110,.7), 0 2px 6px rgba(6,40,110,.18);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), box-shadow .25s;
}
.rl-btn:hover { box-shadow: 0 1px 0 #fff inset, 0 20px 36px -14px rgba(6,40,110,.8), 0 2px 6px rgba(6,40,110,.2); }
.rl-btn:active { transform: scale(.97); }
.rl-btn svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
.rl-btn:hover svg { transform: translateX(3px); }
.rl-works { margin: 0; font-size: 13.5px; color: rgba(255,255,255,.82); }

/* Evidence: one quiet glass strip under the button */
.rl-stats {
  display: inline-flex; align-items: center; height: 34px; margin: 16px 0 0; padding: 0 4px; list-style: none; border-radius: 99px;
  font-size: 13px; color: rgba(255,255,255,.9); white-space: nowrap;
  background: rgba(255,255,255,.13); backdrop-filter: blur(14px) saturate(1.4); -webkit-backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: 0 0 0 1px rgba(255,255,255,.26) inset, 0 1px 0 rgba(255,255,255,.3) inset, 0 12px 30px -18px rgba(6,40,110,.7);
  animation: rl-in 1s .24s cubic-bezier(.2,.8,.2,1) both;
}
.rl-stats li { display: flex; align-items: center; gap: 6px; height: 14px; padding: 0 14px; }
.rl-stats li + li { border-left: 1px solid rgba(255,255,255,.3); }
.rl-stats b { font-weight: 600; color: #fff; font-variant-numeric: tabular-nums; }
.rl-stats-top { font-weight: 500; }
.rl-stats-top i { width: 7px; height: 7px; margin-right: 2px; border-radius: 50%; background: #7dffb5; box-shadow: 0 0 0 3px rgba(125,255,181,.24); }

/* The queue */
.rl-stage { position: absolute; inset: 0; z-index: 10; pointer-events: none; animation: rl-stage 1.3s .1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes rl-stage { from { opacity: 0; transform: translateY(26px) scale(.985); } }
.rl-shade {
  position: absolute; left: 22%; top: 78%; width: 50%; height: 26%; border-radius: 50%; z-index: 0;
  background: radial-gradient(closest-side, rgba(10,58,150,.42), rgba(10,58,150,0)); filter: blur(22px);
  transform: translate3d(calc(var(--rl-px) * -10px), 0, 0);
}
.rl-slot {
  position: absolute; left: 0; top: 0; will-change: transform, filter;
  transition: transform 1.15s cubic-bezier(.3,.86,.24,1), opacity .9s ease, filter 1s ease;
}
/* Answered: it leaves toward the lens, speeding up, and only fades once it is nearly out. */
.rl-slot[data-mode="done"] { transition: transform 1s cubic-bezier(.5,0,.85,.55), opacity .4s ease .55s, filter .9s ease-in; pointer-events: none; }
.rl-slot[data-mode="done"] .rl-card { pointer-events: none; }
.rl-par { position: relative; transform: translate3d(calc(var(--rl-px) * var(--rl-d) * -1px), calc(var(--rl-py) * var(--rl-d) * -.55px), 0); }
.rl-card {
  position: relative; width: 560px; border-radius: 22px; overflow: hidden; color: var(--rl-ink); pointer-events: auto;
  background: linear-gradient(180deg, rgba(255,255,255,.97), rgba(250,252,255,.93));
  box-shadow:
    0 0 0 1px rgba(255,255,255,.8) inset, 0 1.5px 0 #fff inset,
    -18px 44px 80px -30px rgba(6,40,110,.6), -6px 14px 28px -14px rgba(6,40,110,.34), 0 0 0 1px rgba(8,50,130,.05);
  animation: rl-bob 9s ease-in-out infinite; animation-delay: calc(var(--rl-i) * -1.3s);
}
@keyframes rl-bob { 0%, 100% { translate: 0 -3px; } 50% { translate: 0 4px; } }
.rl-head { display: flex; align-items: center; gap: 12px; padding: 15px 18px 13px; }
.rl-ava { flex: none; display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; font-size: 13px; font-weight: 600; letter-spacing: -.01em; color: rgba(11,27,51,.8); }
.rl-id { display: grid; min-width: 0; flex: 1; }
.rl-id b { font-size: 15.5px; font-weight: 600; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rl-id small { font-size: 13px; color: var(--rl-mute); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rl-timer, .rl-wait {
  flex: none; display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 11px; border-radius: 99px;
  font-size: 12.5px; font-weight: 500; background: rgba(11,27,51,.055); color: rgba(11,27,51,.8);
  transition: background .3s, color .3s;
}
.rl-timer i { width: 6px; height: 6px; border-radius: 50%; background: #1b6fe8; animation: rl-blink .9s ease-in-out infinite; }
@keyframes rl-blink { 50% { opacity: .25; } }
.rl-stamped .rl-timer { background: color-mix(in srgb, var(--rl-ok) 13%, transparent); color: color-mix(in srgb, var(--rl-ok) 80%, #06281a); }
.rl-stamped .rl-timer i { background: var(--rl-ok); animation: none; }
.rl-handoff.rl-stamped .rl-timer { background: rgba(11,27,51,.08); color: var(--rl-ink); }
.rl-handoff.rl-stamped .rl-timer i { background: var(--rl-ink); }
.rl-wait { position: relative; }
.rl-wait-go {
  position: absolute; inset: 0; display: grid; place-items: center; border-radius: 99px; white-space: nowrap;
  font-family: "Onest", sans-serif; font-weight: 600; background: var(--rl-ink); color: #fff; opacity: 0; transform: scale(.92);
  transition: opacity .18s, transform .3s cubic-bezier(.3,1.5,.5,1);
}
.rl-par:has(.rl-hit:hover) .rl-wait-go, .rl-par:has(.rl-hit:focus-visible) .rl-wait-go { opacity: 1; transform: none; }
.rl-par:has(.rl-hit) .rl-card { transition: translate .4s cubic-bezier(.3,1.4,.5,1), box-shadow .3s; }
.rl-par:has(.rl-hit:hover) .rl-card { animation-play-state: paused; box-shadow: 0 0 0 1px rgba(255,255,255,.8) inset, 0 1.5px 0 #fff inset, -22px 54px 90px -30px rgba(6,40,110,.7), -6px 14px 28px -14px rgba(6,40,110,.4), 0 0 0 5px rgba(255,255,255,.35); }
.rl-hit { position: absolute; inset: 0; border: 0; padding: 0; background: transparent; border-radius: 22px; cursor: pointer; pointer-events: auto; }

.rl-meter { position: relative; height: 2px; margin: 0 18px; background: var(--rl-line); border-radius: 2px; opacity: 0; transition: opacity .4s; }
.rl-meter i { position: absolute; inset: 0; border-radius: 2px; background: #1b6fe8; transform-origin: 0 50%; transition: transform .3s linear, background .3s; }
.rl-meter span { position: absolute; right: 0; top: 7px; font-size: 10px; color: rgba(11,27,51,.42); }
.rl-meter::after { content: ""; position: absolute; right: 0; top: -3px; width: 1.5px; height: 8px; background: rgba(11,27,51,.4); border-radius: 1px; }
.rl-slot:not([data-mode="wait"]) .rl-meter { opacity: 1; }
.rl-stamped .rl-meter i { background: var(--rl-ok); }
.rl-handoff.rl-stamped .rl-meter i { background: var(--rl-ink); }

.rl-msg { margin: 0; padding: 13px 18px 14px; font-size: 14.5px; line-height: 1.45; color: rgba(11,27,51,.84); max-width: 480px; }
.rl-slot[data-mode="wait"] .rl-msg { padding-top: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: none; }

.rl-work { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .8s cubic-bezier(.3,.9,.25,1); }
.rl-work > div { min-height: 0; overflow: hidden; }
.rl-slot:not([data-mode="wait"]) .rl-work { grid-template-rows: 1fr; }
.rl-order {
  position: relative; display: flex; align-items: center; gap: 12px; margin: 0 18px; padding: 9px 12px 9px 9px; border-radius: 14px; overflow: hidden;
  background: rgba(11,27,51,.04); box-shadow: 0 0 0 1px rgba(11,27,51,.045) inset;
}
.rl-order::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: -40%; width: 40%; opacity: 0;
  background: linear-gradient(100deg, rgba(27,111,232,0), rgba(27,111,232,.16), rgba(27,111,232,0));
}
.rl-scan::after { opacity: 1; animation: rl-scan .9s cubic-bezier(.4,0,.2,1) infinite; }
@keyframes rl-scan { to { left: 110%; } }
.rl-thumb { flex: none; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 10px; background: #fff; box-shadow: 0 0 0 1px rgba(11,27,51,.06), 0 4px 10px -6px rgba(11,27,51,.3); }
.rl-thumb img { width: 34px; height: 34px; object-fit: contain; display: block; }
.rl-item { display: grid; gap: 1px; min-width: 0; flex: 1; }
.rl-item b { font-size: 14px; font-weight: 600; letter-spacing: -.01em; }
.rl-item small { font-size: 12px; color: var(--rl-mute); }
.rl-chip { flex: none; height: 24px; padding: 0 9px; border-radius: 7px; display: inline-flex; align-items: center; font-size: 12px; font-weight: 500; background: #fff; color: rgba(11,27,51,.76); box-shadow: 0 0 0 1px rgba(11,27,51,.08); }

.rl-agent { display: flex; align-items: center; gap: 7px; margin: 13px 18px 0; font-size: 13.5px; font-weight: 600; }
.rl-agent svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.rl-state { margin-left: auto; font-size: 12.5px; font-weight: 500; color: var(--rl-mute); }
.rl-steps { list-style: none; margin: 8px 18px 0; padding: 0; display: grid; gap: 6px; }
.rl-step {
  display: flex; align-items: center; gap: 9px; font-size: 13.5px; color: rgba(11,27,51,.84);
  opacity: 0; transform: translateY(7px); transition: opacity .3s, transform .5s cubic-bezier(.3,1.5,.5,1);
}
.rl-step.rl-in { opacity: 1; transform: none; }
.rl-step svg { flex: none; width: 17px; height: 17px; padding: 2px; border-radius: 50%; background: color-mix(in srgb, var(--rl-ok) 14%, transparent); fill: none; stroke: var(--rl-ok); stroke-width: 2.1; stroke-linecap: round; stroke-linejoin: round; box-sizing: border-box; }
.rl-src { flex: none; width: 54px; font-size: 10.5px; text-transform: uppercase; letter-spacing: .06em; color: rgba(11,27,51,.5); }
.rl-step-t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rl-reply {
  position: relative; margin: 12px 18px 0; padding: 10px 13px; border-radius: 14px; font-size: 14px; line-height: 1.46; color: var(--rl-ink);
  box-shadow: 0 0 0 1px rgba(11,27,51,.09) inset; transition: box-shadow .3s, background .3s;
}
.rl-reply.rl-on { background: #fff; box-shadow: 0 0 0 1px rgba(27,111,232,.34) inset, 0 6px 16px -10px rgba(27,111,232,.5); }
.rl-stamped .rl-reply.rl-on { box-shadow: 0 0 0 1px rgba(11,27,51,.09) inset; }
.rl-ghost { color: transparent; background: rgba(11,27,51,.05); border-radius: 3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.rl-caret { display: inline-block; width: 2px; height: 1.05em; margin: 0 1px -2px; background: #1b6fe8; animation: rl-blink .9s steps(2, jump-none) infinite; }
.rl-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 11px 18px 15px; min-height: 28px; }
.rl-stamp {
  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 12px 0 8px; border-radius: 99px;
  font-size: 13px; font-weight: 600; color: transparent; background: transparent;
}
.rl-stamp svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.rl-stamp.rl-show { color: #fff; background: var(--rl-ok); box-shadow: 0 8px 18px -8px var(--rl-ok); animation: rl-thump .5s cubic-bezier(.3,1.6,.5,1) both; }
.rl-handoff .rl-stamp.rl-show { background: var(--rl-ink); box-shadow: 0 8px 18px -8px rgba(11,27,51,.6); }
@keyframes rl-thump { from { transform: scale(1.35); opacity: 0; } 60% { transform: scale(.96); opacity: 1; } }
.rl-after { font-size: 12.5px; color: var(--rl-mute); }

.rl-hint {
  position: absolute; z-index: 22; left: 71%; top: 70.5%; margin: 0; display: flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 500; color: rgba(255,255,255,.92); text-shadow: 0 1px 12px rgba(6,44,122,.5);
  transform: translate3d(calc(var(--rl-px) * -9px), calc(var(--rl-py) * -5px), 0);
  animation: rl-in 1s .6s cubic-bezier(.2,.8,.2,1) both;
}
.rl-hint svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

@container (max-width: 1180px) {
  .rl-links { display: none; }
  .rl-hint { display: none; }
}
@container (max-width: 900px) {
  .rl-stats-top { display: none; }
}
@container (max-width: 700px) {
  .rl-stats { display: none; }
  .rl-nav { inset: 16px 16px auto; gap: 16px; }
  .rl-brand { font-size: 20px; }
  .rl-signin { display: none; }
  .rl-start { margin-left: auto; height: 36px; padding: 0 14px; font-size: 13.5px; }
  .rl-sky { object-position: 86% 100%; left: -2%; width: 104%; transform-origin: 100% 100%; transform: translate3d(calc(var(--rl-px) * -6px), 0, 0) scale(1.04); }
  .rl-air {
    background:
      radial-gradient(70% 34% at 100% 0%, rgba(255,255,255,.34), rgba(255,255,255,0) 72%),
      linear-gradient(180deg, rgba(5,44,122,.5), rgba(5,44,122,.2) 30%, rgba(5,44,122,0) 48%),
      linear-gradient(0deg, rgba(255,255,255,.3), rgba(255,255,255,0) 16%);
  }
  .rl-copy { top: 76px; left: 16px; right: 16px; width: auto; transform: none; text-align: left; }
  .rl-title { font-size: 9.2cqi; letter-spacing: -.04em; line-height: 1.04; }
  .rl-sub { margin: 12px 0 0; font-size: 15px; line-height: 1.42; }
  .rl-more { display: none; }
  .rl-actions { justify-content: flex-start; margin-top: 16px; }
  .rl-btn { height: 46px; font-size: 15px; }
  .rl-works { display: none; }
  .rl-card { width: 358px; border-radius: 20px; }
  .rl-head { padding: 13px 14px 12px; gap: 10px; }
  .rl-ava { width: 34px; height: 34px; font-size: 12px; }
  .rl-id b { font-size: 15px; }
  .rl-id small { font-size: 12.5px; }
  .rl-meter { margin: 0 14px; }
  .rl-meter span { display: none; }
  .rl-msg { padding: 10px 14px 11px; font-size: 13.5px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .rl-slot[data-mode="wait"] .rl-msg { display: block; }
  .rl-order { margin: 0 14px; padding: 7px 10px 7px 7px; }
  .rl-thumb { width: 40px; height: 40px; }
  .rl-thumb img { width: 30px; height: 30px; }
  .rl-item b { font-size: 13.5px; }
  .rl-agent { margin: 11px 14px 0; font-size: 13px; }
  .rl-steps { margin: 7px 14px 0; gap: 5px; }
  .rl-step { font-size: 12.5px; gap: 7px; }
  .rl-src { display: none; }
  .rl-reply { margin: 9px 14px 0; padding: 8px 11px; font-size: 13px; line-height: 1.4; }
  .rl-foot { margin: 9px 14px 12px; }
  .rl-after { display: none; }
  .rl-shade { left: 4%; width: 92%; top: 80%; }
  .rl-cloud-far { top: 43%; left: -30%; width: 110cqi; opacity: .6; }
  .rl-cloud-near { right: -86%; bottom: -27%; width: 170cqi; filter: blur(6px); }
  .rl-cloud-left { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .rl-sky, .rl-title, .rl-sub, .rl-actions, .rl-stats, .rl-stage, .rl-hint, .rl-card, .rl-rays, .rl-cloud-far, .rl-cloud-near, .rl-cloud-left, .rl-stamp.rl-show { animation: none; }
  .rl-slot, .rl-slot[data-mode="done"], .rl-work, .rl-step, .rl-meter i { transition: none; }
  .rl-timer i, .rl-caret, .rl-scan::after { animation: none; }
}
`;
