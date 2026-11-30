"use client";
// Construct Design · ferry. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ferry

/**
 * FERRY · website (a hero and four sections)
 *
 * A landing page for Ferry, AI agents for customer support, on warm cream and near-black with one accent:
 * signal vermilion, the harbour-flag and lifebuoy colour, the one that means "we have seen you". It loads
 * two Google Fonts: Schibsted Grotesk (a newsroom grotesk, because support replies are written words) and
 * Martian Mono (a wide signage mono for the stage pills and the agent's working notes).
 *
 * The hero is the product: one ticket resolves along a routed line across the top. Four numbered pills
 * (Ticket in, Read history, Decide, Reply sent) light in turn as the line draws between them; under them the
 * customer's email appears, her record types itself out, the possible fixes rank with scores, and the sent
 * reply lands as a card with a parcel photo. The headline "The support team, multiplied." sits below with
 * the buttons. Then: a dark "tangle" where six channels wander, cross and drop tickets before settling into
 * three lanes that end in ticks (point at a channel to follow it); an isometric stack of three layers that
 * spreads apart as you scroll; an "Ask it why" chat that answers with a bar chart and a fix; and a big
 * closing line with the button.
 *
 * Every part plays by itself and pauses for a few seconds after you touch it. With tour on, the page scrolls
 * itself from section to section and back to the top inside its own frame, and stops when you scroll.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The photo is your own image URL.
 *
 *   <Ferry />
 *   <Ferry flow tour={false} accent="#0a7cff" onCta={(which) => (which === "demo" ? book() : null)} />
 *
 * Props
 *   brand     the name in the nav, the chat and the footer               "Ferry"
 *   headline  the hero headline, two lines (a                            ["The support team,", "multiplied."]
 *             final full stop turns accent)
 *   sub       the paragraph beside the headline                          "Ferry's agents read every ticket, ..."
 *   cta       the main button label                                      "Book a demo"
 *   second    the outline button, which replays the ticket               "Watch a ticket resolve"
 *   stages    the four pill labels on the hero line                      ["Ticket in", "Read history", "Decide",
 *                                                                        "Reply sent"]
 *   message   the incoming email, { name, via, subject, body }           Maya Reyes, "Lovely sweater, wrong size"
 *   history   the customer record lines that type themselves out         five lines (order, delivery, stock, ...)
 *   options   the ranked fixes, each { label,                            four options, "Ship M today, collect S" 0.93
 *             score 0 to 1 }; four shown
 *   reply     the sent reply card, { to, text, meta }                    "Done, Maya: a medium leaves today, ..."
 *   talks     the chat exchanges, each { ask, answer, title,             two exchanges (reopened tickets, hand-offs)
 *             bars: [{ label, value, problem? }], follow, chips }
 *   closing   the closing headline, two lines                            ["Tickets in.", "Answers out."]
 *   photo     the image on the reply card                                "/design/websites/ferry/variant.webp"
 *   accent    the one accent colour (button text picks black or cream)   "#ff4b1f"
 *   pace      a speed multiplier for every                               1
 *             loop and the tour (at least 0.4)
 *   autoplay  the ticket, the stack and the chat play by themselves      true
 *   tour      the page scrolls itself through                            true
 *             its sections inside its frame
 *   flow      the page flows in your document                            false
 *             instead of its own scroll box
 *   sound     a soft tick on clicks (only after a first click)           true
 *   onCta     called with "demo" for the main                            none
 *             button, "watch" for the replay
 *
 * Keys: the arrow keys step the hero's stages when a pill has focus, and the stack's layers in its list;
 * the chat's questions and the channels are buttons. Reduced motion: nothing plays or scrolls by itself,
 * every section shows finished and nothing animates.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";

type Option = { label: string; score: number };
type Bar = { label: string; value: number; problem?: boolean };
type Talk = { ask: string; answer: string; title: string; bars: Bar[]; follow: string; chips: string[] };

export type FerryProps = {
  brand?: string;
  headline?: string[];
  sub?: string;
  cta?: string;
  second?: string;
  stages?: string[];
  message?: { name: string; via: string; subject: string; body: string };
  history?: string[];
  options?: Option[];
  reply?: { to: string; text: string; meta: string };
  talks?: Talk[];
  closing?: string[];
  photo?: string;
  accent?: string;
  pace?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: "demo" | "watch") => void;
};

/* ------------------------------------------------------------------ content */
const STAGES = ["Ticket in", "Read history", "Decide", "Reply sent"];
const MESSAGE = {
  name: "Maya Reyes",
  via: "email · 09:41",
  subject: "Lovely sweater, wrong size",
  body: "Hi! The oatmeal knit arrived and it's beautiful, but the small is tight on the shoulders. Can I swap it for a medium before the weekend?",
};
const HISTORY = [
  "order 48213 · oatmeal knit, S · €89",
  "delivered 25 Nov · signed by Maya",
  "size M in stock · 14 left",
  "customer since 2023 · 0 returns",
  "policy: free exchange, 30 days",
];
const OPTIONS: Option[] = [
  { label: "Ship M today, collect S", score: 0.93 },
  { label: "Return label first", score: 0.66 },
  { label: "Refund in full", score: 0.41 },
  { label: "Ask for a photo", score: 0.12 },
];
const REPLY = {
  to: "To Maya · Re: wrong size",
  text: "Done, Maya: a medium leaves today, tracking by 5 pm. Keep the small in its tissue and the courier collects it on Friday.",
  meta: "Sent in 41 s",
};
const TALKS: Talk[] = [
  {
    ask: "Why did reopened tickets jump on Tuesday?",
    answer: "One reason went wrong. Replies about damaged parcels promised a refund the warehouse could not issue, so customers wrote back.",
    title: "Solved on the first reply, by reason",
    bars: [
      { label: "Where is my order", value: 0.94 },
      { label: "Change of size", value: 0.91 },
      { label: "Damaged in transit", value: 0.31, problem: true },
      { label: "Return label", value: 0.86 },
      { label: "Billing question", value: 0.78 },
    ],
    follow: "I rewrote that reply to offer a reship first. 212 open tickets would get it.",
    chips: ["Make it live", "Show the 212"],
  },
  {
    ask: "Where do we still hand off to a person?",
    answer: "Mostly wholesale. Orders over 40 units need a quote, and Ferry is not allowed to price them.",
    title: "Handed to a person, by reason",
    bars: [
      { label: "Wholesale quote", value: 0.82, problem: true },
      { label: "Chargeback", value: 0.46 },
      { label: "Press request", value: 0.38 },
      { label: "Damaged in transit", value: 0.12 },
      { label: "Where is my order", value: 0.03 },
    ],
    follow: "Give me a price table for 40 to 200 units and I can answer 7 in 10 of these.",
    chips: ["Upload a price table", "Keep handing off"],
  },
];
const CHANNELS = ["Email", "Live chat", "Phone", "Social DM", "Returns form", "Reviews"];
const LANES = ["Answered by Ferry", "Fixed in the order system", "Handed to a person, with notes"];
const LAYERS = [
  { name: "Inbox tools", text: "Sits inside the help desk, email, chat and phone lines you already run. Your team keeps its inbox." },
  { name: "Decisions", text: "Weighs every possible fix against your policies, your margins and this customer, and shows the ranking." },
  { name: "Customer memory", text: "Every order, past ticket and promise, joined into one record that each reply reads first." },
];
const MARKS = ["Pell & Co", "Norrow", "Kitebox", "Saltwork", "Umber Home", "Lune"];

/* ------------------------------------------------------------ geometry (1440 units across the hero) */
const SEGS = [
  "M -20 40 H 64",
  "M 64 40 H 380 Q 392 40 392 52 V 138 Q 392 150 404 150 H 420",
  "M 420 150 H 736 Q 748 150 748 138 V 52 Q 748 40 760 40 H 776",
  "M 776 40 H 1078 Q 1090 40 1090 52 V 98 Q 1090 110 1102 110 H 1118",
  "M 1118 110 H 1460",
];
// the hero loop: stage -> [next stage, ms to wait]. 5 is "all done", -1 is the quiet reset.
const NEXT: Record<number, [number, number]> = { 5: [-1, 2600], [-1]: [0, 650], 0: [1, 1500], 1: [2, 2100], 2: [3, 1700], 3: [5, 1400] };

