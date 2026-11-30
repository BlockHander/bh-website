"use client";
// Construct Design · canopy. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=canopy

/**
 * CANOPY · website hero
 *
 * The first screen of a team productivity tool whose docs and boards update
 * each other, set under a real canopy. Three planes: a misty forest far
 * behind (printed in the field colour), the product in the middle, and
 * out-of-focus leaves close to the lens. Light falls in shafts from the upper
 * right, dust drifts through it, and leaf shadows sway across the board, the
 * cards and the doc, so a card flies through sun and shade on its way.
 * The product assembles itself: the app window lands, the cards drop into
 * their columns, the spec doc floats in above, and two teammates' cursors
 * arrive. Then it works on its own: Maya drags a card to Shipped and the doc
 * ticks it off. Tick a box in the doc and the card flies across the board;
 * click a card and the doc follows. Point at the stack and its layers lift
 * apart, and the three planes of the forest slide against each other.
 *
 * One file, React only. The typeface comes from Google Fonts (Gabarito).
 *
 *   <Canopy />
 *   <Canopy field="#1f4fd8" cta="Try it with your team" />
 *
 * Props
 *   field      the colour the whole forest is printed in          "#1d7a4c"
 *   forest     the far plate (any soft, misty picture)            "/design/websites/canopy/forest.webp"
 *   leaves     a cut-out branch, used near the lens               "/design/websites/canopy/leaves.webp"
 *   shade      leaf shadows as an alpha mask                      "/design/websites/canopy/shade.webp"
 *   brand      the wordmark                                       "Canopy"
 *   cta        the main button                                    "Start free"
 *   autoplay   the cursors move cards on their own when idle       true
 *   sound      a soft synthesized pop when you move a card         true
 *   onCta      called when the main button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries scale and recompose the stack for phones.
 * Keyboard: every card and every checklist row is a button (Enter/Space).
 * Reduced motion: the stack is shown assembled, the light and the leaves
 * hold still, nothing moves on its own; clicks still move cards, without
 * the flight. The dust and the light pause off screen.
 * Sound stays silent before any gesture and when
 * document.documentElement.dataset.cdMute === "1".
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  field?: string;
  forest?: string;
  leaves?: string;
  shade?: string;
  brand?: string;
  cta?: string;
  autoplay?: boolean;
  sound?: boolean;
  onCta?: () => void;
};

type Col = 0 | 1 | 2 | 3;
type Card = { id: string; title: string; tag: string; tone: string; who: string; due: string; col: Col; spec?: boolean };
const COLS = ["Backlog", "This week", "In review", "Shipped"];
const START: Card[] = [
  { id: "interviews", title: "Synthesize 12 customer interviews", tag: "Research", tone: "#8a5cf6", who: "Priya", due: "Nov 21", col: 0 },
  { id: "annual", title: "Annual plan at two months free", tag: "Pricing", tone: "#e0821e", who: "Priya", due: "Nov 24", col: 0, spec: true },
  { id: "copy", title: "Draft pricing page copy", tag: "Pricing", tone: "#e0821e", who: "Maya", due: "Nov 19", col: 1, spec: true },
  { id: "sso", title: "Fix SSO redirect loop on Okta", tag: "Eng", tone: "#2f6fe4", who: "Jonah", due: "Today", col: 1 },
  { id: "table", title: "New plan comparison table", tag: "Pricing", tone: "#e0821e", who: "Tomás", due: "Nov 18", col: 2, spec: true },
  { id: "email", title: "Onboarding email #2: invite your team", tag: "Growth", tone: "#14a37f", who: "Maya", due: "Nov 20", col: 2 },
  { id: "seats", title: "Team seats in billing", tag: "Eng", tone: "#2f6fe4", who: "Jonah", due: "Shipped", col: 3 },
];
// The demo the cursors play when nobody is touching it: [card, to column, which cursor].
const SCRIPT: [string, Col, "maya" | "tomas"][] = [
  ["table", 3, "maya"],
  ["copy", 2, "tomas"],
  ["annual", 1, "maya"],
  ["copy", 3, "tomas"],
];

/* layout of the board plane, in stage pixels */
const STAGE_W = 1180;
const STAGE_H = 700;
const SIDE = 196;
const COL_W = 226;
const GAP = 12;
const CARD_H = 92;
const colX = (c: number) => SIDE + 24 + c * (COL_W + GAP);
const slotY = (i: number) => 118 + i * (CARD_H + 10);

/* ---------------------------------------------------------------- sound */
let audio: AudioContext | null = null;
function pop(up: boolean) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    const t = audio.currentTime;
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(up ? 520 : 760, t);
    o.frequency.exponentialRampToValueAtTime(up ? 880 : 460, t + 0.05);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.08);
  } catch {
    /* no audio */
  }
}

