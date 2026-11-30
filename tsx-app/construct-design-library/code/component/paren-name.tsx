"use client";
// Construct Design · paren-name. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=paren-name

/**
 * PAREN NAME
 *
 * A team introduction set as type. A person's name (two lines) and role (two lines) are set huge and stacked
 * in capitals; between them a hairline runs out to both edges with small round arrows riding on it, small
 * asterisks, a big accent asterisk and the person's portrait held in parentheses: "( photo )". A small label
 * and a counter ("01 / 03") sit on top.
 *
 * The people roll by: each letter leaves its clipped line upwards and the next name rises in a letter at a
 * time, the portrait cross-fades, the parentheses pinch and the asterisk turns a sixth. The portrait leans
 * a little toward the pointer. Click anywhere, the arrows on the line or the arrow keys to step; left alone
 * it plays by itself. Up to 560px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Photos are your own image URLs.
 *
 *   <ParenName label="The partners" onChange={(i) => console.log(i)} />
 *   <ParenName people={[{ name: ["Nell", "Adair"], role: ["Founding", "partner"], photo: "/nell.jpg" }]} />
 *
 * Props
 *   people      each { name: [first, last], role: [line 1, line 2],           three sample partners
 *               photo, focus? (object-position of the face, "50% 25%") }
 *   accent      the big asterisk and the counter                              "#ff5a1f"
 *   weight      the type weight, 200 to 800 (300 light, 700 bold)             500
 *   letterCase  "upper" sets every line in capitals,                          "upper"
 *               "title" keeps the names as written
 *   label       the small label top left, also read to screen readers         "The partners"
 *   interval    ms between people when it plays by itself (at least 1200)     2600
 *   autoplay    steps by itself while nobody points at or touches it          true
 *   sound       a soft tick on each step (only after a first click)           true
 *   onChange    called with the index of the person now shown                 none
 *
 * Keys: it is focusable; Right, Down, Enter or Space shows the next person, Left or Up the previous.
 * Reduced motion: no autoplay, letters and portraits swap without rolling or pinching.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export type ParenPerson = {
  name: [string, string];
  role: [string, string];
  photo: string;
  /** focal point of the face in the photo, as an object-position ("50% 25%") */
  focus?: string;
};

const BASE = "/design/components/paren-name/";
const PEOPLE: ParenPerson[] = [
  { name: ["Nell", "Adair"], role: ["Founding", "partner"], photo: BASE + "p1.webp", focus: "36% 27%" },
  { name: ["Hal", "Brennan"], role: ["Openings", "lead"], photo: BASE + "p2.webp", focus: "48% 22%" },
  { name: ["Astrid", "Voss"], role: ["Kitchen", "systems"], photo: BASE + "p3.webp", focus: "52% 31%" },
];

export type ParenNameProps = {
  people?: ParenPerson[];
  /** the big asterisk and the counter */
  accent?: string;
  /** 300 light, 500 medium, 700 bold */
  weight?: number;
  /** "upper" sets every line in capitals, "title" keeps the names as written */
  letterCase?: "upper" | "title";
  label?: string;
  /** ms between people when it plays by itself */
  interval?: number;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number) => void;
};

type Roll = { at: number; last: number };
const mod = (a: number, n: number) => ((a % n) + n) % n;