/* the tangle: six channels wander across the dark, then enter the panel and settle in three lanes */
const W = 1312;
const H = 480;
const PX = 800; // the panel's left edge
const CH_Y = [48, 124, 200, 276, 352, 428];
const LANE_Y = [104, 240, 376];
const LANE_OF = [0, 1, 0, 2, 1, 2];
const seeded = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};
const smooth = (p: number[][]) => {
  // Catmull-Rom through the points, as cubic Beziers
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += ` C ${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
};
const TANGLE = CH_Y.map((y0, i) => {
  const r = seeded(211 + i * 97);
  const entry = LANE_Y[LANE_OF[i]] + (i % 2 ? -12 : 12);
  const xs = [50, 120, 230, 330, 420, 510, 600, 690, PX];
  const pts = xs.map((x, k) =>
    k === 0 ? [x, y0] : k === 1 ? [x, y0 + (r() - 0.5) * 36] : k === xs.length - 1 ? [x, entry] : [x + (r() - 0.5) * 50, 34 + r() * 412],
  );
  const lane = LANE_Y[LANE_OF[i]];
  return {
    d: smooth(pts),
    lane: `M ${PX} ${entry} C ${PX + 60} ${entry} ${PX + 60} ${lane} ${PX + 120} ${lane} H 1198`,
    dots: [pts[2], pts[5]],
    pts,
  };
});
const CROSSES = [
  { at: TANGLE[0].pts[4], note: "Reassigned twice" },
  { at: TANGLE[2].pts[6], note: "Waiting 2 days" },
  { at: TANGLE[3].pts[3], note: "Wrong macro" },
  { at: TANGLE[5].pts[5], note: "Reopened" },
  { at: TANGLE[1].pts[7], note: "" },
];

/* ------------------------------------------------------------------ helpers */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const inkOn = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#121210";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (L + 0.05) / 0.0617 >= 1.05 / (L + 0.05) ? "#121210" : "#fbf7ef";
};
const pct = (v: number) => `${Math.round(v * 100)}%`;

/* ------------------------------------------------------------------ icons */
const Mark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="fry-mark">
    <rect width="24" height="24" rx="7" fill="currentColor" />
    <path d="M5 13.5h14l-2.6 4.2H7.6z" fill="var(--fry-a)" />
    <path d="M8 13.5V8.2h5.4l2.2 5.3" fill="none" stroke="#fbf7ef" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
const CHANNEL_ICONS = [
  "M2.5 4.5h11v7h-11zM2.5 5l5.5 4 5.5-4",
  "M3 3.5h10v7H7l-3 2.5v-2.5H3z",
  "M5 2.5l2 3-1.3 1.3c.8 1.6 1.9 2.7 3.5 3.5L10.5 9l3 2-1 2.5C7.5 13.5 2.5 8.5 2.5 3.5z",
  "M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm0 0v1.2c0 2 3 2 3-.2A5.5 5.5 0 1 0 11 12.6",
  "M2.5 5.5L8 3l5.5 2.5v5L8 13l-5.5-2.5zM2.5 5.5L8 8l5.5-2.5M8 8v5",
  "M8 2.5l1.7 3.5 3.8.5-2.8 2.6.7 3.8L8 11.1l-3.4 1.8.7-3.8-2.8-2.6 3.8-.5z",
];
const Glyph = ({ i }: { i: number }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d={CHANNEL_ICONS[i % CHANNEL_ICONS.length]} />
  </svg>
);

/* ================================================================== the site */
export default function Ferry({
  brand = "Ferry",
  headline = ["The support team,", "multiplied."],
  sub = "Ferry's agents read every ticket, check the order, choose the fix and write the reply in your voice. Your people keep the conversations that need a person.",
  cta = "Book a demo",
  second = "Watch a ticket resolve",
  stages = STAGES,
  message = MESSAGE,
  history = HISTORY,
  options = OPTIONS,
  reply = REPLY,
  talks = TALKS,
  closing = ["Tickets in.", "Answers out."],
  photo = "/design/websites/ferry/variant.webp",
  accent = "#ff4b1f",
  pace = 1,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: FerryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [stage, setStage] = useState(5);
  const [layer, setLayer] = useState(0);
  const [talk, setTalk] = useState(0);
  const [step, setStep] = useState(5);
  const [lane, setLane] = useState(-1);
  const live = useRef({ autoplay, pace, sound });
  live.current = { autoplay, pace, sound };
  const vis = useRef({ hero: true, tangle: false, stack: false, chat: false });
  const held = useRef({ hero: -1e9, stack: -1e9, chat: -1e9 });
  const audio = useRef<AudioContext | null>(null);
  const k = Math.max(0.4, pace);

  /* a quiet triangle tick, never before the first gesture */
  const tick = useCallback((f = 1400) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audio.current ?? (audio.current = new Ctx());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound, no problem */
    }
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  /* ---------------------------------------------------------- arm, reveal, visibility, scroll-linked stack */
  useEffect(() => {
    const root = rootRef.current, scroller = scrollRef.current;
    if (!root || !scroller) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = flow ? null : scroller;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-sec]"));
    const view = box ? box.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (reduced || (r.top < view.bottom && r.bottom > view.top)) s.setAttribute("data-seen", "");
    }
    // the chat starts empty if nobody has seen it yet, so its first visit plays the whole exchange
    const chat = root.querySelector<HTMLElement>('[data-sec="chat"]');
    if (!reduced && chat && !chat.hasAttribute("data-seen")) setStep(0);
    if (!reduced) setArmed(true);
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          const name = (e.target as HTMLElement).dataset.sec as keyof typeof vis.current;
          if (name in vis.current) vis.current[name] = e.isIntersecting;
          if (e.isIntersecting) e.target.setAttribute("data-seen", "");
        }
      },
      { root: box, threshold: 0.22 },
    );
    sections.forEach((s) => io.observe(s));

    const stack = stackRef.current;
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (!stack) return;
      const r = stack.getBoundingClientRect();
      const v = box ? box.getBoundingClientRect() : { top: 0, height: window.innerHeight };
      const p = reduced ? 1 : clamp((v.top + v.height - r.top) / (v.height * 0.95));
      stack.style.setProperty("--sep", (1.4 + 8.4 * easeInOut(p)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const target: HTMLElement | Window = box ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [flow]);

  /* ---------------------------------------------------------- the hero runs its ticket, on a loop */
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const go = () => {
      if (!vis.current.hero || document.hidden || performance.now() - held.current.hero < 6000) {
        id = window.setTimeout(go, 400);
        return;
      }
      setStage((s) => (NEXT[s] ?? NEXT[5])[0]);
    };
    id = window.setTimeout(go, (NEXT[stage] ?? NEXT[5])[1] / k);
    return () => window.clearTimeout(id);
  }, [stage, autoplay, k]);

  /* the stack walks its layers */
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!vis.current.stack || document.hidden || performance.now() - held.current.stack < 6000) return;
      setLayer((l) => (l + 1) % 3);
    }, 2300 / k);
    return () => window.clearInterval(id);
  }, [autoplay, k]);

  /* the chat: question, dots, answer, bars, follow-up; then the next question */
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wait = [500, 900, 1100, 1300, 1500, 4200][step] ?? 1000;
    let id = 0;
    const go = () => {
      if (!vis.current.chat || document.hidden || performance.now() - held.current.chat < 6000) {
        id = window.setTimeout(go, 400);
        return;
      }
      if (step >= 5) {
        setTalk((t) => (t + 1) % Math.max(1, talks.length));
        setStep(1);
      } else setStep(step + 1);
    };
    id = window.setTimeout(go, wait / k);
    return () => window.clearTimeout(id);
  }, [step, autoplay, k, talks.length]);

  /* ---------------------------------------------------------- the tour: rest, glide to each [data-stop], back to the top */
  useEffect(() => {
    const root = rootRef.current, scroller = scrollRef.current;
    if (!tour || flow || !root || !scroller || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stops = [0];
    const build = () => {
      const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const list = [0];
      for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"))) {
        const y = Math.round(clamp(el.offsetTop - Number(el.dataset.stop || 0) * scroller.clientHeight, 0, max));
        if (y - list[list.length - 1] > scroller.clientHeight * 0.4) list.push(y);
      }
      stops = list;
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(scroller);
    document.fonts?.ready.then(build).catch(() => undefined);
    const rest = (i: number, n: number) => (i === 0 ? 6200 : i === n - 1 ? 3800 : 4400) / Math.max(0.5, live.current.pace);
    let raf = 0, on = false, pauseUntil = 0, mode: "rest" | "move" = "rest", t0 = performance.now(), from = 0, to = 0, dur = 0, hold = rest(0, 2);
    const frame = (t: number) => {
      raf = 0;
      if (!on || document.hidden) return;
      if (t < pauseUntil) {
        raf = requestAnimationFrame(frame);
        return;
      }
      if (mode === "move") {
        const p = clamp((t - t0) / dur);
        scroller.scrollTop = from + (to - from) * easeInOut(p);
        if (p >= 1) {
          mode = "rest";
          t0 = t;
          const i = stops.indexOf(to);
          hold = rest(i < 0 ? 1 : i, stops.length);
        }
      } else if (t - t0 >= hold) {
        from = scroller.scrollTop;
        const next = stops.find((s) => s > from + 8);
        to = next ?? 0;
        dur = next === undefined ? 1700 : clamp(900 + Math.abs(to - from) * 0.45, 1100, 1600);
        mode = "move";
        t0 = t;
      }
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && on && !document.hidden) {
        t0 = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const pause = () => {
      pauseUntil = performance.now() + 8000;
      mode = "rest";
      t0 = pauseUntil;
      hold = 900;
    };
    const kinds = ["wheel", "touchstart", "pointerdown", "keydown"];
    kinds.forEach((e) => root.addEventListener(e, pause, { passive: true }));
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) wake();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      kinds.forEach((e) => root.removeEventListener(e, pause));
    };
  }, [tour, flow]);

  /* ---------------------------------------------------------- input */
  const pickStage = (i: number) => {
    held.current.hero = performance.now();
    setStage(i >= stages.length - 1 ? 5 : i);
    tick(1200 + i * 160);
  };
  const pickLayer = (i: number) => {
    held.current.stack = performance.now();
    setLayer(((i % 3) + 3) % 3);
    tick(1100 + i * 180);
  };
  const pickTalk = (i: number) => {
    held.current.chat = performance.now() - 4200;
    setTalk(((i % talks.length) + talks.length) % talks.length);
    setStep(1);
    tick(1500);
  };
  const arrows = (fn: (d: number) => void) => (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      fn(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      fn(-1);
    }
  };

  /* ---------------------------------------------------------- derived */
  const pillState = (i: number) => (stage === -1 ? "idle" : stage === 5 || i < stage ? "done" : i === stage ? "active" : "idle");
  const on = (i: number) => stage !== -1 && stage >= i;
  // the phone shows one stage at a time, in one slot under the pills
  const cur = stage < 0 ? 0 : stage === 5 ? 3 : stage;
  const col = (i: number) => `${on(i) ? " fry-on" : ""}${cur === i ? " fry-cur" : ""}`;
  let n = 0;
  const typed = history.map((line) => [...line].map((ch) => ({ ch, i: n++ })));
  const caretAt = n;
  const T = talks[talk] ?? talks[0];
  const style = { "--fry-a": accent, "--fry-ai": inkOn(accent), "--fry-k": k } as CSSProperties;

  return (
    <div ref={rootRef} className={`fry-root${flow ? " fry-flow" : ""}${armed ? " fry-armed" : ""}`} style={style}>
      <style>{CSS}</style>
      <div ref={scrollRef} className="fry-scroll" data-design-scroll="">
        {/* ============================================================ hero */}
        <section className="fry-hero" data-sec="hero" aria-label={`${brand}: ${headline.join(" ")}`}>
          <header className="fry-nav">
            <a className="fry-brand" href="#top" onClick={(e) => e.preventDefault()}>
              <Mark />
              <b>{brand}</b>
            </a>
            <nav className="fry-links" aria-label="Main">
              {["Agents", "How it works", "Pricing", "Customers", "Docs"].map((l) => (
                <button type="button" key={l}>
                  {l}
                </button>
              ))}
            </nav>
            <div className="fry-navr">
              <button type="button" className="fry-signin">
                Sign in
              </button>
              <button type="button" className="fry-btn fry-btn-ink fry-btn-s" onClick={() => (tick(1300), onCta?.("demo"))}>
                {cta}
              </button>
            </div>
          </header>

          <div className="fry-strip" data-s={stage} role="group" aria-label="A ticket, resolved by Ferry in four stages" onKeyDown={arrows((d) => pickStage(clamp((stage === 5 ? 3 : Math.max(0, stage)) + d, 0, 3)))}>
            <svg className="fry-route" viewBox="0 0 1440 400" aria-hidden="true">
              {SEGS.map((d, i) => (
                <path key={`b${i}`} className="fry-seg-b" d={d} />
              ))}
              {SEGS.map((d, i) => (
                <path key={i} className={`fry-seg${on(i) ? " fry-lit" : ""}${stage === i ? " fry-hot" : ""}`} d={d} pathLength={1} />
              ))}
            </svg>

            {stages.slice(0, 4).map((label, i) => (
              <button type="button" key={label} className={`fry-pill fry-pill-${i}`} data-state={pillState(i)} aria-pressed={stage === i} onClick={() => pickStage(i)}>
                <i aria-hidden="true" />
                <small>0{i + 1}</small>
                {label}
              </button>
            ))}

            <div className={`fry-col fry-msg${col(0)}`}>
              <div className="fry-msg-h">
                <span className="fry-av" aria-hidden="true">
                  {message.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span>
                  <b>{message.name}</b>
                  <small>{message.via}</small>
                </span>
              </div>
              <p className="fry-msg-s">{message.subject}</p>
              <p className="fry-msg-b">{message.body}</p>
            </div>

            <div className={`fry-col fry-ty${col(1)}`} aria-label={history.join(". ")}>
              <p className="fry-cap">Customer record</p>
              {typed.map((line, li) => (
                <p key={li} className="fry-ty-l" aria-hidden="true">
                  <em>↳</em>
                  {line.map(({ ch, i }) => (
                    <span key={i} style={{ "--i": i } as CSSProperties}>
                      {ch}
                    </span>
                  ))}
                </p>
              ))}
              <i className="fry-caret" style={{ "--i": caretAt } as CSSProperties} aria-hidden="true" />
            </div>

            <div className={`fry-col fry-rank${col(2)}`}>
              <p className="fry-cap">
                Options, ranked <span>score</span>
              </p>
              {options.slice(0, 4).map((o, i) => (
                <div key={o.label} className={`fry-rk${i === 0 ? " fry-top" : ""}`} style={{ "--r": i, "--v": o.score } as CSSProperties}>
                  <span className="fry-rk-n">0{i + 1}</span>
                  <span className="fry-rk-l">{o.label}</span>
                  <span className="fry-rk-v">{o.score.toFixed(2)}</span>
                  <i aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="fry-slot" aria-hidden="true">
              <span>Drafting reply</span>
            </div>
            <article className={`fry-col fry-card${col(3)}`} aria-label="The reply Ferry sent">
              <div className="fry-photo">
                <img src={photo} alt="An open parcel: a folded oatmeal knit sweater in white tissue" width={1400} height={1050} fetchPriority="high" decoding="async" draggable={false} />
                <span className="fry-tag">Size M · ships today</span>
              </div>
              <div className="fry-card-b">
                <small>{reply.to}</small>
                <p>{reply.text}</p>
                <div className="fry-card-f">
                  <span className="fry-ok">
                    <i aria-hidden="true" />
                    {reply.meta}
                  </span>
                  <span>No hand-off</span>
                </div>
              </div>
            </article>
          </div>

          <h1 className="fry-h1">
            <span>{headline[0]}</span>
            <span>
              {(headline[1] ?? "").replace(/\.$/, "")}
              {/\.$/.test(headline[1] ?? "") && <b className="fry-dot">.</b>}
            </span>
          </h1>
          <div className="fry-side">
            <p>{sub}</p>
            <div className="fry-ctas">
              <button type="button" className="fry-btn fry-btn-ink" onClick={() => (tick(1300), onCta?.("demo"))}>
                {cta}
                <Arrow />
              </button>
              <button type="button" className="fry-btn fry-btn-line" onClick={() => (pickStage(0), onCta?.("watch"))}>
                {second}
              </button>
            </div>
          </div>
          <div className="fry-foot" aria-hidden="true">
            <span>
              <i className="fry-live" />
              Live · 1,204 tickets solved this hour
            </span>
            <span>First reply, median 41 s</span>
            <span>Works inside your help desk</span>
            <span>Scroll</span>
          </div>
        </section>

        {/* ============================================================ the tangle */}
        <section className="fry-tangle fry-dark" data-sec="tangle" data-stop="0" aria-label="Without Ferry and with it">
          <div className="fry-head">
            <p className="fry-kick">02 / The long way round</p>
            <h2 className="fry-h2 fry-rv">
              Every ticket takes the long way round. <span>Ferry gives each one a lane.</span>
            </h2>
          </div>
          <div className={`fry-map${lane >= 0 ? " fry-focus" : ""}`}>
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              <rect className="fry-panel" x={PX} y="0" width={W - PX} height={H} rx="22" />
              {TANGLE.map((t, i) => (
                <g key={i} className={`fry-wire${lane === i ? " fry-pick" : ""}`} style={{ "--d": i } as CSSProperties}>
                  <path className="fry-mess" d={t.d} pathLength={1} />
                  <path className="fry-clean" d={t.lane} pathLength={1} />
                  {t.dots.map((p, j) => (
                    <circle key={j} className="fry-node" cx={p[0]} cy={p[1]} r="4.5" />
                  ))}
                </g>
              ))}
              {CROSSES.map((c, i) => (
                <g key={i} className="fry-x" transform={`translate(${c.at[0].toFixed(1)} ${c.at[1].toFixed(1)})`} style={{ "--d": i } as CSSProperties}>
                  <g className="fry-x-in">
                    <circle r="11" />
                    <path d="M-4 -4 4 4M4 -4 -4 4" />
                    {c.note && (
                      <text x="17" y="4">
                        {c.note.toUpperCase()}
                      </text>
                    )}
                  </g>
                </g>
              ))}
              {LANE_Y.map((y, i) => (
                <g key={i} className="fry-lane" style={{ "--d": i } as CSSProperties}>
                  <text x={PX + 140} y={y - 16}>
                    {LANES[i].toUpperCase()}
                  </text>
                  <circle className="fry-pk" cx={PX + 124} cy={y} r="4" style={{ "--o": i * 0.7 } as CSSProperties} />
                  <circle className="fry-pk" cx={PX + 124} cy={y} r="4" style={{ "--o": i * 0.7 + 1.3 } as CSSProperties} />
                  <g className="fry-tick" transform={`translate(1240 ${y})`}>
                    <g className="fry-tick-in">
                      <circle r="17" />
                      <path d="M-6.5 0.5 -2 5 7 -4.5" />
                    </g>
                  </g>
                </g>
              ))}
            </svg>
            <ul className="fry-chans" aria-label="Channels: point at one to follow its tickets">
              {CHANNELS.map((c, i) => (
                <li key={c} className={lane === i ? "fry-named" : undefined} style={{ top: `${((CH_Y[i] / H) * 100).toFixed(2)}%` }}>
                  <button type="button" aria-label={c} onPointerEnter={() => setLane(i)} onPointerLeave={() => setLane(-1)} onFocus={() => setLane(i)} onBlur={() => setLane(-1)} onClick={() => tick(1000 + i * 120)}>
                    <Glyph i={i} />
                  </button>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="fry-stats">
            {[
              ["71%", "of tickets solved end to end"],
              ["41 s", "to the first reply, any hour"],
              ["−38%", "tickets reopened in month one"],
            ].map(([a, b], i) => (
              <p key={a} className="fry-rv" style={{ "--d": i } as CSSProperties}>
                <b>{a}</b>
                <span>{b}</span>
              </p>
            ))}
            <div className="fry-marks fry-rv" aria-label="Teams on Ferry">
              <small>Running support at</small>
              <ul>
                {MARKS.map((m, i) => (
                  <li key={m} data-k={i % 3}>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================ the stack */}
        <section className="fry-stack" data-sec="stack" data-stop="0" aria-label="How Ferry is built">
          <div className="fry-stack-t">
            <p className="fry-kick">03 / Under the deck</p>
            <h2 className="fry-h2 fry-rv">
              Three layers. <span>One teammate who never forgets.</span>
            </h2>
            <ol className="fry-legend" onKeyDown={arrows((d) => pickLayer(layer + d))}>
              {LAYERS.map((l, i) => (
                <li key={l.name}>
                  <button type="button" aria-pressed={layer === i} className={layer === i ? "fry-cur" : undefined} onClick={() => pickLayer(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pickLayer(i)}>
                    <span className="fry-lg-n">0{i + 1}</span>
                    <span className="fry-lg-t">
                      <b>{l.name.toUpperCase()}</b>
                      <span>{l.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="fry-iso" ref={stackRef} aria-hidden="true">
            <div className="fry-iso-in">
              {[2, 1, 0].map((i) => (
                <div key={i} className={`fry-plate fry-plate-${i}${layer === i ? " fry-up" : ""}`} style={{ "--z": 2 - i } as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && pickLayer(i)}>
                  <div className="fry-face">
                    <span className="fry-pl">{`0${i + 1} ${LAYERS[i].name.toUpperCase()}`}</span>
                    {i === 0 && (
                      <div className="fry-tiles">
                        {CHANNELS.map((c, j) => (
                          <span key={c} className={j === 1 ? "fry-hotile" : undefined}>
                            <Glyph i={j} />
                          </span>
                        ))}
                      </div>
                    )}
                    {i === 1 && (
                      <svg className="fry-graph" viewBox="0 0 200 200">
                        <path d="M24 40 L80 70 L140 44 M80 70 L100 130 L170 150 M24 120 L100 130 M100 130 L60 176" />
                        <path className="fry-gpath" d="M24 40 L80 70 L100 130 L170 150" />
                        {[
                          [24, 40],
                          [80, 70],
                          [140, 44],
                          [100, 130],
                          [170, 150],
                          [24, 120],
                          [60, 176],
                        ].map(([x, y], j) => (
                          <circle key={j} cx={x} cy={y} r={j === 4 ? 9 : 6} className={j === 4 ? "fry-gend" : undefined} />
                        ))}
                      </svg>
                    )}
                    {i === 2 && (
                      <div className="fry-rows">
                        {[0.9, 0.62, 0.78, 0.45, 0.7, 0.55].map((w, j) => (
                          <span key={j} style={{ "--w": w } as CSSProperties}>
                            <i />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="fry-side-a" />
                  <div className="fry-side-b" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ ask ferry */}
        <section className="fry-ask fry-dark" data-sec="chat" data-stop="0" aria-label="Ask Ferry about your tickets">
          <div className="fry-ask-t">
            <p className="fry-kick">04 / Ask it why</p>
            <h2 className="fry-h2 fry-rv">
              Ask why. <span>Get the chart and the fix.</span>
            </h2>
            <p className="fry-ask-p fry-rv">Ferry reads every ticket, so it can tell you where the week went wrong, which reply caused it and what it would change. Nothing goes live until someone on your team says yes.</p>
            <div className="fry-asks fry-rv" role="group" aria-label="Questions to try">
              {talks.map((t, i) => (
                <button type="button" key={t.ask} aria-pressed={talk === i} onClick={() => pickTalk(i)}>
                  <Arrow />
                  {t.ask}
                </button>
              ))}
            </div>
          </div>
          <div className="fry-chat" data-step={step} aria-live="polite">
            <div className="fry-chat-h">
              <span className="fry-chat-b">
                <Mark />
                {brand} · Insights
              </span>
              <span className="fry-chat-m">
                <i className="fry-live" />
                14,208 tickets this week
              </span>
            </div>
            <div className="fry-chat-body" key={talk}>
              <p className="fry-q">{T.ask}</p>
              <div className="fry-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="fry-a">
                <span className="fry-a-av" aria-hidden="true">
                  <Mark />
                </span>
                <div className="fry-a-in">
                  <p>{T.answer}</p>
                  <div className="fry-bars">
                    <p className="fry-bars-t">{T.title.toUpperCase()}</p>
                    {T.bars.map((b, i) => (
                      <div key={b.label} className={`fry-bar${b.problem ? " fry-bad" : ""}`} style={{ "--v": b.value, "--r": i } as CSSProperties}>
                        <span>{b.label}</span>
                        <span className="fry-bar-tr">
                          <i />
                        </span>
                        <b>{pct(b.value)}</b>
                        {b.problem && <em>The problem</em>}
                      </div>
                    ))}
                  </div>
                  <p className="fry-follow">{T.follow}</p>
                  <div className="fry-chips">
                    {T.chips.map((c, i) => (
                      <button type="button" key={c} className={i === 0 ? "fry-chip-a" : undefined} onClick={() => tick(1600 - i * 300)}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="fry-input">
              <span>Ask about your tickets…</span>
              <button type="button" aria-label="Send" onClick={() => pickTalk(talk + 1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ the close */}
        <section className="fry-end" data-sec="end" data-stop="0" aria-label={`Start with ${brand}`}>
          <div className="fry-end-route" aria-hidden="true">
            <span className="fry-end-line" />
            <span className="fry-end-pk" />
            {stages.slice(0, 4).map((s, i) => (
              <span key={s} className={`fry-end-pill fry-ep-${i}`} style={{ left: `${6 + i * 29}%` }}>
                0{i + 1} {s.toUpperCase()}
              </span>
            ))}
          </div>
          <h2 className="fry-end-h fry-rv">
            <span>{closing[0]}</span>
            <span>{closing[1]}</span>
          </h2>
          <div className="fry-end-c fry-rv">
            <button type="button" className="fry-btn fry-btn-ink fry-btn-l" onClick={() => (tick(1300), onCta?.("demo"))}>
              {cta}
              <Arrow />
            </button>
            <p>
              Priced per solved ticket.
              <br />
              Live on your help desk in nine days.
            </p>
          </div>
          <footer className="fry-footer">
            <span>© 2026 {brand} Labs</span>
            <span>Agents · Pricing · Security · Careers</span>
            <span>Made for teams who answer people</span>
          </footer>
        </section>
      </div>
    </div>
  );
}

/* ================================================================== styles */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&family=Martian+Mono:wght@400;500&display=swap");
.fry-root{container-type:inline-size;position:relative;overflow:hidden;width:100%;height:var(--design-h,100svh);isolation:isolate;
  --fry-cream:#f2eee4;--fry-paper:#fbf9f4;--fry-ink:#121210;--fry-ink2:#67635a;--fry-ink3:#a49f93;--fry-rule:rgba(18,18,16,.13);
  --fry-dark:#0f0f0d;--fry-dark2:#1b1a17;--fry-ok:#21c46b;
  --fry-sans:"Schibsted Grotesk","Helvetica Neue",Arial,system-ui,sans-serif;--fry-mono:"Martian Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace;
  font-family:var(--fry-sans);font-size:16px;line-height:1.35;color:var(--fry-ink);background:var(--fry-cream);-webkit-font-smoothing:antialiased;color-scheme:light}
.fry-root *,.fry-root *::before,.fry-root *::after{box-sizing:border-box}
.fry-root :where(button){font:inherit;color:inherit;letter-spacing:inherit;text-transform:none;background:none;border:0;border-radius:0;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.fry-root :where(p,h1,h2,ul,ol,li,figure){margin:0;padding:0;list-style:none}
.fry-root :where(h1,h2){font-size:inherit;font-weight:inherit}
.fry-root :where(svg,img){display:block;max-width:none}
.fry-root :where(a){color:inherit;text-decoration:none}
.fry-root :where(button,a):focus-visible{outline:2px solid var(--fry-a);outline-offset:3px;border-radius:6px}
.fry-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.fry-scroll::-webkit-scrollbar{display:none}
.fry-flow{height:auto;overflow:visible}
.fry-flow .fry-scroll{position:static;overflow:visible}

/* shared */
.fry-kick,.fry-cap,.fry-foot,.fry-pill,.fry-legend b,.fry-pl{font-family:var(--fry-mono);text-transform:uppercase;letter-spacing:.06em}
.fry-kick{font-size:max(10px,.72cqi);color:var(--fry-ink2);display:flex;align-items:center;gap:.7cqi}
.fry-kick::before{content:"";width:.55cqi;height:.55cqi;min-width:7px;min-height:7px;background:var(--fry-a);border-radius:2px}
.fry-h2{font-weight:700;font-size:4.7cqi;line-height:.98;letter-spacing:-.05em;text-wrap:balance}
.fry-h2 span{color:var(--fry-ink3)}
.fry-dark{background:var(--fry-dark);color:#f4f0e6}
.fry-dark .fry-kick{color:#9a958a}
.fry-dark .fry-h2 span{color:#6f6b62}
.fry-btn{display:inline-flex;align-items:center;gap:.7cqi;height:3.5cqi;min-height:40px;padding:0 1.6cqi;border-radius:99px;font-size:max(13px,1.02cqi);font-weight:600;letter-spacing:-.01em;white-space:nowrap;transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.fry-btn svg{width:1.1cqi;min-width:14px;transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.fry-btn:hover svg{transform:translateX(3px)}
.fry-btn:active{transform:scale(.97)}
.fry-btn-ink{background:var(--fry-ink);color:#fbf7ef}
.fry-btn-line{box-shadow:inset 0 0 0 1px rgba(18,18,16,.3)}
.fry-btn-line:hover{box-shadow:inset 0 0 0 1.5px var(--fry-ink)}
.fry-btn-s{height:2.8cqi;min-height:34px;padding:0 1.25cqi;font-size:max(12px,.92cqi)}
.fry-live{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--fry-ok);margin-right:.6cqi;animation:fry-blink 1.6s steps(1) infinite}
@keyframes fry-blink{50%{opacity:.25}}

/* reveals: content is there by default; once armed, unseen sections wait one step below */
.fry-rv{transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--d,0)*90ms)}
.fry-armed [data-sec]:not([data-seen]) .fry-rv{opacity:0;transform:translateY(2.2cqi)}

/* ================================================= hero */
.fry-hero{position:relative;height:var(--design-h,100%);min-height:620px;overflow:hidden;background:var(--fry-cream)}
.fry-flow .fry-hero{height:100svh}
.fry-hero::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.55;
  background-image:radial-gradient(circle at 1px 1px,rgba(18,18,16,.13) 1px,transparent 1.3px);background-size:1.6cqi 1.6cqi;
  -webkit-mask-image:linear-gradient(180deg,transparent 6%,#000 16%,#000 52%,transparent 62%);mask-image:linear-gradient(180deg,transparent 6%,#000 16%,#000 52%,transparent 62%)}
.fry-nav{position:absolute;left:4.44cqi;right:4.44cqi;top:1.8cqi;display:flex;align-items:center;justify-content:space-between;z-index:3}
.fry-brand{display:flex;align-items:center;gap:.7cqi;font-size:max(17px,1.62cqi);letter-spacing:-.04em}
.fry-brand b{font-weight:800}
.fry-mark{width:1.9cqi;min-width:22px;height:auto;color:var(--fry-ink)}
.fry-links{display:flex;gap:2.3cqi;font-size:max(13px,.98cqi);color:#3a3832}
.fry-links button:hover{color:var(--fry-ink)}
.fry-navr{display:flex;align-items:center;gap:1.7cqi;font-size:max(13px,.98cqi)}

/* the strip: everything inside is laid out in the route's own 1440 x 400 units (1 unit = 1/14.4 cqi) */
.fry-strip{position:absolute;left:0;top:7.2cqi;width:100cqi;height:27.78cqi;z-index:1}
.fry-route{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;pointer-events:none}
.fry-seg-b{stroke:rgba(18,18,16,.26);stroke-width:1.2;stroke-dasharray:2 5;vector-effect:non-scaling-stroke}
.fry-seg{stroke:var(--fry-ink);stroke-width:1.6;stroke-dasharray:1 1;stroke-dashoffset:1;vector-effect:non-scaling-stroke;transition:stroke-dashoffset .3s ease,stroke .4s}
.fry-seg.fry-lit{stroke-dashoffset:0;transition:stroke-dashoffset calc(.85s/var(--fry-k)) cubic-bezier(.45,0,.2,1),stroke .4s}
.fry-seg.fry-hot{stroke:var(--fry-a);stroke-width:2.2}
.fry-pill{position:absolute;display:flex;align-items:center;gap:.6cqi;height:2.15cqi;padding:0 .95cqi 0 .75cqi;border-radius:99px;transform:translateY(-50%);
  font-size:.7cqi;font-weight:500;white-space:nowrap;background:var(--fry-cream);color:var(--fry-ink2);box-shadow:inset 0 0 0 1px rgba(18,18,16,.22);
  transition:background-color .35s,color .35s,box-shadow .35s,transform .35s cubic-bezier(.3,1.4,.5,1)}
.fry-pill small{font-size:inherit;color:var(--fry-ink3)}
.fry-pill i{width:.5cqi;height:.5cqi;border-radius:50%;background:rgba(18,18,16,.25);transition:background-color .3s}
.fry-pill:hover{transform:translateY(-50%) scale(1.04)}
.fry-pill[data-state="active"]{background:var(--fry-ink);color:#fbf7ef;box-shadow:none}
.fry-pill[data-state="active"] small{color:#8b877d}
.fry-pill[data-state="active"] i{background:var(--fry-a);animation:fry-blink .7s steps(1) infinite}
.fry-pill[data-state="done"]{color:var(--fry-ink);box-shadow:inset 0 0 0 1px var(--fry-ink)}
.fry-pill[data-state="done"] i{background:var(--fry-a)}
.fry-pill-0{left:4.44cqi;top:2.78cqi}
.fry-pill-1{left:29.17cqi;top:10.42cqi}
.fry-pill-2{left:53.89cqi;top:2.78cqi}
.fry-pill-3{left:77.64cqi;top:7.64cqi}
.fry-col{position:absolute;transition:opacity .45s ease}
.fry-cap{font-size:.62cqi;color:var(--fry-ink3);display:flex;justify-content:space-between;margin-bottom:.75cqi}

/* 1: the customer's message, faded until it is picked up */
.fry-msg{left:4.44cqi;top:5.1cqi;width:20.8cqi;padding:1.15cqi 1.25cqi 1.3cqi;border-radius:1.1cqi;background:rgba(251,249,244,.7);box-shadow:inset 0 0 0 1px var(--fry-rule);opacity:.5}
.fry-msg.fry-on{opacity:1}
.fry-msg-h{display:flex;align-items:center;gap:.7cqi;margin-bottom:.8cqi}
.fry-msg-h>span:last-child{display:grid;line-height:1.25}
.fry-msg-h b{font-size:.92cqi;font-weight:600}
.fry-msg-h small{font-family:var(--fry-mono);font-size:.58cqi;color:var(--fry-ink3);text-transform:uppercase;letter-spacing:.05em}
.fry-av{width:2.1cqi;height:2.1cqi;border-radius:50%;display:grid;place-items:center;background:#e4dccb;color:#6b5a3c;font-size:.7cqi;font-weight:700}
.fry-msg-s{font-size:1cqi;font-weight:600;letter-spacing:-.015em;margin-bottom:.35cqi}
.fry-msg-b{font-size:.9cqi;line-height:1.45;color:var(--fry-ink2)}

/* 2: the record, typed */
.fry-ty{left:29.17cqi;top:12.75cqi;width:21cqi;font-family:var(--fry-mono);font-size:.72cqi;line-height:1.95;color:var(--fry-ink)}
.fry-ty-l{white-space:nowrap}
.fry-ty-l em{font-style:normal;color:var(--fry-a);margin-right:.5cqi}
.fry-ty span{opacity:0}
.fry-ty.fry-on span{opacity:1;transition:opacity .05s linear calc(var(--i)*14ms/var(--fry-k))}
.fry-ty:not(.fry-on) .fry-ty-l{background:linear-gradient(90deg,rgba(18,18,16,.07) 0 72%,transparent 0) 1.4cqi 50%/80% .5cqi no-repeat}
.fry-caret{display:inline-block;width:.5cqi;height:1cqi;background:var(--fry-a);vertical-align:middle;opacity:0}
.fry-strip[data-s="1"] .fry-caret{opacity:1;transition:opacity .05s linear calc(var(--i)*14ms/var(--fry-k));animation:fry-blink .8s steps(1) infinite calc(var(--i)*14ms/var(--fry-k))}

/* 3: the options, ranked */
.fry-rank{left:53.89cqi;top:5.1cqi;width:20.3cqi;font-family:var(--fry-mono);font-size:.68cqi}
.fry-rk{position:relative;display:grid;grid-template-columns:2cqi 1fr auto;align-items:center;height:2.35cqi;padding:0 .7cqi;border-radius:.6cqi;color:var(--fry-ink2);transition:background-color .4s,color .4s}
.fry-rk i{position:absolute;left:.7cqi;right:.7cqi;bottom:.28cqi;height:2px;background:rgba(18,18,16,.14);transform-origin:left;transform:scaleX(0);transition:transform .8s cubic-bezier(.2,.8,.2,1) calc(var(--r)*110ms/var(--fry-k))}
.fry-rank.fry-on .fry-rk i{transform:scaleX(var(--v))}
.fry-rk-n{color:var(--fry-ink3)}
.fry-rk-l{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fry-rk-v{font-variant-numeric:tabular-nums}
.fry-rank.fry-on .fry-top{background:var(--fry-ink);color:#fbf7ef;transition-delay:.55s}
.fry-rank.fry-on .fry-top i{background:var(--fry-a);height:3px}
.fry-rank.fry-on .fry-top .fry-rk-n{color:var(--fry-a)}

/* 4: the reply that went out */
.fry-slot{position:absolute;left:77.64cqi;top:9.86cqi;width:17.92cqi;height:17.5cqi;border-radius:1.2cqi;border:1px dashed rgba(18,18,16,.25);display:grid;place-items:center}
.fry-slot span{font-family:var(--fry-mono);font-size:.62cqi;text-transform:uppercase;letter-spacing:.06em;color:var(--fry-ink3)}
.fry-card{left:77.64cqi;top:9.86cqi;width:17.92cqi;border-radius:1.2cqi;overflow:hidden;background:var(--fry-paper);
  box-shadow:0 1px 0 rgba(18,18,16,.06),0 1.6cqi 3cqi -1.2cqi rgba(60,40,10,.28);opacity:0;transform:translateY(1.4cqi) scale(.97);
  transition:opacity .45s ease,transform .7s cubic-bezier(.3,1.3,.5,1)}
.fry-card.fry-on{opacity:1;transform:none}
.fry-photo{position:relative;height:8.4cqi;overflow:hidden;background:#e8dfcf}
.fry-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 52%;animation:fry-push 7s ease-in-out infinite alternate}
@keyframes fry-push{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-1%,1%)}}
.fry-tag{position:absolute;left:.7cqi;bottom:.7cqi;height:1.5cqi;padding:0 .6cqi;display:flex;align-items:center;border-radius:99px;background:var(--fry-a);color:var(--fry-ai);font-family:var(--fry-mono);font-size:.56cqi;text-transform:uppercase;letter-spacing:.05em}
.fry-card-b{padding:.95cqi 1.05cqi 1cqi}
.fry-card-b small{display:block;font-family:var(--fry-mono);font-size:.56cqi;text-transform:uppercase;letter-spacing:.05em;color:var(--fry-ink3);margin-bottom:.45cqi}
.fry-card-b p{font-size:.86cqi;line-height:1.42;letter-spacing:-.005em}
.fry-card-f{display:flex;justify-content:space-between;margin-top:.8cqi;padding-top:.65cqi;border-top:1px solid var(--fry-rule);font-family:var(--fry-mono);font-size:.56cqi;text-transform:uppercase;letter-spacing:.05em;color:var(--fry-ink2)}
.fry-ok{display:flex;align-items:center;gap:.45cqi;color:var(--fry-ink)}
.fry-ok i{width:.95cqi;height:.95cqi;border-radius:50%;background:var(--fry-ok);position:relative}
.fry-ok i::after{content:"";position:absolute;left:30%;top:22%;width:28%;height:44%;border:solid #fff;border-width:0 1.5px 1.5px 0;transform:rotate(40deg)}

/* the headline */
.fry-h1{position:absolute;left:4.1cqi;top:37.4cqi;font-weight:700;font-size:8.85cqi;line-height:.9;letter-spacing:-.062em;z-index:1}
.fry-h1 span{display:block;white-space:nowrap}
.fry-dot{color:var(--fry-a)}
.fry-side{position:absolute;left:58.4cqi;top:46.6cqi;width:31cqi;z-index:1}
.fry-side p{font-size:max(13px,1.12cqi);line-height:1.45;color:#3d3a33;max-width:30cqi;text-wrap:pretty}
.fry-ctas{display:flex;gap:.7cqi;margin-top:1.5cqi}
.fry-foot{position:absolute;left:4.44cqi;right:4.44cqi;bottom:1.9cqi;display:flex;justify-content:space-between;font-size:.62cqi;color:var(--fry-ink2);padding-top:1cqi;border-top:1px solid var(--fry-rule)}
.fry-foot span{display:flex;align-items:center}

/* ================================================= the tangle (dark) */
.fry-tangle{position:relative;padding:5.4cqi 4.44cqi 4.6cqi}
.fry-head{display:grid;grid-template-columns:22cqi 1fr;align-items:start;margin-bottom:3.2cqi}
.fry-head .fry-kick{margin-top:.9cqi}
.fry-map{position:relative;width:91.12cqi;aspect-ratio:1312/480}
.fry-map svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fry-panel{fill:var(--fry-a)}
.fry-mess{fill:none;stroke:rgba(244,240,230,.42);stroke-width:1.4;stroke-dasharray:1 1;stroke-dashoffset:0;transition:stroke .3s,opacity .3s}
.fry-clean{fill:none;stroke:var(--fry-ai);stroke-width:1.8;stroke-dasharray:1 1;stroke-dashoffset:0;opacity:.9}
.fry-node{fill:#f4f0e6;transition:opacity .3s}
.fry-wire{transition:opacity .3s}
.fry-focus .fry-wire{opacity:.22}
.fry-focus .fry-wire.fry-pick{opacity:1}
.fry-focus .fry-pick .fry-mess{stroke:#f4f0e6;stroke-width:2}
.fry-x circle{fill:#2a1712;stroke:var(--fry-a);stroke-width:1.4}
.fry-x path{stroke:var(--fry-a);stroke-width:2;stroke-linecap:round}
.fry-x text{font-family:var(--fry-mono);font-size:10px;letter-spacing:.06em;fill:#b3ad9f;paint-order:stroke;stroke:#0f0f0d;stroke-width:5px;stroke-linejoin:round}
.fry-x-in,.fry-tick-in{transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .3s;transition-delay:calc(.9s + var(--d)*.12s)}
.fry-lane text{font-family:var(--fry-mono);font-size:11px;letter-spacing:.07em;fill:var(--fry-ai);opacity:.85}
.fry-tick circle{fill:var(--fry-ok);stroke:var(--fry-ai);stroke-opacity:.25;stroke-width:3}
.fry-tick path{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.fry-tick-in{transition-delay:calc(2.2s + var(--d)*.18s)}
.fry-pk{fill:var(--fry-ai);opacity:0;animation:fry-run 2.6s linear infinite;animation-delay:calc(var(--o)*1s)}
@keyframes fry-run{0%{transform:translateX(0);opacity:0}8%{opacity:1}85%{opacity:1}100%{transform:translateX(250px);opacity:0}}
/* the drawing, on the first visit */
.fry-armed .fry-tangle .fry-mess,.fry-armed .fry-tangle .fry-clean{transition:stroke-dashoffset 1.5s cubic-bezier(.45,0,.2,1),stroke .3s;transition-delay:calc(var(--d)*.09s)}
.fry-armed .fry-tangle .fry-clean{transition-delay:calc(1.3s + var(--d)*.09s)}
.fry-armed .fry-tangle:not([data-seen]) .fry-mess,.fry-armed .fry-tangle:not([data-seen]) .fry-clean{stroke-dashoffset:1}
.fry-armed .fry-tangle:not([data-seen]) .fry-x-in,.fry-armed .fry-tangle:not([data-seen]) .fry-tick-in{transform:scale(0);opacity:0}
.fry-chans{position:absolute;left:0;top:0;bottom:0;width:6.5cqi}
.fry-chans li{position:absolute;left:0;transform:translateY(-50%);display:flex;align-items:center;gap:.8cqi}
.fry-chans button{width:3.1cqi;height:3.1cqi;border-radius:50%;display:grid;place-items:center;background:#22211d;color:#f4f0e6;box-shadow:inset 0 0 0 1px rgba(244,240,230,.16);transition:transform .25s cubic-bezier(.3,1.5,.5,1),background-color .25s}
.fry-chans button svg{width:1.35cqi}
.fry-chans button:hover,.fry-chans button:focus-visible{transform:scale(1.1);background:var(--fry-a);color:var(--fry-ai)}
.fry-chans span{position:absolute;left:3.7cqi;top:50%;height:1.7cqi;padding:0 .7cqi;display:flex;align-items:center;border-radius:99px;background:#f4f0e6;color:var(--fry-ink);font-family:var(--fry-mono);font-size:.58cqi;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;pointer-events:none;opacity:0;transform:translate(-.6cqi,-50%);transition:opacity .2s,transform .3s cubic-bezier(.2,.8,.2,1)}
.fry-chans .fry-named span{opacity:1;transform:translate(0,-50%)}
.fry-stats{display:grid;grid-template-columns:repeat(3,1fr) 30cqi;gap:2cqi;margin-top:3.4cqi;padding-top:2cqi;border-top:1px solid rgba(244,240,230,.14)}
.fry-stats>p{display:grid;gap:.4cqi}
.fry-stats b{font-size:3.6cqi;font-weight:700;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums}
.fry-stats>p span{font-size:max(12px,.9cqi);color:#9a958a}
.fry-marks small{font-family:var(--fry-mono);font-size:.6cqi;text-transform:uppercase;letter-spacing:.06em;color:#7d786e}
.fry-marks ul{display:flex;flex-wrap:wrap;gap:.6cqi 1.4cqi;margin-top:.9cqi;font-size:max(13px,1.15cqi);color:#c9c3b6;letter-spacing:-.03em}
.fry-marks li[data-k="0"]{font-weight:800}
.fry-marks li[data-k="1"]{font-family:var(--fry-mono);font-size:.9em;letter-spacing:0;text-transform:lowercase}
.fry-marks li[data-k="2"]{font-weight:500;font-style:italic}

/* ================================================= the stack (cream) */
.fry-stack{position:relative;display:grid;grid-template-columns:38cqi 1fr;gap:4cqi;align-items:center;padding:5.6cqi 4.44cqi 4cqi;min-height:56cqi;overflow:hidden}
.fry-stack-t .fry-h2{margin:1.6cqi 0 3cqi}
.fry-legend{display:grid;border-top:1px solid var(--fry-rule)}
.fry-legend li{border-bottom:1px solid var(--fry-rule)}
.fry-legend button{width:100%;display:grid;grid-template-columns:3cqi 1fr;gap:.6cqi;text-align:left;padding:1.3cqi 0;color:var(--fry-ink3);transition:color .3s}
.fry-lg-n{font-family:var(--fry-mono);font-size:.7cqi;padding-top:.15cqi}
.fry-lg-t{display:grid;gap:.45cqi}
.fry-lg-t b{font-size:.74cqi;font-weight:500;color:inherit}
.fry-lg-t>span{font-size:max(13px,1.05cqi);line-height:1.42;max-height:0;overflow:hidden;opacity:0;transition:opacity .35s}
.fry-legend .fry-cur{color:var(--fry-ink)}
.fry-legend .fry-cur .fry-lg-n{color:var(--fry-a)}
.fry-legend .fry-cur .fry-lg-t>span{max-height:none;opacity:1;color:var(--fry-ink2)}
.fry-iso{position:relative;height:46cqi;--sep:4}
.fry-iso-in{position:absolute;left:50%;top:56%;width:24cqi;height:24cqi;margin:-12cqi 0 0 -12cqi;transform-style:preserve-3d;transform:rotateX(57deg) rotateZ(-45deg)}
.fry-plate{position:absolute;inset:0;transform-style:preserve-3d;transform:translateZ(calc(var(--z)*var(--sep)*1cqi));transition:transform .7s cubic-bezier(.3,1.25,.5,1)}
.fry-plate.fry-up{transform:translateZ(calc((var(--z)*var(--sep) + 1.6)*1cqi))}
.fry-face{position:absolute;inset:0;border-radius:1.2cqi;padding:1.4cqi;background:#fbf9f4;box-shadow:inset 0 0 0 1px rgba(18,18,16,.16);transition:box-shadow .3s}
.fry-up .fry-face{box-shadow:inset 0 0 0 .22cqi var(--fry-a)}
.fry-side-a,.fry-side-b{position:absolute;background:#d9d1bf}
.fry-side-a{left:1.2cqi;right:0;top:100%;height:1cqi;transform-origin:top;transform:rotateX(-90deg);border-radius:0 0 .4cqi 0}
.fry-side-b{top:1.2cqi;bottom:0;left:100%;width:1cqi;transform-origin:left;transform:rotateY(90deg);background:#c9bfaa}
.fry-plate-1 .fry-face{background:#e9e2d2}
.fry-plate-1 .fry-side-a{background:#cfc5ae}
.fry-plate-1 .fry-side-b{background:#bdb299}
.fry-plate-2 .fry-face{background:#1b1a17;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.fry-plate-2.fry-up .fry-face{box-shadow:inset 0 0 0 .22cqi var(--fry-a)}
.fry-plate-2 .fry-side-a{background:#0c0c0a}
.fry-plate-2 .fry-side-b{background:#060605}
.fry-pl{display:block;font-size:.72cqi;color:var(--fry-ink2);margin-bottom:1.1cqi}
.fry-plate-2 .fry-pl{color:#8f8a7f}
.fry-up .fry-pl{color:var(--fry-a)}
.fry-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:.9cqi}
.fry-tiles span{aspect-ratio:1;border-radius:.9cqi;display:grid;place-items:center;background:#f0ebe0;box-shadow:inset 0 0 0 1px rgba(18,18,16,.12);color:var(--fry-ink)}
.fry-tiles svg{width:2.4cqi}
.fry-up .fry-tiles .fry-hotile{background:var(--fry-a);color:var(--fry-ai);box-shadow:none}
.fry-graph{width:100%;height:auto;fill:none;stroke:rgba(18,18,16,.35);stroke-width:1.6}
.fry-graph circle{fill:#fbf9f4;stroke:var(--fry-ink);stroke-width:1.6}
.fry-gpath{stroke:var(--fry-ink);stroke-width:3}
.fry-up .fry-gpath{stroke:var(--fry-a)}
.fry-graph .fry-gend{fill:var(--fry-ink)}
.fry-up .fry-graph .fry-gend{fill:var(--fry-a);stroke:var(--fry-a)}
.fry-rows{display:grid;gap:1.15cqi;margin-top:.4cqi}
.fry-rows span{display:flex;align-items:center;gap:.9cqi}
.fry-rows span::before{content:"";width:1.3cqi;height:1.3cqi;border-radius:50%;background:#3a3832}
.fry-rows i{height:.6cqi;border-radius:.3cqi;background:#3a3832;width:calc(var(--w)*100%)}
.fry-up .fry-rows span:nth-child(2) i,.fry-up .fry-rows span:nth-child(2)::before{background:var(--fry-a)}

/* ================================================= ask (dark) */
.fry-ask{display:grid;grid-template-columns:34cqi 1fr;gap:5cqi;padding:6cqi 4.44cqi;align-items:start}
.fry-ask-t .fry-h2{margin:1.6cqi 0 1.6cqi}
.fry-ask-p{font-size:max(13px,1.1cqi);line-height:1.5;color:#a8a296;max-width:30cqi}
.fry-asks{display:grid;gap:.6cqi;margin-top:2.4cqi}
.fry-asks button{display:flex;align-items:center;gap:.8cqi;text-align:left;min-height:3.2cqi;padding:.7cqi 1.1cqi;border-radius:1cqi;font-size:max(13px,.98cqi);color:#cfc9bc;box-shadow:inset 0 0 0 1px rgba(244,240,230,.14);transition:background-color .25s,color .25s}
.fry-asks button svg{width:1.1cqi;min-width:13px;flex:none;color:#6f6b62}
.fry-asks button[aria-pressed="true"]{background:#f4f0e6;color:var(--fry-ink)}
.fry-asks button[aria-pressed="true"] svg{color:var(--fry-a)}
.fry-chat{position:relative;border-radius:1.8cqi;background:var(--fry-dark2);box-shadow:inset 0 0 0 1px rgba(244,240,230,.09);overflow:hidden;min-height:47cqi;display:flex;flex-direction:column}
.fry-chat-h{display:flex;justify-content:space-between;align-items:center;padding:1.2cqi 1.6cqi;border-bottom:1px solid rgba(244,240,230,.08);font-family:var(--fry-mono);font-size:.64cqi;text-transform:uppercase;letter-spacing:.06em;color:#8f8a7f}
.fry-chat-b{display:flex;align-items:center;gap:.6cqi;color:#e8e3d7}
.fry-chat-b .fry-mark{width:1.4cqi;min-width:16px;color:#f4f0e6}
.fry-chat-b .fry-mark rect{fill:#2d2b26}
.fry-chat-m{display:flex;align-items:center}
.fry-chat-body{flex:1;padding:1.8cqi 1.8cqi 1cqi;display:flex;flex-direction:column;gap:1.3cqi}
.fry-q{align-self:flex-end;max-width:70%;padding:.9cqi 1.3cqi;border-radius:1.3cqi 1.3cqi .4cqi 1.3cqi;background:#f4f0e6;color:var(--fry-ink);font-size:max(13px,1.06cqi);font-weight:500}
.fry-dots{display:flex;gap:.4cqi;padding-left:3.4cqi;height:0;opacity:0;overflow:hidden}
.fry-dots i{width:.55cqi;height:.55cqi;border-radius:50%;background:#8f8a7f;animation:fry-bob 1s ease-in-out infinite}
.fry-dots i:nth-child(2){animation-delay:.15s}.fry-dots i:nth-child(3){animation-delay:.3s}
@keyframes fry-bob{50%{transform:translateY(-35%);opacity:.5}}
.fry-a{display:grid;grid-template-columns:2.3cqi 1fr;gap:1cqi}
.fry-a-av .fry-mark{width:2.3cqi;color:#f4f0e6}
.fry-a-av .fry-mark rect{fill:#2d2b26}
.fry-a-in{display:grid;gap:1.1cqi;font-size:max(13px,1.02cqi);line-height:1.5;color:#e8e3d7}
.fry-bars{padding:1.2cqi 1.3cqi;border-radius:1.1cqi;background:#12110f;box-shadow:inset 0 0 0 1px rgba(244,240,230,.07);display:grid;gap:.55cqi}
.fry-bars-t{font-family:var(--fry-mono);font-size:.6cqi;letter-spacing:.06em;color:#7d786e;margin-bottom:.3cqi}
.fry-bar{position:relative;display:grid;grid-template-columns:12cqi 1fr 3.4cqi;align-items:center;gap:1cqi;font-size:max(12px,.86cqi);color:#b9b3a6}
.fry-bar b{font-family:var(--fry-mono);font-size:.72cqi;font-weight:500;text-align:right;font-variant-numeric:tabular-nums;color:#e8e3d7}
.fry-bar-tr{height:1.2cqi;border-radius:.3cqi;background:rgba(244,240,230,.06);overflow:hidden}
.fry-bar-tr i{display:block;height:100%;background:#d8d2c4;transform-origin:left;transform:scaleX(var(--v));transition:transform .9s cubic-bezier(.2,.8,.2,1) calc(var(--r)*90ms)}
.fry-bad{color:#f4f0e6}
.fry-bad .fry-bar-tr i{background:var(--fry-a)}
.fry-bad b{color:var(--fry-a)}
.fry-bad em{position:absolute;left:calc(12cqi + 1cqi + (100% - 17.4cqi) * var(--v) + .7cqi);font-style:normal;font-family:var(--fry-mono);font-size:.56cqi;text-transform:uppercase;letter-spacing:.06em;color:var(--fry-a);white-space:nowrap}
.fry-chips{display:flex;gap:.6cqi;flex-wrap:wrap}
.fry-chips button{height:2.5cqi;min-height:30px;padding:0 1.1cqi;border-radius:99px;font-size:max(12px,.88cqi);font-weight:600;box-shadow:inset 0 0 0 1px rgba(244,240,230,.22);color:#e8e3d7;transition:transform .2s}
.fry-chips button:active{transform:scale(.96)}
.fry-chips .fry-chip-a{background:var(--fry-a);color:var(--fry-ai);box-shadow:none}
.fry-input{display:flex;align-items:center;justify-content:space-between;margin:0 1.4cqi 1.4cqi;height:3.4cqi;min-height:40px;padding:0 .5cqi 0 1.3cqi;border-radius:99px;background:#12110f;box-shadow:inset 0 0 0 1px rgba(244,240,230,.1);font-size:max(13px,.98cqi);color:#6f6b62}
.fry-input button{width:2.5cqi;height:2.5cqi;min-width:30px;min-height:30px;border-radius:50%;display:grid;place-items:center;background:#f4f0e6;color:var(--fry-ink)}
.fry-input button svg{width:1.1cqi;min-width:13px}
/* the exchange, step by step (5 = finished) */
.fry-chat-body>*,.fry-a-in>*{transition:opacity .45s ease,transform .6s cubic-bezier(.2,.8,.2,1)}
.fry-chat[data-step="0"] .fry-q,.fry-chat[data-step="0"] .fry-a,.fry-chat[data-step="1"] .fry-a,.fry-chat[data-step="2"] .fry-a{opacity:0;transform:translateY(1cqi)}
.fry-chat[data-step="0"] .fry-q{transform:translateY(1cqi) scale(.96)}
.fry-chat[data-step="2"] .fry-dots{height:1.4cqi;opacity:1}
.fry-chat[data-step="3"] .fry-bars,.fry-chat[data-step="3"] .fry-follow,.fry-chat[data-step="3"] .fry-chips,.fry-chat[data-step="4"] .fry-follow,.fry-chat[data-step="4"] .fry-chips{opacity:0;transform:translateY(.8cqi)}
.fry-chat[data-step="3"] .fry-bar-tr i,.fry-chat[data-step="2"] .fry-bar-tr i,.fry-chat[data-step="1"] .fry-bar-tr i,.fry-chat[data-step="0"] .fry-bar-tr i{transform:scaleX(0);transition:none}

/* ================================================= the close (accent) */
.fry-end{position:relative;background:var(--fry-a);color:var(--fry-ai);padding:6.4cqi 4.44cqi 2cqi;min-height:56cqi;overflow:hidden;display:flex;flex-direction:column}
.fry-end-route{position:relative;height:3cqi;margin-bottom:4cqi}
.fry-end-line{position:absolute;left:-4.44cqi;right:-4.44cqi;top:50%;height:1.5px;background:currentColor;opacity:.4}
.fry-end-pk{position:absolute;left:0;top:50%;width:.9cqi;height:.9cqi;margin-top:-.45cqi;border-radius:50%;background:currentColor;animation:fry-cross 6s cubic-bezier(.6,0,.4,1) infinite}
@keyframes fry-cross{from{transform:translateX(-2cqi)}to{transform:translateX(93cqi)}}
.fry-end-pill{position:absolute;top:50%;transform:translateY(-50%);height:2.15cqi;padding:0 .95cqi;display:flex;align-items:center;border-radius:99px;background:var(--fry-a);box-shadow:inset 0 0 0 1px currentColor;font-family:var(--fry-mono);font-size:.68cqi;letter-spacing:.06em;white-space:nowrap}
.fry-end-h{font-weight:800;font-size:13.4cqi;line-height:.84;letter-spacing:-.07em}
.fry-end-h span{display:block;white-space:nowrap}
.fry-end-h span:last-child{padding-left:14.6cqi}
.fry-end-c{display:flex;align-items:center;gap:2cqi;margin-top:3.6cqi;padding-left:15cqi}
.fry-end-c p{font-family:var(--fry-mono);font-size:.72cqi;line-height:1.7;text-transform:uppercase;letter-spacing:.05em}
.fry-btn-l{height:4.4cqi;padding:0 2.2cqi;font-size:max(14px,1.25cqi)}
.fry-footer{display:flex;justify-content:space-between;margin-top:auto;padding-top:1.3cqi;border-top:1px solid currentColor;font-family:var(--fry-mono);font-size:.6cqi;text-transform:uppercase;letter-spacing:.06em;opacity:.8}

/* ================================================= the phone, recomposed */
@container (max-width: 640px){
  .fry-hero{min-height:0}
  .fry-hero::before{display:none}
  .fry-nav{left:5cqi;right:5cqi;top:4cqi}
  .fry-brand{font-size:5.4cqi}
  .fry-mark{width:6.6cqi}
  .fry-links,.fry-signin{display:none}
  .fry-btn-s{font-size:3.4cqi;height:9cqi;padding:0 4cqi;min-height:0}
  .fry-h1{left:5cqi;top:21cqi;font-size:14cqi;letter-spacing:-.06em}
  .fry-h1 span{white-space:normal}
  .fry-side{left:5cqi;top:63.5cqi;width:90cqi}
  .fry-side p{font-size:3.7cqi;max-width:none}
  .fry-ctas{margin-top:4cqi;gap:2cqi}
  .fry-btn{height:11cqi;font-size:3.6cqi;padding:0 4.6cqi;gap:2cqi}
  .fry-btn svg{width:3.6cqi}
  .fry-btn-line{display:none}
  .fry-foot{left:5cqi;right:5cqi;bottom:5cqi;font-size:2.3cqi;padding-top:3cqi}
  .fry-foot span:not(:first-child){display:none}
  .fry-live{width:6px;height:6px;margin-right:2cqi}
  .fry-strip{top:107cqi;left:5cqi;width:90cqi;height:auto;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 74cqi;gap:2.4cqi}
  .fry-route,.fry-slot{display:none}
  .fry-pill,.fry-col{position:relative;left:auto;top:auto;transform:none;width:auto}
  .fry-pill{height:9.4cqi;font-size:2.45cqi;padding:0 2.6cqi;gap:1.8cqi}
  .fry-pill:hover{transform:scale(1.03)}
  .fry-pill i{width:1.8cqi;height:1.8cqi}
  .fry-col{grid-area:3/1/4/3;align-self:start;transition:opacity .4s ease,transform .5s cubic-bezier(.2,.8,.2,1)}
  .fry-col:not(.fry-cur){opacity:0!important;transform:translateY(3cqi)!important;pointer-events:none}
  .fry-cap{font-size:2.2cqi;margin-bottom:2.4cqi}
  .fry-msg{padding:4cqi 4.4cqi;border-radius:4cqi}
  .fry-msg-h{gap:2.6cqi;margin-bottom:3cqi}
  .fry-av{width:8.6cqi;height:8.6cqi;font-size:2.8cqi}
  .fry-msg-h b{font-size:3.6cqi}.fry-msg-h small{font-size:2.2cqi}
  .fry-msg-s{font-size:4cqi;margin-bottom:1.4cqi}.fry-msg-b{font-size:3.6cqi}
  .fry-ty{padding:4cqi 4.4cqi;border-radius:4cqi;background:rgba(251,249,244,.7);box-shadow:inset 0 0 0 1px var(--fry-rule);font-size:2.75cqi}
  .fry-ty-l em{margin-right:1.6cqi}
  .fry-caret{width:2cqi;height:3.6cqi}
  .fry-rank{padding:4cqi 3.4cqi;border-radius:4cqi;background:rgba(251,249,244,.7);box-shadow:inset 0 0 0 1px var(--fry-rule);font-size:2.8cqi}
  .fry-rk{grid-template-columns:6cqi 1fr auto;height:9.4cqi;padding:0 2.4cqi;border-radius:2.4cqi}
  .fry-rk i{left:2.4cqi;right:2.4cqi;bottom:1cqi}
  .fry-card{display:grid;grid-template-columns:36cqi 1fr;border-radius:4cqi}
  .fry-card:not(.fry-on){opacity:.35}
  .fry-photo{height:auto;min-height:44cqi}
  .fry-tag{font-size:2cqi;height:5.6cqi;padding:0 1.8cqi;left:2cqi;bottom:2cqi;white-space:nowrap;letter-spacing:.02em}
  .fry-card-b{padding:3.6cqi 3.6cqi}
  .fry-card-b small,.fry-card-f{font-size:2.1cqi}
  .fry-card-b small{margin-bottom:1.6cqi}
  .fry-card-b p{font-size:3.4cqi}
  .fry-card-f{margin-top:2.6cqi;padding-top:2.2cqi}
  .fry-ok{gap:1.4cqi}.fry-ok i{width:3.4cqi;height:3.4cqi}
  .fry-kick{font-size:2.6cqi;gap:2cqi}
  .fry-kick::before{width:2cqi;height:2cqi}
  .fry-h2{font-size:9.4cqi}
  .fry-tangle{padding:14cqi 5cqi 12cqi}
  .fry-head{grid-template-columns:1fr;gap:4cqi;margin-bottom:8cqi}
  .fry-map{width:90cqi;aspect-ratio:auto;height:118cqi}
  .fry-map svg{width:auto;height:58cqi;left:0;top:0;right:auto}
  .fry-map svg{width:100%;height:auto;aspect-ratio:1312/480;top:0}
  .fry-x text,.fry-lane text{display:none}
  .fry-chans{display:none}
  .fry-map::after{content:"6 channels in, 3 lanes out: every ticket ends answered, fixed or with a person who already has the notes.";position:absolute;left:0;right:0;top:40cqi;font-size:4cqi;line-height:1.45;color:#a8a296}
  .fry-map{height:62cqi}
  .fry-stats{grid-template-columns:1fr 1fr;gap:6cqi 4cqi;margin-top:6cqi;padding-top:6cqi}
  .fry-stats b{font-size:11cqi}
  .fry-stats>p span{font-size:3.3cqi}
  .fry-marks{grid-column:1/-1}
  .fry-marks small{font-size:2.4cqi}
  .fry-marks ul{font-size:4.2cqi;gap:2cqi 4.4cqi;margin-top:3cqi}
  .fry-stack{grid-template-columns:1fr;padding:14cqi 5cqi 10cqi;gap:0}
  .fry-stack-t .fry-h2{margin:4cqi 0 6cqi}
  .fry-iso{height:92cqi;order:-1;margin:-6cqi 0 0}
  .fry-stack{display:flex;flex-direction:column}
  .fry-iso-in{width:52cqi;height:52cqi;margin:-26cqi 0 0 -26cqi;top:50%}
  .fry-plate{transform:translateZ(calc(var(--z)*var(--sep)*2.2cqi))}
  .fry-plate.fry-up{transform:translateZ(calc((var(--z)*var(--sep) + 1.6)*2.2cqi))}
  .fry-face{border-radius:3cqi;padding:3.4cqi}
  .fry-pl{font-size:2cqi;margin-bottom:2.6cqi}
  .fry-tiles{gap:2cqi}.fry-tiles span{border-radius:2cqi}.fry-tiles svg{width:5.2cqi}
  .fry-rows{gap:2.6cqi}.fry-rows span::before{width:3cqi;height:3cqi}.fry-rows i{height:1.4cqi}
  .fry-side-a{height:2.2cqi}.fry-side-b{width:2.2cqi}
  .fry-legend button{grid-template-columns:9cqi 1fr;padding:4cqi 0}
  .fry-lg-n{font-size:2.6cqi}
  .fry-lg-t b{font-size:2.7cqi}
  .fry-lg-t>span{font-size:3.7cqi}
  .fry-ask{grid-template-columns:1fr;padding:14cqi 5cqi;gap:8cqi}
  .fry-ask-p{font-size:3.8cqi;max-width:none}
  .fry-asks{margin-top:5cqi;gap:2cqi}
  .fry-asks button{font-size:3.6cqi;padding:3cqi 4cqi;border-radius:3cqi;gap:3cqi}
  .fry-asks button svg{width:4cqi}
  .fry-chat{border-radius:5cqi;min-height:0}
  .fry-chat-h{font-size:2.3cqi;padding:4cqi 4.6cqi}
  .fry-chat-b .fry-mark{width:5cqi}
  .fry-chat-body{padding:5cqi 4.4cqi 3cqi;gap:4cqi}
  .fry-q{font-size:3.7cqi;padding:3cqi 4cqi;border-radius:4cqi 4cqi 1.4cqi 4cqi;max-width:85%}
  .fry-a{grid-template-columns:1fr;gap:3cqi}
  .fry-a-av{display:none}
  .fry-a-in{font-size:3.7cqi;gap:3.6cqi}
  .fry-bars{padding:4cqi;border-radius:3.6cqi;gap:2.2cqi}
  .fry-bars-t{font-size:2.2cqi}
  .fry-bar{grid-template-columns:30cqi 1fr 9cqi;gap:2.4cqi;font-size:3cqi}
  .fry-bar b{font-size:2.6cqi}
  .fry-bar-tr{height:3.4cqi;border-radius:1cqi}
  .fry-bad em{display:none}
  .fry-chips button{font-size:3.3cqi;height:9cqi;padding:0 4cqi}
  .fry-input{margin:0 4cqi 4cqi;height:12cqi;font-size:3.6cqi;padding:0 1.6cqi 0 4.6cqi}
  .fry-input button{width:9cqi;height:9cqi}.fry-input button svg{width:4cqi}
  .fry-dots{padding-left:0}.fry-dots i{width:2cqi;height:2cqi}
  .fry-chat[data-step="2"] .fry-dots{height:4cqi}
  .fry-end{padding:16cqi 5cqi 5cqi;min-height:0}
  .fry-end-route{height:10cqi;margin-bottom:10cqi}
  .fry-end-pill{font-size:2.2cqi;height:7cqi;padding:0 2.6cqi}
  .fry-ep-1,.fry-ep-2{display:none}
  .fry-ep-0{left:0!important}
  .fry-ep-3{left:auto!important;right:0}
  .fry-end-h{font-size:21.5cqi;line-height:.86}
  .fry-end-h span{white-space:normal}
  .fry-end-h span:last-child{padding-left:0}
  .fry-end-c{padding-left:0;flex-direction:column;align-items:flex-start;gap:5cqi;margin-top:9cqi}
  .fry-end-c p{font-size:2.6cqi}
  .fry-btn-l{height:13cqi;font-size:4.2cqi;padding:0 6cqi}
  .fry-footer{flex-direction:column;gap:1.6cqi;font-size:2.3cqi;margin-top:14cqi;padding-top:4cqi}
}

@media (prefers-reduced-motion: reduce){
  .fry-root *,.fry-root *::before,.fry-root *::after{animation:none!important;transition:none!important}
}
`;