export default function Canopy({
  field = "#1d7a4c",
  forest = "/design/websites/canopy/forest.webp",
  leaves = "/design/websites/canopy/leaves.webp",
  shade = "/design/websites/canopy/shade.webp",
  brand = "Canopy",
  cta = "Start free",
  autoplay = true,
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const motes = useRef<HTMLCanvasElement>(null);
  const ptr = useRef({ x: 0, y: 0 });
  const [cards, setCards] = useState<Card[]>(START);
  const [lifted, setLifted] = useState<string | null>(null);
  const [cursor, setCursor] = useState<Record<"maya" | "tomas", { x: number; y: number; grab: boolean }>>({
    maya: { x: 980, y: 640, grab: false },
    tomas: { x: 300, y: 560, grab: false },
  });
  const [built, setBuilt] = useState(false);
  const [settled, setSettled] = useState(false);
  const [synced, setSynced] = useState<string | null>(null);
  const touched = useRef(0);
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  // Assemble: the layers start lifted high above the plane and land one by one.
  useEffect(() => {
    const t = window.setTimeout(() => setBuilt(true), 120);
    // Once landed, the layers follow the pointer directly (no entrance transition in the way).
    const u = window.setTimeout(() => setSettled(true), 2700);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(u);
    };
  }, []);

  // Pointer: the stack turns a little and its layers lift apart while you point at it.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0;
    let ty = 0;
    let tl = 0;
    let x = 0;
    let y = 0;
    let l = 0;
    let raf = 0;
    const step = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      l += (tl - l) * 0.06;
      ptr.current.x = x;
      ptr.current.y = y;
      el.style.setProperty("--cn-px", x.toFixed(3));
      el.style.setProperty("--cn-py", y.toFixed(3));
      el.style.setProperty("--cn-lift", l.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tl - l) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      tl = (e.clientY - r.top) / r.height > 0.42 ? 1 : 0.25;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      tl = 0;
      if (!raf) raf = requestAnimationFrame(step);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Dust in the light: motes drift through the shafts and only shine while they are inside one.
  useEffect(() => {
    const el = root.current;
    const cv = motes.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const P = Array.from({ length: 84 }, () => ({ x: rnd(), y: rnd(), z: 0.2 + rnd() * 0.8, p: rnd() * 6.283, s: 0.35 + rnd() * 0.65 }));
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.round(w * d);
      cv.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const m of P) {
        // Near motes are bigger, softer and slide further under the pointer.
        const x = ((((m.x + t * 0.006 * m.s + Math.sin(t * 0.21 * m.s + m.p) * 0.012) % 1) + 1) % 1) * (w + 80) - 40 + ptr.current.x * m.z * 26;
        const y = ((((m.y - t * 0.004 * m.s + Math.cos(t * 0.17 * m.s + m.p) * 0.015) % 1) + 1) % 1) * (h + 80) - 40 + ptr.current.y * m.z * 18;
        // The shafts run down and to the left; across them the light comes in bands.
        const band = 0.5 + 0.5 * Math.sin((x * 0.79 + y * 0.62) / (w * 0.085) + t * 0.05);
        const lit = band * band * band * (0.55 + 0.45 * Math.sin(t * 0.9 * m.s + m.p * 3));
        const fall = Math.min(1, Math.max(0, (x / w) * 0.7 + 0.45 - (y / h) * 0.25));
        const a = lit * fall * (0.2 + m.z * 0.5);
        if (a < 0.02) continue;
        const r = 0.6 + m.z * m.z * 3.4;
        ctx.globalAlpha = a * (m.z > 0.7 ? 0.32 : 0.9);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 6.283);
        ctx.fill();
        if (m.z > 0.7) {
          ctx.globalAlpha = a * 0.12;
          ctx.beginPath();
          ctx.arc(x, y, r * 2.1, 0, 6.283);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (visible && !still) raf = requestAnimationFrame(draw);
    };
    size();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => {
      size();
      if (still || !visible) draw(performance.now());
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !still) raf = requestAnimationFrame(draw);
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const slotOf = (list: Card[], id: string) => {
    const c = list.find((k) => k.id === id);
    if (!c) return { x: 0, y: 0 };
    const i = list.filter((k) => k.col === c.col).findIndex((k) => k.id === id);
    return { x: colX(c.col), y: slotY(i) };
  };

  const moveCard = (id: string, to: Col) => {
    setCards((list) => {
      const c = list.find((k) => k.id === id);
      if (!c || c.col === to) return list;
      // Moved cards go to the top of their new column.
      const rest = list.filter((k) => k.id !== id);
      const firstInCol = rest.findIndex((k) => k.col === to);
      const moved = { ...c, col: to };
      const at = firstInCol === -1 ? rest.length : firstInCol;
      return [...rest.slice(0, at), moved, ...rest.slice(at)];
    });
    if (cardsRef.current.find((k) => k.id === id)?.spec) {
      setSynced(id);
      window.setTimeout(() => setSynced((s) => (s === id ? null : s)), 1400);
    }
  };

  // The cursors play the script while nobody is touching it, then the week resets.
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    let alive = true;
    let visible = true;
    const io = el
      ? new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
        })
      : null;
    if (el && io) io.observe(el);
    const timers: number[] = [];
    const later = (ms: number, f: () => void) => timers.push(window.setTimeout(() => alive && f(), ms));
    let k = 0;
    const run = () => {
      if (!alive) return;
      if (!visible || Date.now() - touched.current < 6000) {
        later(1500, run);
        return;
      }
      if (k >= SCRIPT.length) {
        k = 0;
        setCards(START);
        later(2600, run);
        return;
      }
      const [id, to, who] = SCRIPT[k++];
      const from = slotOf(cardsRef.current, id);
      setCursor((c) => ({ ...c, [who]: { x: from.x + COL_W * 0.62, y: from.y + CARD_H * 0.55, grab: false } }));
      later(950, () => {
        setCursor((c) => ({ ...c, [who]: { ...c[who], grab: true } }));
        setLifted(id);
      });
      later(1250, () => {
        moveCard(id, to);
        // Moved cards land at the top of their column, so the cursor carries it to slot 0.
        setCursor((c) => ({ ...c, [who]: { x: colX(to) + COL_W * 0.62, y: slotY(0) + CARD_H * 0.55, grab: true } }));
      });
      later(2250, () => {
        setLifted(null);
        setCursor((c) => ({ ...c, [who]: { ...c[who], grab: false } }));
      });
      later(2700, () => setCursor((c) => ({ ...c, [who]: { x: c[who].x + 40, y: c[who].y + 90, grab: false } })));
      later(3900, run);
    };
    later(2600, run);
    return () => {
      alive = false;
      timers.forEach((t) => window.clearTimeout(t));
      io?.disconnect();
    };
  }, [autoplay]);

  const userMove = (id: string, to: Col) => {
    touched.current = Date.now();
    if (sound) pop(to === 3);
    setLifted(id);
    moveCard(id, to);
    window.setTimeout(() => setLifted((l) => (l === id ? null : l)), 700);
  };

  const spec = cards.filter((c) => c.spec);
  const style = { "--cn-field": field, "--cn-forest": `url("${forest}")`, "--cn-leaves": `url("${leaves}")`, "--cn-shade": `url("${shade}")` } as CSSProperties;

  return (
    <div ref={root} className={`cn-root ${built ? "is-built" : ""} ${settled ? "is-live" : ""}`} style={style}>
      <style>{css}</style>
      {/* far plane: the forest, the light coming through it, the dust in the light */}
      <div className="cn-ground" aria-hidden>
        <div className="cn-far">
          <i />
        </div>
        <div className="cn-rays">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <canvas ref={motes} className="cn-motes" />
        <div className="cn-grain" />
      </div>

      <header className="cn-nav">
        <a className="cn-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 3c5 0 9 3.6 9 8.2 0 .5-.4.8-.9.8H3.9c-.5 0-.9-.3-.9-.8C3 6.6 7 3 12 3Z" fill="currentColor" />
            <path d="M12 12v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          {brand}
        </a>
        <nav className="cn-links" aria-label="Main">
          <a href="#">Product</a>
          <a href="#">Templates</a>
          <a href="#">Customers</a>
          <a href="#">Pricing</a>
        </nav>
        <div className="cn-nav-end">
          <a href="#" className="cn-signin">
            Sign in
          </a>
          <button type="button" className="cn-btn cn-btn-sm" onClick={onCta}>
            {cta}
          </button>
        </div>
      </header>

      <div className="cn-head">
        <h1 className="cn-title">
          <span>Docs and boards</span>
          <span>that update each other.</span>
        </h1>
        <div className="cn-aside">
          <p>Write the spec and its tasks appear on the board. Move a card and the doc ticks it off. 3,100 teams stopped pasting status into chat.</p>
          <div className="cn-actions">
            <button type="button" className="cn-btn" onClick={onCta}>
              {cta}
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="cn-note">Free for up to 10 people</span>
          </div>
        </div>
      </div>

      <div className="cn-scene">
        <div className="cn-stage" style={{ width: STAGE_W, height: STAGE_H }}>
          {/* layer 0: the app window */}
          <div className="cn-layer cn-l0" aria-hidden>
            <div className="cn-cast" />
            <div className="cn-bounce" />
            <div className="cn-window">
              <div className="cn-side">
                <div className="cn-ws">
                  <span className="cn-ws-mark">F</span>
                  Fernhill
                </div>
                <p className="cn-side-h">Pages</p>
                <span className="cn-page">Launch plan</span>
                <span className="cn-page is-on">Week 47 board</span>
                <span className="cn-page">Pricing page spec</span>
                <span className="cn-page">Hiring: iOS</span>
                <span className="cn-page">Retro notes</span>
                <p className="cn-side-h">Team</p>
                <span className="cn-page">Maya Lindqvist</span>
                <span className="cn-page">Tomás Ferreira</span>
                <span className="cn-page">Priya Raman</span>
                <span className="cn-page">Jonah Weiss</span>
              </div>
              <div className="cn-top">
                <strong>Week 47 board</strong>
                <span>Launch · 7 tasks · 3 linked to Pricing page spec</span>
              </div>
              {COLS.map((c, i) => (
                <div key={c} className="cn-col" style={{ left: colX(i) - 8, width: COL_W + 16 }}>
                  <span className="cn-col-h">
                    <i className={`cn-dot cn-dot-${i}`} />
                    {c}
                    <b>{cards.filter((k) => k.col === i).length}</b>
                  </span>
                </div>
              ))}
              <span className="cn-dapple" />
            </div>
          </div>

          {/* layer 1: the cards */}
          <div className="cn-layer cn-l1">
            {cards.map((c, idx) => {
              const i = cards.filter((k) => k.col === c.col).findIndex((k) => k.id === c.id);
              const startIdx = START.findIndex((k) => k.id === c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`cn-card ${lifted === c.id ? "is-lifted" : ""} ${c.col === 3 ? "is-done" : ""}`}
                  style={{ "--x": `${colX(c.col)}px`, "--y": `${slotY(i)}px`, "--d": `${0.55 + startIdx * 0.06}s`, width: COL_W, height: CARD_H, zIndex: lifted === c.id ? 5 : 1 } as CSSProperties}
                  onClick={() => userMove(c.id, c.col === 3 ? 1 : ((c.col + 1) as Col))}
                  aria-label={`${c.title}, ${COLS[c.col]}. Move to ${COLS[c.col === 3 ? 1 : c.col + 1]}`}
                  data-i={idx}
                >
                  <span className="cn-card-title">{c.title}</span>
                  <span className="cn-card-meta">
                    <span className="cn-tag" style={{ "--t": c.tone } as CSSProperties}>
                      {c.tag}
                    </span>
                    <span className="cn-who">{c.who}</span>
                    <span className="cn-due">{c.col === 3 ? "Shipped" : c.due}</span>
                  </span>
                  {c.spec ? (
                    <svg className="cn-link-ico" viewBox="0 0 16 16" aria-hidden>
                      <path d="M6.5 9.5l3-3M7 4.8l1-1a2.6 2.6 0 0 1 3.7 3.7l-1 1M9 11.2l-1 1A2.6 2.6 0 0 1 4.3 8.5l1-1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  ) : null}
                  <span className="cn-dapple" aria-hidden />
                </button>
              );
            })}
          </div>

          {/* layer 2: the spec doc, floating above */}
          <div className="cn-layer cn-l2">
            <div className="cn-doc">
              <p className="cn-doc-crumb">Pricing page spec · edited just now</p>
              <h2 className="cn-doc-h">Pricing page, v3</h2>
              <p className="cn-doc-p">Two plans and a yearly toggle. Lead with the team price, not the per-seat one. Ship before the Dec 2 newsletter.</p>
              <p className="cn-doc-sub">Tasks on the board</p>
              <ul className="cn-check">
                {spec.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={`cn-row ${c.col === 3 ? "is-done" : ""} ${synced === c.id ? "is-synced" : ""}`}
                      aria-pressed={c.col === 3}
                      onClick={() => userMove(c.id, c.col === 3 ? 1 : 3)}
                    >
                      <span className="cn-box" aria-hidden>
                        <svg viewBox="0 0 16 16">
                          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="cn-row-t">{c.title}</span>
                      <span className={`cn-state cn-state-${c.col}`}>{COLS[c.col]}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <span className="cn-dapple" aria-hidden />
            </div>
          </div>

          {/* layer 3: teammates' cursors */}
          <div className="cn-layer cn-l3" aria-hidden>
            {(["maya", "tomas"] as const).map((who) => (
              <span
                key={who}
                className={`cn-cursor cn-cursor-${who} ${cursor[who].grab ? "is-grab" : ""}`}
                style={{ "--x": `${cursor[who].x}px`, "--y": `${cursor[who].y}px` } as CSSProperties}
              >
                <svg viewBox="0 0 20 20">
                  <path d="M3 2.5l13 6.2-5.6 1.6L8 16z" fill="currentColor" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <span>{who === "maya" ? "Maya" : "Tomás"}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* near plane: light crossing in front of the product, and leaves close to the lens */}
      <div className="cn-near" aria-hidden>
        <div className="cn-veil" />
        <div className="cn-leaf cn-leaf-a">
          <b />
        </div>
        <div className="cn-leaf cn-leaf-b">
          <b />
        </div>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Gabarito:wght@400;500;600;700&display=swap');

.cn-root {
  --cn-px: 0; --cn-py: 0; --cn-lift: 0;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  --cn-deep: color-mix(in oklab, var(--cn-field) 46%, #020a06);
  --cn-lit: color-mix(in oklab, var(--cn-field) 38%, #fff);
  color: #fff;
  background: linear-gradient(180deg, color-mix(in oklab, var(--cn-field) 70%, #000), var(--cn-deep));
  font-family: "Gabarito", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ------------------------------------------------ the far plane */
.cn-ground { position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
/* The forest is a luminance plate printed in the field colour, so one picture serves every field. */
.cn-far {
  position: absolute; inset: -12%; isolation: isolate; background: var(--cn-field);
  transform: translate3d(calc(var(--cn-px) * -16px), calc(var(--cn-py) * -10px), 0);
  animation: cn-fade 1.8s ease-out both;
}
.cn-far i {
  position: absolute; inset: 0; background: var(--cn-forest) var(--cn-fx, 24%) 80% / cover no-repeat;
  filter: grayscale(1) contrast(1.3) brightness(.84); mix-blend-mode: luminosity;
}
/* Falloff: the canopy overhead keeps the headline's side dark, the floor falls into shade. */
.cn-far::after {
  content: ""; position: absolute; inset: 0;
  background:
    radial-gradient(70% 60% at 14% 16%, color-mix(in oklab, var(--cn-deep) 60%, transparent), transparent 75%),
    linear-gradient(180deg, color-mix(in oklab, var(--cn-deep) 80%, transparent) 8%, transparent 36%),
    linear-gradient(0deg, color-mix(in oklab, var(--cn-deep) 90%, transparent) 8%, transparent 36%);
}
@keyframes cn-fade { from { opacity: 0; } }
.cn-rays {
  position: absolute; inset: 0; mix-blend-mode: screen;
  transform: translate3d(calc(var(--cn-px) * -26px), calc(var(--cn-py) * -14px), 0);
  -webkit-mask: linear-gradient(180deg, transparent 6%, #000 34%, #000 62%, transparent 96%);
  mask: linear-gradient(180deg, transparent 6%, #000 34%, #000 62%, transparent 96%);
}
.cn-rays i {
  position: absolute; top: -46%; left: var(--l); width: var(--w); height: 230%;
  transform-origin: 50% 0; transform: rotate(var(--r)); filter: blur(calc(var(--w) * .16));
  background: linear-gradient(90deg, transparent, color-mix(in oklab, var(--cn-lit) 80%, transparent) 38%, color-mix(in oklab, var(--cn-lit) 30%, transparent) 62%, transparent);
  opacity: var(--o); animation: cn-ray var(--t) ease-in-out infinite alternate;
}
.cn-rays i:nth-child(1) { --l: 104cqi; --w: 9cqi;  --r: 39deg; --o: .6;  --t: 11s; }
.cn-rays i:nth-child(2) { --l: 92cqi;  --w: 15cqi; --r: 36deg; --o: .4;  --t: 14s; animation-delay: -5s; }
.cn-rays i:nth-child(3) { --l: 86cqi;  --w: 4cqi;  --r: 34deg; --o: .7;  --t: 9s;  animation-delay: -2s; }
.cn-rays i:nth-child(4) { --l: 70cqi;  --w: 11cqi; --r: 32deg; --o: .36; --t: 16s; animation-delay: -9s; }
.cn-rays i:nth-child(5) { --l: 60cqi;  --w: 3cqi;  --r: 30deg; --o: .55; --t: 12s; animation-delay: -6s; }
@keyframes cn-ray {
  from { opacity: calc(var(--o) * .35); transform: rotate(calc(var(--r) - 1.1deg)); }
  to { opacity: var(--o); transform: rotate(calc(var(--r) + 1.1deg)); }
}
.cn-motes { position: absolute; inset: 0; width: 100%; height: 100%; mix-blend-mode: screen; }
.cn-grain {
  position: absolute; inset: 0; pointer-events: none; opacity: .26; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ------------------------------------------------ the near plane */
.cn-near { position: absolute; inset: 0; z-index: 3; pointer-events: none; overflow: hidden; }
/* One broad shaft passes in front of the product, so it sits inside the light, not on top of it. */
.cn-veil {
  position: absolute; top: -40%; left: 80cqi; width: 22cqi; height: 230%;
  transform-origin: 50% 0; transform: rotate(35deg) translate3d(calc(var(--cn-px) * 20px), 0, 0); filter: blur(3.4cqi);
  background: linear-gradient(90deg, transparent, color-mix(in oklab, var(--cn-lit) 55%, transparent) 45%, transparent);
  opacity: .1; mix-blend-mode: screen; animation: cn-veil 15s ease-in-out infinite alternate;
}
@keyframes cn-veil { from { opacity: .03; } to { opacity: .1; } }
.cn-leaf { position: absolute; aspect-ratio: 1; }
/* The cut-out is the mask; inside it the photograph only gives the light and dark of the leaves. */
.cn-leaf b {
  position: absolute; inset: 0; isolation: isolate; background: var(--cn-field);
  -webkit-mask: var(--cn-leaves) center / contain no-repeat; mask: var(--cn-leaves) center / contain no-repeat;
}
.cn-leaf b::before {
  content: ""; position: absolute; inset: 0; background: var(--cn-leaves) center / contain no-repeat;
  filter: grayscale(1) contrast(1.5) brightness(var(--lb, .5)); mix-blend-mode: luminosity;
}
.cn-leaf-a {
  left: -19cqi; bottom: -24cqi; width: 54cqi; filter: blur(.58cqi); --lb: .43;
  transform: translate3d(calc(var(--cn-px) * 46px), calc(var(--cn-py) * 30px), 0) rotate(184deg);
}
.cn-leaf-b {
  right: -10cqi; top: -17cqi; width: 38cqi; filter: blur(.4cqi); --lb: .5;
  transform: translate3d(calc(var(--cn-px) * 30px), calc(var(--cn-py) * 20px), 0) rotate(-8deg);
}
.cn-leaf b { animation: cn-breeze 9s ease-in-out infinite alternate; transform-origin: 100% 0; }
.cn-leaf-b b { animation-duration: 12s; animation-delay: -4s; }
@keyframes cn-breeze { from { transform: rotate(-1.4deg); } to { transform: rotate(1.6deg); } }

.cn-nav { position: absolute; z-index: 5; inset: 26px 40px auto; display: flex; align-items: center; gap: 36px; }
.cn-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 700; font-size: 20px; letter-spacing: -.02em; }
.cn-brand svg { width: 22px; height: 22px; }
.cn-links { display: flex; gap: 28px; font-size: 15px; }
.cn-links a, .cn-signin { color: rgba(255,255,255,.8); text-decoration: none; transition: color .2s; }
.cn-links a:hover, .cn-signin:hover { color: #fff; }
.cn-nav-end { margin-left: auto; display: flex; align-items: center; gap: 22px; font-size: 15px; }

.cn-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 22px; border: 0; border-radius: 999px;
  cursor: pointer; font: inherit; font-size: 16px; font-weight: 600;
  color: color-mix(in oklab, var(--cn-field) 70%, #000 30%); background: #fff;
  box-shadow: 0 1px 0 rgba(255,255,255,.6) inset, 0 12px 30px -14px rgba(0,0,0,.45);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.cn-btn:hover { background: #f2fff7; }
.cn-btn:active { transform: scale(.97); }
.cn-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.cn-btn:hover svg { transform: translateX(3px); }
.cn-btn-sm { height: 40px; padding: 0 18px; font-size: 15px; }
.cn-root button:focus-visible, .cn-root a:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.cn-head {
  position: absolute; z-index: 4; left: 40px; right: 40px; top: 112px;
  display: flex; align-items: flex-end; justify-content: space-between; gap: 48px;
}
.cn-title { margin: 0; text-shadow: 0 2px 40px color-mix(in oklab, var(--cn-deep) 70%, transparent); font-weight: 600; font-size: clamp(44px, 5.4cqi, 84px); line-height: .95; letter-spacing: -.04em; }
.cn-title span { display: block; animation: cn-rise 1s cubic-bezier(.2,.8,.2,1) both; }
.cn-title span + span { animation-delay: .08s; color: rgba(255,255,255,.72); }
@keyframes cn-rise { from { opacity: 0; transform: translateY(22px); } }
.cn-aside { width: 340px; flex: none; padding-bottom: 6px; animation: cn-rise 1s .16s cubic-bezier(.2,.8,.2,1) both; }
.cn-aside p { margin: 0; font-size: 16.5px; line-height: 1.45; color: rgba(255,255,255,.86); }
.cn-actions { display: flex; align-items: center; gap: 16px; margin-top: 22px; flex-wrap: wrap; }
.cn-note { font-size: 14px; color: rgba(255,255,255,.72); }

/* ------------------------------------------------ the 3D stack */
.cn-scene {
  position: absolute; z-index: 2; left: 45%; top: 45%; width: 0; height: 0;
  perspective: 2400px; perspective-origin: 50% 0%;
  --cn-s: .9;
}
.cn-stage {
  position: absolute; left: 0; top: 0; transform-style: preserve-3d;
  transform:
    translate(-50%, 0) scale(var(--cn-s))
    rotateX(calc(44deg + var(--cn-py) * -3deg))
    rotateZ(calc(-19deg + var(--cn-px) * 3.5deg));
  transform-origin: 50% 0%;
}
.cn-layer { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform 1.25s cubic-bezier(.16,1.12,.3,1), opacity .8s ease-out; }
.cn-l0 { transform: translateZ(calc(var(--cn-lift) * 0px)); }
.cn-l1 { transform: translateZ(calc(18px + var(--cn-lift) * 46px)); }
.cn-l2 { transform: translateZ(calc(96px + var(--cn-lift) * 120px)); }
.cn-l3 { transform: translateZ(calc(150px + var(--cn-lift) * 120px)); pointer-events: none; }
.cn-root:not(.is-built) .cn-l0 { transform: translateZ(-260px); opacity: 0; }
.cn-root:not(.is-built) .cn-l1 { transform: translateZ(420px); opacity: 0; }
.cn-root:not(.is-built) .cn-l2 { transform: translateZ(760px) translateX(120px); opacity: 0; }
.cn-root:not(.is-built) .cn-l3 { transform: translateZ(900px); opacity: 0; }
.cn-l1 { transition-delay: .25s; }
.cn-l2 { transition-delay: .6s; transition-duration: 1.4s; }
.cn-l3 { transition-delay: 1s; }
.cn-root.is-built .cn-layer { transition-delay: 0s; transition-duration: .9s, .8s; }
.cn-root.is-built .cn-l1 { transition: transform .9s cubic-bezier(.16,1.12,.3,1) .25s, opacity .8s ease-out .25s; }
.cn-root.is-built .cn-l2 { transition: transform 1.3s cubic-bezier(.16,1.12,.3,1) .6s, opacity .8s ease-out .6s; }
.cn-root.is-built .cn-l3 { transition: transform 1s cubic-bezier(.16,1.12,.3,1) 1s, opacity .6s ease-out 1s; }
.cn-root.is-live .cn-layer { transition: none; }

.cn-window {
  position: absolute; inset: 0; border-radius: 20px; background: #fff; color: #18201c;
  box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 1px 0 rgba(255,255,255,.9) inset;
}
/* What the product takes out of the light: its shadow in the haze, thrown away from the sun. */
.cn-cast {
  position: absolute; inset: 3% 2% -4% -2%; border-radius: 40px; background: var(--cn-deep);
  transform: translate3d(-70px, 110px, -150px); filter: blur(46px); opacity: .78;
}
/* ...and what it gives back: the sunlit sheet bounces light into the haze on the sun's side. */
.cn-bounce {
  position: absolute; inset: -6% -10% 30% 34%; border-radius: 50%; background: var(--cn-lit);
  transform: translate3d(60px, -70px, -110px); filter: blur(70px); opacity: .3; mix-blend-mode: screen;
}
/* Leaf shadows. The mask is placed in stage coordinates, so every layer shows its own piece of
   one pattern and a card travels through sun and shade as it moves. */
.cn-dapple { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.cn-dapple::before {
  content: ""; position: absolute; inset: -70px; background: color-mix(in oklab, var(--cn-field) 70%, #03130a);
  -webkit-mask: var(--cn-shade) var(--mx, 0px) var(--my, 0px) / 1340px auto no-repeat;
  mask: var(--cn-shade) var(--mx, 0px) var(--my, 0px) / 1340px auto no-repeat;
  opacity: .21; animation: cn-sway 12s ease-in-out infinite alternate;
  transition: -webkit-mask-position .95s cubic-bezier(.65,0,.25,1), mask-position .95s cubic-bezier(.65,0,.25,1);
}
@keyframes cn-sway { from { transform: translate3d(-22px, 12px, 0); } to { transform: translate3d(24px, -14px, 0); } }
.cn-card .cn-dapple::before { --mx: calc(var(--x) * -1); --my: calc(var(--y) * -1); opacity: .2; }
.cn-doc .cn-dapple::before { --mx: -690px; --my: -410px; opacity: .15; }
.cn-side {
  position: absolute; left: 0; top: 0; bottom: 0; width: ${SIDE}px; padding: 22px 16px; box-sizing: border-box;
  border-right: 1px solid rgba(0,0,0,.06); background: #f6f7f6; border-radius: 20px 0 0 20px;
  display: flex; flex-direction: column; gap: 2px; font-size: 14px;
}
.cn-ws { display: flex; align-items: center; gap: 9px; font-weight: 600; font-size: 15px; margin-bottom: 18px; }
.cn-ws-mark { width: 24px; height: 24px; border-radius: 7px; display: grid; place-items: center; color: #fff; font-size: 13px; background: var(--cn-field); }
.cn-side-h { margin: 14px 0 6px; font-size: 12px; color: #78807c; font-weight: 500; }
.cn-page { padding: 7px 10px; border-radius: 8px; color: #3c4541; }
.cn-page.is-on { background: #fff; color: #18201c; font-weight: 600; box-shadow: 0 0 0 1px rgba(0,0,0,.06); }
.cn-top { position: absolute; left: ${SIDE + 24}px; top: 24px; display: flex; align-items: baseline; gap: 14px; }
.cn-top strong { font-size: 20px; font-weight: 600; letter-spacing: -.02em; }
.cn-top span { font-size: 13.5px; color: #6c7570; }
.cn-col { position: absolute; top: 70px; bottom: 22px; border-radius: 14px; background: #f3f5f4; }
.cn-col-h { display: flex; align-items: center; gap: 8px; padding: 14px 16px; font-size: 14px; font-weight: 600; color: #2a332f; }
.cn-col-h b { margin-left: auto; font-weight: 500; color: #8a928e; font-variant-numeric: tabular-nums; }
.cn-dot { width: 8px; height: 8px; border-radius: 50%; background: #b9c0bc; }
.cn-dot-1 { background: #e0b21e; }
.cn-dot-2 { background: #2f6fe4; }
.cn-dot-3 { background: var(--cn-field); }

.cn-card {
  position: absolute; left: 0; top: 0; box-sizing: border-box; padding: 13px 14px 12px; text-align: left;
  display: flex; flex-direction: column; justify-content: space-between;
  border: 0; border-radius: 12px; cursor: pointer; font: inherit; color: #18201c; background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 2px 4px rgba(0,30,15,.06), 0 10px 18px -10px rgba(0,30,15,.25);
  transform: translate3d(var(--x), var(--y), 0);
  transition: transform .95s cubic-bezier(.65,0,.25,1), box-shadow .3s, opacity .4s;
  transform-style: preserve-3d;
}
.cn-root:not(.is-built) .cn-card { transform: translate3d(var(--x), calc(var(--y) - 40px), 120px); opacity: 0; }
.cn-root.is-built .cn-card { animation: cn-drop .9s var(--d) cubic-bezier(.2,1.3,.4,1) backwards; }
@keyframes cn-drop { from { transform: translate3d(var(--x), calc(var(--y) - 30px), 160px); opacity: 0; } }
.cn-card:hover { box-shadow: 0 0 0 1.5px var(--cn-field), 0 2px 4px rgba(0,30,15,.06), 0 14px 22px -10px rgba(0,30,15,.3); }
.cn-card.is-lifted {
  transform: translate3d(var(--x), var(--y), 46px) rotateZ(-2deg);
  box-shadow: 0 0 0 1.5px var(--cn-field), 0 30px 40px -12px rgba(0,30,15,.4);
}
.cn-card-title { font-size: 14.5px; font-weight: 500; line-height: 1.25; letter-spacing: -.005em; padding-right: 14px; }
.cn-card.is-done .cn-card-title { color: #5e6863; }
.cn-card-meta { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: #6c7570; }
.cn-tag { padding: 3px 8px; border-radius: 6px; font-weight: 500; color: var(--t); background: color-mix(in oklab, var(--t) 12%, #fff); }
.cn-due { margin-left: auto; font-variant-numeric: tabular-nums; }
.cn-card.is-done .cn-due { color: var(--cn-field); font-weight: 600; }
.cn-link-ico { position: absolute; right: 10px; top: 12px; width: 14px; height: 14px; color: #9aa29e; }

.cn-doc {
  position: absolute; left: 748px; top: 372px; width: 392px; box-sizing: border-box; padding: 22px 22px 16px;
  border-radius: 18px; background: #fff; color: #18201c;
  box-shadow: 0 0 0 1px rgba(0,0,0,.05), -26px 54px 70px -22px color-mix(in oklab, var(--cn-deep) 62%, transparent), 0 1px 0 rgba(255,255,255,.9) inset;
}
.cn-doc-crumb { margin: 0; font-size: 12.5px; color: #78807c; }
.cn-doc-h { margin: 6px 0 0; font-size: 24px; font-weight: 600; letter-spacing: -.025em; }
.cn-doc-p { margin: 8px 0 0; font-size: 14px; line-height: 1.45; color: #3c4541; }
.cn-doc-sub { margin: 16px 0 6px; font-size: 12.5px; font-weight: 600; color: #78807c; }
.cn-check { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.cn-row {
  width: 100%; display: flex; align-items: center; gap: 10px; padding: 8px 8px; border: 0; border-radius: 9px; cursor: pointer;
  font: inherit; font-size: 14px; color: #18201c; text-align: left; background: transparent; transition: background .2s;
}
.cn-row:hover { background: #f3f5f4; }
.cn-row.is-synced { animation: cn-sync 1.4s ease-out; }
@keyframes cn-sync { 0% { background: color-mix(in oklab, var(--cn-field) 22%, #fff); } 100% { background: transparent; } }
.cn-box {
  width: 18px; height: 18px; flex: none; border-radius: 5px; display: grid; place-items: center; color: #fff;
  box-shadow: inset 0 0 0 1.5px #b9c0bc; transition: background .25s, box-shadow .25s;
}
.cn-box svg { width: 13px; height: 13px; stroke-dasharray: 16; stroke-dashoffset: 16; transition: stroke-dashoffset .35s .1s cubic-bezier(.3,1,.5,1); }
.cn-row.is-done .cn-box { background: var(--cn-field); box-shadow: none; }
.cn-row.is-done .cn-box svg { stroke-dashoffset: 0; }
.cn-row-t { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color .25s; }
.cn-row.is-done .cn-row-t { color: #78807c; text-decoration: line-through; text-decoration-color: rgba(0,0,0,.3); }
.cn-state { flex: none; font-size: 12px; font-weight: 500; padding: 3px 8px; border-radius: 6px; color: #56605b; background: #eef1ef; }
.cn-state-2 { color: #2f6fe4; background: #e9f0fd; }
.cn-state-3 { color: var(--cn-field); background: color-mix(in oklab, var(--cn-field) 12%, #fff); }

.cn-cursor {
  position: absolute; left: 0; top: 0; display: flex; align-items: flex-start; gap: 2px;
  transform: translate3d(var(--x), var(--y), 0);
  transition: transform .95s cubic-bezier(.65,0,.25,1);
}
.cn-cursor svg { width: 22px; height: 22px; transition: transform .2s; filter: drop-shadow(0 4px 6px rgba(0,0,0,.25)); }
.cn-cursor.is-grab svg { transform: scale(.86); }
.cn-cursor span {
  margin-top: 16px; padding: 4px 9px; border-radius: 999px; font-size: 13px; font-weight: 600; color: #fff; white-space: nowrap;
}
.cn-cursor-maya { color: #ff5fa2; }
.cn-cursor-maya span { background: #ff5fa2; }
.cn-cursor-tomas { color: #f0a70f; }
.cn-cursor-tomas span { background: #f0a70f; color: #241a00; }

@container (max-width: 1280px) { .cn-scene { --cn-s: .8; } }
@container (max-width: 1080px) {
  .cn-scene { --cn-s: .68; }
  .cn-links { display: none; }
  .cn-head { flex-direction: column; align-items: flex-start; gap: 18px; }
  .cn-aside { width: min(460px, 100%); }
  .cn-scene { top: 52%; }
}
@container (max-width: 760px) { .cn-scene { --cn-s: .54; } }
@container (max-width: 560px) {
  .cn-scene { --cn-s: .42; }
  .cn-nav { inset: 18px 20px auto; }
  .cn-signin { display: none; }
  .cn-head { left: 20px; right: 20px; top: 82px; }
  .cn-title { font-size: 36px; }
  .cn-aside p { font-size: 15.5px; }
  .cn-actions { margin-top: 18px; }
  .cn-scene { top: 55%; left: 22%; }
  .cn-ground { --cn-fx: 78%; }
  .cn-far::after {
    background:
      linear-gradient(180deg, color-mix(in oklab, var(--cn-deep) 86%, transparent) 6%, color-mix(in oklab, var(--cn-deep) 52%, transparent) 36%, transparent 58%),
      linear-gradient(0deg, color-mix(in oklab, var(--cn-deep) 90%, transparent) 8%, transparent 30%);
  }
  .cn-leaf-a { left: -34cqi; bottom: -30cqi; width: 96cqi; filter: blur(5px); }
  .cn-leaf-b { right: -30cqi; top: -34cqi; width: 84cqi; filter: blur(4px); }
  .cn-veil { left: 96cqi; width: 40cqi; }
}
@media (prefers-reduced-motion: reduce) {
  .cn-layer, .cn-card, .cn-cursor, .cn-box svg, .cn-dapple::before { transition: none !important; }
  .cn-title span, .cn-aside, .cn-root.is-built .cn-card, .cn-far, .cn-rays i, .cn-veil, .cn-leaf b, .cn-dapple::before { animation: none !important; }
  .cn-root:not(.is-built) .cn-layer, .cn-root:not(.is-built) .cn-card { opacity: 1; }
}
`;
