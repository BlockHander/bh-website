"use client";
// Construct Design · ticket-bar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ticket-bar

/**
 * TICKET BAR
 *
 * The thin signal-red bar a festival runs along the top of its site, with
 * "Buy tickets" in the middle and "Close" on the right in tiny black type.
 * "Buy tickets" drops a red panel out of the bar on a spring: three passes
 * with their prices set big in a heavy wide grotesk, a quantity stepper, the
 * total (it ticks over as it changes) and a black "Pay €…" button. Paying
 * confirms in place, then the panel folds back up after two seconds (a demo
 * nicety so the next visitor can try it; remove the timeout in `pay`).
 * "Close" folds it at any time. Left alone, it picks a pass, adds a ticket,
 * folds and opens again by itself, silently.
 *
 * One file, React only. Loads Archivo for the prices from Google Fonts
 * (falls back to Arial Black); everything else inherits your font.
 *
 *   <TicketBar />
 *   <TicketBar passes={[{ id: "day", name: "Day", note: "Sat only", price: 49 }]} currency="£" />
 *
 * Props
 *   passes       the passes: { id, name, note, price }[]      One night / Weekend / Late
 *   currency     the sign before every price                  "€"
 *   tone         the bar and panel colour                     "#ff2b1f"
 *   label        the bar's button                             "Buy tickets"
 *   defaultOpen  starts with the panel open                   true
 *   max          the most tickets in one order                8
 *   sound        tiny clicks on every change                  true
 *   autoplay     plays itself while nobody is on it           true
 *   onPay        called with { pass, qty, total }
 *
 * Keyboard: Tab to "Buy tickets", Enter toggles the panel; the passes are a
 * radio group (arrow keys), − and + are buttons, Escape folds the panel.
 * Reduced motion: the panel opens and folds without sliding, nothing plays
 * by itself.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Pass = { id: string; name: string; note: string; price: number };
type Props = {
  passes?: Pass[];
  currency?: string;
  tone?: string;
  label?: string;
  defaultOpen?: boolean;
  max?: number;
  sound?: boolean;
  autoplay?: boolean;
  onPay?: (order: { pass: string; qty: number; total: number }) => void;
};

const PASSES: Pass[] = [
  { id: "night", name: "One night", note: "Fri, Sat or Sun · 18:00–04:00", price: 69 },
  { id: "weekend", name: "Weekend", note: "All three nights + the night ferry", price: 165 },
  { id: "late", name: "Late", note: "Any night, doors after 01:00", price: 35 },
];

/* Sound: tiny clicks, made in the browser. Silent when `sound` is false, when
   <html data-cd-mute="1">, and until the visitor has interacted. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
          const d = Math.min(b.d ?? 0.03, 0.12);
          const g = a.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + d);
          g.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(g);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

export default function TicketBar({
  passes = PASSES,
  currency = "€",
  tone = "#ff2b1f",
  label = "Buy tickets",
  defaultOpen = true,
  max = 8,
  sound = true,
  autoplay = true,
  onPay,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const passRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusPass = useRef(false);
  const [open, setOpen] = useState(defaultOpen);
  const [pass, setPass] = useState(Math.min(1, passes.length - 1));
  const [qty, setQty] = useState(2);
  const [paid, setPaid] = useState(false);
  const lastTouch = useRef(-1e9);
  const paidTimer = useRef(0);
  const blip = useBlip(sound);
  const money = (n: number) => `${currency}${n.toLocaleString("en-US")}`;
  const p = passes[Math.min(pass, passes.length - 1)] ?? PASSES[0];
  const total = p.price * qty;
  const touch = () => (lastTouch.current = performance.now());
  const openRef = useRef(open);
  openRef.current = open;

  /* self-play: a pass, a ticket, fold, open again; only while nobody is on it and it's on screen */
  useEffect(() => {
    if (!autoplay) return;
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    let step = 0;
    const io = new IntersectionObserver(([x]) => (visible = x.isIntersecting));
    io.observe(root);
    const id = window.setInterval(() => {
      if (!visible || performance.now() - lastTouch.current < 6000) return;
      if (!openRef.current) {
        setOpen(true); // folded and nobody here: open again first
        step = 0;
        return;
      }
      const s = step++ % 6;
      if (s === 0) setPass((v) => (v + 1) % passes.length);
      if (s === 1) setQty((q) => (q >= 4 ? 1 : q + 1));
      if (s === 2) setPass((v) => (v + 1) % passes.length);
      if (s === 3) setOpen(false);
    }, 1400);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [autoplay, passes.length]);

  useEffect(() => () => window.clearTimeout(paidTimer.current), []);
  useEffect(() => {
    if (focusPass.current) passRefs.current[pass]?.focus();
  }, [pass]);

  const toggle = () => {
    touch();
    setOpen((o) => !o);
    blip(open ? [{ f: 520, to: 260, d: 0.05, type: "triangle" }] : [{ f: 150, to: 50, d: 0.1, g: 0.05 }]);
  };
  const close = () => {
    touch();
    if (!open) return;
    setOpen(false);
    blip([{ f: 520, to: 260, d: 0.05, type: "triangle" }]);
  };
  const pick = (i: number) => {
    touch();
    setPass(i);
    blip([{ f: 980, d: 0.02, g: 0.025, type: "square" }]);
  };
  const step = (d: number) => {
    touch();
    const v = Math.max(1, Math.min(max, qty + d));
    if (v === qty) return;
    setQty(v);
    blip([{ f: d > 0 ? 1180 : 860, d: 0.025, g: 0.03, type: "square" }]);
  };
  const pay = () => {
    touch();
    if (paid) return;
    setPaid(true);
    onPay?.({ pass: p.id, qty, total });
    blip([
      { f: 660, d: 0.07, g: 0.04, type: "triangle" },
      { f: 990, d: 0.09, g: 0.04, type: "triangle", at: 0.08 },
    ]);
    window.clearTimeout(paidTimer.current);
    /* demo reset: fold after 2 s so the next visitor can try again */
    paidTimer.current = window.setTimeout(() => {
      setOpen(false);
      window.setTimeout(() => setPaid(false), 450);
    }, 2000);
  };
  const onPassKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = passes.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      pick((pass + 1) % n);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      pick((pass + n - 1) % n);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`tkt-root${open ? " tkt-open" : ""}`}
      style={{ "--tkt-tone": tone } as CSSProperties}
      onPointerDown={touch}
      onKeyDown={(e) => {
        touch();
        if (e.key === "Escape" && open) close();
      }}
    >
      <style>{css}</style>
      <div className="tkt-bar">
        <button type="button" className="tkt-buy" aria-expanded={open} aria-controls={`${uid}-p`} onClick={toggle}>
          {label}
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" /></svg>
        </button>
        <button type="button" className="tkt-close" onClick={close} aria-label="Close tickets" disabled={!open}>
          Close
        </button>
      </div>
      <div className="tkt-drop">
        <section id={`${uid}-p`} className="tkt-panel" aria-label="Tickets" aria-hidden={!open} inert={!open}>
          <div className="tkt-passes" role="radiogroup" aria-label="Pass" onKeyDown={onPassKey} onFocus={() => (focusPass.current = true)} onBlur={() => (focusPass.current = false)}>
            {passes.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  passRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={pass === i}
                tabIndex={pass === i ? 0 : -1}
                className="tkt-pass"
                onClick={() => pick(i)}
              >
                <span className="tkt-pname">{x.name}</span>
                <span className="tkt-pnote">{x.note}</span>
                <span className="tkt-price">{money(x.price)}</span>
              </button>
            ))}
          </div>
          <div className="tkt-check">
            <div className="tkt-stepper">
              <button type="button" aria-label="One ticket less" onClick={() => step(-1)} disabled={qty <= 1}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" /></svg>
              </button>
              <output aria-live="polite" aria-label={`${qty} tickets`}>{qty}</output>
              <button type="button" aria-label="One ticket more" onClick={() => step(1)} disabled={qty >= max}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6 2v8" /></svg>
              </button>
            </div>
            <button type="button" className={`tkt-pay${paid ? " tkt-paid" : ""}`} onClick={pay} aria-live="polite">
              {paid ? (
                "Paid · see you there"
              ) : (
                <>
                  Pay <b key={total}>{money(total)}</b>
                </>
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap');
.tkt-root {
  --tkt-tone: #ff2b1f;
  --tkt-ink: #0a0605;
  container-type: inline-size;
  width: calc(100% - 32px); max-width: 520px;
  font-family: inherit; color: var(--tkt-ink); position: relative;
}
.tkt-bar {
  position: relative; z-index: 2; height: 26px; background: var(--tkt-tone);
  display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 700;
}
.tkt-bar button {
  font: inherit; color: inherit; background: none; border: 0; padding: 0 10px; height: 26px; cursor: pointer;
  display: inline-flex; align-items: center; gap: 5px; transition: opacity .15s;
}
.tkt-bar button:hover:not(:disabled) { opacity: .62; }
.tkt-close { position: absolute; right: 2px; top: 0; }
.tkt-close:disabled { opacity: .35; cursor: default; }
.tkt-buy svg { width: 9px; height: 9px; fill: none; stroke: currentColor; stroke-width: 1.8; transition: transform .3s cubic-bezier(.3,1.4,.5,1); }
.tkt-open .tkt-buy svg { transform: rotate(180deg); }
.tkt-root button:focus-visible { outline: 1.5px solid var(--tkt-ink); outline-offset: -3px; }
.tkt-pass:focus-visible, .tkt-pay:focus-visible { outline-offset: 2px !important; }
.tkt-panel .tkt-pass[aria-checked="true"]:focus-visible { outline-color: var(--tkt-tone); outline-offset: -4px !important; }

.tkt-drop { overflow: hidden; }
.tkt-panel {
  background: var(--tkt-tone); padding: 6px 12px 12px; border-top: 1px solid rgba(10,6,5,.2);
  transform: translateY(-101%); transition: transform .3s cubic-bezier(.5,0,.75,0);
}
.tkt-open .tkt-panel { transform: none; transition: transform .52s cubic-bezier(.22,1.25,.36,1); }
.tkt-passes { display: flex; flex-direction: column; }
.tkt-pass {
  font: inherit; color: var(--tkt-ink); text-align: left; background: transparent; cursor: pointer;
  border: 0; border-top: 1.5px solid var(--tkt-ink); padding: 7px 8px; border-radius: 0;
  display: grid; grid-template-columns: 1fr auto; column-gap: 10px; align-items: center;
  transition: background-color .18s, color .18s, transform .18s cubic-bezier(.3,1.4,.5,1);
}
.tkt-pass:active { transform: scale(.985); }
.tkt-pass[aria-checked="true"] { background: var(--tkt-ink); color: var(--tkt-tone); }
.tkt-pname { font-size: 12.5px; font-weight: 700; grid-column: 1; }
.tkt-pnote { font-size: 10.5px; font-weight: 500; opacity: .75; grid-column: 1; }
.tkt-price {
  grid-column: 2; grid-row: 1 / span 2;
  font-family: "Archivo", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  font-size: 30px; line-height: .8; letter-spacing: -.045em; font-variant-numeric: tabular-nums;
}
.tkt-check { display: flex; align-items: center; gap: 10px; border-top: 1.5px solid var(--tkt-ink); padding-top: 10px; }
.tkt-stepper { display: flex; align-items: center; }
.tkt-stepper button {
  width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid var(--tkt-ink); background: transparent; color: var(--tkt-ink);
  display: grid; place-items: center; cursor: pointer; padding: 0;
  transition: transform .18s cubic-bezier(.3,1.4,.5,1), background-color .15s, color .15s, opacity .15s;
}
.tkt-stepper button:hover:not(:disabled) { background: var(--tkt-ink); color: var(--tkt-tone); }
.tkt-stepper button:active:not(:disabled) { transform: scale(.88); }
.tkt-stepper button:disabled { opacity: .3; cursor: default; }
.tkt-stepper svg { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 2; }
.tkt-stepper output { width: 28px; text-align: center; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.tkt-pay {
  flex: 1; height: 40px; font: inherit; font-size: 12.5px; font-weight: 700; border: 0; border-radius: 0; cursor: pointer;
  background: var(--tkt-ink); color: var(--tkt-tone); display: flex; align-items: center; justify-content: center; gap: 6px;
  transition: transform .18s cubic-bezier(.3,1.4,.5,1), background-color .2s, color .2s;
}
.tkt-pay:active { transform: scale(.97); }
.tkt-pay b {
  display: inline-block; font-family: "Archivo", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  font-size: 17px; letter-spacing: -.03em; font-variant-numeric: tabular-nums; animation: tkt-tick .32s cubic-bezier(.3,1.5,.5,1);
}
@keyframes tkt-tick { from { transform: translateY(-40%) scaleY(1.3); } to { transform: none; } }
.tkt-paid { background: #fff4ea; color: var(--tkt-ink); }

@container (min-width: 480px) {
  .tkt-pass { padding: 9px 10px; }
  .tkt-pname { font-size: 13.5px; }
  .tkt-pnote { font-size: 11.5px; }
  .tkt-price { font-size: 36px; }
  .tkt-pay { height: 44px; font-size: 13.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .tkt-panel, .tkt-open .tkt-panel, .tkt-buy svg { transition: none; }
  .tkt-pay b { animation: none; }
}
`;
