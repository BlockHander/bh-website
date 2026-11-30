"use client";
// Construct Design · nightshift. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=nightshift

/**
 * NIGHTSHIFT · website hero
 *
 * The first screen of a product that gives a small company four AI teammates
 * (inbox, books, outreach, support) who work while the founder sleeps. The
 * company is a real building across a wet forecourt at night, one floor per
 * teammate. A clock runs from 23:00 to 07:00: whenever a teammate is on a
 * task its floor is lit, the task types itself beside the floor, and when it
 * is done the floor dims and the count goes up. The night is also written as
 * a four-lane score along the bottom; by 07:00 the sky has turned to dawn and
 * the morning total is in.
 *
 * You can poke it three ways: hand a teammate a task (the buttons on the
 * left, or click a floor) and watch its lights come up and the work finish;
 * drag the score to scrub the whole night back and forth; move the pointer and
 * the sky, the building and the rain move apart.
 *
 * One file, React only. Instrument Sans + JetBrains Mono from Google Fonts.
 *
 *   <Nightshift />
 *   <Nightshift cta="Start your first night" nightSeconds={90} />
 *
 * Props
 *   building      the building cut-out (transparent)        "/design/websites/nightshift/building.webp"
 *   plate         the night sky and forecourt behind it     "/design/websites/nightshift/plate.webp"
 *   leaves        the branch close to the lens (transparent) "/design/websites/nightshift/leaves.webp"
 *   brand         the wordmark                              "Nightshift"
 *   cta           the main button                           "Hire your night shift"
 *   startAt       the hour the clock shows on load (23–31; 27 is 03:00)   26.8
 *   nightSeconds  how long 23:00 → 07:00 takes, in seconds  64
 *   sound         small synthesized ticks (after a gesture; honours the gallery mute)   true
 *   onCta         called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the building stands in the
 * middle with the teammates' names beside their floors and one live line under
 * it. Paused off screen. The score is a slider (arrow keys move ten minutes,
 * Home/End jump to 23:00 and 07:00). Reduced motion: the clock stands still at
 * the start hour, no rain; handing a task and scrubbing still work.
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  building?: string;
  plate?: string;
  leaves?: string;
  brand?: string;
  cta?: string;
  startAt?: number;
  nightSeconds?: number;
  sound?: boolean;
  onCta?: () => void;
};

type Job = { a: number; s: number; e: number; doing: string; did: string; what: string; ask: boolean; mine?: boolean };

const NIGHT = 480; // minutes from 23:00 to 07:00

// The four teammates, top floor to ground floor. Each line: doing | did | the rest ("!" in front = left for the founder's yes).
const TEAM = [
  {
    name: "Mira",
    role: "Inbox",
    ask: "Clear tonight's inbox",
    hand: "Clearing|Cleared|the 12 emails that came in this evening",
    pool: [
      "Replying to|Replied to|Dana at Northwind about invoice 2041",
      "Archiving|Archived|14 newsletters, kept 2 worth reading",
      "Moving|Moved|Thursday's call with Arlo to 15:30",
      "!Drafting|Drafted|a reply to the landlord's lawyer",
      "Answering|Answered|Priya's question about the contract",
      "Declining|Declined|3 cold pitches, politely",
      "Sending|Sent|Kemal the signed NDA",
      "Confirming|Confirmed|the Lisbon flight change",
      "Forwarding|Forwarded|the Figma invoice to Otto",
      "Booking|Booked|a table for Friday's client dinner",
      "Unsubscribing|Unsubscribed|from 6 lists you never open",
      "Summarising|Summarised|the investor thread in 5 lines",
    ],
  },
  {
    name: "Otto",
    role: "Books",
    ask: "Chase the Northwind invoice",
    hand: "Chasing|Chased|Northwind for invoice 2041, PDF attached",
    pool: [
      "Matching|Matched|38 Stripe payouts to invoices",
      "Chasing|Chased|invoice 2032, 14 days late",
      "Filing|Filed|9 receipts from the Lisbon trip",
      "Reconciling|Reconciled|the Wise account to the cent",
      "Sending|Sent|invoice 2044 to Halden & Co, €4,800",
      "Flagging|Flagged|a duplicate charge from Notion",
      "!Preparing|Prepared|the VAT return for October",
      "Sorting|Sorted|61 card payments into categories",
      "Paying|Paid|4 contractors, €6,340 in total",
      "Updating|Updated|the runway: 14.2 months",
      "Logging|Logged|the AWS bill, up 6% on September",
    ],
  },
  {
    name: "Juno",
    role: "Outreach",
    ask: "Follow up with Friday's leads",
    hand: "Following up|Followed up|with 9 leads from Friday's demo day",
    pool: [
      "Writing to|Wrote to|24 seed-stage CTOs, one by one",
      "Following up|Followed up|with 11 people from the webinar",
      "Booking|Booked|a demo with Ferro Labs, Tue 10:00",
      "Researching|Researched|30 new accounts in Berlin",
      "Testing|Tested|a new subject line: opens up to 54%",
      "Replying to|Replied to|Tomas with pricing and a slot",
      "Removing|Removed|7 bounced addresses",
      "Booking|Booked|a demo with Okta Bikes, Wed 14:30",
      "Adding|Added|role and stack to 42 leads",
      "Pausing|Paused|the sequence for 2 people on leave",
      "!Drafting|Drafted|a partnership note to Linea",
    ],
  },
  {
    name: "Sam",
    role: "Support",
    ask: "Answer Lena's refund request",
    hand: "Answering|Answered|Lena's refund request, kindly",
    pool: [
      "Answering|Answered|ticket 8812: a password reset",
      "Refunding|Refunded|a double charge of €29",
      "Walking|Walked|Ines through the CSV import",
      "!Preparing|Prepared|a €240 refund for Lena K.",
      "Closing|Closed|6 “where is my invoice” tickets",
      "Writing|Wrote|a help article on team seats",
      "Answering|Answered|ticket 8820, in Portuguese",
      "Sending|Sent|an export bug to engineering",
      "Extending|Extended|the Brisk trial by 7 days",
      "Answering|Answered|ticket 8827 in 40 seconds",
      "Tagging|Tagged|3 more requests for dark mode",
    ],
  },
];

const parse = (line: string) => {
  const ask = line[0] === "!";
  const [doing, did, what] = (ask ? line.slice(1) : line).split("|");
  return { doing, did, what, ask };
};

// One believable night, the same on the server and in the browser (a seeded generator, never Math.random).
const PLAN: Job[][] = (() => {
  let seed = 20261118;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return TEAM.map((m, a) => {
    const jobs: Job[] = [];
    let t = a === 1 ? 0 : 3 + rnd() * 14;
    let k = Math.floor(rnd() * m.pool.length);
    while (t < NIGHT - 14) {
      const len = 15 + rnd() * 20;
      jobs.push({ a, s: t, e: Math.min(NIGHT - 2, t + len), ...parse(m.pool[k % m.pool.length]) });
      k++;
      t += len + 5 + rnd() * 15;
    }
    return jobs;
  });
})();

// Where each floor's glass sits in the cut-out (fractions of its height), top floor first; and the glass's left/right edges.
const FLOORS = [
  [0.0704, 0.2517],
  [0.3078, 0.4899],
  [0.546, 0.7273],
  [0.7842, 0.9892],
];
const GLASS = [0.0564, 0.9415];

const clock = (t: number) => {
  const m = (23 * 60 + Math.max(0, Math.min(NIGHT, Math.floor(t)))) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const smooth = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

// What one teammate is doing at minute t: the job in hand, the last one finished, and the counts so far.
function look(a: number, t: number, extra: Job[]) {
  let job: Job | null = null;
  let last: Job | null = null;
  let done = 0;
  let asks = 0;
  const see = (j: Job) => {
    if (j.e <= t) {
      done++;
      if (j.ask) asks++;
      if (!last || j.e > last.e) last = j;
    } else if (j.s <= t) job = j;
  };
  PLAN[a].forEach(see);
  extra.forEach((j) => j.a === a && see(j));
  return { job: job as Job | null, last: last as Job | null, done, asks };
}

export default function Nightshift({
  building = "/design/websites/nightshift/building.webp",
  plate = "/design/websites/nightshift/plate.webp",
  leaves = "/design/websites/nightshift/leaves.webp",
  brand = "Nightshift",
  cta = "Hire your night shift",
  startAt = 26.8,
  nightSeconds = 64,
  sound = true,
  onCta,
}: Props) {
  const first = Math.max(0, Math.min(NIGHT, (startAt - 23) * 60));
  const root = useRef<HTMLDivElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(first);
  const [morning, setMorning] = useState(false);
  const t = useRef(first);
  const mine = useRef<Job[]>([]);
  const drag = useRef(false);
  const touched = useRef(0); // when the visitor last scrubbed; the clock waits a moment after
  const phase = useRef<"run" | "hold" | "rewind">("run");
  const aim = useRef({ x: 0, y: 0 });
  const ac = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const speed = useRef(NIGHT / nightSeconds);
  speed.current = NIGHT / Math.max(8, nightSeconds);

  // Four tiny sounds: a teammate finishing (tick), a task handed over (hand), your task done (done), an hour crossed while scrubbing (hour).
  const blip = (kind: "tick" | "hand" | "done" | "hour") => {
    const a = ac.current;
    if (!a || !soundRef.current || document.documentElement.dataset.cdMute === "1") return;
    const at = a.currentTime;
    const note = (f0: number, f1: number, peak: number, len: number, delay = 0, type: OscillatorType = "sine") => {
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, at + delay);
      g.gain.exponentialRampToValueAtTime(peak, at + delay + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, at + delay + len);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, at + delay);
      o.frequency.exponentialRampToValueAtTime(f1, at + delay + len);
      o.connect(g);
      o.start(at + delay);
      o.stop(at + delay + len + 0.01);
    };
    if (kind === "tick") note(1680, 1480, 0.014, 0.04);
    else if (kind === "hour") note(2100, 1900, 0.022, 0.03);
    else if (kind === "hand") note(392, 587, 0.05, 0.06, 0, "triangle");
    else {
      note(880, 880, 0.04, 0.06);
      note(1318, 1318, 0.04, 0.06, 0.07);
    }
  };
  const unlock = () => {
    if (!soundRef.current || typeof window === "undefined") return;
    if (!ac.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (C) ac.current = new C();
    }
    if (ac.current && ac.current.state === "suspended") void ac.current.resume();
  };

  useEffect(() => {
    const el = root.current;
    const cv = air.current;
    if (!el || !cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let W = 0;
    let H = 0;
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = el.clientWidth;
      H = el.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    // Rain near the lens: thin slanted streaks, a few thick soft ones very close.
    const drops = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
    }));
    const lv = [0.2, 0.2, 0.2, 0.2];
    const counts = [-1, -1, -1, -1];
    let mx = 0;
    let my = 0;
    let raf = 0;
    let visible = true;
    let lastT = performance.now();
    let painted = 0;
    let shown = -1;
    let held = 0;
    let wasMorning = false;

    const frame = (time: number) => {
      const dt = Math.min(64, time - lastT);
      lastT = time;
      // The clock.
      if (!still && !drag.current && time - touched.current > 1400) {
        if (phase.current === "run") {
          t.current += (dt / 1000) * speed.current;
          if (t.current >= NIGHT) {
            t.current = NIGHT;
            phase.current = "hold";
            held = time;
          }
        } else if (phase.current === "hold") {
          if (time - held > 5200) phase.current = "rewind";
        } else {
          t.current -= (dt / 1000) * (NIGHT / 1.5);
          if (t.current <= 0) {
            t.current = 0;
            mine.current = [];
            phase.current = "run";
          }
        }
      }
      const T = t.current;
      const isMorning = T >= NIGHT - 0.01;
      if (isMorning !== wasMorning) {
        wasMorning = isMorning;
        setMorning(isMorning);
      }
      // Floors: lit while there is a job in hand, low between jobs.
      let sum = 0;
      for (let a = 0; a < 4; a++) {
        const v = look(a, T, mine.current);
        const want = v.job ? (v.job.mine ? 1 : 0.92) : isMorning ? 0.5 : 0.13;
        lv[a] += (want - lv[a]) * (still ? 1 : want > lv[a] ? 0.09 : 0.05);
        const flick = v.job && !still ? 0.035 * Math.sin(time / 190 + a * 2.1) : 0;
        el.style.setProperty(`--ns-l${a}`, Math.max(0, Math.min(1, lv[a] + flick)).toFixed(3));
        sum += lv[a];
        if (counts[a] >= 0 && v.done > counts[a] && phase.current === "run" && !drag.current) blip(v.last && v.last.mine ? "done" : "tick");
        counts[a] = v.done;
      }
      el.style.setProperty("--ns-lit", (sum / 4).toFixed(3));
      el.style.setProperty("--ns-t", (T / NIGHT).toFixed(4));
      el.style.setProperty("--ns-dawn", smooth(372, NIGHT, T).toFixed(3));
      mx += (aim.current.x - mx) * 0.06;
      my += (aim.current.y - my) * 0.06;
      el.style.setProperty("--ns-mx", mx.toFixed(3));
      el.style.setProperty("--ns-my", my.toFixed(3));
      if (time - painted > 70 && T !== shown) {
        painted = time;
        shown = T;
        setNow(T);
      }
      // Rain.
      if (ctx && !still) {
        ctx.clearRect(0, 0, W, H);
        ctx.lineCap = "round";
        const fade = 1 - 0.75 * smooth(400, NIGHT, T);
        for (const d of drops) {
          const near = d.z > 0.9;
          const len = near ? 46 + d.z * 30 : 9 + d.z * 16;
          const v = near ? 1500 : 620 + d.z * 520;
          d.y += (v * dt) / 1000 / H;
          d.x -= (v * 0.16 * dt) / 1000 / W;
          if (d.y > 1.05) {
            d.y = -0.08;
            d.x = Math.random() * 1.15;
          }
          const x = d.x * W + mx * (near ? 26 : 6 + d.z * 8);
          const y = d.y * H;
          ctx.strokeStyle = `rgba(196,222,236,${((near ? 0.05 : 0.05 + d.z * 0.11) * fade).toFixed(3)})`;
          ctx.lineWidth = near ? 2.2 : 0.8 + d.z * 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - len * 0.16, y + len);
          ctx.stroke();
        }
      }
      if (visible && !still) raf = requestAnimationFrame(frame);
    };

    frame(performance.now());
    if (still) {
      // No loop: repaint only when the visitor scrubs or hands over a task.
      const id = window.setInterval(() => frame(performance.now()), 90);
      return () => {
        window.clearInterval(id);
        ro.disconnect();
      };
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      lastT = performance.now();
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    const onVis = () => {
      cancelAnimationFrame(raf);
      lastT = performance.now();
      if (!document.hidden && visible) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If startAt changes later (a control panel, a parent), the clock jumps there.
  useEffect(() => {
    t.current = first;
    phase.current = "run";
    mine.current = [];
    setNow(first);
  }, [first]);

  // Hand a teammate a task: it starts now, lights the floor, and is done 24 minutes of night later.
  // (Under reduced motion the clock stands still, so the task is simply shown as done.)
  const hand = (a: number) => {
    unlock();
    if (mine.current.some((j) => j.a === a && j.e > t.current)) return;
    const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (t.current > NIGHT - 30) t.current = NIGHT - 30;
    phase.current = "run";
    touched.current = 0;
    const s = still ? t.current - 24 : t.current;
    mine.current = [...mine.current.filter((j) => j.a !== a), { a, s, e: s + 24, ...parse(TEAM[a].hand), mine: true }];
    blip("hand");
    setNow(t.current + 0.001);
  };

  // Scrub the night.
  const scrubTo = (clientX: number) => {
    const r = rail.current?.getBoundingClientRect();
    if (!r) return;
    const next = Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * NIGHT;
    if (Math.floor(next / 60) !== Math.floor(t.current / 60)) blip("hour");
    t.current = next;
    phase.current = next >= NIGHT ? "hold" : "run";
    touched.current = performance.now();
  };
  const onRailDown = (e: RPointerEvent<HTMLDivElement>) => {
    unlock();
    drag.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubTo(e.clientX);
  };
  const onRailMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (drag.current) scrubTo(e.clientX);
  };
  const onRailUp = (e: RPointerEvent<HTMLDivElement>) => {
    drag.current = false;
    touched.current = performance.now();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onRailKey = (e: KeyboardEvent) => {
    const k = e.key;
    const d = k === "ArrowRight" || k === "ArrowUp" ? 10 : k === "ArrowLeft" || k === "ArrowDown" ? -10 : k === "PageUp" ? 60 : k === "PageDown" ? -60 : k === "Home" ? -NIGHT : k === "End" ? NIGHT : 0;
    if (!d) return;
    e.preventDefault();
    unlock();
    const next = Math.max(0, Math.min(NIGHT, t.current + d));
    if (Math.floor(next / 60) !== Math.floor(t.current / 60)) blip("hour");
    t.current = next;
    phase.current = next >= NIGHT ? "hold" : "run";
    touched.current = performance.now();
  };

  const views = TEAM.map((_, a) => look(a, now, mine.current));
  const total = views.reduce((n, v) => n + v.done, 0);
  const asks = views.reduce((n, v) => n + v.asks, 0);
  // The one line the phone shows: the teammate with the newest job in hand.
  let lead = 0;
  views.forEach((v, a) => {
    const best = views[lead].job;
    if (v.job && (!best || v.job.mine || (!best.mine && v.job.s > best.s))) lead = a;
  });

  const line = (a: number) => {
    const v = views[a];
    if (v.job) {
      const p = (now - v.job.s) / (v.job.e - v.job.s);
      const full = `${v.job.doing} ${v.job.what}`;
      const typing = p < 0.34;
      return (
        <>
          {typing ? full.slice(0, Math.max(1, Math.ceil((full.length * p) / 0.34))) : full}
          <i className={typing ? "ns-caret" : "ns-caret ns-wait"} aria-hidden />
        </>
      );
    }
    if (v.last)
      return (
        <>
          <svg viewBox="0 0 12 12" aria-hidden>
            <path d="M2.2 6.4l2.5 2.5 5.1-5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {v.last.did} {v.last.what}
          {v.last.ask ? <b className="ns-yes">needs your yes</b> : <span className="ns-at">{clock(v.last.e)}</span>}
        </>
      );
    return <>On shift from 23:00</>;
  };

  return (
    <div
      ref={root}
      className="ns-root"
      style={{ "--ns-plate": `url("${plate}")` } as CSSProperties}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        aim.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
      }}
      onPointerLeave={() => {
        aim.current = { x: 0, y: 0 };
      }}
      onPointerDown={unlock}
    >
      <style>{css}</style>
      <div className="ns-stage">

      {/* Far: the night sky, the far city, the wet forecourt; dawn comes up over it. */}
      <div className="ns-plate" aria-hidden />
      <div className="ns-mist" aria-hidden />
      <div className="ns-dawn" aria-hidden />

      {/* The company. Each floor has a shade (lights low) and a warm bloom (someone is working). */}
      {[false, true].map((mirror) => (
        <div key={String(mirror)} className={mirror ? "ns-bld ns-refl" : "ns-bld"} aria-hidden>
          <img src={building} alt="" draggable={false} />
          {FLOORS.map(([y0, y1], a) => (
            <i
              key={a}
              className="ns-low"
              style={{ top: `${y0 * 100 - 0.3}%`, height: `${(y1 - y0) * 100 + 0.6}%`, left: `${GLASS[0] * 100 - 0.4}%`, right: `${(1 - GLASS[1]) * 100 - 0.4}%`, opacity: `calc((1 - var(--ns-l${a})) * .94)` }}
            />
          ))}
          {FLOORS.map(([y0, y1], a) => (
            <i
              key={a}
              className="ns-glow"
              style={{ top: `${y0 * 100}%`, height: `${(y1 - y0) * 100}%`, left: `${GLASS[0] * 100}%`, right: `${(1 - GLASS[1]) * 100}%`, opacity: `calc(var(--ns-l${a}) * var(--ns-l${a}))` }}
            />
          ))}
        </div>
      ))}
      <div className="ns-spill" aria-hidden />
      <div className="ns-shade" aria-hidden />

      {/* Near: a wet branch right in front of the lens, rain, two street lights far out of focus, grain. */}
      <canvas ref={air} className="ns-air" aria-hidden />
      <img className="ns-leaves" src={leaves} alt="" aria-hidden draggable={false} />
      <div className="ns-near" aria-hidden />
      <div className="ns-grain" aria-hidden />

      <header className="ns-nav">
        <a className="ns-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 22 22" aria-hidden>
            <rect x="3" y="2.5" width="16" height="17" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <rect x="6.4" y="6" width="9.2" height="3.4" rx=".8" fill="currentColor" />
            <rect x="6.4" y="12" width="9.2" height="3.4" rx=".8" fill="currentColor" opacity=".32" />
          </svg>
          {brand}
        </a>
        <nav className="ns-links" aria-label="Main">
          <a href="#">The team</a>
          <a href="#">What they can touch</a>
          <a href="#">Pricing</a>
          <a href="#">Founders</a>
        </nav>
        <a className="ns-signin" href="#">
          Sign in
        </a>
      </header>

      <div className="ns-copy">
        <div className="ns-words">
        <h1 className="ns-title">
          <span>Wake up to work</span>
          <span>that’s already done.</span>
        </h1>
        <p className="ns-sub">
          Four AI teammates for your inbox, your books, your outreach and your support. They work while you’re away and leave anything risky for your yes in the morning.
        </p>
        </div>
        <div className="ns-actions">
          <button type="button" className="ns-btn" onClick={onCta}>
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="ns-terms">First week free, then €89 a month per teammate</p>
        </div>
        <div className="ns-hand">
          <p>Or hand them something now</p>
          <div>
            {TEAM.map((m, a) => {
              const busy = !!views[a].job?.mine;
              const done = !busy && mine.current.some((j) => j.a === a && j.e <= now);
              return (
                <button key={m.name} type="button" className={busy ? "ns-chip ns-busy" : done ? "ns-chip ns-done" : "ns-chip"} onClick={() => hand(a)} aria-disabled={busy}>
                  <b>{m.name}</b>
                  {m.ask}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* The live work, pinned to the floors. The floors themselves are buttons. */}
      <div className="ns-tags">
        {TEAM.map((m, a) => {
          const v = views[a];
          const [y0, y1] = FLOORS[a];
          return (
            <div key={m.name} className={v.job ? (v.job.mine ? "ns-tag ns-on ns-mine" : "ns-tag ns-on") : "ns-tag"} style={{ top: `${((y0 + y1) / 2) * 100}%` }}>
              <i className="ns-lead" aria-hidden />
              <div className="ns-what">
                <p className="ns-who">
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                  <em key={v.done}>
                    {v.done} <u>done</u>
                  </em>
                </p>
                <p className="ns-task">{line(a)}</p>
              </div>
            </div>
          );
        })}
        {TEAM.map((m, a) => (
          <p key={m.name} className="ns-count" style={{ top: `${((FLOORS[a][0] + FLOORS[a][1]) / 2) * 100}%` }}>
            {views[a].done}
            <span>done</span>
          </p>
        ))}
        {TEAM.map((m, a) => (
          <button
            key={m.name}
            type="button"
            className="ns-floor"
            style={{ top: `${FLOORS[a][0] * 100}%`, height: `${(FLOORS[a][1] - FLOORS[a][0]) * 100}%` }}
            aria-label={`Hand ${m.name} a task: ${m.ask}`}
            onClick={() => hand(a)}
          />
        ))}
      </div>

      <p className={views[lead].job ? "ns-live ns-on" : "ns-live"} aria-live="off">
        <b>{TEAM[lead].name}</b>
        <span>{line(lead)}</span>
      </p>

      {/* The night as a score: one lane per teammate, one mark per job. Drag it. */}
      <div className={morning ? "ns-night ns-morning" : "ns-night"}>
        <p className="ns-clock">
          {clock(now)}
          <span>{morning ? "Good morning" : now < 60 ? "You’ve logged off" : "You’re asleep"}</span>
        </p>
        <div
          ref={rail}
          className="ns-rail"
          role="slider"
          tabIndex={0}
          aria-label="The night, from 23:00 to 07:00"
          aria-valuemin={0}
          aria-valuemax={NIGHT}
          aria-valuenow={Math.round(now)}
          aria-valuetext={`${clock(now)}, ${total} done`}
          onPointerDown={onRailDown}
          onPointerMove={onRailMove}
          onPointerUp={onRailUp}
          onPointerCancel={onRailUp}
          onKeyDown={onRailKey}
        >
          <div className="ns-lanes" aria-hidden>
            {PLAN.map((jobs, a) => (
              <div key={a} className="ns-lane">
                {jobs.concat(mine.current.filter((j) => j.a === a)).map((j, n) => (
                  <i key={n} className={j.e <= now ? "ns-d" : j.s <= now ? "ns-c" : ""} style={{ left: `${(j.s / NIGHT) * 100}%`, width: `${((j.e - j.s) / NIGHT) * 100}%` }} />
                ))}
              </div>
            ))}
          </div>
          <div className="ns-hours" aria-hidden>
            {["23", "00", "01", "02", "03", "04", "05", "06", "07"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          <div className="ns-head" aria-hidden />
        </div>
        <p className="ns-total">
          <b>{total}</b> done
          <span>
            <b>{asks}</b> waiting for your yes
          </span>
        </p>
      </div>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=JetBrains+Mono:wght@300;400;500&display=swap');

.ns-root {
  --ns-t: .47; --ns-dawn: 0; --ns-lit: .5; --ns-mx: 0; --ns-my: 0;
  --ns-l0: .2; --ns-l1: .9; --ns-l2: .2; --ns-l3: .9;
  --ns-ink: #04090d; --ns-fg: #edf3f5; --ns-dim: rgba(208,224,232,.64); --ns-lamp: #ffd88a;
  --ns-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--ns-ink); color: var(--ns-fg);
  font-family: "Instrument Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; touch-action: pan-y;
}
/* The layout numbers live on the stage so the container queries below can change them:
   --ns-g the ground under the building, --ns-hz the horizon, --ns-bx / --ns-bh where the building stands and how tall. */
.ns-stage { position: absolute; inset: 0; --ns-g: 14%; --ns-hz: 23.5%; --ns-bx: 58%; --ns-bh: 67%; }
.ns-stage p, .ns-stage h1 { margin: 0; }

/* Far plane. The photo's horizon (72.5% down) sits on --ns-hz. */
.ns-plate {
  position: absolute; left: 50%; bottom: var(--ns-hz); height: max(72cqi, 120%); aspect-ratio: 3 / 2;
  background: var(--ns-plate) 50% 50% / cover no-repeat;
  transform: translate(calc(-50% + var(--ns-mx) * -9px), calc(27.5% + var(--ns-my) * -4px));
  animation: ns-up 1.8s cubic-bezier(.2,.7,.2,1) both;
}
@keyframes ns-up { from { opacity: 0; } }
.ns-mist {
  position: absolute; left: -20%; right: -20%; bottom: calc(var(--ns-hz) - 5%); height: 22%; pointer-events: none;
  background:
    radial-gradient(38% 60% at 22% 62%, rgba(120,190,205,.16), transparent 70%),
    radial-gradient(34% 55% at 74% 58%, rgba(120,190,205,.13), transparent 70%);
  filter: blur(6px);
  transform: translateX(calc(var(--ns-mx) * -14px));
  animation: ns-drift 46s ease-in-out infinite alternate;
}
@keyframes ns-drift { from { margin-left: -5%; } to { margin-left: 5%; } }
.ns-dawn {
  position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen; opacity: var(--ns-dawn);
  background: linear-gradient(to top,
    rgba(70,60,70,.26) 0, rgba(120,84,80,.4) calc(var(--ns-hz) - 5%),
    rgba(255,176,122,.92) var(--ns-hz), rgba(226,138,128,.6) calc(var(--ns-hz) + 13%),
    rgba(92,128,166,.52) 58%, rgba(44,76,116,.4) 100%);
}

/* The building and its reflection in the wet ground. */
.ns-bld, .ns-tags {
  position: absolute; left: var(--ns-bx); bottom: var(--ns-g); height: var(--ns-bh); aspect-ratio: 957 / 1478;
  transform: translateX(calc(-50% + var(--ns-mx) * 7px));
}
.ns-bld { animation: ns-up 1.6s .15s cubic-bezier(.2,.7,.2,1) both; }
.ns-bld img { display: block; width: 100%; height: 100%; user-select: none; -webkit-user-drag: none; }
.ns-low, .ns-glow { position: absolute; display: block; pointer-events: none; }
.ns-low { background: #07131f; mix-blend-mode: multiply; }
.ns-glow {
  mix-blend-mode: screen; border-radius: 2px;
  background: radial-gradient(70% 90% at 50% 62%, rgba(255,206,130,.34), rgba(255,186,110,.08) 75%, transparent);
  box-shadow: 0 0 5cqi .6cqi rgba(255,190,110,.16), 0 0 1.2cqi 0 rgba(255,214,150,.3);
}
.ns-refl {
  bottom: auto; top: calc(100% - var(--ns-g) - 2px);
  transform: translateX(calc(-50% + var(--ns-mx) * 7px)) scaleY(-1);
  opacity: .8; filter: blur(3px) saturate(1.2) brightness(1.1);
  -webkit-mask: linear-gradient(to top, #000, rgba(0,0,0,.5) 12%, rgba(0,0,0,.16) 24%, transparent 36%);
          mask: linear-gradient(to top, #000, rgba(0,0,0,.5) 12%, rgba(0,0,0,.16) 24%, transparent 36%);
}
.ns-spill {
  position: absolute; left: var(--ns-bx); bottom: calc(var(--ns-g) - 11%); width: 62cqi; height: 22%; pointer-events: none;
  transform: translateX(calc(-50% + var(--ns-mx) * 7px)); mix-blend-mode: screen;
  background: radial-gradient(50% 50% at 50% 50%, rgba(255,196,120,.34), rgba(255,170,90,.08) 60%, transparent 72%);
  opacity: calc(.25 + var(--ns-lit) * .9);
}
.ns-shade {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(90deg, rgba(3,8,12,.62) 0, rgba(3,8,12,.3) 30%, transparent 46%),
    linear-gradient(270deg, rgba(3,8,12,.5) 0, rgba(3,8,12,.28) 22%, transparent 36%),
    linear-gradient(180deg, rgba(3,8,12,.55) 0, transparent 20%),
    linear-gradient(0deg, rgba(3,8,12,.5) 0, transparent 13%),
    radial-gradient(120% 100% at 58% 50%, transparent 55%, rgba(2,6,9,.6) 100%);
}

/* Near plane. */
.ns-air { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.ns-leaves {
  position: absolute; right: -8cqi; top: -6cqi; width: 36cqi; height: auto; pointer-events: none; user-select: none;
  filter: blur(1.4px) brightness(.5) saturate(.8);
  transform: translate(calc(var(--ns-mx) * 34px), calc(var(--ns-my) * 16px)) rotate(calc(var(--ns-mx) * .6deg));
  transform-origin: 100% 0; animation: ns-sway 9s ease-in-out infinite alternate, ns-up 2s .3s both;
}
@keyframes ns-sway { from { rotate: -.7deg; } to { rotate: .9deg; } }
.ns-near {
  position: absolute; inset: -8%; pointer-events: none; mix-blend-mode: screen;
  transform: translate(calc(var(--ns-mx) * 30px), calc(var(--ns-my) * 14px));
  background:
    radial-gradient(11cqi 11cqi at 97% 78%, rgba(255,200,130,.2), rgba(255,200,130,.07) 55%, transparent 62%),
    radial-gradient(7cqi 7cqi at 90% 93%, rgba(120,210,225,.13), rgba(120,210,225,.05) 55%, transparent 62%),
    radial-gradient(14cqi 14cqi at 6% 99%, rgba(120,200,220,.12), rgba(120,200,220,.04) 55%, transparent 62%);
  opacity: calc(1 - var(--ns-dawn) * .6);
}
.ns-grain {
  position: absolute; inset: 0; pointer-events: none; opacity: .32; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
}

.ns-nav { position: absolute; inset: 26px 44px auto; display: flex; align-items: center; gap: 42px; z-index: 3; }
.ns-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-size: 19px; font-weight: 600; letter-spacing: -.02em; }
.ns-brand svg { width: 22px; height: 22px; color: var(--ns-lamp); }
.ns-links { display: flex; gap: 30px; font-size: 14px; }
.ns-links a, .ns-signin { color: var(--ns-dim); text-decoration: none; transition: color .2s; }
.ns-links a:hover, .ns-signin:hover { color: var(--ns-fg); }
.ns-signin { margin-left: auto; font-size: 14px; }
.ns-root a:focus-visible, .ns-root button:focus-visible, .ns-rail:focus-visible { outline: 2px solid var(--ns-lamp); outline-offset: 3px; border-radius: 8px; }

.ns-copy { position: absolute; left: 44px; top: 15.5%; width: min(37cqi, 540px); z-index: 2; }
.ns-title { font-weight: 500; font-stretch: 92%; font-size: clamp(38px, 4.7cqi, 72px); line-height: .98; letter-spacing: -.042em; }
.ns-title span { display: block; white-space: nowrap; animation: ns-in 1.1s cubic-bezier(.2,.8,.2,1) both; }
.ns-title span + span { animation-delay: .09s; color: var(--ns-lamp); }
@keyframes ns-in { from { opacity: 0; transform: translateY(18px); filter: blur(5px); } }
.ns-stage .ns-sub { margin-top: 22px; max-width: 450px; font-size: 16.5px; line-height: 1.5; color: var(--ns-dim); text-wrap: pretty; animation: ns-in 1.1s .2s cubic-bezier(.2,.8,.2,1) both; }
.ns-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 18px; margin-top: 26px; animation: ns-in 1.1s .28s cubic-bezier(.2,.8,.2,1) both; }
.ns-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 22px; border: 0; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 15px; font-weight: 600; letter-spacing: -.01em; color: #1c1405; background: var(--ns-lamp);
  box-shadow: 0 0 0 1px rgba(255,236,190,.5) inset, 0 10px 40px -8px rgba(255,200,110,.55);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.ns-btn svg { width: 16px; height: 16px; transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.ns-btn:hover { background: #ffe3a8; }
.ns-btn:hover svg { transform: translateX(3px); }
.ns-btn:active { transform: scale(.97); }
.ns-terms { font-size: 13px; color: var(--ns-dim); }

.ns-hand { margin-top: 40px; animation: ns-in 1.1s .36s cubic-bezier(.2,.8,.2,1) both; }
.ns-hand > p { font-family: var(--ns-mono); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: rgba(208,224,232,.5); }
.ns-hand > div { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; max-width: 480px; }
.ns-chip {
  display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 13px 0 11px; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 13px; color: var(--ns-fg); background: rgba(10,22,30,.5); border: 1px solid rgba(208,224,232,.2);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: border-color .2s, background .2s, transform .25s cubic-bezier(.3,1.4,.5,1), color .2s;
}
.ns-chip b { font-family: var(--ns-mono); font-weight: 500; font-size: 11px; letter-spacing: .02em; color: var(--ns-lamp); }
.ns-chip:hover { border-color: rgba(255,216,138,.7); background: rgba(40,34,16,.5); }
.ns-chip:active { transform: scale(.96); }
.ns-chip.ns-busy { border-color: var(--ns-lamp); background: rgba(255,216,138,.14); cursor: default; }
.ns-chip.ns-done { color: var(--ns-dim); border-style: dashed; }

/* The annotations on the building. */
.ns-tags { z-index: 2; pointer-events: none; text-shadow: 0 1px 14px rgba(3,8,12,.75), 0 0 2px rgba(3,8,12,.5); }
.ns-tag {
  position: absolute; left: calc(100% + 10px); width: min(25cqi, 350px); transform: translateY(-50%);
  display: flex; align-items: flex-start; gap: 12px;
}
.ns-lead { position: relative; flex: none; width: 30px; height: 1px; margin-top: 8px; background: rgba(208,224,232,.28); transition: background .4s; }
.ns-lead::before {
  content: ""; position: absolute; left: -3px; top: -3px; width: 7px; height: 7px; border-radius: 50%;
  background: rgba(208,224,232,.4); transition: background .4s, box-shadow .4s;
}
.ns-on .ns-lead { background: rgba(255,216,138,.7); }
.ns-on .ns-lead::before { background: var(--ns-lamp); box-shadow: 0 0 0 4px rgba(255,216,138,.2), 0 0 14px 2px rgba(255,216,138,.6); }
.ns-what { min-width: 0; flex: 1; }
.ns-who { display: flex; align-items: baseline; gap: 8px; font-family: var(--ns-mono); font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: rgba(208,224,232,.55); }
.ns-who b { font-weight: 500; color: var(--ns-fg); }
.ns-who em { margin-left: auto; font-style: normal; font-variant-numeric: tabular-nums; color: var(--ns-fg); }
.ns-who em { animation: ns-count .7s cubic-bezier(.3,1.5,.5,1); transform-origin: 100% 50%; }
@keyframes ns-count { from { transform: scale(1.45); color: var(--ns-lamp); } }
.ns-who u { text-decoration: none; color: rgba(208,224,232,.55); }
.ns-stage .ns-task {
  margin-top: 6px; min-height: 2.7em; font-size: 15px; line-height: 1.35; letter-spacing: -.005em; color: rgba(208,224,232,.6); text-wrap: pretty;
  transition: color .4s;
}
.ns-on .ns-task { color: var(--ns-fg); }
.ns-task svg, .ns-live svg { display: inline-block; width: 12px; height: 12px; margin-right: 6px; vertical-align: -1px; color: var(--ns-lamp); }
.ns-at { margin-left: 8px; font-family: var(--ns-mono); font-size: 11px; color: rgba(208,224,232,.42); font-variant-numeric: tabular-nums; }
.ns-yes {
  display: inline-block; margin-left: 8px; padding: 1px 7px 2px; border-radius: 999px; border: 1px solid rgba(255,216,138,.55);
  font-family: var(--ns-mono); font-size: 10px; font-weight: 500; letter-spacing: .03em; color: var(--ns-lamp); white-space: nowrap; vertical-align: 1px;
}
.ns-caret { display: inline-block; width: 7px; height: 1.05em; margin-left: 3px; vertical-align: -.18em; background: var(--ns-lamp); border-radius: 1px; }
.ns-caret.ns-wait { width: 14px; height: 3px; vertical-align: .12em; border-radius: 2px; animation: ns-wait 1s ease-in-out infinite; }
@keyframes ns-wait { 50% { opacity: .25; transform: scaleX(.5); } }
.ns-floor {
  position: absolute; left: 4%; right: 4%; padding: 0; border: 1px solid transparent; border-radius: 3px; background: none; cursor: pointer; pointer-events: auto;
  transition: border-color .2s, box-shadow .2s;
}
.ns-floor:hover { border-color: rgba(255,226,170,.75); box-shadow: 0 0 0 4px rgba(255,216,138,.12); }
.ns-live, .ns-count { display: none; }

/* The night score. */
.ns-night {
  position: absolute; left: 44px; right: 44px; bottom: 26px; z-index: 2;
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 30px;
}
.ns-clock { font-family: var(--ns-mono); font-weight: 300; font-size: 34px; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; display: flex; align-items: baseline; gap: 12px; }
.ns-clock span { font-family: "Instrument Sans", sans-serif; font-weight: 400; font-size: 13px; letter-spacing: 0; color: var(--ns-dim); min-width: 104px; }
.ns-morning .ns-clock span { color: var(--ns-lamp); }
.ns-rail { position: relative; height: 46px; cursor: ew-resize; touch-action: none; outline-offset: 6px; }
.ns-lanes { position: absolute; inset: 4px 0 auto; display: grid; gap: 3px; }
.ns-lane { position: relative; height: 3px; background: rgba(208,224,232,.07); border-radius: 2px; }
.ns-lane i { position: absolute; top: 0; height: 100%; border-radius: 2px; background: rgba(208,224,232,.2); transition: background .3s, box-shadow .3s; }
.ns-lane i.ns-d { background: rgba(255,216,138,.82); }
.ns-lane i.ns-c { background: #fff3d6; box-shadow: 0 0 10px 1px rgba(255,216,138,.8); }
.ns-hours { position: absolute; inset: auto 0 0; display: flex; justify-content: space-between; font-family: var(--ns-mono); font-size: 10px; color: rgba(208,224,232,.42); }
.ns-hours span { width: 0; display: flex; justify-content: center; }
.ns-hours span:first-child { justify-content: flex-start; }
.ns-hours span:last-child { justify-content: flex-end; }
.ns-head {
  position: absolute; top: -3px; left: calc(var(--ns-t) * 100%); width: 1px; height: 34px; background: #fff; pointer-events: none;
  box-shadow: 0 0 12px 1px rgba(255,255,255,.6);
}
.ns-head::before { content: ""; position: absolute; left: -4px; top: -5px; width: 9px; height: 9px; border-radius: 50%; background: #fff; }
.ns-total { font-size: 14px; color: var(--ns-dim); display: flex; gap: 18px; align-items: baseline; white-space: nowrap; }
.ns-total b { font-family: var(--ns-mono); font-weight: 400; font-size: 20px; letter-spacing: -.03em; color: var(--ns-fg); margin-right: 3px; font-variant-numeric: tabular-nums; }
.ns-total span b { color: var(--ns-lamp); }

@container (max-width: 1240px) {
  .ns-links { gap: 22px; }
  .ns-stage { --ns-bx: 56%; --ns-bh: 62%; }
  .ns-copy { width: 36cqi; }
  .ns-tag { width: 23cqi; }
  .ns-task { font-size: 14px; }
  .ns-total span { display: none; }
}
@container (max-width: 1020px) {
  .ns-links { display: none; }
  .ns-stage { --ns-bx: 73%; --ns-bh: 60%; }
  .ns-copy { width: 46cqi; }
  .ns-tag { left: auto; right: calc(100% + 10px); width: auto; flex-direction: row-reverse; }
  .ns-lead::before { left: auto; right: -3px; }
  .ns-task, .ns-who span { display: none; }
  .ns-who { flex-direction: column; align-items: flex-end; gap: 3px; }
  .ns-who em { margin: 0; }
  .ns-shade { background: linear-gradient(90deg, rgba(3,8,12,.7) 0, transparent 60%), linear-gradient(0deg, rgba(3,8,12,.72) 0, transparent 17%); }
}

/* Phone: the building in the middle, names on the left of their floors, counts on the right, one live line under it. */
@container (max-width: 640px) {
  .ns-stage { --ns-g: 25.5%; --ns-hz: 31.5%; --ns-bx: 50%; --ns-bh: 41%; }
  .ns-nav { inset: 18px 20px auto; }
  .ns-copy { position: static; width: auto; }
  .ns-words { position: absolute; left: 20px; right: 20px; top: 68px; z-index: 2; }
  .ns-title { font-size: 9.7cqi; }
  .ns-stage .ns-sub { margin-top: 12px; font-size: 14px; line-height: 1.42; max-width: none; }
  .ns-hand, .ns-terms { display: none; }
  .ns-leaves { width: 86cqi; right: -40cqi; top: -14cqi; filter: blur(1.6px) brightness(.45); }
  .ns-actions { position: absolute; left: 20px; right: 20px; bottom: 20px; margin: 0; z-index: 2; }
  .ns-btn { width: 100%; justify-content: center; height: 52px; }
  .ns-tag { left: auto; right: calc(100% + 7px); width: auto; flex-direction: row-reverse; gap: 7px; }
  .ns-lead { width: 12px; margin-top: 6px; }
  .ns-lead::before { left: auto; right: -3px; }
  .ns-who { flex-direction: column; align-items: flex-end; gap: 3px; font-size: 10.5px; }
  .ns-who span { display: block; font-size: 9px; }
  .ns-who em, .ns-stage .ns-task { display: none; }
  .ns-count {
    display: block; position: absolute; left: calc(100% + 12px); transform: translateY(-50%);
    font-family: var(--ns-mono); font-size: 15px; font-weight: 400; letter-spacing: -.03em; line-height: 1.1; font-variant-numeric: tabular-nums;
  }
  .ns-count span { display: block; font-size: 9px; letter-spacing: .06em; text-transform: uppercase; color: rgba(208,224,232,.55); }
  .ns-live {
    position: absolute; z-index: 2; left: 20px; right: 20px; bottom: 132px; display: flex; gap: 9px; align-items: baseline;
    font-size: 13.5px; line-height: 1.3; color: var(--ns-dim); white-space: nowrap; overflow: hidden;
  }
  .ns-live b { flex: none; font-family: var(--ns-mono); font-weight: 500; font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--ns-lamp); }
  .ns-live span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .ns-live.ns-on span { color: var(--ns-fg); }
  .ns-live .ns-at, .ns-live .ns-yes { display: none; }
  .ns-night { left: 20px; right: 20px; bottom: 84px; grid-template-columns: auto 1fr; gap: 16px; }
  .ns-clock { font-size: 24px; }
  .ns-clock span, .ns-total { display: none; }
  .ns-rail { height: 40px; }
  .ns-shade { background: linear-gradient(180deg, rgba(3,8,12,.72) 0, rgba(3,8,12,.35) 28%, transparent 40%), linear-gradient(0deg, rgba(3,8,12,.9) 0, rgba(3,8,12,.55) 20%, transparent 32%); }
}
@media (prefers-reduced-motion: reduce) {
  .ns-plate, .ns-bld, .ns-leaves, .ns-who em, .ns-title span, .ns-sub, .ns-actions, .ns-hand, .ns-mist, .ns-caret.ns-wait { animation: none; }
}
`;
