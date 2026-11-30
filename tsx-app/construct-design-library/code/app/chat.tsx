"use client";
// Construct Design · chat. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=chat

/**
 * CHAT · iPhone app screen (Social)
 *
 * A group chat arranged around the plan it is making, instead of a list of
 * bubbles. The plan is dinner on Saturday, so the middle of the screen is the
 * table, seen from above in the sun on a floor of blue tiles. Each friend is a
 * seat: whoever is in sits at the table and lights their part of its rim,
 * whoever can't make it drifts off. There are no bubbles: what is being said
 * now is set large under the table, its speaker's puck flying down from their
 * seat to lead the line, and older lines sink and fade below.
 *
 * Spin the table like a lazy Susan (it keeps your speed and clicks into the
 * next time): 19:30, 20:00, 20:30, 21:00. The time rolls, and the seats follow
 * who can make that hour. Tap "I'm in" and your puck takes its seat. Tap a
 * quick reply, or type one, and it lands as the line. Tap a friend to hear
 * their last line again.
 *
 * Left alone the friends keep talking, and now and then one of them turns the
 * table to another time. It stops the moment you touch it.
 *
 * One file, React only. System font.
 *
 *   <Chat />
 *   <Chat accent="#ff6b57" />
 *
 * Props
 *   accent  you, the chosen time, the lit rim, send                "#ffd83d"
 *   table   the table from above (square, transparent)             /design/apps/chat/table.webp
 *   floor   the tiled floor (square, 4×4 tiles, repeats)            /design/apps/chat/floor.webp
 *   sound   detent clicks, a seat taken, a line landing            true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the table, ← → turn it one time; the seats, replies and
 * the message field are real controls (Enter sends).
 * Reduced motion: the table jumps to the time, nothing flies, nobody talks
 * on their own.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  table?: string;
  floor?: string;
  sound?: boolean;
};

const CX = 196.5, CY = 322, R_IN = 150, R_OUT = 183;
// Clockwise from the top of the table. You sit at the bottom.
const PEOPLE = [
  { id: "jonas", name: "Jonas", mark: "J", at: 0 },
  { id: "teo", name: "Teo", mark: "T", at: 60 },
  { id: "bea", name: "Bea", mark: "B", at: 120 },
  { id: "you", name: "You", mark: "You", at: 180 },
  { id: "ines", name: "Inês", mark: "I", at: 240 },
  { id: "marta", name: "Marta", mark: "M", at: 300 },
] as const;
type Who = (typeof PEOPLE)[number]["id"];
const NAME = Object.fromEntries(PEOPLE.map((p) => [p.id, p])) as Record<Who, (typeof PEOPLE)[number]>;
// A quarter turn each: the time that faces you is the plan.
const TIMES = ["20:30", "21:00", "19:30", "20:00"];
const CAN: Record<string, Who[]> = {
  "19:30": ["marta", "ines"],
  "20:00": ["marta", "teo", "ines"],
  "20:30": ["marta", "jonas", "teo", "ines"],
  "21:00": ["marta", "jonas", "teo", "bea"],
};
type Line = { k: number; who: Who; text: string };
const OPENING: Line[] = [
  { k: 1, who: "teo", text: "Is Inês coming or still at the market?" },
  { k: 2, who: "ines", text: "Parking now. Order the vinho verde." },
  { k: 3, who: "marta", text: "Table’s ours from 20:30. Come before the sun goes." },
];
// What they say when nobody is touching the screen. `turn` spins the table to a time first.
const TALK: { who: Who; text: string; turn?: number }[] = [
  { who: "jonas", text: "I land at 20:10. Straight from the airport." },
  { who: "jonas", text: "Could we do 21:00? Then Bea makes it too.", turn: 1 },
  { who: "bea", text: "21:00 I can do. Leaving the studio at half eight." },
  { who: "ines", text: "21:00 is late for me. Early train on Sunday." },
  { who: "marta", text: "Back to 20:30 then. Bea, come for dessert.", turn: 0 },
  { who: "teo", text: "Sardines for six. I’m not sharing mine." },
];
const QUICK: { say: string; who: Who; back: string }[] = [
  { say: "Running late", who: "marta", back: "We’ll keep your sardines warm." },
  { say: "Order for me", who: "teo", back: "Sardines and a vinho verde. Done." },
];

const seat = (deg: number, r: number) => ({ x: CX + r * Math.sin((deg * Math.PI) / 180), y: CY - r * Math.cos((deg * Math.PI) / 180) });

export default function Chat({ accent = "#ffd83d", table = "/design/apps/chat/table.webp", floor = "/design/apps/chat/floor.webp", sound = true }: Props) {
  const [q, setQ] = useState(0); // which time faces you
  const [youIn, setYouIn] = useState(false);
  const [lines, setLines] = useState<Line[]>(OPENING);
  const [typing, setTyping] = useState<Who | null>(null);
  const [draft, setDraft] = useState("");
  const [grab, setGrab] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const spin = useRef({ a: 0, v: 0, target: 0, held: false, last: 0, a0: 0, p0: 0, t: 0, q: 0, raf: 0 });
  const keyN = useRef(10);
  const hot = useRef(0);
  const timers = useRef<number[]>([]);
  const play = useSound(sound);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); cancelAnimationFrame(spin.current.raf); }, []);
  const touch = () => (hot.current = Date.now());

  const time = TIMES[q];
  const seated = new Set<Who>(CAN[time]);
  if (youIn) seated.add("you");
  const now = lines[lines.length - 1];
  const before = lines.slice(-3, -1).reverse();

  const say = useCallback(
    (who: Who, text: string, gesture: boolean) => {
      setTyping(null);
      setLines((l) => [...l.slice(-5), { k: ++keyN.current, who, text }]);
      play(who === "you" ? [{ f: 520, to: 880, d: 0.05, g: 0.045 }] : [{ f: 740, d: 0.04, g: 0.035, type: "triangle" }], gesture);
    },
    [play]
  );

  /* ---- the table turns: a spring towards the nearest quarter, with the speed you gave it ---- */
  const paint = () => {
    const S = spin.current;
    if (disc.current) disc.current.style.setProperty("--ch-a", `${S.a.toFixed(2)}deg`);
    const nq = (((Math.round(S.a / 90) % 4) + 4) % 4);
    if (nq !== S.q) {
      S.q = nq;
      setQ(nq);
      play([{ f: 2100, d: 0.014, g: 0.04, noise: true }, { f: 240, to: 150, d: 0.04, g: 0.035 }], S.held || Date.now() - hot.current < 4000);
    }
  };
  const run = useCallback(() => {
    const S = spin.current;
    cancelAnimationFrame(S.raf);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { S.a = S.target; S.v = 0; paint(); return; }
    let last = performance.now();
    const step = (t: number) => {
      const dt = Math.min(0.032, (t - last) / 1000);
      last = t;
      S.v += (-(S.a - S.target) * 95 - S.v * 13) * dt;
      S.a += S.v * dt;
      paint();
      if (Math.abs(S.a - S.target) < 0.05 && Math.abs(S.v) < 2) { S.a = S.target; paint(); return; }
      S.raf = requestAnimationFrame(step);
    };
    S.raf = requestAnimationFrame(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const turnTo = useCallback(
    (quarter: number) => {
      const S = spin.current;
      const here = Math.round(S.target / 90);
      let d = (((quarter - here) % 4) + 4) % 4;
      if (d === 3) d = -1;
      S.target = (here + d) * 90;
      run();
    },
    [run]
  );
  const angleOf = (e: RPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180) / Math.PI;
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    touch();
    const S = spin.current;
    cancelAnimationFrame(S.raf);
    e.currentTarget.setPointerCapture(e.pointerId);
    S.held = true; S.v = 0; S.p0 = angleOf(e); S.a0 = S.a; S.t = e.timeStamp; S.last = S.a;
    setGrab(true);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const S = spin.current;
    if (!S.held) return;
    let d = angleOf(e) - S.p0;
    // keep turning the same way across the ±180° seam
    while (d - (S.a - S.a0) > 180) d -= 360;
    while (d - (S.a - S.a0) < -180) d += 360;
    const a = S.a0 + d;
    const dt = Math.max(1, e.timeStamp - S.t);
    S.v = S.v * 0.5 + (((a - S.a) / dt) * 1000) * 0.5;
    S.a = a; S.t = e.timeStamp;
    paint();
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const S = spin.current;
    if (!S.held) return;
    S.held = false;
    setGrab(false);
    touch();
    if (e.timeStamp - S.t > 90) S.v = 0;
    S.v = Math.max(-900, Math.min(900, S.v));
    S.target = Math.round((S.a + S.v * 0.22) / 90) * 90; // where that speed would carry it
    run();
  };
  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    touch();
    spin.current.target += e.key === "ArrowRight" || e.key === "ArrowUp" ? 90 : -90;
    run();
  };

  /* ---- you ---- */
  const imIn = () => {
    touch();
    const next = !youIn;
    setYouIn(next);
    say("you", next ? "I’m in." : "Can’t make it after all.", true);
    play(next ? [{ f: 523, d: 0.06, g: 0.045 }, { f: 784, d: 0.06, g: 0.045, at: 0.07 }, { f: 1046, d: 0.06, g: 0.04, at: 0.14 }] : { f: 420, to: 260, d: 0.06, g: 0.04 });
    if (next) later(() => { setTyping("jonas"); }, 900);
    if (next) later(() => say("jonas", seated.size >= 4 ? "Finally. That’s nearly the whole lot." : "Good. Someone has to order.", true), 1900);
  };
  const quick = (i: number) => {
    touch();
    const r = QUICK[i];
    say("you", `${r.say}.`, true);
    later(() => setTyping(r.who), 800);
    later(() => say(r.who, r.back, true), 1800);
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    touch();
    const text = draft.trim();
    if (!text) return;
    say("you", text, true);
    setDraft("");
  };
  const again = (who: Who) => {
    touch();
    const mine = [...lines].reverse().find((l) => l.who === who);
    if (who === "you" && !mine) { imIn(); return; }
    const text = mine?.text ?? (who === "bea" ? "Still at the studio. Tell me the time and I’ll try." : who === "jonas" ? "Boarding in Porto. See you there." : "On my way.");
    setLines((l) => [...l.filter((x) => x.k !== mine?.k).slice(-5), { k: ++keyN.current, who, text }]);
    play({ f: 740, d: 0.04, g: 0.035, type: "triangle" });
  };

  /* ---- left alone, they keep talking ---- */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = window.setInterval(() => {
      if (spin.current.held || (hot.current && Date.now() - hot.current < 7000)) return;
      n++;
      const beat = n % 4, t = TALK[Math.floor(n / 4) % TALK.length];
      if (beat === 1) setTyping(t.who);
      if (beat === 2 && t.turn !== undefined) turnTo(t.turn);
      if (beat === 3) say(t.who, t.text, false);
    }, 1000);
    return () => window.clearInterval(id);
  }, [say, turnTo]);

  const speaker = seat(NAME[now.who].at, seated.has(now.who) ? R_IN : R_OUT);

  return (
    <div ref={root} className="ch-root" style={{ "--ch-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <i className="ch-tiles" style={{ backgroundImage: `url(${floor})` }} aria-hidden />
      <i className="ch-sun" aria-hidden />
      <StatusBar />

      <header className="ch-head">
        <div>
          <p className="ch-kicker">Sunday lot <i /> dinner</p>
          <h1 className="ch-day">Saturday</h1>
          <p className="ch-place">Sal Grosso, Alfama</p>
        </div>
        <div className="ch-right">
          <p className="ch-kicker ch-k-r"><b><Roll value={seated.size} /></b> of 6 in</p>
          <p className="ch-time" aria-live="polite" aria-label={`at ${time}`}>
            <Roll value={Number(time.slice(0, 2))} pad={2} />:<Roll value={Number(time.slice(3))} pad={2} />
          </p>
        </div>
      </header>

      {/* ---- the table and its seats ---- */}
      <div className="ch-scene">
        <i className="ch-shadow" aria-hidden />
        <svg className="ch-rim" viewBox="-140 -140 280 280" aria-hidden>
          {PEOPLE.map((p) => (
            <circle key={p.id} r="127" pathLength={360} data-on={seated.has(p.id)} style={{ strokeDasharray: "40 320", strokeDashoffset: 20 - p.at } as CSSProperties} />
          ))}
        </svg>
        <div
          ref={disc}
          className="ch-table"
          data-grab={grab}
          tabIndex={0}
          role="slider"
          aria-label="The table. Turn it to change the time."
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={q}
          aria-valuetext={`${time}, ${seated.size} of 6 can make it`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={keys}
        >
          <div className="ch-top">
            <img src={table} alt="A round marble café table from above: grilled sardines, bread, olives and a carafe of white wine" draggable={false} />
            {TIMES.map((t, i) => (
              <span key={t} className="ch-token" data-on={i === q} style={{ "--ch-t": `${-i * 90}deg` } as CSSProperties}>
                <b>{t}</b>
              </span>
            ))}
          </div>
          <i className="ch-gloss" aria-hidden />
        </div>

        {PEOPLE.map((p) => {
          const inn = seated.has(p.id);
          const s = seat(p.at, inn ? R_IN : R_OUT);
          return (
            <button
              key={p.id}
              type="button"
              className="ch-seat"
              data-in={inn}
              data-you={p.id === "you"}
              data-speaking={now.who === p.id}
              style={{ transform: `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`, "--ch-d": `${(p.at / 60) * -0.7}s` } as CSSProperties}
              aria-label={p.id === "you" ? (youIn ? "You are in. Tap to step out." : "Take your seat") : `${p.name}, ${inn ? "in" : "can’t make " + time}. Hear their last line.`}
              onClick={() => (p.id === "you" ? imIn() : again(p.id))}
            >
              <span className="ch-puck">{p.mark}</span>
              <span className="ch-dots" data-on={typing === p.id} aria-hidden><i /><i /><i /></span>
            </button>
          );
        })}
      </div>

      {/* ---- what is being said: no bubbles, just the line ---- */}
      <section className="ch-said" aria-live="polite">
        <div className="ch-now" key={now.k} style={{ "--ch-fx": `${(speaker.x - 37).toFixed(1)}px`, "--ch-fy": `${(speaker.y - 547).toFixed(1)}px` } as CSSProperties}>
          <span className="ch-mini" data-you={now.who === "you"}>{NAME[now.who].mark === "You" ? "Y" : NAME[now.who].mark}</span>
          <p className="ch-now-t">
            <b>{NAME[now.who].name}</b>
            {now.text}
          </p>
        </div>
        <ul className="ch-before">
          {before.map((l, i) => (
            <li key={l.k} data-depth={i}>
              <b>{NAME[l.who].name}</b> {l.text}
            </li>
          ))}
        </ul>
      </section>

      {/* ---- the floating layer (Liquid Glass) ---- */}
      <div className="ch-quick">
        <button type="button" className="ch-chip ch-chip-in" aria-pressed={youIn} onClick={imIn}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="m3.5 8.4 3 3 6-6.6" /></svg>
          {youIn ? "You’re in" : "I’m in"}
        </button>
        {QUICK.map((r, i) => (
          <button key={r.say} type="button" className="ch-chip ch-glass" onClick={() => quick(i)}>
            {r.say}
          </button>
        ))}
      </div>
      <form className="ch-compose ch-glass" onSubmit={send}>
        <input value={draft} onChange={(e) => { touch(); setDraft(e.target.value); }} onFocus={touch} placeholder="Say something to the table" aria-label="Message to Sunday lot" enterKeyHint="send" maxLength={80} />
        <button type="submit" className="ch-send" aria-label="Send" data-ready={draft.trim().length > 0}>
          <svg viewBox="0 0 20 20" aria-hidden><path d="M10 16V4.5M5 9l5-5 5 5" /></svg>
        </button>
      </form>

      <div className="ch-home" aria-hidden />
    </div>
  );
}

// A number whose digits roll like a counter.
function Roll({ value, pad = 1 }: { value: number; pad?: number }) {
  const s = String(Math.max(0, Math.round(value))).padStart(pad, "0");
  return (
    <span className="ch-roll" role="img" aria-label={s}>
      {s.split("").map((ch, i) => (
        <span key={s.length - i} className="ch-roll-d" aria-hidden>
          <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
            {"0123456789".split("").map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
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
      if (!ctx.current || ctx.current.state === "closed") {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") {
        if (!gesture) return;
        void ac.resume();
      }
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const gn = ac.createGain();
        gn.gain.setValueAtTime(0.0001, t0);
        gn.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        gn.connect(ac.destination);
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
          src.connect(bp).connect(gn);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(gn);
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
    <div className="ch-status" aria-hidden>
      <span className="ch-clock">9:41</span>
      <span className="ch-sys">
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
          <rect x="2" y="2" width="17" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.ch-root {
  --ch-field: #1848c6;
  --ch-deep: #0a1f5c;
  --ch-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: #fff; background: var(--ch-field);
  font-family: -apple-system, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
:where(.ch-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ch-root button:focus-visible, .ch-table:focus-visible, .ch-compose:focus-within { outline: 2px solid #fff; outline-offset: 3px; }
.ch-root p, .ch-root h1, .ch-root ul { margin: 0; padding: 0; list-style: none; }

/* the floor: hand-painted blue tiles, fading where the words are */
.ch-tiles { position: absolute; inset: 0; pointer-events: none; background-size: 224px 224px; background-position: 28.5px 42px;
  -webkit-mask-image: linear-gradient(180deg, #000 0, #000 54%, rgba(0,0,0,.12) 70%, rgba(0,0,0,.12) 100%); mask-image: linear-gradient(180deg, #000 0, #000 54%, rgba(0,0,0,.12) 70%, rgba(0,0,0,.12) 100%); }
.ch-sun { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(10,31,110,.62) 0%, rgba(10,31,110,.34) 14%, rgba(10,31,110,0) 24%), linear-gradient(128deg, rgba(255,255,255,.2) 0%, rgba(255,255,255,0) 34%, rgba(4,16,70,0) 58%, rgba(4,16,70,.34) 100%); }

.ch-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.ch-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.ch-sys { display: flex; gap: 6px; align-items: center; }
.ch-sys svg { fill: currentColor; display: block; }

.ch-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.ch-roll-d { display: inline-block; height: 1em; line-height: 1; overflow: hidden; }
.ch-roll-d > span { display: flex; flex-direction: column; transition: transform .6s var(--ch-spring); }
.ch-roll-d i { display: block; height: 1em; font-style: normal; }

.ch-head { position: absolute; left: 24px; right: 24px; top: 62px; z-index: 4; display: flex; justify-content: space-between; align-items: flex-start; pointer-events: none; }
.ch-kicker { font-size: 13.5px; font-weight: 600; opacity: .78; display: flex; align-items: center; gap: 6px; letter-spacing: -.005em; }
.ch-kicker > i { width: 3px; height: 3px; border-radius: 50%; background: currentColor; }
.ch-k-r { justify-content: flex-end; gap: 4px; opacity: 1; color: rgba(255,255,255,.78); }
.ch-k-r b { color: #fff; font-weight: 700; display: inline-flex; }
.ch-day, .ch-time { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 40px; line-height: 1.06; font-weight: 700; letter-spacing: -.045em; margin-top: 1px !important; }
.ch-time { color: var(--ch-accent); display: flex; align-items: center; justify-content: flex-end; font-variant-numeric: tabular-nums; }
.ch-place { font-size: 14px; font-weight: 500; opacity: .78; }
.ch-right { text-align: right; }

/* ---- the table ---- */
.ch-scene { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.ch-shadow { position: absolute; left: 80.5px; top: 206px; width: 232px; height: 232px; border-radius: 50%; background: #04104a; opacity: .7; transform: translate(19px, 27px); filter: blur(9px); }
.ch-rim { position: absolute; left: 56.5px; top: 182px; width: 280px; height: 280px; transform: rotate(-90deg); }
.ch-rim circle { fill: none; stroke: rgba(255,255,255,.22); stroke-width: 4.5; stroke-linecap: round; transition: stroke .4s ease, stroke-width .5s var(--ch-spring); }
.ch-rim circle[data-on="true"] { stroke: var(--ch-accent); stroke-width: 6; }
.ch-table { --ch-a: 0deg; position: absolute; left: 80.5px; top: 206px; width: 232px; height: 232px; border-radius: 50%; pointer-events: auto; touch-action: none; cursor: grab;
  box-shadow: 0 0 0 2.5px #d5d9df, 0 0 0 3.5px rgba(4,16,74,.35), inset 0 0 0 1px rgba(255,255,255,.6); transition: transform .4s var(--ch-spring); }
.ch-table[data-grab="true"] { cursor: grabbing; transform: scale(1.025); }
.ch-top { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; transform: rotate(var(--ch-a)); will-change: transform; background: #eceef0; }
.ch-top img { position: absolute; inset: -1.5%; width: 103%; height: 103%; display: block; pointer-events: none; -webkit-user-drag: none; }
.ch-gloss { position: absolute; inset: 0; border-radius: 50%; pointer-events: none; background: linear-gradient(128deg, rgba(255,255,255,.34) 0%, rgba(255,255,255,0) 30%, rgba(8,24,80,0) 62%, rgba(8,24,80,.2) 100%); }
/* the four times ride on the table; the one that faces you is the plan */
.ch-token { position: absolute; left: 50%; top: 50%; width: 46px; height: 24px; margin: -12px 0 0 -23px; transform: rotate(var(--ch-t)) translateY(96px) rotate(calc(var(--ch-t) * -1 - var(--ch-a))); }
.ch-token b { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 12px; background: var(--ch-deep); color: #fff; font-size: 12px; font-weight: 700; letter-spacing: -.01em; font-variant-numeric: tabular-nums;
  box-shadow: 0 2px 3px rgba(4,16,74,.4), inset 0 1px 0 rgba(255,255,255,.22); transition: transform .45s var(--ch-spring), background .25s, color .25s; }
.ch-token[data-on="true"] b { background: var(--ch-accent); color: var(--ch-deep); transform: scale(1.2); }

/* ---- the seats ---- */
.ch-seat { position: absolute; left: -24px; top: -24px; width: 48px; height: 48px; pointer-events: auto; transition: transform .7s var(--ch-spring); z-index: 2; }
.ch-puck { position: absolute; inset: 2px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: var(--ch-deep); font-size: 18px; font-weight: 700; letter-spacing: -.02em;
  box-shadow: 5px 7px 6px -1px rgba(4,16,74,.5), inset 0 -5px 7px rgba(10,31,92,.16), inset 0 2px 2px #fff; transition: transform .5s var(--ch-spring), opacity .4s ease, background .3s; }
.ch-seat[data-you="true"] .ch-puck { background: var(--ch-accent); font-size: 12.5px; }
.ch-seat[data-in="false"] .ch-puck { transform: scale(.78); opacity: .62; animation: ch-drift 4.2s ease-in-out infinite; animation-delay: var(--ch-d); box-shadow: 9px 13px 9px -2px rgba(4,16,74,.36), inset 0 -5px 7px rgba(10,31,92,.16); }
.ch-seat[data-you="true"][data-in="false"] .ch-puck { opacity: 1; }
.ch-seat[data-speaking="true"] .ch-puck { box-shadow: 0 0 0 3px var(--ch-accent), 5px 7px 6px -1px rgba(4,16,74,.5), inset 0 -5px 7px rgba(10,31,92,.16); }
.ch-seat:active .ch-puck { transform: scale(.9); }
@keyframes ch-drift { 0%, 100% { transform: scale(.78) translate(0, 0); } 50% { transform: scale(.78) translate(2px, -5px); } }
.ch-dots { position: absolute; left: 50%; top: -15px; margin-left: -17px; width: 34px; height: 20px; border-radius: 10px; background: var(--ch-deep); display: flex; align-items: center; justify-content: center; gap: 3px; transform: scale(0); transform-origin: 50% 120%; transition: transform .2s ease-in; box-shadow: 0 4px 6px -2px rgba(4,16,74,.5); }
.ch-dots[data-on="true"] { transform: scale(1); transition: transform .4s var(--ch-spring); }
.ch-dots i { width: 4.5px; height: 4.5px; border-radius: 50%; background: #fff; animation: ch-dot 1s ease-in-out infinite; }
.ch-dots i:nth-child(2) { animation-delay: .15s; } .ch-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes ch-dot { 0%, 60%, 100% { opacity: .35; transform: none; } 30% { opacity: 1; transform: translateY(-2px); } }

/* ---- the line ---- */
.ch-said { position: absolute; left: 24px; right: 24px; top: 534px; z-index: 3; }
.ch-now { display: flex; gap: 11px; align-items: flex-start; min-height: 80px; }
.ch-mini { flex: none; width: 26px; height: 26px; margin-top: 1px; border-radius: 50%; background: #fff; color: var(--ch-deep); display: grid; place-items: center; font-size: 12.5px; font-weight: 700; box-shadow: 3px 4px 4px -1px rgba(4,16,74,.5), inset 0 -3px 4px rgba(10,31,92,.16);
  animation: ch-arrive .62s cubic-bezier(.3,1.2,.4,1) both; }
.ch-mini[data-you="true"] { background: var(--ch-accent); }
@keyframes ch-arrive { from { transform: translate(var(--ch-fx), var(--ch-fy)) scale(1.7); } }
.ch-now-t { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 23px; line-height: 1.2; font-weight: 600; letter-spacing: -.03em; text-wrap: balance; animation: ch-rise .5s var(--ch-spring) .16s both; }
.ch-now-t b { display: block; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; opacity: .78; margin-bottom: 2px; line-height: 1.3; }
@keyframes ch-rise { from { opacity: 0; transform: translateY(-14px); } }
.ch-before { margin-top: 12px !important; }
.ch-before li { font-size: 14.5px; line-height: 1.35; font-weight: 500; letter-spacing: -.012em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: .7; padding: 2px 0 2px 37px; animation: ch-sink .5s var(--ch-spring) both; }
.ch-before li[data-depth="1"] { opacity: .5; }
.ch-before b { font-weight: 650; }
@keyframes ch-sink { from { transform: translateY(-16px); } }

/* ---- Liquid Glass ---- */
.ch-glass { background: rgba(255,255,255,.17); -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 0 .5px rgba(255,255,255,.3), inset 0 -10px 16px -10px rgba(255,255,255,.22), 0 12px 24px -12px rgba(4,16,74,.6); }
.ch-quick { position: absolute; left: 16px; right: 16px; bottom: 108px; z-index: 5; display: flex; gap: 8px; }
.ch-chip { height: 40px; padding: 0 16px; border-radius: 20px; font-size: 15px; font-weight: 600; letter-spacing: -.015em; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; transition: transform .3s var(--ch-spring), background .25s, color .25s; }
.ch-chip:active { transform: scale(.93); }
.ch-chip-in { background: var(--ch-accent); color: var(--ch-deep); font-weight: 700; box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 -6px 10px -6px rgba(10,31,92,.3), 0 12px 20px -10px rgba(4,16,74,.6); }
.ch-chip-in svg { width: 0; height: 15px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: width .35s var(--ch-spring); }
.ch-chip-in[aria-pressed="true"] { background: #fff; }
.ch-chip-in[aria-pressed="true"] svg { width: 15px; }
.ch-compose { position: absolute; left: 16px; right: 16px; bottom: 42px; height: 54px; border-radius: 27px; z-index: 5; display: flex; align-items: center; padding: 0 7px 0 20px; gap: 8px; }
.ch-compose input { flex: 1; min-width: 0; height: 100%; background: none; border: 0; outline: 0; color: #fff; font: inherit; font-size: 17px; letter-spacing: -.015em; -webkit-user-select: text; user-select: text; }
.ch-compose input::placeholder { color: rgba(255,255,255,.66); }
.ch-send { flex: none; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.22); display: grid; place-items: center; transition: transform .3s var(--ch-spring), background .25s; }
.ch-send svg { width: 20px; height: 20px; fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: stroke .25s; }
.ch-send[data-ready="true"] { background: var(--ch-accent); transform: scale(1.06); }
.ch-send[data-ready="true"] svg { stroke: var(--ch-deep); }
.ch-send:active { transform: scale(.9); }

.ch-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .ch-seat, .ch-puck, .ch-roll-d > span, .ch-token b, .ch-table, .ch-dots, .ch-chip-in svg { transition: none !important; }
  .ch-mini, .ch-now-t, .ch-before li, .ch-seat[data-in="false"] .ch-puck, .ch-dots i { animation: none !important; }
}
`;
