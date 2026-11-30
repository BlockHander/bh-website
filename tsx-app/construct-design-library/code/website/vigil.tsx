"use client";
// Construct Design · vigil. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=vigil

/**
 * VIGIL · website hero
 *
 * The first screen of a three-night music festival on a harbour pier. A dark
 * crowd photographed with one hard flash fills the screen; across its whole
 * width runs the festival's wordmark, VIGIL27, in a heavy wide grotesk, solid
 * signal red, the letters almost touching. A red bar along the top holds
 * "Buy tickets" in the middle and "Close" on the right, and tiny red links sit
 * in the corners, like a poster's small print.
 *
 * The festival is on. Every letter of the wordmark is a band of a meter: the
 * left letters jump on the kick, the middle ones on the snare, the right ones
 * on the off-beat hats, at 120 BPM, each with its own fall-back like a VU
 * needle. On every bar (four beats) the picture cuts to the next of three
 * crowd photographs behind a short double strobe. The pointer pushes the
 * letters: they lean and slide away from it. Press anywhere on the picture
 * for a drop (every letter jumps at once, a big flash, a low thump).
 *
 * "Buy tickets" drops a red panel out of the bar: three passes (one night,
 * weekend, late), a quantity stepper, the total, and a "Pay" button that
 * confirms and folds the panel back after two seconds (a demo nicety: remove
 * the timeout in `pay` to keep it open). "Close" folds it; with the panel
 * folded, "Close" tucks the bar away and "Tickets" in the nav brings it back.
 * Left alone, the page pushes its own letters now and then and opens the
 * panel, picks a pass and folds it again, silently.
 *
 * One file, React only. The typefaces come from Google Fonts (loaded in the CSS).
 *
 *   <Vigil />
 *   <Vigil word="NOCTA26" tone="#ff3b00" bpm={128} />
 *
 * Props
 *   word      the wordmark (letters, then digits split onto a second
 *             line on a phone)                                   "VIGIL27"
 *   tone      the signal colour (wordmark, bar, links, panel)    "#ff2b1f"
 *   bpm       the tempo the letters pump to                       120
 *   photos    three crowd photographs, cut on every bar          ["/design/websites/vigil/crowd-1.webp", …]
 *   dates     the line under the wordmark, left                  "12–14 June 2027"
 *   place     the line under the wordmark, right                 "Maashaven Pier, Rotterdam"
 *   sound     tiny synthesized sounds on interaction             true
 *   onPay     called with { pass, qty, total } when Pay is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the wordmark breaks into
 * two lines (VIGIL over a huge 27), each filling the width.
 * The loop pauses off screen and in a hidden tab.
 * Reduced motion: the letters stand still, no photo cuts, no strobe, no
 * self-play; the panel opens without sliding.
 * Keyboard: Tab to "Buy tickets", Enter opens the panel; the passes are a
 * radio group (arrow keys), the stepper has − and + buttons, Escape folds it.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent } from "react";

type Pass = { id: string; name: string; note: string; price: number };
type Props = {
  word?: string;
  tone?: string;
  bpm?: number;
  photos?: string[];
  dates?: string;
  place?: string;
  sound?: boolean;
  onPay?: (order: { pass: string; qty: number; total: number }) => void;
};

const PASSES: Pass[] = [
  { id: "night", name: "One night", note: "Fri, Sat or Sun · 18:00–04:00", price: 69 },
  { id: "weekend", name: "Weekend", note: "All three nights + the night ferry", price: 165 },
  { id: "late", name: "Late", note: "Any night, doors after 01:00", price: 35 },
];
const PHOTOS = ["/design/websites/vigil/crowd-1.webp", "/design/websites/vigil/crowd-2.webp", "/design/websites/vigil/crowd-3.webp"];
const IDLE_MS = 6000; // self-play waits this long after the visitor's last touch
const CYCLE = 16; // seconds of one self-play loop

/* Sound: tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when <html data-cd-mute="1">, and until the visitor has interacted.
   Delete this hook and its calls to make the page silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.04, 0.12);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.04, 0.06), t + 0.004);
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
        }
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* A drum hit: instant attack, exponential fall. x is the phase since the hit (0..1). */
const env = (x: number, k: number) => (x < 0.04 ? x / 0.04 : Math.exp(-(x - 0.04) * k));
/* Fixed pseudo-random numbers (no Math.random, so every visitor sees the same groove). */
const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const euro = (n: number) => `€${n.toLocaleString("en-US")}`;

