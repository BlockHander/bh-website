"use client";
// Construct Design · daybook. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=daybook

/**
 * DAYBOOK · iPhone app screen (Productivity)
 *
 * The day is one strip of paper, folded. White outside, colour inside. Every
 * plan is a white slat with its time and name; what it holds (the checklist,
 * who is on the call, where lunch is) is folded away under it in two faces,
 * so between the slats you see thin pleats of colour: grey for what is done,
 * colour for what is still to come. The plan you are in lies open and flat.
 * It is real folding: two faces hinged in 3D, darker towards the crease.
 *
 * Four things to do, and they feel different:
 *   1. Tap a slat: its pleat falls open with a little overshoot while the
 *      open one folds shut, and the whole strip shifts.
 *   2. Pull the strip up or down: every pleat stretches under your finger,
 *      nearest first. Pull far enough and the whole day unfolds into one
 *      long sheet you can scroll with momentum; push past either end (or
 *      tap the round button) and it folds back, one pleat after the other.
 *   3. Tick the checklist in the open focus block: the tick draws, the line
 *      strikes itself out. Add 15 minutes and the countdown rolls up.
 *   4. Done: the block folds itself away, turns grey, and the next plan
 *      falls open.
 * Left alone, the countdown runs, the pleats breathe, and now and then it
 * opens the next plan to show you, then folds it back.
 *
 * One file, React only, no pictures.
 *
 *   <Daybook />
 *   <Daybook paper="#12a366" />
 *
 * Props
 *   paper   the colour inside the folds                          "#e3175f"
 *   sound   a paper flap on a fold, ticks on the checklist       true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through the slats, Enter unfolds one; the round button
 * unfolds or folds the whole day; the checklist is real buttons.
 * Reduced motion: folds jump open and shut; nothing breathes or demos.
 * (After "Done" the demo puts the day back as it was once you leave it
 * alone for a while: remove `restore()` in a real app.)
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  paper?: string;
  sound?: boolean;
};

type Ev = { at: number; min: number; title: string; done?: boolean; a: [string, string]; b: [string, string]; pill?: string; who?: string[] };
const DAY: Ev[] = [
  { at: 450, min: 45, title: "Run, river loop", done: true, a: ["5.2 km in 25:14", "4:51 a kilometre, 148 bpm on average"], b: ["Felt easy. Left knee fine.", "62 m of climb, out along the Po"] },
  { at: 510, min: 15, title: "Team standup", done: true, a: ["Billing migration slips to Thursday", "Marco is waiting on the bank's sandbox"], b: ["Dana needs the pricing copy by noon", "No blockers on mobile"] },
  { at: 555, min: 65, title: "Pricing page rewrite", a: ["", ""], b: ["", ""] },
  { at: 630, min: 30, title: "Call with Inês Duarte", a: ["Inês Duarte, Marco Bellini", "FaceTime, 30 minutes"], b: ["Q1 launch dates", "Pricing copy sign-off"], pill: "Join in 49 min", who: ["ID", "MB"] },
  { at: 750, min: 60, title: "Lunch at Mercato Centrale", a: ["Piazza della Repubblica 25", "12 minutes on foot. Leave by 12:15."], b: ["With Dana Okafor", "Table for two, inside"], pill: "Directions", who: ["DO"] },
  { at: 840, min: 120, title: "Q1 roadmap, deep work", a: ["Three themes, one page each", "Do Not Disturb turns on at 14:00"], b: ["October's numbers", "Draft to Inês by 16:30"], pill: "Open draft" },
  { at: 1170, min: 120, title: "Dinner at Ada's", a: ["Via Mazzini 31, second floor", "Bring the Barolo"], b: ["Ada cooks for six", "Home by 22:00"], pill: "Directions", who: ["AR"] },
];
const NOW = 2;
const TASKS = ["Hero headline and the line under it", "Plans table, three tiers", "FAQ: refunds and extra seats"];
const CLOCK = 9 * 60 + 41;

const W = 393;
const FH = 84; // one face of a fold
const SLAT = 40;
const SLAT_DONE = 36;
const FOOT = 30;
const VIEW_TOP = 112;
const VIEW_H = 852 - VIEW_TOP;
const SHUT_DONE = 87;
// How far a fold rests shut: what is done lies flat, and the folds after the open plan fan out, nearest widest.
const rest = (i: number, open: number | null, done: boolean) => {
  if (done) return SHUT_DONE;
  if (open === null) return 80;
  const d = i - open;
  return d === 1 ? 70 : d === 2 ? 77 : d === 3 ? 82 : 84.5;
};
const ink = (deg: number) => clamp((Math.cos(deg * RAD) - 0.11) / 0.11, 0, 1);
const RAD = Math.PI / 180;
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const long = (m: number) => (m < 90 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`);
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

type Sim = {
  a: number[]; v: number[]; wide: boolean[]; flipAt: number[];
  scroll: number; sv: number; go: number | null;
  press: { y: number; t: number; g: number; mode: "" | "pull" | "scroll"; vy: number } | null;
  pull: { g: number; u: number } | null;
  t: number; touched: number; shown: number;
};

export default function Daybook({ paper = "#e3175f", sound = true }: Props) {
  const [open, setOpen] = useState<number | null>(NOW);
  const [all, setAll] = useState(false);
  const [done, setDone] = useState(() => DAY.map((e) => !!e.done));
  const [ticks, setTicks] = useState([true, false, false]);
  const [extra, setExtra] = useState(0);
  const [secs, setSecs] = useState((DAY[NOW].at + DAY[NOW].min - CLOCK) * 60 - 3);
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const st = useRef({ open: NOW as number | null, all: false, done: DAY.map((e) => !!e.done) });
  const swallow = useRef(false);
  const play = useSound(sound);
  const initial = (i: number) => (i === NOW ? 0 : rest(i, NOW, !!DAY[i].done));
  const sim = useRef<Sim>({ a: DAY.map((_, i) => initial(i)), v: DAY.map(() => 0), wide: DAY.map(() => false), flipAt: DAY.map(() => 0), scroll: 0, sv: 0, go: null, press: null, pull: null, t: 0, touched: -1e9, shown: -1 });

  const show = useCallback((i: number | null) => {
    st.current.open = i;
    setOpen(i);
  }, []);
  const spread = useCallback(
    (on: boolean, from = 0) => {
      const s = sim.current;
      const now = performance.now();
      st.current.all = on;
      setAll(on);
      DAY.forEach((_, i) => (s.flipAt[i] = now + Math.abs(i - from) * 46));
      if (on) {
        let y = 0;
        for (let i = 0; i < NOW; i++) y += (st.current.done[i] ? SLAT_DONE : SLAT) + FH * 2;
        s.go = Math.max(0, y - 44);
      } else s.go = 0;
      if (on) [0, 1, 2, 3, 4].forEach((k) => play({ f: 1500 + k * 260, d: 0.025, g: 0.028, noise: true, at: k * 0.05 }));
      else [0, 1, 2, 3, 4].forEach((k) => play({ f: 2600 - k * 260, d: 0.025, g: 0.028, noise: true, at: k * 0.045 }));
    },
    [play],
  );

  // the focus block's clock
  useEffect(() => {
    const id = window.setInterval(() => setSecs((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, []);

  // One loop: every fold is a spring (it can be caught mid-way), the strip scrolls with momentum.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = sim.current;
    let raf = 0;
    let last = 0;
    let seen = true;
    let demo = 0;
    let demoStage = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0.016);
      last = now;
      s.t += dt;
      const S = st.current;
      // left alone: open the next plan for a moment, then come back (and put a finished demo back)
      if (!still && !S.all && !s.press && now - s.touched > 5200) {
        demo += dt;
        const next = [3, 4, 5][demoStage % 3];
        if (demo > 3.2 && demo < 3.3 && S.open !== next) show(next);
        if (demo > 7) {
          restore();
          demo = 0;
          demoStage++;
        }
      } else demo = 0;

      let h = 0;
      for (let i = 0; i < DAY.length; i++) {
        if (now >= s.flipAt[i]) s.wide[i] = S.all;
        let to = s.wide[i] || S.open === i ? 0 : rest(i, S.open, S.done[i]);
        if (to > 0 && s.pull) {
          const k = clamp(s.pull.u * 1.8 - Math.abs(i - s.pull.g) * 0.16, 0, 1);
          to *= 1 - k * k * (3 - 2 * k) * 0.94;
        } else if (to > 0 && !still) to += (to < 86 ? 1.7 : 0.8) * Math.sin(s.t * 1.15 + i * 0.9);
        if (still) {
          s.a[i] = to;
          s.v[i] = 0;
        } else {
          s.v[i] += ((to - s.a[i]) * 215 - s.v[i] * 19.5) * dt;
          s.a[i] = clamp(s.a[i] + s.v[i] * dt, -7, 89.3);
        }
        const b = bodies.current[i];
        const hh = FH * 2 * Math.cos(s.a[i] * RAD);
        if (b) {
          b.style.setProperty("--a", `${s.a[i].toFixed(2)}deg`);
          b.style.setProperty("--s", Math.sin(clamp(s.a[i], 0, 90) * RAD).toFixed(3));
          b.style.setProperty("--o", ink(s.a[i]).toFixed(3));
          b.style.height = `${hh.toFixed(2)}px`;
        }
        h += (S.done[i] ? SLAT_DONE : SLAT) + hh;
      }
      h += FOOT;
      // the strip: momentum when it is one long sheet, home when it is folded
      const max = Math.max(0, h - VIEW_H + 118);
      if (s.press?.mode !== "scroll") {
        if (s.go !== null) {
          const to = clamp(s.go, 0, max);
          if (still) s.scroll = to;
          else {
            s.sv += ((to - s.scroll) * 70 - s.sv * 15) * dt;
            s.scroll += s.sv * dt;
          }
          if (Math.abs(to - s.scroll) < 0.4 && Math.abs(s.sv) < 4) s.go = null;
        } else {
          s.scroll += s.sv * dt;
          s.sv *= Math.exp(-2.3 * dt);
          const lim = S.all ? max : 0;
          if (s.scroll < 0 || s.scroll > lim) {
            const edge = s.scroll < 0 ? 0 : lim;
            s.sv += (edge - s.scroll) * 150 * dt;
            s.sv *= Math.exp(-13 * dt);
            if (Math.abs(edge - s.scroll) < 0.3 && Math.abs(s.sv) < 3) {
              s.scroll = edge;
              s.sv = 0;
            }
          }
        }
      }
      if (strip.current && Math.abs(s.scroll - s.shown) > 0.05) {
        s.shown = s.scroll;
        strip.current.style.transform = `translateY(${(-s.scroll).toFixed(2)}px)`;
      }
      if (seen) raf = requestAnimationFrame(frame);
    };
    // demo only: put the day back as it was
    const restore = () => {
      st.current.done = DAY.map((e) => !!e.done);
      setDone(st.current.done);
      setTicks([true, false, false]);
      setExtra(0);
      setSecs((DAY[NOW].at + DAY[NOW].min - CLOCK) * 60 - 3);
      show(NOW);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      seen = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [show]);

  const k = () => {
    const r = root.current?.getBoundingClientRect();
    return r && r.width ? r.width / W : 1;
  };
  const wake = () => {
    sim.current.touched = performance.now();
    play({ f: 1, d: 0.001, g: 0.0001 });
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    swallow.current = false;
    const slat = (e.target as HTMLElement).closest<HTMLElement>("[data-ev]");
    s.press = { y: e.clientY, t: performance.now(), g: slat ? Number(slat.dataset.ev) : st.current.open ?? NOW, mode: "", vy: 0 };
    if (st.current.all) {
      s.sv = 0;
      s.go = null;
    }
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    const p = s.press;
    if (!p) return;
    s.touched = performance.now();
    const dy = (e.clientY - p.y) / k();
    if (!p.mode) {
      if (Math.abs(dy) < 8) return;
      p.mode = st.current.all ? "scroll" : "pull";
      p.y = e.clientY;
      p.t = performance.now();
      swallow.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (p.mode === "pull") {
      const u = Math.abs(dy) / 230;
      s.pull = { g: p.g, u: u < 0.8 ? u : 0.8 + (u - 0.8) * 0.3 };
    } else {
      const now = performance.now();
      const over = s.scroll < 0 || s.scroll > Math.max(0, strip.current ? strip.current.offsetHeight - VIEW_H + 118 : 0) ? 0.4 : 1;
      s.scroll -= dy * over;
      p.vy = p.vy * 0.6 + (-dy / Math.max(0.004, (now - p.t) / 1000)) * 0.4;
      p.y = e.clientY;
      p.t = now;
    }
  };
  const up = () => {
    const s = sim.current;
    const p = s.press;
    if (!p) return;
    s.press = null;
    s.touched = performance.now();
    if (p.mode === "pull") {
      const far = (s.pull?.u ?? 0) > 0.36;
      s.pull = null;
      if (far) spread(true, p.g);
      else play({ f: 2200, d: 0.02, g: 0.02, noise: true });
    } else if (p.mode === "scroll") {
      const max = Math.max(0, strip.current ? strip.current.offsetHeight - VIEW_H + 118 : 0);
      if (s.scroll < -56 || s.scroll > max + 56) spread(false, s.scroll < 0 ? 0 : DAY.length - 1);
      else s.sv = performance.now() - p.t > 90 ? 0 : clamp(p.vy, -3200, 3200);
    }
  };
  const leave = () => {
    const s = sim.current;
    if (s.press && !s.press.mode) s.press = null;
  };
  const clickCapture = (e: RMouseEvent<HTMLDivElement>) => {
    if (!swallow.current) return;
    swallow.current = false;
    e.stopPropagation();
    e.preventDefault();
  };

  const tapSlat = (i: number) => {
    if (all) return;
    const same = open === i;
    show(same ? null : i);
    play(same ? [{ f: 2500, d: 0.03, g: 0.035, noise: true }, { f: 240, to: 170, d: 0.04, g: 0.03, at: 0.02 }] : [{ f: 1500, d: 0.045, g: 0.04, noise: true }, { f: 3200, d: 0.02, g: 0.02, noise: true, at: 0.05 }, { f: 190, to: 260, d: 0.05, g: 0.03, at: 0.01 }]);
  };
  const tick = (n: number) => {
    setTicks((t) => t.map((v, i) => (i === n ? !v : v)));
    play(ticks[n] ? { f: 700, to: 500, d: 0.03, g: 0.035 } : [{ f: 1250, d: 0.02, g: 0.04 }, { f: 1880, d: 0.035, g: 0.035, at: 0.035 }]);
  };
  const more = () => {
    if (extra >= 30) return;
    setExtra((x) => x + 15);
    setSecs((v) => v + 900);
    play([{ f: 660, d: 0.04, g: 0.04 }, { f: 990, d: 0.04, g: 0.035, at: 0.05 }]);
  };
  const finish = () => {
    setTicks([true, true, true]);
    play([{ f: 784, d: 0.06, g: 0.045, type: "triangle" }, { f: 1175, d: 0.06, g: 0.04, type: "triangle", at: 0.09 }, { f: 1568, d: 0.06, g: 0.035, type: "triangle", at: 0.18 }]);
    window.setTimeout(() => {
      st.current.done = st.current.done.map((d, i) => d || i === NOW);
      setDone(st.current.done);
      show(NOW + 1);
      play([{ f: 2400, d: 0.03, g: 0.035, noise: true }, { f: 1500, d: 0.045, g: 0.04, noise: true, at: 0.12 }], false);
    }, 520);
  };

  const end = DAY[NOW].at + DAY[NOW].min + extra;
  const gone = clamp(1 - secs / ((DAY[NOW].min + extra) * 60), 0, 1);
  const planned = DAY.reduce((a, e) => a + e.min, 0) + extra;
  const nDone = done.filter(Boolean).length;

  return (
    <div ref={root} className="db-root" style={{ "--db-paper": paper } as CSSProperties} data-all={all} onPointerDownCapture={wake}>
      <style>{css}</style>
      <StatusBar />

      <header className="db-top">
        <h1 className="db-day">Tuesday <span>17 Nov</span></h1>
        <div className="db-glass db-tools">
          <button type="button" aria-label="Search" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
            <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="6.2" /><path d="m16 16 4 4" /></svg>
          </button>
          <button type="button" aria-label="New plan" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
      </header>

      <div className="db-view" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave} onClickCapture={clickCapture}>
        <div ref={strip} className="db-strip">
          {DAY.map((ev, i) => {
            const isOpen = all || open === i;
            const now = i === NOW && !done[i];
            return (
              <section key={ev.at} className="db-ev" data-done={done[i]} data-open={isOpen} data-now={now}>
                <button type="button" className="db-slat" data-ev={i} aria-expanded={isOpen} onClick={() => tapSlat(i)}>
                  <span className="db-time">{hm(ev.at)}</span>
                  <span className="db-name">
                    {done[i] ? (
                      <svg viewBox="0 0 16 16" aria-hidden><path d="m3.5 8.4 3 3 6-6.6" /></svg>
                    ) : null}
                    <span>{ev.title}</span>
                  </span>
                  <span className="db-meta">{now ? <><i />now</> : long(ev.min + (i === NOW ? extra : 0))}</span>
                </button>
                <div
                  ref={(n) => void (bodies.current[i] = n)}
                  className="db-body"
                  style={{ "--a": `${initial(i)}deg`, "--s": Math.sin(initial(i) * RAD).toFixed(3), "--o": ink(initial(i)).toFixed(3), height: `${(FH * 2 * Math.cos(initial(i) * RAD)).toFixed(2)}px` } as CSSProperties}
                  aria-hidden={!isOpen}
                >
                  {i === NOW ? (
                    <>
                      <div className="db-face db-f0">
                        <div className="db-count">
                          <p><Roll text={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`} /><small>left</small></p>
                          <span>
                            <button type="button" className="db-pill db-ghost" tabIndex={isOpen ? 0 : -1} onClick={more} disabled={extra >= 30}>+15</button>
                            <button type="button" className="db-pill" tabIndex={isOpen ? 0 : -1} onClick={finish}>Done</button>
                          </span>
                        </div>
                        <Task label={TASKS[0]} on={ticks[0]} tab={isOpen} onTick={() => tick(0)} />
                        <i className="db-shade" />
                      </div>
                      <div className="db-face db-f1">
                        <Task label={TASKS[1]} on={ticks[1]} tab={isOpen} onTick={() => tick(1)} />
                        <Task label={TASKS[2]} on={ticks[2]} tab={isOpen} onTick={() => tick(2)} />
                        <div className="db-rail">
                          <span>{hm(ev.at)}</span>
                          <b><i style={{ transform: `scaleX(${gone.toFixed(4)})` }} /><em style={{ left: `${(gone * 100).toFixed(2)}%` }} /></b>
                          <span>{hm(end)}</span>
                        </div>
                        <i className="db-shade" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="db-face db-f0">
                        <div className="db-lines">
                          <p className="db-l1">
                            {ev.who?.map((w) => <b key={w} className="db-who">{w}</b>)}
                            {ev.a[0]}
                          </p>
                          <p className="db-l2">{ev.a[1]}</p>
                        </div>
                        <i className="db-shade" />
                      </div>
                      <div className="db-face db-f1">
                        <div className="db-lines" data-pill={!!ev.pill}>
                          <p className="db-l1">{ev.b[0]}</p>
                          <p className="db-l2">{ev.b[1]}</p>
                        </div>
                        {ev.pill ? (
                          <button type="button" className="db-pill db-corner" tabIndex={isOpen ? 0 : -1} onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>{ev.pill}</button>
                        ) : null}
                        <i className="db-shade" />
                      </div>
                    </>
                  )}
                </div>
              </section>
            );
          })}
          <div className="db-foot">
            <span>{Math.floor(planned / 60)} h {String(planned % 60).padStart(2, "0")} planned · {nDone} done</span>
            <span>{all ? "push past the end to fold" : "pull to unfold the day"}</span>
          </div>
        </div>
      </div>

      <nav className="db-bar" aria-label="Daybook">
        <div className="db-glass db-tabs">
          {(["Day", "Week", "Inbox"] as const).map((t, i) => (
            <button key={t} type="button" className="db-tab" aria-current={i === 0 ? "page" : undefined} onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
              <svg viewBox="0 0 24 24" aria-hidden>
                {i === 0 ? <path d="M5 6.5h14M5 10l14 2.5L5 15l14 2.5" /> : i === 1 ? <path d="M4.5 6v12M9.5 6v12M14.5 6v12M19.5 6v12" /> : <path d="M4.5 13.5 6.8 6h10.4l2.3 7.5v3A1.5 1.5 0 0 1 18 18H6a1.5 1.5 0 0 1-1.5-1.5ZM4.5 13.5h4.2a3.3 3.3 0 0 0 6.6 0h4.2" />}
              </svg>
              <span>{t}</span>
              {i === 2 ? <b>4</b> : null}
            </button>
          ))}
        </div>
        <button type="button" className="db-glass db-fold" aria-pressed={all} aria-label={all ? "Fold the day" : "Unfold the whole day"} onClick={() => spread(!all, open ?? NOW)}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5 6h14" />
            <path d="M5 6l14 4-14 4 14 4" className="db-zig" />
            <path d="M5 18h14" />
          </svg>
        </button>
      </nav>

      <div className="db-home" aria-hidden />
    </div>
  );
}

function Task({ label, on, tab, onTick }: { label: string; on: boolean; tab: boolean; onTick: () => void }) {
  return (
    <button type="button" className="db-task" role="checkbox" aria-checked={on} tabIndex={tab ? 0 : -1} onClick={onTick}>
      <svg viewBox="0 0 22 22" aria-hidden>
        <circle cx="11" cy="11" r="9.2" />
        <path d="m6.6 11.4 3 3 5.8-6.4" pathLength={1} />
      </svg>
      <span>{label}</span>
    </button>
  );
}

// Digits that roll to the next value instead of swapping. Keyed from the right.
function Roll({ text }: { text: string }) {
  const chars = text.split("");
  return (
    <span className="db-roll">
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={chars.length - i} className="db-col">
            <span className="db-reel" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={chars.length - i} className="db-sep">{ch}</span>
        ),
      )}
    </span>
  );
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
    [enabled],
  );
}

function StatusBar() {
  return (
    <div className="db-status" aria-hidden>
      <span className="db-clock">9:41</span>
      <span className="db-sys">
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
          <rect x="2" y="2" width="18" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.db-root {
  --db-ink: #15171a;
  --db-ink2: #666c75;
  --db-ink3: #9da3ac;
  --db-ground: #e8eaed;
  --db-spring: cubic-bezier(.3,1.35,.5,1);
  --db-grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .045 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(120% 60% at 50% 0%, #f3f4f6 0%, var(--db-ground) 70%); color: var(--db-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.db-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: left; -webkit-tap-highlight-color: transparent; }
.db-root button:focus-visible { outline: 2px solid var(--db-ink); outline-offset: -3px; }
.db-root p, .db-root h1 { margin: 0; }

.db-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.db-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.db-sys { display: flex; gap: 6px; align-items: center; }
.db-sys svg { fill: currentColor; display: block; }

.db-glass {
  background: linear-gradient(180deg, rgba(255,255,255,.8), rgba(255,255,255,.48));
  -webkit-backdrop-filter: blur(20px) saturate(1.8); backdrop-filter: blur(20px) saturate(1.8);
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.9), inset 0 1.5px 0 #fff, inset 0 -1px 0 rgba(20,30,50,.05), 0 1px 1px rgba(20,30,50,.06), 0 14px 30px -14px rgba(20,30,50,.32);
}
.db-top { position: absolute; top: 58px; left: 22px; right: 16px; height: 44px; display: flex; align-items: center; justify-content: space-between; z-index: 5; }
.db-day { font-size: 26px; font-weight: 700; letter-spacing: -.025em; }
.db-day span { color: var(--db-ink3); font-weight: 600; }
.db-tools { height: 44px; border-radius: 22px; display: flex; padding: 0 4px; }
.db-tools button { width: 42px; height: 44px; display: grid; place-items: center; transition: transform .3s var(--db-spring); }
.db-tools button:active { transform: scale(.88); }
.db-tools svg { width: 21px; height: 21px; fill: none; stroke: var(--db-ink); stroke-width: 1.9; stroke-linecap: round; }

.db-view { position: absolute; top: 112px; left: 0; right: 0; bottom: 0; overflow: hidden; touch-action: none; z-index: 1;
  -webkit-mask-image: linear-gradient(#0000 0, #000 10px); mask-image: linear-gradient(#0000 0, #000 10px); }
.db-strip { position: absolute; top: 10px; left: 20px; right: 20px; will-change: transform; filter: drop-shadow(0 18px 20px rgba(24,30,46,.17)) drop-shadow(0 2px 2.5px rgba(24,30,46,.12)); }

.db-slat { position: relative; z-index: 1; display: flex !important; align-items: center; gap: 0; width: 100%; height: 40px; padding: 0 16px 0 14px !important;
  background: var(--db-grain), linear-gradient(180deg, #fff 0%, #fff 55%, #f3f4f6 100%) !important; box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgba(20,26,40,.07); transition: height .35s var(--db-spring); }
.db-ev:first-child .db-slat { border-radius: 14px 14px 0 0; }
.db-ev[data-done="true"] .db-slat { height: 36px; }
.db-time { width: 50px; font-size: 13px; font-weight: 500; color: var(--db-ink2); font-variant-numeric: tabular-nums; letter-spacing: .01em; flex: none; }
.db-name { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 600; letter-spacing: -.015em; }
.db-name > span { position: relative; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.db-name svg { width: 14px; height: 14px; fill: none; stroke: var(--db-ink3); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex: none; animation: db-pop .5s var(--db-spring) both; }
@keyframes db-pop { from { transform: scale(0) rotate(-40deg); } }
.db-ev[data-done="true"] .db-name { color: var(--db-ink3); font-weight: 500; font-size: 15px; text-decoration: line-through; text-decoration-color: rgba(157,163,172,.7); }
.db-meta { font-size: 13px; color: var(--db-ink3); font-weight: 500; font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; gap: 6px; flex: none; margin-left: 8px; }
.db-meta i { width: 7px; height: 7px; border-radius: 50%; background: var(--db-paper); box-shadow: 0 0 0 0 var(--db-paper); animation: db-now 1.8s ease-out infinite; }
.db-ev[data-now="true"] .db-meta { color: var(--db-paper); font-weight: 650; }
@keyframes db-now { from { box-shadow: 0 0 0 0 color-mix(in oklab, var(--db-paper) 60%, transparent); } to { box-shadow: 0 0 0 8px color-mix(in oklab, var(--db-paper) 0%, transparent); } }

/* the fold: two faces hinged in 3D. --a is the fold angle, --s its sine (for the shade). */
.db-body { position: relative; perspective: 1100px; }
.db-face { position: absolute; left: 0; right: 0; height: 84px; overflow: hidden; background: var(--db-grain), var(--db-paper); color: #fff; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.db-f0 { top: 0; transform-origin: 50% 0; transform: rotateX(calc(var(--a) * -1)); box-shadow: inset 0 1px 0 rgba(255,255,255,.22); }
.db-f1 { bottom: 0; transform-origin: 50% 100%; transform: rotateX(var(--a)); box-shadow: inset 0 1px 0 rgba(0,0,0,.1), inset 0 -1px 0 rgba(0,0,0,.12); }
.db-face > :not(.db-shade) { opacity: var(--o); }
.db-shade { position: absolute; inset: 0; pointer-events: none; opacity: var(--s); }
.db-f0 .db-shade { background: linear-gradient(180deg, rgba(255,255,255,.12) 0%, rgba(0,0,0,.2) 100%); }
.db-f1 .db-shade { background: linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,.2) 100%); }
.db-f0 { background-image: var(--db-grain), linear-gradient(180deg, color-mix(in oklab, var(--db-paper) 93%, #fff), var(--db-paper)); }
.db-f1 { background-image: var(--db-grain), linear-gradient(180deg, var(--db-paper), color-mix(in oklab, var(--db-paper) 93%, #000)); }
.db-ev[data-done="true"] .db-face { background: var(--db-grain), #cfd3d9; color: var(--db-ink); }
.db-ev[data-done="true"] .db-l2 { color: var(--db-ink2); }

.db-lines { padding: 14px 16px 0 64px; }
.db-lines[data-pill="true"] { padding-right: 128px; }
.db-l1 { font-size: 16px; font-weight: 600; letter-spacing: -.015em; line-height: 1.25; display: flex; align-items: center; gap: 6px; white-space: nowrap; overflow: hidden; }
.db-l2 { margin-top: 3px !important; font-size: 13.5px; line-height: 1.3; color: rgba(255,255,255,.84); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.db-who { width: 24px; height: 24px; border-radius: 50%; background: #fff; color: var(--db-paper); font-size: 10px; font-weight: 700; display: inline-grid; place-items: center; letter-spacing: .02em; flex: none; margin-right: -2px; box-shadow: 0 0 0 2px var(--db-paper); }
.db-who:last-of-type { margin-right: 2px; }
.db-pill { height: 32px; padding: 0 14px !important; border-radius: 16px; background: #fff !important; color: var(--db-paper) !important; font-size: 14px !important; font-weight: 650 !important; display: inline-flex !important; align-items: center; white-space: nowrap; transition: transform .3s var(--db-spring), opacity .2s; }
.db-pill:active { transform: scale(.92); }
.db-pill:disabled { opacity: .45; cursor: default; }
.db-ghost { background: rgba(255,255,255,.18) !important; color: #fff !important; box-shadow: inset 0 0 0 1px rgba(255,255,255,.4); font-variant-numeric: tabular-nums; }
.db-corner { position: absolute; right: 14px; top: 26px; }
.db-root .db-face button:focus-visible { outline-color: #fff; outline-offset: 2px; }

.db-count { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px 0 16px; height: 48px; }
.db-count p { font-size: 38px; font-weight: 600; letter-spacing: -.03em; line-height: 1; display: flex; align-items: baseline; font-variant-numeric: tabular-nums; }
.db-count small { font-size: 14px; font-weight: 500; letter-spacing: 0; margin-left: 6px; opacity: .84; }
.db-count > span { display: flex; gap: 6px; }
.db-roll { display: inline-flex; line-height: 1; }
.db-col { display: inline-block; height: 1em; overflow: hidden; }
.db-reel { display: flex; flex-direction: column; transition: transform .5s cubic-bezier(.2,1.15,.35,1); will-change: transform; }
.db-reel > span { height: 1em; line-height: 1; display: block; text-align: center; }
.db-sep { display: inline-block; line-height: 1; transform: translateY(-.05em); }

.db-task { display: flex !important; align-items: center; gap: 10px; width: 100%; height: 32px; padding: 0 16px !important; font-size: 15px !important; font-weight: 500 !important; letter-spacing: -.01em; }
.db-f1 .db-task:first-child { margin-top: 3px !important; }
.db-task svg { width: 22px; height: 22px; flex: none; transition: transform .35s var(--db-spring); }
.db-task:active svg { transform: scale(.82); }
.db-task circle { fill: rgba(255,255,255,0); stroke: rgba(255,255,255,.75); stroke-width: 1.6; transition: fill .2s, stroke .2s; }
.db-task path { fill: none; stroke: var(--db-paper); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .28s ease .05s; }
.db-task span { position: relative; white-space: nowrap; transition: opacity .3s; }
.db-task span::after { content: ""; position: absolute; left: -2px; right: -2px; top: 52%; height: 1.5px; border-radius: 1px; background: #fff; transform: scaleX(0); transform-origin: 0 50%; transition: transform .35s cubic-bezier(.3,.9,.3,1) .08s; }
.db-task[aria-checked="true"] circle { fill: #fff; stroke: #fff; }
.db-task[aria-checked="true"] path { stroke-dashoffset: 0; }
.db-task[aria-checked="true"] span { opacity: .66; }
.db-task[aria-checked="true"] span::after { transform: scaleX(1); }
.db-rail { position: absolute; left: 16px; right: 16px; bottom: 9px; display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; opacity: .95; }
.db-rail b { position: relative; flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,.3); }
.db-rail b i { position: absolute; inset: 0; border-radius: 2px; background: #fff; transform-origin: 0 50%; transition: transform .9s linear; }
.db-rail b em { position: absolute; top: 50%; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 3px rgba(255,255,255,.3); transition: left .9s linear; }

.db-foot { position: relative; height: 30px; background: var(--db-grain), linear-gradient(180deg, #fff, #f3f4f6); border-radius: 0 0 14px 14px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px 0 14px; font-size: 12px; font-weight: 500; color: var(--db-ink2); font-variant-numeric: tabular-nums; box-shadow: inset 0 1px 0 #fff; }
.db-foot span:last-child { color: var(--db-ink3); }

.db-bar { position: absolute; left: 14px; right: 14px; bottom: 28px; height: 60px; display: flex; gap: 8px; z-index: 5; }
.db-tabs { flex: 1; border-radius: 30px; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; }
.db-tab { position: relative; border-radius: 26px; display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: var(--db-ink2) !important; transition: transform .3s var(--db-spring); }
.db-tab:active, .db-fold:active { transform: scale(.93); }
.db-tab svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.db-tab span { font-size: 10.5px; font-weight: 600; }
.db-tab[aria-current="page"] { background: rgba(20,30,50,.07); color: var(--db-ink) !important; }
.db-tab b { position: absolute; top: 5px; left: calc(50% + 7px); min-width: 16px; height: 16px; border-radius: 8px; background: var(--db-paper); color: #fff; font-size: 10.5px; font-weight: 700; display: grid; place-items: center; padding: 0 4px; box-sizing: border-box; }
.db-fold { width: 60px; height: 60px; border-radius: 50%; display: grid !important; place-items: center; transition: transform .3s var(--db-spring); }
.db-fold svg { width: 25px; height: 25px; fill: none; stroke: var(--db-ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform .5s var(--db-spring); }
.db-zig { stroke: var(--db-paper) !important; }
.db-root[data-all="true"] .db-fold svg { transform: scaleY(.55); }

.db-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #15171a; z-index: 9; pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .db-meta i, .db-name svg { animation: none; }
  .db-reel, .db-task path, .db-task span::after, .db-slat { transition: none; }
}
`;