function Ast({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="currentColor">
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" />
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" transform="rotate(60 12 12)" />
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/* every letter in its own box, so they can leave and arrive one after another inside a clipped line */
function RollWord({ items, roll, delay }: { items: string[]; roll: Roll; delay: number }) {
  const n = Math.max(1, items.length);
  const on = mod(roll.at, n);
  const out = roll.last < -1e6 ? -1 : mod(roll.last, n);
  return (
    <span className="prn-roll">
      {items.map((w, i) => (
        <span key={i} className={i === on ? "prn-on" : i === out && n > 1 ? "prn-out" : "prn-wait"} aria-hidden="true">
          {Array.from(w).map((c, j) => (
            <i key={j} style={{ "--i": j, "--d": delay } as CSSProperties}>
              {c === " " ? " " : c}
            </i>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function ParenName({
  people = PEOPLE,
  accent = "#ff5a1f",
  weight = 500,
  letterCase = "upper",
  label = "The partners",
  interval = 2600,
  autoplay = true,
  sound = true,
  onChange,
}: ParenNameProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const [roll, setRoll] = useState<Roll>({ at: 0, last: -1e9 });
  const touched = useRef(-1e9);
  const over = useRef(false);
  const live = useRef({ sound, onChange });
  live.current = { sound, onChange };
  const n = Math.max(1, people.length);
  const on = mod(roll.at, n);
  const p = people[on];

  const tick = useCallback(() => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audioRef.current ?? (audioRef.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(1300, t);
      o.frequency.exponentialRampToValueAtTime(720, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* sound is a nicety */
    }
  }, []);
  useEffect(() => () => void audioRef.current?.close(), []);
  useEffect(() => {
    live.current.onChange?.(on);
  }, [on]);

  /* self-play: only when seen, the tab is visible, nobody is pointing at it and nobody touched it for 6 s */
  useEffect(() => {
    const el = rootRef.current;
    if (!autoplay || !el || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    const io = new IntersectionObserver(([en]) => {
      seen = en.isIntersecting;
    });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!seen || document.hidden || over.current || performance.now() - touched.current < 6000) return;
      setRoll((r) => ({ at: r.at + 1, last: r.at }));
    }, Math.max(1200, interval));
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [autoplay, interval, n]);

  const step = (d: number) => {
    touched.current = performance.now();
    setRoll((r) => ({ at: r.at + d, last: r.at }));
    tick();
  };
  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      step(-1);
    }
  };
  /* the portrait leans toward the pointer: one CSS variable, eased by a transition, no loop */
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  };

  const w = Math.min(800, Math.max(200, weight));
  const lines = (k: 0 | 1, part: "name" | "role") => people.map((x) => x[part][k]);

  return (
    <div
      ref={rootRef}
      className={`prn-root${letterCase === "title" ? " prn-title" : ""}`}
      style={{ "--acc": accent, "--w": w, "--k": roll.at } as CSSProperties}
      role="group"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={`${label}: ${p ? `${p.name.join(" ")}, ${p.role.join(" ")}` : ""}. ${on + 1} of ${n}. Click or use the arrow keys for the next.`}
      onKeyDown={onKey}
      onClick={() => step(1)}
      onPointerMove={onMove}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") over.current = true;
      }}
      onPointerLeave={() => {
        over.current = false;
        rootRef.current?.style.setProperty("--px", "0");
      }}
    >
      <style>{CSS}</style>
      <div className="prn-top" aria-hidden="true">
        <span>{label}</span>
        <span className="prn-count">
          <b>{String(on + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
        </span>
      </div>
      <div className="prn-stack" aria-hidden="true">
        <RollWord items={lines(0, "name")} roll={roll} delay={0} />
        <RollWord items={lines(1, "name")} roll={roll} delay={60} />
        <div className="prn-row">
          <span className="prn-rule" />
          <button type="button" className="prn-step" tabIndex={-1} aria-label="Previous" onClick={(e) => (e.stopPropagation(), step(-1))}>
            <Arrow flip />
          </button>
          <Ast className="prn-sm" />
          <span className="prn-gap" />
          <Ast className="prn-big" />
          <span className="prn-par" key={"l" + roll.at}>
            (
          </span>
          <span className="prn-pic">
            {people.map((x, i) => (
              <img
                key={i}
                className={i === on ? "prn-on" : undefined}
                src={x.photo}
                alt=""
                width={600}
                height={800}
                decoding="async"
                draggable={false}
                style={{ objectPosition: x.focus ?? "50% 25%", transformOrigin: x.focus ?? "50% 25%" }}
              />
            ))}
          </span>
          <span className="prn-par prn-par-r" key={"r" + roll.at}>
            )
          </span>
          <span className="prn-gap" />
          <Ast className="prn-sm" />
          <button type="button" className="prn-step" tabIndex={-1} aria-label="Next" onClick={(e) => (e.stopPropagation(), step(1))}>
            <Arrow />
          </button>
          <span className="prn-rule" />
        </div>
        <RollWord items={lines(0, "role")} roll={roll} delay={120} />
        <RollWord items={lines(1, "role")} roll={roll} delay={180} />
      </div>
    </div>
  );
}

const CSS = `
.prn-root{box-sizing:border-box;position:relative;container-type:inline-size;width:min(100%,560px);padding:18px 0 20px;display:flex;flex-direction:column;gap:14px;
  font-family:inherit;font-size:16px;line-height:1.2;color:#16150f;--px:0;cursor:pointer;outline:none;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;
  --ease:cubic-bezier(.16,1,.3,1);--spring:cubic-bezier(.3,1.25,.4,1)}
.prn-root *,.prn-root *::before,.prn-root *::after{box-sizing:border-box}
.prn-root:focus-visible{outline:2px solid var(--acc);outline-offset:-4px;border-radius:20px}
.prn-top{display:flex;justify-content:space-between;padding:0 22px;font-size:10.5px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:#6f6a5f}
.prn-count{font-variant-numeric:tabular-nums}
.prn-count b{font-weight:600;color:var(--acc)}
.prn-stack{display:flex;flex-direction:column;align-items:center;font-size:clamp(36px,10.4cqi,58px);font-weight:var(--w);line-height:.86;letter-spacing:-.035em;text-transform:uppercase}
.prn-title .prn-stack{text-transform:none;letter-spacing:-.03em;line-height:.92}

/* the roll: the old word leaves fast with an ease-in, the new one rises with an ease-out, a letter at a time */
.prn-roll{display:inline-grid;justify-items:center;overflow:hidden;padding:.07em .04em;margin:-.07em 0;max-width:100%}
.prn-title .prn-roll{padding:.12em .04em .16em;margin:-.12em 0 -.16em}
.prn-roll>span{grid-area:1/1;white-space:nowrap}
.prn-roll i{display:inline-block;font-style:normal;transition:transform .75s var(--ease),opacity .2s linear;transition-delay:calc(var(--i) * 26ms + var(--d) * 1ms + 250ms)}
.prn-roll>.prn-out i{transform:translateY(-140%);opacity:0;transition:transform .3s cubic-bezier(.6,0,.9,.3),opacity .22s linear .06s;transition-delay:calc(var(--i) * 16ms + var(--d) * .6ms)}
.prn-roll>.prn-wait i{transform:translateY(140%);transition:none}

/* the row: a hairline from edge to edge, the arrows riding on it, the portrait in parentheses */
.prn-row{display:flex;align-items:center;width:100%;margin:.03em 0}
.prn-rule{flex:1;min-width:6px;height:1px;background:currentColor}
.prn-step{display:grid;place-items:center;flex:none;width:26px;height:26px;margin:0 7px;padding:0;border:1px solid currentColor;border-radius:50%;background:transparent;color:inherit;cursor:pointer;
  transition:background .2s,color .2s,transform .2s var(--spring)}
.prn-step svg{width:11px;height:11px;display:block}
.prn-step:hover{background:#16150f;color:#f4eee2}
.prn-step:active{transform:scale(.9)}
.prn-sm{width:12px;height:12px;flex:none}
.prn-gap{width:14px;flex:none}
.prn-big{width:24px;height:24px;flex:none;align-self:flex-start;margin:2px 3px 0 0;color:var(--acc);transform:rotate(calc(var(--k) * 60deg));transition:transform .9s var(--spring)}
.prn-par{display:block;flex:none;font-weight:300;line-height:1;transform-origin:50% 55%}
.prn-pic{position:relative;display:block;flex:none;width:74px;height:50px;margin:0 3px;overflow:hidden;background:#ddd5c4}
.prn-pic img{position:absolute;inset:0;display:block;width:100%;height:100%;max-width:none;object-fit:cover;opacity:0;
  transform:translateX(calc(var(--px) * 3px)) scale(1.9);transition:opacity .45s ease,transform .9s var(--ease)}
.prn-pic img.prn-on{opacity:1;transform:translateX(calc(var(--px) * 3px)) scale(1.35)}
@media (prefers-reduced-motion:no-preference){
  .prn-par{animation:prn-pinch .8s var(--spring) both}
  .prn-par-r{animation-name:prn-pinch-r}
}
@keyframes prn-pinch{40%{transform:translateX(7px) scaleY(.88)}}
@keyframes prn-pinch-r{40%{transform:translateX(-7px) scaleY(.88)}}
@media (prefers-reduced-motion:reduce){
  .prn-roll i,.prn-pic img,.prn-big{transition:none !important}
}
`;