/* Letters, then digits: VIGIL27 → ["VIGIL", "27"]. Otherwise one line. */
function splitWord(w: string): string[] {
  const m = w.match(/^([^0-9]+)([0-9].*)$/);
  if (m) return [m[1], m[2]];
  return [w];
}

export default function Vigil({
  word = "VIGIL27",
  tone = "#ff2b1f",
  bpm = 120,
  photos = PHOTOS,
  dates = "12–14 June 2027",
  place = "Maashaven Pier, Rotterdam",
  sound = true,
  onPay,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const strobeRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [open, setOpen] = useState(false);
  const [barShown, setBarShown] = useState(true);
  const [pass, setPass] = useState(1);
  const [qty, setQty] = useState(2);
  const [paid, setPaid] = useState(false);

  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;
  const lastTouch = useRef(-1e9);
  const dropAt = useRef(-1e9);
  const openRef = useRef(open);
  openRef.current = open;
  const paidTimer = useRef(0);

  const lines = splitWord(word.toUpperCase());
  const chars = lines.join("").split("");

  const touch = () => {
    lastTouch.current = performance.now();
  };

  /* ---------- fit: the wordmark always runs edge to edge ---------- */
  useEffect(() => {
    const root = rootRef.current;
    const wm = wordRef.current;
    if (!root || !wm) return;
    let dead = false;
    const fit = () => {
      if (dead) return;
      const W = root.clientWidth;
      const phone = W <= 640;
      const ls = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
      ls.forEach((l) => (l.style.fontSize = "100px"));
      if (phone && ls.length > 1) {
        ls.forEach((l) => {
          const w = l.offsetWidth || 1;
          l.style.fontSize = `${r3((100 * (W - 20)) / w)}px`;
        });
      } else {
        const w = ls.reduce((s, l) => s + l.offsetWidth, 0) || 1;
        const fs = `${r3((100 * W * 0.986) / w)}px`;
        ls.forEach((l) => (l.style.fontSize = fs));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    void document.fonts?.ready.then(fit);
    const onFonts = () => fit();
    document.fonts?.addEventListener?.("loadingdone", onFonts);
    return () => {
      dead = true;
      ro.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", onFonts);
    };
  }, [word]);

  /* ---------- the loop: letters on the beat, cuts on the bar, the pointer, self-play ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let clock = 0; // seconds of music played (paused off screen)
    let auto = 0; // seconds of self-play
    let lastBar = -1;
    let photo = 0;
    let cutAt = -1e9;
    const n = letterRefs.current.length;
    const lvl = new Array(n).fill(0);
    const lean = new Array(n).fill(0);
    const push = new Array(n).fill(0);
    const ptr = { x: 0, y: 0, on: false };
    const ghost = { x: 0, y: 0, on: false };
    let did = { open: false, pick: false, plus: false, close: false };

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const s = root.offsetWidth / (r.width || 1);
      ptr.x = (e.clientX - r.left) * s;
      ptr.y = (e.clientY - r.top) * s;
      ptr.on = true;
      touch();
    };
    const onLeave = () => {
      ptr.on = false;
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
    });
    io.observe(root);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      clock += dt;
      const W = root.offsetWidth;
      const H = root.offsetHeight;
      const beat = (clock * bpmRef.current) / 60;
      const bar = Math.floor(beat / 4);

      /* the cut, on every bar: next photograph, a double strobe */
      if (bar !== lastBar) {
        if (lastBar >= 0) {
          photo = (photo + 1) % 3;
          imgRefs.current.forEach((im, i) => im && (im.style.opacity = i === photo ? "1" : "0"));
          cutAt = clock;
        }
        lastBar = bar;
      }
      const ph = imgRefs.current[photo];
      if (ph) {
        const k = (beat % 4) / 4; // slow push-in across the bar
        ph.style.transform = `scale(${r3(1.075 - 0.045 * k)})`;
      }
      const sinceCut = clock - cutAt;
      const sinceDrop = (now - dropAt.current) / 1000;
      let flash = 0;
      if (sinceCut < 0.5) flash = Math.max(0.62 * Math.exp(-sinceCut / 0.045), sinceCut > 0.1 ? 0.34 * Math.exp(-(sinceCut - 0.1) / 0.05) : 0);
      if (sinceDrop < 0.8) flash = Math.max(flash, 0.85 * Math.exp(-sinceDrop / 0.12));
      if (strobeRef.current) strobeRef.current.style.opacity = flash < 0.004 ? "0" : String(r3(flash));

      /* self-play, only while nobody has touched the page for a while */
      const idle = now - lastTouch.current > IDLE_MS;
      ghost.on = false;
      if (idle) {
        auto += dt;
        const c = auto % CYCLE;
        if (c < dt) did = { open: false, pick: false, plus: false, close: false };
        if (c > 2.6 && c < 5.6) {
          const p = (c - 2.6) / 3;
          ghost.on = true;
          ghost.x = W * (-0.05 + 1.1 * (p * p * (3 - 2 * p)));
          ghost.y = H * 0.5;
        }
        if (c > 8 && !did.open) {
          did.open = true;
          if (!openRef.current) {
            setBarShown(true);
            setOpen(true);
            did.close = false;
          } else did.close = true; // the visitor left it open: leave it alone
        }
        if (c > 9.3 && !did.pick && !did.close) {
          did.pick = true;
          setPass((p) => (p + 1) % 3);
        }
        if (c > 10.3 && !did.plus && !did.close) {
          did.plus = true;
          setQty((q) => (q >= 4 ? 1 : q + 1));
        }
        if (c > 12.6 && !did.close) {
          did.close = true;
          setOpen(false);
        }
      }

      /* the letters: a meter with one band per letter */
      const P = ptr.on ? ptr : ghost.on ? ghost : null;
      const wb = wordRef.current?.getBoundingClientRect();
      const rr = root.getBoundingClientRect();
      const sc = W / (rr.width || 1);
      const kick = env(beat % 1, 5.2);
      const snare = env(((beat + 1) / 2) % 1, 6.5) * (Math.floor(beat) % 2 === 1 ? 1 : 0.25);
      const hat = env((beat * 2 + 1) % 2 / 2, 9);
      const jump = sinceDrop < 0.9 ? Math.sin(Math.min(1, sinceDrop / 0.42) * Math.PI) : 0;
      const land = sinceDrop > 0.42 && sinceDrop < 0.9 ? Math.exp(-(sinceDrop - 0.42) / 0.09) : 0;
      for (let i = 0; i < n; i++) {
        const el = letterRefs.current[i];
        if (!el) continue;
        const b = n > 1 ? i / (n - 1) : 0.5;
        const lo = Math.pow(1 - b, 1.4);
        const hi = Math.pow(b, 1.4);
        const mid = Math.max(0, 1 - Math.abs(b - 0.5) * 2);
        const vary = 0.72 + 0.28 * hash(i, Math.floor(beat));
        const target = (lo * kick + mid * snare * 0.95 + hi * hat * 0.8) * vary + 0.05 * Math.sin(clock * 2.3 + i * 1.7);
        lvl[i] = target > lvl[i] ? target : Math.max(target, lvl[i] - dt * 2.6); // a needle that falls back slower than it rises

        let lt = 0;
        let pt = 0;
        if (P && wb) {
          const lb = el.getBoundingClientRect();
          const cx = (lb.left + lb.width / 2 - rr.left) * sc;
          const cy = ((wb.top + wb.bottom) / 2 - rr.top) * sc;
          const dx = cx - P.x;
          const f = Math.exp(-Math.pow(dx / (W * 0.2), 2)) * Math.exp(-Math.pow((P.y - cy) / (H * 0.42), 2));
          const side = Math.tanh(dx / (W * 0.035));
          lt = side * f;
          pt = side * f;
        }
        const ease = 1 - Math.exp(-dt * 9);
        lean[i] += (lt - lean[i]) * ease;
        push[i] += (pt - push[i]) * ease;
        const fs = parseFloat(el.parentElement?.style.fontSize || "100") || 100;
        const sy = 1 + 0.3 * lvl[i] + 0.5 * jump - 0.22 * land;
        const sx = 1 - 0.05 * lvl[i] - 0.06 * jump + 0.08 * land;
        const ty = -jump * fs * 0.16;
        el.style.transform = `translate(${r3(push[i] * fs * 0.16)}px, ${r3(ty)}px) skewX(${r3(-lean[i] * 14)}deg) scale(${r3(sx)}, ${r3(sy)})`;
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [word]);

  useEffect(() => () => window.clearTimeout(paidTimer.current), []);

  /* ---------- actions ---------- */
  const total = PASSES[pass].price * qty;
  const openPanel = () => {
    touch();
    setBarShown(true);
    setOpen((o) => {
      blipRef.current(o ? [{ f: 520, to: 260, d: 0.05, g: 0.03, type: "triangle" }] : [{ f: 140, to: 48, d: 0.11, g: 0.06 }, { f: 2400, d: 0.02, g: 0.012, noise: true }]);
      return !o;
    });
  };
  const close = () => {
    touch();
    if (open) {
      setOpen(false);
      blip([{ f: 520, to: 260, d: 0.05, g: 0.03, type: "triangle" }]);
    } else {
      setBarShown(false);
    }
  };
  const step = (d: number) => {
    touch();
    setQty((q) => {
      const v = Math.max(1, Math.min(8, q + d));
      if (v !== q) blip([{ f: d > 0 ? 1180 : 860, d: 0.025, g: 0.03, type: "square" }]);
      return v;
    });
  };
  const pick = (i: number) => {
    touch();
    setPass(i);
    blip([{ f: 980, d: 0.02, g: 0.025, type: "square" }]);
  };
  const pay = () => {
    touch();
    if (paid) return;
    setPaid(true);
    onPay?.({ pass: PASSES[pass].id, qty, total });
    blip([
      { f: 660, d: 0.07, g: 0.04, type: "triangle" },
      { f: 990, d: 0.09, g: 0.04, type: "triangle", at: 0.08 },
    ]);
    window.clearTimeout(paidTimer.current);
    /* demo reset: fold the panel after 2 s so the next visitor can try again */
    paidTimer.current = window.setTimeout(() => {
      setOpen(false);
      window.setTimeout(() => setPaid(false), 500);
    }, 2000);
  };
  const onPassKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      pick((pass + 1) % 3);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      pick((pass + 2) % 3);
    }
  };
  const onRootKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      touch();
    }
  };
  const onScenePress = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button,[role=radio]")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    dropAt.current = performance.now();
    blip([{ f: 120, to: 40, d: 0.12, g: 0.06 }, { f: 1800, d: 0.05, g: 0.02, noise: true }]);
  };

  // pass the passes' focus along with the selection (roving tabindex)
  const passRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusPass = useRef(false);
  useEffect(() => {
    if (focusPass.current) passRefs.current[pass]?.focus();
  }, [pass]);

  let li = 0;
  const style = { "--vgl-tone": tone } as CSSProperties;
  const nolink = (e: RMouseEvent) => e.preventDefault();
  return (
    <div
      ref={rootRef}
      className={`vgl-root${open ? " vgl-open" : ""}${barShown ? "" : " vgl-nobar"}`}
      style={style}
      onKeyDown={onRootKey}
      onPointerDown={onScenePress}
    >
      <style>{css}</style>
      <div className="vgl-photos" aria-hidden="true">
        {photos.slice(0, 3).map((src, i) => (
          <img
            key={src + i}
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            src={src}
            alt=""
            width={1536}
            height={1024}
            decoding="async"
            draggable={false}
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="vgl-shade" aria-hidden="true" />
      <div ref={strobeRef} className="vgl-strobe" aria-hidden="true" />

      <h1 ref={wordRef} className="vgl-word" aria-label={`${word} · ${dates} · ${place}`}>
        {lines.map((ln, k) => (
          <span
            key={k}
            ref={(el) => {
              lineRefs.current[k] = el;
            }}
            className="vgl-line"
            style={{ "--vgl-n": ln.length, "--vgl-all": chars.length } as CSSProperties}
            aria-hidden="true"
          >
            {ln.split("").map((ch) => {
              const idx = li++;
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="vgl-l"
                >
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <div className="vgl-meta" aria-hidden="true">
        <span>{dates}</span>
        <span className="vgl-mid">Three nights on the water · 41 artists · 4 stages</span>
        <span>{place}</span>
      </div>

      <div className="vgl-top">
        <div className="vgl-bar">
          <button type="button" className="vgl-buy" aria-expanded={open} aria-controls={`${uid}-panel`} onClick={openPanel}>
            Buy tickets
          </button>
          <button type="button" className="vgl-close" onClick={close} aria-label={open ? "Close tickets" : "Hide the ticket bar"}>
            Close
          </button>
        </div>
        <div className="vgl-drop">
          <section id={`${uid}-panel`} className="vgl-panel" aria-label="Tickets" aria-hidden={!open} inert={!open}>
            <div className="vgl-passes" role="radiogroup" aria-label="Pass" onKeyDown={onPassKey} onFocus={() => (focusPass.current = true)} onBlur={() => (focusPass.current = false)}>
              {PASSES.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    passRefs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={pass === i}
                  tabIndex={pass === i ? 0 : -1}
                  className="vgl-pass"
                  onClick={() => pick(i)}
                >
                  <span className="vgl-pname">{p.name}</span>
                  <span className="vgl-pnote">{p.note}</span>
                  <span className="vgl-price">{euro(p.price)}</span>
                </button>
              ))}
            </div>
            <div className="vgl-check">
              <div className="vgl-qrow">
                <span className="vgl-qlabel">Tickets</span>
                <div className="vgl-stepper">
                  <button type="button" aria-label="One ticket less" onClick={() => step(-1)} disabled={qty <= 1}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" /></svg>
                  </button>
                  <output aria-live="polite" aria-label={`${qty} tickets`}>{qty}</output>
                  <button type="button" aria-label="One ticket more" onClick={() => step(1)} disabled={qty >= 8}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6 2v8" /></svg>
                  </button>
                </div>
              </div>
              <div className="vgl-total">
                <span>Total</span>
                <b key={total}>{euro(total)}</b>
              </div>
              <button type="button" className={`vgl-pay${paid ? " vgl-paid" : ""}`} onClick={pay} aria-live="polite">
                {paid ? "Paid · see you on the pier" : `Pay ${euro(total)}`}
              </button>
            </div>
          </section>
        </div>
      </div>

      <nav className="vgl-nav" aria-label="Festival">
        <div className="vgl-links">
          <a href="#" onClick={nolink} className="vgl-brand">Vigil 27</a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (!open) openPanel();
            }}
          >
            Tickets
          </a>
          <a href="#" onClick={nolink}>Lineup</a>
          <a href="#" onClick={nolink}>Map</a>
          <a href="#" onClick={nolink}>Info</a>
        </div>
        <div className="vgl-links vgl-right">
          <a href="#" onClick={nolink}>Radio</a>
          <a href="#" onClick={nolink}>Archive</a>
          <a href="#" onClick={nolink}>Volunteer</a>
          <a href="#" onClick={nolink}>Subscribe</a>
        </div>
      </nav>

      <footer className="vgl-foot">
        <p>Vigil is held on Maashaven Pier. We thank the harbour pilots, the dock crews and the people of Katendrecht, who lend us their water for three nights.</p>
        <p className="vgl-credit">Photographs by the Vigil crew · © Vigil 2027</p>
      </footer>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Inter+Tight:wght@500;600;700&display=swap');
.vgl-root {
  --vgl-tone: #ff2b1f;
  --vgl-ink: #0a0605;
  container-type: inline-size;
  position: relative;
  width: 100%;
  height: var(--design-h, 100svh);
  min-height: 640px;
  overflow: hidden;
  isolation: isolate;
  background: #0a0605;
  color: var(--vgl-tone);
  font-family: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  user-select: none;
  -webkit-user-select: none;
}
.vgl-photos { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
.vgl-photos img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%;
  transform: scale(1.06); transform-origin: 50% 45%; will-change: transform, opacity; pointer-events: none;
}
.vgl-shade {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    linear-gradient(180deg, rgba(10,6,5,.5) 0%, rgba(10,6,5,0) 16%, rgba(10,6,5,0) 76%, rgba(10,6,5,.55) 100%),
    radial-gradient(80% 65% at 50% 48%, rgba(10,6,5,0), rgba(10,6,5,.32));
}
.vgl-strobe { position: absolute; inset: 0; z-index: 2; background: #fff4ea; opacity: 0; pointer-events: none; mix-blend-mode: screen; }

.vgl-word {
  position: absolute; z-index: 3; left: 0; right: 0; top: 50%; margin: 0;
  display: flex; justify-content: center; align-items: flex-end;
  transform: translateY(-46%);
  font-family: "Archivo", "Archivo Black", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  color: var(--vgl-tone); line-height: .74; letter-spacing: -.055em; white-space: nowrap;
  pointer-events: none;
}
.vgl-line { display: flex; font-size: calc(98.6cqi / var(--vgl-all) / .86); }
.vgl-l { display: inline-block; transform-origin: 50% 96%; will-change: transform; }

.vgl-meta {
  position: absolute; z-index: 3; left: 12px; right: 12px; top: calc(50% + 11.4cqi);
  display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; letter-spacing: .005em;
  pointer-events: none; text-shadow: 0 0 14px rgba(10,6,5,.7);
}

.vgl-top { position: absolute; z-index: 6; left: 0; right: 0; top: 0; transition: transform .38s cubic-bezier(.2,.8,.2,1); }
.vgl-nobar .vgl-top { transform: translateY(-100%); }
.vgl-bar {
  position: relative; height: 22px; background: var(--vgl-tone); color: var(--vgl-ink);
  display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700;
}
.vgl-bar button {
  font: inherit; color: inherit; background: none; border: 0; padding: 0 8px; height: 22px; cursor: pointer;
  letter-spacing: .005em; transition: opacity .15s;
}
.vgl-bar button:hover { opacity: .65; }
.vgl-close { position: absolute; right: 4px; top: 0; }
.vgl-root button:focus-visible, .vgl-root a:focus-visible { outline: 1.5px solid currentColor; outline-offset: 2px; border-radius: 2px; }

.vgl-drop { overflow: hidden; pointer-events: none; }
.vgl-panel {
  background: var(--vgl-tone); color: var(--vgl-ink); pointer-events: auto;
  display: grid; grid-template-columns: 3fr 1.15fr; gap: 0; padding: 18px 12px 14px;
  border-top: 1px solid rgba(10,6,5,.18);
  transform: translateY(-101%);
  transition: transform .32s cubic-bezier(.5,0,.75,0);
}
.vgl-open .vgl-panel { transform: none; transition: transform .52s cubic-bezier(.22,1.25,.36,1); }
.vgl-passes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding-right: 16px; }
.vgl-pass {
  font: inherit; color: var(--vgl-ink); text-align: left; background: transparent; cursor: pointer;
  border: 0; border-top: 2px solid var(--vgl-ink); padding: 10px 10px 12px; border-radius: 0;
  display: grid; grid-template-rows: auto auto 1fr; gap: 3px; min-height: 148px;
  transition: background-color .18s, color .18s, transform .18s cubic-bezier(.3,1.4,.5,1);
}
.vgl-pass:active { transform: scale(.98); }
.vgl-pass[aria-checked="true"] { background: var(--vgl-ink); color: var(--vgl-tone); }
.vgl-pname { font-size: 13px; font-weight: 700; }
.vgl-pnote { font-size: 11px; font-weight: 500; opacity: .75; }
.vgl-price {
  align-self: end; font-family: "Archivo", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  font-size: 54px; line-height: .8; letter-spacing: -.04em; font-variant-numeric: tabular-nums;
}
.vgl-check { display: flex; flex-direction: column; gap: 10px; border-top: 2px solid var(--vgl-ink); padding-top: 10px; }
.vgl-qrow, .vgl-total { display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 700; }
.vgl-stepper { display: flex; align-items: center; gap: 2px; }
.vgl-stepper button {
  width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid var(--vgl-ink); background: transparent; color: var(--vgl-ink);
  display: grid; place-items: center; cursor: pointer; padding: 0;
  transition: transform .18s cubic-bezier(.3,1.4,.5,1), background-color .15s, color .15s, opacity .15s;
}
.vgl-stepper button:hover:not(:disabled) { background: var(--vgl-ink); color: var(--vgl-tone); }
.vgl-stepper button:active:not(:disabled) { transform: scale(.9); }
.vgl-stepper button:disabled { opacity: .3; cursor: default; }
.vgl-stepper svg { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: square; }
.vgl-stepper output { width: 30px; text-align: center; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.vgl-total b {
  display: inline-block; font-family: "Archivo", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  font-size: 30px; letter-spacing: -.04em; font-variant-numeric: tabular-nums; line-height: .9;
  animation: vgl-tick .32s cubic-bezier(.3,1.5,.5,1);
}
@keyframes vgl-tick { from { transform: translateY(-30%) scaleY(1.25); } to { transform: none; } }
.vgl-pay {
  margin-top: auto; font: inherit; font-size: 13px; font-weight: 700; height: 42px; border: 0; border-radius: 0; cursor: pointer;
  background: var(--vgl-ink); color: var(--vgl-tone);
  transition: transform .18s cubic-bezier(.3,1.4,.5,1), background-color .2s, color .2s;
}
.vgl-pay:active { transform: scale(.97); }
.vgl-paid { background: #fff4ea; color: var(--vgl-ink); }

.vgl-nav {
  position: absolute; z-index: 5; left: 12px; right: 12px; top: 30px;
  display: flex; justify-content: space-between; font-size: 11px; font-weight: 600;
  transition: transform .38s cubic-bezier(.2,.8,.2,1);
}
.vgl-nobar .vgl-nav { transform: translateY(-22px); }
.vgl-links { display: flex; gap: 14px; }
.vgl-links a { color: var(--vgl-tone); text-decoration: none; transition: opacity .15s; }
.vgl-links a:hover { opacity: .6; }
.vgl-brand { font-weight: 700; }

.vgl-foot {
  position: absolute; z-index: 4; left: 12px; right: 12px; bottom: 12px;
  display: flex; justify-content: space-between; align-items: flex-end; gap: 40px;
  font-size: 11px; font-weight: 600; line-height: 1.35; text-shadow: 0 0 14px rgba(10,6,5,.7);
}
.vgl-foot p { margin: 0; max-width: 560px; }
.vgl-credit { text-align: right; white-space: nowrap; }

@container (max-width: 900px) {
  .vgl-mid { display: none; }
  .vgl-right a:not(:last-child) { display: none; }
  .vgl-price { font-size: 40px; }
  .vgl-foot p:first-child { max-width: 380px; }
}
@container (max-width: 640px) {
  .vgl-word { flex-direction: column; align-items: center; top: 47%; transform: translateY(-50%); line-height: .76; }
  .vgl-line { font-size: calc(96cqi / var(--vgl-n) / .86); }
  .vgl-line + .vgl-line { margin-top: .02em; }
  .vgl-meta { top: auto; bottom: 72px; flex-direction: column; gap: 1px; }
  .vgl-credit { display: none; }
  .vgl-meta .vgl-mid { display: block; }
  .vgl-links { gap: 12px; }
  .vgl-right { display: none; }
  .vgl-foot { flex-direction: column; align-items: flex-start; gap: 4px; }
  .vgl-credit { text-align: left; }
  .vgl-panel { grid-template-columns: 1fr; padding: 12px 12px 14px; gap: 12px; }
  .vgl-passes { grid-template-columns: 1fr; gap: 0; padding-right: 0; }
  .vgl-pass { min-height: 0; grid-template-columns: 1fr auto; grid-template-rows: auto auto; padding: 8px 10px; border-top-width: 1.5px; column-gap: 10px; }
  .vgl-pname { grid-column: 1; }
  .vgl-pnote { grid-column: 1; }
  .vgl-price { grid-column: 2; grid-row: 1 / span 2; font-size: 34px; align-self: center; }
}
@media (prefers-reduced-motion: reduce) {
  .vgl-panel, .vgl-open .vgl-panel, .vgl-top, .vgl-nav { transition: none; }
  .vgl-total b { animation: none; }
  .vgl-photos img { transform: none; }
}
`;
