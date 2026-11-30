"use client";
// Construct Design · brasa. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=brasa

/**
 * BRASA · iPhone app screen (Home)
 *
 * The product page of a one-brand shop: enamelled cast-iron cocottes. The
 * whole screen is the studio. The pot stands big on a floor of its own colour
 * with its reflection, steam off the lid and a light that passes over the
 * enamel; behind it, its size in centimetres, as tall as the pot.
 *
 *   swipe the pot     the next colour turns in from the side with momentum
 *                     and the room changes colour with it (or tap a swatch)
 *   drag the ruler    20 / 24 / 28 / 32 cm with one thumb: the pot grows on a
 *                     spring, the numeral and the price roll like an odometer
 *   Add to bag        a small pot arcs up into the bag, the count pops, and
 *                     the bag sheet rises
 *   Hold to pay       press and hold: the button fills, ticks rise in pitch,
 *                     let go to cancel; held to the end it pays with a chime
 *
 * One file, React only. Unbounded from Google Fonts. Three cut-out pictures.
 *
 *   <Brasa />
 *   <Brasa colour="rosa" size="28" />
 *
 * Props
 *   colour   "pine" | "butter" | "rosa"                the colour it opens on   "pine"
 *   size     "20" | "24" | "28" | "32"                 the size it opens on     "24"
 *   pine, butter, rosa                                 the three cut-outs       "/design/apps/brasa/<name>.webp"
 *   sound    ticks on the ruler and the swipe, a pop into the bag, the chime    true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the pot (← → changes colour), the ruler (← → changes
 * size), Add to bag, and Hold to pay (hold Space). Escape closes the sheet.
 * Reduced motion: no steam, no passing light, things change without springs.
 * After a payment the sheet closes and the bag empties by itself, so the next
 * visitor can try it: remove that timer in a real shop.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Colour = "pine" | "butter" | "rosa";
type Size = "20" | "24" | "28" | "32";
type Props = {
  colour?: Colour;
  size?: Size;
  pine?: string;
  butter?: string;
  rosa?: string;
  sound?: boolean;
};

const COLOURS: { id: Colour; name: string; dot: string; fill: string }[] = [
  { id: "pine", name: "Pine green", dot: "#1f6b47", fill: "#2a8a5c" },
  { id: "butter", name: "Butter", dot: "#f6e08a", fill: "#d9a81e" },
  { id: "rosa", name: "Rosa", dot: "#d77a94", fill: "#cf5f80" },
];
const SIZES: { cm: Size; litres: string; serves: string; price: number; scale: number }[] = [
  { cm: "20", litres: "2.4 L", serves: "serves 2", price: 149, scale: 0.84 },
  { cm: "24", litres: "4.2 L", serves: "serves 4", price: 189, scale: 0.96 },
  { cm: "28", litres: "6.7 L", serves: "serves 6", price: 239, scale: 1.07 },
  { cm: "32", litres: "9.3 L", serves: "serves 8 or more", price: 289, scale: 1.17 },
];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* A value you drag between whole stops. It follows the finger, keeps its speed
   when you let go, and settles on the nearest stop on a spring. */
function useDragIndex(count: number, start: number, stepPx: number) {
  const [pos, setPos] = useState(start);
  const s = useRef({ pos: start, v: 0, target: start, drag: false, x0: 0, p0: 0, lx: 0, lt: 0, raf: 0, k: 1, touched: 0 });
  const run = useCallback(() => {
    const st = s.current;
    cancelAnimationFrame(st.raf);
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      st.pos = st.target;
      st.v = 0;
      setPos(st.pos);
      return;
    }
    let prev = 0;
    const f = (now: number) => {
      const dt = Math.min(0.032, (now - (prev || now)) / 1000);
      prev = now;
      st.v += (-(st.pos - st.target) * 210 - st.v * 21) * dt;
      st.pos += st.v * dt;
      if (Math.abs(st.pos - st.target) < 0.0015 && Math.abs(st.v) < 0.02) {
        st.pos = st.target;
        st.v = 0;
        setPos(st.pos);
        return;
      }
      setPos(st.pos);
      st.raf = requestAnimationFrame(f);
    };
    st.raf = requestAnimationFrame(f);
  }, []);
  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);
  const go = useCallback(
    (i: number) => {
      s.current.target = clamp(Math.round(i), 0, count - 1);
      run();
    },
    [count, run]
  );
  // a little shove that springs back: the "you can swipe me" hint
  const kick = useCallback(
    (v: number) => {
      if (s.current.drag) return;
      s.current.v = v;
      run();
    },
    [run]
  );
  const bind = {
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      const st = s.current, el = e.currentTarget;
      el.setPointerCapture?.(e.pointerId);
      cancelAnimationFrame(st.raf);
      st.k = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1;
      st.drag = true;
      st.x0 = st.lx = e.clientX;
      st.lt = e.timeStamp;
      st.p0 = st.pos;
      st.v = 0;
      st.touched = e.timeStamp;
    },
    onPointerMove: (e: RPointerEvent<HTMLElement>) => {
      const st = s.current;
      if (!st.drag) return;
      let p = st.p0 - (e.clientX - st.x0) / st.k / stepPx;
      if (p < 0) p *= 0.35; // rubber band past the ends
      if (p > count - 1) p = count - 1 + (p - (count - 1)) * 0.35;
      const dt = Math.max(1, e.timeStamp - st.lt) / 1000;
      st.v = st.v * 0.5 + (-(e.clientX - st.lx) / st.k / stepPx / dt) * 0.5;
      st.lx = e.clientX;
      st.lt = e.timeStamp;
      st.pos = p;
      setPos(p);
    },
    onPointerUp: () => {
      const st = s.current;
      if (!st.drag) return;
      st.drag = false;
      st.target = clamp(Math.round(st.pos + clamp(st.v, -6, 6) * 0.14), 0, count - 1);
      run();
    },
    onKeyDown: (e: RKeyboardEvent<HTMLElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        go(s.current.target + (e.key === "ArrowRight" ? 1 : -1));
      }
    },
  };
  return { pos, idx: clamp(Math.round(pos), 0, count - 1), go, kick, bind: { ...bind, onPointerCancel: bind.onPointerUp }, state: s };
}

export default function Brasa({
  colour = "pine",
  size = "24",
  pine = "/design/apps/brasa/pine.webp",
  butter = "/design/apps/brasa/butter.webp",
  rosa = "/design/apps/brasa/rosa.webp",
  sound = true,
}: Props) {
  const startC = Math.max(0, COLOURS.findIndex((c) => c.id === colour));
  const startS = Math.max(0, SIZES.findIndex((z) => z.cm === size));
  const turn = useDragIndex(COLOURS.length, startC, 250);
  const rule = useDragIndex(SIZES.length, startS, 80);
  const [bag, setBag] = useState(0);
  const [flying, setFlying] = useState(0);
  const [bump, setBump] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [holding, setHolding] = useState(false);
  const [paid, setPaid] = useState(false);
  const [nudge, setNudge] = useState(0);
  const play = useSound(sound);
  const timers = useRef<number[]>([]);
  const holdT = useRef({ done: 0, tick: 0 });
  const images = [pine, butter, rosa];
  const c = COLOURS[turn.idx];
  const z = SIZES[rule.idx];

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  // the controls in the gallery (and a parent) can set colour and size
  const goC = turn.go, goS = rule.go;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) return;
    goC(startC);
  }, [startC, goC]);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    goS(startS);
  }, [startS, goS]);

  // a tick as each stop goes by (silent until you've touched something)
  const lastC = useRef(turn.idx), lastS = useRef(rule.idx);
  useEffect(() => {
    if (lastC.current !== turn.idx) {
      lastC.current = turn.idx;
      play([{ f: 1900, d: 0.02, g: 0.035, noise: true }, { f: 190, to: 120, d: 0.05, g: 0.04 }], false);
    }
  }, [turn.idx, play]);
  useEffect(() => {
    if (lastS.current !== rule.idx) {
      lastS.current = rule.idx;
      play({ f: 2600 + rule.idx * 240, d: 0.016, g: 0.04, noise: true }, false);
    }
  }, [rule.idx, play]);

  // left alone, the pot leans a little towards the next colour: "swipe me"
  const kick = turn.kick, turnState = turn.state;
  useEffect(() => {
    if (sheet) return;
    const id = window.setInterval(() => {
      if (performance.now() - turnState.current.touched < 6000) return;
      kick(turnState.current.target >= COLOURS.length - 1 ? -2.4 : 2.4);
    }, 6400);
    return () => window.clearInterval(id);
  }, [sheet, kick, turnState]);

  const add = () => {
    if (flying) return;
    setFlying(turn.idx + 1);
    play({ f: 320, to: 560, d: 0.05, g: 0.04 });
    later(() => {
      setBag((b) => b + 1);
      setBump((b) => b + 1);
      setFlying(0);
      play({ f: 1320, d: 0.045, g: 0.045 }, false);
    }, 700);
    later(() => setSheet(true), 1150);
  };
  const openBag = () => {
    if (bag > 0) {
      setSheet(true);
      play({ f: 1500, d: 0.015, g: 0.025, noise: true });
    } else {
      setNudge((n) => n + 1);
      play({ f: 240, d: 0.04, g: 0.03 });
    }
  };
  const closeSheet = () => {
    if (paid) return;
    holdEnd();
    setSheet(false);
  };

  const holdStart = () => {
    if (paid || holding || !sheet) return;
    setHolding(true);
    play({ f: 420, d: 0.03, g: 0.035 });
    let n = 0;
    holdT.current.tick = window.setInterval(() => {
      n++;
      play({ f: 480 + n * 85, d: 0.025, g: 0.03 }, false);
    }, 200);
    holdT.current.done = window.setTimeout(() => {
      window.clearInterval(holdT.current.tick);
      setPaid(true);
      setHolding(false);
      play([{ f: 880, d: 0.06, g: 0.05 }, { f: 1320, d: 0.06, g: 0.05, at: 0.09 }, { f: 1760, d: 0.06, g: 0.04, at: 0.18 }], false);
      // Demo: close and empty the bag so the next person can pay again.
      later(() => setSheet(false), 2300);
      later(() => {
        setPaid(false);
        setBag(0);
      }, 2800);
    }, 1200);
  };
  const holdEnd = () => {
    window.clearInterval(holdT.current.tick);
    window.clearTimeout(holdT.current.done);
    setHolding((h) => {
      if (h) play({ f: 300, to: 200, d: 0.04, g: 0.03 }, false);
      return false;
    });
  };
  useEffect(
    () => () => {
      window.clearInterval(holdT.current.tick);
      window.clearTimeout(holdT.current.done);
    },
    []
  );

  const price = `€${z.price}`;
  const cmNow = 20 + rule.pos * 4;

  return (
    <div
      className="br-root"
      data-c={c.id}
      data-sheet={sheet}
      style={{ "--br-fill": c.fill } as CSSProperties}
      onPointerDownCapture={() => play([])}
      onKeyDownCapture={() => play([])}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeSheet();
      }}
    >
      <style>{css}</style>
      {/* the room: one layer per colour, cross-faded by how far the pot has turned */}
      {COLOURS.map((k, i) => (
        <div key={k.id} className={`br-room br-room-${k.id}`} style={{ opacity: clamp(1 - Math.abs(i - turn.pos), 0, 1) }} aria-hidden />
      ))}
      <StatusBar />

      <header className="br-top">
        <button type="button" className="br-glass br-round" aria-label="Back to the shop" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M14.5 5 8 12l6.5 7" />
          </svg>
        </button>
        <p className="br-brand">Brasa</p>
        <button type="button" key={nudge} className="br-glass br-round br-bag" data-nudge={nudge > 0} aria-label={`Bag, ${bag} ${bag === 1 ? "item" : "items"}`} onClick={openBag}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5.5 8.5h13l-1 11h-11Z" />
            <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
          </svg>
          {bag > 0 ? (
            <b key={bump} className="br-count">
              {bag}
            </b>
          ) : null}
        </button>
      </header>

      <div className="br-numeral" aria-hidden>
        <Roll value={z.cm} />
      </div>

      <div className="br-stage" role="group" tabIndex={0} aria-label={`Colour: ${c.name}. Swipe or use the arrow keys to change it.`} {...turn.bind}>
        {COLOURS.map((k, i) => {
          const d = i - turn.pos, a = Math.min(1.4, Math.abs(d));
          if (a > 1.35) return null;
          return (
            <div key={k.id} className="br-pot" style={{ transform: `translateX(${d * 250}px) translateY(${a * 14}px) rotate(${d * 5}deg) scale(${1 - Math.min(1, a) * 0.3})`, zIndex: a < 0.5 ? 2 : 1 }}>
              <div className="br-pot-size" style={{ transform: `scale(${z.scale})` }}>
                <i className="br-pool" />
                <i className="br-shadow" />
                <img className="br-mirror" src={images[i]} alt="" draggable={false} />
                <img className="br-img" src={images[i]} alt={i === turn.idx ? `Brasa cocotte in ${k.name}` : ""} draggable={false} />
                <i className="br-sheen" style={{ WebkitMaskImage: `url(${images[i]})`, maskImage: `url(${images[i]})` }} />
                <span className="br-steam" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
          );
        })}
        {flying ? (
          <span className="br-fly" aria-hidden>
            <img src={images[flying - 1]} alt="" draggable={false} />
          </span>
        ) : null}
      </div>

      <div className="br-swatches" role="radiogroup" aria-label="Colour">
        {COLOURS.map((k, i) => (
          <button key={k.id} type="button" role="radio" aria-checked={i === turn.idx} aria-label={k.name} className="br-sw" style={{ "--br-dot": k.dot } as CSSProperties} onClick={() => { turn.state.current.touched = performance.now(); turn.go(i); }}>
            <i />
          </button>
        ))}
        <span key={c.id} className="br-sw-name">
          {c.name}
        </span>
      </div>

      <section className="br-info">
        <div>
          <p className="br-kicker">Enamelled cast iron · N°2</p>
          <h2 className="br-title">Cocotte</h2>
        </div>
        <p className="br-price" aria-label={`${z.price} euros`}>
          <Roll value={price} />
        </p>
      </section>
      <p className="br-line">Poured in one piece in Avilés. Oven to table, any hob, 30-year guarantee.</p>

      <div className="br-size">
        <p className="br-size-h">
          <span>Size</span>
          <span key={z.cm} className="br-size-v">
            {z.litres} · {z.serves}
          </span>
        </p>
        <div className="br-ruler" role="slider" tabIndex={0} aria-label="Size in centimetres" aria-valuemin={20} aria-valuemax={32} aria-valuenow={Number(z.cm)} aria-valuetext={`${z.cm} centimetres, ${z.litres}`} {...rule.bind}>
          <i className="br-notch" aria-hidden />
          <div className="br-tape" style={{ transform: `translateX(${180.5 - (cmNow - 14) * 20}px)` }} aria-hidden>
            {Array.from({ length: 25 }, (_, i) => 14 + i).map((cm) => {
              const major = cm >= 20 && cm <= 32 && cm % 4 === 0;
              const near = clamp(1 - Math.abs(cm - cmNow) / 4, 0, 1);
              return (
                <span key={cm} className="br-tick" data-major={major} data-out={cm < 20 || cm > 32} style={{ left: (cm - 14) * 20 }}>
                  {major ? (
                    <b style={{ transform: `scale(${1 + near * 0.55})`, opacity: 0.42 + near * 0.58 }}>{cm}</b>
                  ) : null}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <button type="button" className="br-add" onClick={bag > 0 && !flying ? openBag : add} data-in={bag > 0}>
        <span className="br-add-l">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5.5 8.5h13l-1 11h-11Z" />
            <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
          </svg>
          <span key={bag > 0 ? "in" : "add"} className="br-swap">
            {bag > 0 ? "In your bag · pay now" : "Add to bag"}
          </span>
        </span>
        <span className="br-add-p">
          <Roll value={price} />
        </span>
      </button>

      {/* the bag sheet */}
      <button type="button" className="br-scrim" aria-label="Close the bag" tabIndex={sheet ? 0 : -1} onClick={closeSheet} />
      <section className="br-sheet" aria-hidden={!sheet} aria-label="Your bag">
        <i className="br-grab" aria-hidden />
        <div className="br-sheet-h">
          <p>Your bag</p>
          <button type="button" className="br-x" aria-label="Close" tabIndex={sheet ? 0 : -1} onClick={closeSheet}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="m7 7 10 10M17 7 7 17" />
            </svg>
          </button>
        </div>
        <div className="br-item">
          <span className={`br-thumb br-room-${c.id}`}>
            <img src={images[turn.idx]} alt="" draggable={false} />
          </span>
          <span className="br-item-t">
            <b>Cocotte {z.cm} cm</b>
            <small>
              {c.name} · {z.litres}
            </small>
          </span>
          <span className="br-item-p">€{z.price}.00</span>
        </div>
        <dl className="br-rows">
          <div>
            <dt>Arrives</dt>
            <dd>Fri 20 Nov · free</dd>
          </div>
          <div>
            <dt>To</dt>
            <dd>Via Maqueda 114, Palermo</dd>
          </div>
          <div>
            <dt>Card</dt>
            <dd>Visa ·· 4417</dd>
          </div>
        </dl>
        <button
          type="button"
          className="br-hold"
          data-holding={holding}
          data-paid={paid}
          tabIndex={sheet ? 0 : -1}
          aria-label={paid ? "Paid" : `Hold to pay ${z.price} euros`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            holdStart();
          }}
          onPointerUp={holdEnd}
          onPointerCancel={holdEnd}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              holdStart();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") holdEnd();
          }}
          onBlur={holdEnd}
          onContextMenu={(e) => e.preventDefault()}
        >
          <i className="br-hold-fill" aria-hidden />
          <span className="br-hold-ring" aria-hidden>
            <svg viewBox="0 0 28 28">
              <circle cx="14" cy="14" r="11" />
              <circle className="br-hold-arc" cx="14" cy="14" r="11" pathLength={100} />
              <path className="br-hold-tick" d="m9 14.4 3.4 3.4 6.8-7.4" pathLength={100} />
            </svg>
          </span>
          <span key={paid ? "p" : holding ? "h" : "i"} className="br-swap br-hold-t">
            {paid ? "Paid. It's on its way." : holding ? "Keep holding" : `Hold to pay €${z.price}.00`}
          </span>
        </button>
        <p className="br-fine">{paid ? "Order B-20418 · receipt sent to ines@moura.studio" : "Let go to cancel. Nothing is charged until the bar is full."}</p>
      </section>

      <div className="br-home" aria-hidden />
    </div>
  );
}

// Digits on wheels: change the value and each one rolls to its place.
function Roll({ value }: { value: string }) {
  return (
    <span className="br-roll">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="br-roll-d" aria-hidden>
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden>
            {ch}
          </span>
        )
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
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="br-status" aria-hidden>
      <span className="br-clock">9:41</span>
      <span className="br-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@400..800&display=swap');

.br-root {
  --br-fg: #f2f6ec; --br-fg2: rgba(242,246,236,.66); --br-line: rgba(242,246,236,.16);
  --br-btn: #f2f6ec; --br-btn-fg: #0c2a1f; --br-glass: rgba(255,255,255,.13); --br-glass-edge: rgba(255,255,255,.22);
  --br-spring: cubic-bezier(.3,1.45,.45,1);
  --br-display: "Unbounded", -apple-system, system-ui, sans-serif;
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: #0f3b2c; color: var(--br-fg);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
  transition: color .45s ease;
}
.br-root[data-c="butter"] { --br-fg: #2a2103; --br-fg2: rgba(42,33,3,.66); --br-line: rgba(42,33,3,.16); --br-btn: #2a2103; --br-btn-fg: #fbeaa0; --br-glass: rgba(255,255,255,.3); --br-glass-edge: rgba(255,255,255,.55); }
.br-root[data-c="rosa"] { --br-fg: #430d21; --br-fg2: rgba(67,13,33,.66); --br-line: rgba(67,13,33,.15); --br-btn: #430d21; --br-btn-fg: #fbd9e1; --br-glass: rgba(255,255,255,.3); --br-glass-edge: rgba(255,255,255,.55); }
:where(.br-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.br-root :focus-visible { outline: 2px solid var(--br-fg); outline-offset: 3px; }
.br-root p, .br-root h2, .br-root dl, .br-root dd { margin: 0; }
.br-root img { display: block; -webkit-user-drag: none; }

/* The room: a key light from the upper left, the wall falling off, a floor that meets it softly. */
.br-room { position: absolute; inset: 0; }
.br-room-pine { background: radial-gradient(ellipse 300px 260px at 34% 30%, #2f7a56 0, rgba(47,122,86,0) 100%), linear-gradient(180deg, #14503a 0, #124a35 42.5%, #0d3929 45.5%, #0b3023 100%); }
.br-room-butter { background: radial-gradient(ellipse 300px 260px at 34% 30%, #fbe88f 0, rgba(251,232,143,0) 100%), linear-gradient(180deg, #f2d04c 0, #efca40 42.5%, #e3ba2c 45.5%, #dcb226 100%); }
.br-room-rosa { background: radial-gradient(ellipse 300px 260px at 34% 30%, #fbdde4 0, rgba(251,221,228,0) 100%), linear-gradient(180deg, #f0b4c2 0, #ecabba 42.5%, #e298aa 45.5%, #dc90a3 100%); }

.br-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.br-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.br-sys { display: flex; gap: 6px; align-items: center; }
.br-sys svg { fill: currentColor; display: block; }

.br-glass { background: var(--br-glass); -webkit-backdrop-filter: blur(20px) saturate(1.6); backdrop-filter: blur(20px) saturate(1.6); box-shadow: inset 0 1px 0 var(--br-glass-edge), inset 0 0 0 .5px var(--br-glass-edge), 0 8px 22px -12px rgba(0,0,0,.4); transition: background .45s; }
.br-top { position: absolute; top: 58px; left: 16px; right: 16px; z-index: 5; display: flex; align-items: center; justify-content: space-between; }
.br-round { position: relative; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--br-spring); }
.br-round:active { transform: scale(.9); }
.br-round svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.br-brand { font-family: var(--br-display); font-weight: 700; font-size: 15px; letter-spacing: .2em; text-transform: uppercase; padding-left: .2em; }
.br-bag[data-nudge="true"] { animation: br-no .4s ease; }
@keyframes br-no { 25% { transform: translateX(-5px); } 55% { transform: translateX(4px); } 80% { transform: translateX(-2px); } }
.br-count { position: absolute; top: -3px; right: -3px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--br-btn); color: var(--br-btn-fg); font-size: 12px; font-weight: 700; line-height: 20px; text-align: center; animation: br-pop .6s var(--br-spring) both; }
@keyframes br-pop { from { transform: scale(0); } 55% { transform: scale(1.45); } }

/* the size, as tall as the pot, behind it */
.br-numeral { position: absolute; top: 122px; left: 0; right: 0; z-index: 1; text-align: center; font-family: var(--br-display); font-weight: 800; font-size: 188px; letter-spacing: -.075em; line-height: 1; color: var(--br-fg); opacity: .1; pointer-events: none; }
.br-roll { display: inline-flex; line-height: 1.12; }
.br-roll-d { display: inline-block; height: 1.12em; overflow: hidden; }
.br-roll-d > span { display: flex; flex-direction: column; transition: transform .7s var(--br-spring); will-change: transform; }
.br-roll-d i { font-style: normal; height: 1.12em; display: block; }
.br-roll-d:nth-child(2) > span { transition-duration: .8s; }
.br-roll-d:nth-child(3) > span { transition-duration: .9s; }
.br-roll-d:nth-child(4) > span { transition-duration: 1s; }

.br-stage { position: absolute; top: 96px; left: 0; width: 393px; height: 356px; z-index: 2; touch-action: pan-y; cursor: grab; outline-offset: -6px !important; border-radius: 30px; }
.br-stage:active { cursor: grabbing; }
.br-pot { position: absolute; left: 34px; top: 86px; width: 325px; height: 237px; transform-origin: 50% 90%; will-change: transform; pointer-events: none; }
.br-pot-size { position: absolute; inset: 0; transform-origin: 50% 96%; transition: transform .75s var(--br-spring); }
.br-img { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 18px 18px rgba(0,0,0,.22)); }
.br-mirror { position: absolute; left: 0; top: 94%; width: 100%; height: 100%; transform: scaleY(-1); opacity: .2; filter: blur(2.5px); -webkit-mask-image: linear-gradient(0deg, #000 0, transparent 34%); mask-image: linear-gradient(0deg, #000 0, transparent 34%); }
.br-pool { position: absolute; left: -22%; right: -22%; bottom: -17%; height: 46%; border-radius: 50%; background: radial-gradient(ellipse at 50% 50%, rgba(255,255,255,.2) 0, rgba(255,255,255,.07) 40%, rgba(255,255,255,0) 70%); }
.br-shadow { position: absolute; left: 9%; right: 9%; bottom: -3.5%; height: 15%; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(0,0,0,.5) 0, rgba(0,0,0,.24) 38%, rgba(0,0,0,0) 70%); animation: br-breathe 5s ease-in-out infinite; }
@keyframes br-breathe { 50% { transform: scaleX(1.04); opacity: .86; } }
.br-sheen { position: absolute; inset: 0; -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  background: linear-gradient(104deg, rgba(255,255,255,0) 42%, rgba(255,255,255,.5) 50%, rgba(255,255,255,0) 58%) 130% 0 / 320% 100% no-repeat; mix-blend-mode: soft-light; animation: br-sheen 7s cubic-bezier(.6,0,.3,1) infinite 1.2s; }
@keyframes br-sheen { 0% { background-position: 130% 0; } 38%, 100% { background-position: -30% 0; } }
.br-steam { position: absolute; left: 38%; top: -9%; width: 24%; height: 34%; }
.br-steam i { position: absolute; bottom: 0; width: 14px; height: 54px; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(255,255,255,.62), rgba(255,255,255,0) 70%); filter: blur(5px); opacity: 0; animation: br-steam 4.4s ease-in infinite; }
.br-steam i:nth-child(1) { left: 12%; }
.br-steam i:nth-child(2) { left: 46%; animation-delay: 1.5s; height: 64px; }
.br-steam i:nth-child(3) { left: 76%; animation-delay: 2.9s; }
@keyframes br-steam { 0% { transform: translate(0, 12px) scale(.6, .5); opacity: 0; } 25% { opacity: .55; } 100% { transform: translate(10px, -46px) scale(1.5, 1.3); opacity: 0; } }

/* Add to bag: a small pot leaves the big one and arcs into the bag (x eases in, y eases out) */
.br-fly { position: absolute; left: 131px; top: 150px; width: 130px; z-index: 6; pointer-events: none; animation: br-fly-x .7s cubic-bezier(.55,0,.85,.55) both; }
.br-fly img { width: 100%; animation: br-fly-y .7s cubic-bezier(.15,.75,.35,1) both; filter: drop-shadow(0 10px 10px rgba(0,0,0,.25)); }
@keyframes br-fly-x { from { transform: translateX(0); } to { transform: translateX(160px); } }
@keyframes br-fly-y { from { transform: translateY(0) scale(.9) rotate(0); } 30% { opacity: 1; } to { transform: translateY(-212px) scale(.12) rotate(24deg); opacity: .4; } }

.br-swatches { position: absolute; top: 462px; left: 22px; z-index: 3; display: flex; align-items: center; gap: 2px; }
.br-sw { width: 32px; height: 44px; display: grid; place-items: center; }
.br-sw i { width: 18px; height: 18px; border-radius: 50%; background: var(--br-dot); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.55), 0 0 0 0 var(--br-fg); transition: box-shadow .35s var(--br-spring), transform .35s var(--br-spring); }
.br-sw[aria-checked="true"] i { box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.55), 0 0 0 3px var(--br-root-bg, transparent), 0 0 0 4.5px var(--br-fg); transform: scale(1.08); }
.br-sw:active i { transform: scale(.86); }
.br-sw-name { margin-left: 8px; font-size: 14px; font-weight: 600; letter-spacing: -.005em; animation: br-swap .4s var(--br-spring) both; }
@keyframes br-swap { from { opacity: 0; transform: translateY(8px); filter: blur(3px); } }
.br-swap { display: inline-block; animation: br-swap .36s var(--br-spring) both; }

.br-info { position: absolute; top: 508px; left: 24px; right: 24px; z-index: 3; display: flex; align-items: flex-end; justify-content: space-between; }
.br-kicker { font-size: 12.5px; font-weight: 600; color: var(--br-fg2); letter-spacing: .01em; transition: color .45s; }
.br-title { margin-top: 5px !important; font-family: var(--br-display); font-weight: 600; font-size: 38px; line-height: 1; letter-spacing: -.045em; }
.br-price { font-family: var(--br-display); font-weight: 500; font-size: 26px; letter-spacing: -.04em; font-variant-numeric: tabular-nums; padding-bottom: 1px; }
.br-line { position: absolute; top: 572px; left: 24px; right: 40px; z-index: 3; font-size: 14px; line-height: 1.38; color: var(--br-fg2); font-weight: 500; text-wrap: pretty; transition: color .45s; }

.br-size { position: absolute; top: 632px; left: 16px; right: 16px; z-index: 3; }
.br-size-h { display: flex; justify-content: space-between; align-items: baseline; padding: 0 8px; font-size: 13px; font-weight: 600; }
.br-size-h > span:first-child { color: var(--br-fg2); transition: color .45s; }
.br-size-v { animation: br-swap .4s var(--br-spring) both; font-variant-numeric: tabular-nums; }
.br-ruler { position: relative; margin-top: 8px; height: 64px; overflow: hidden; touch-action: none; cursor: ew-resize; border-radius: 18px; background: var(--br-glass); box-shadow: inset 0 0 0 .5px var(--br-glass-edge); transition: background .45s;
  -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.25) 0, #000 22%, #000 78%, rgba(0,0,0,.25) 100%); mask-image: linear-gradient(90deg, rgba(0,0,0,.25) 0, #000 22%, #000 78%, rgba(0,0,0,.25) 100%); }
.br-notch { position: absolute; left: 50%; top: 0; width: 3px; height: 26px; margin-left: -1.5px; border-radius: 0 0 2px 2px; background: var(--br-fg); z-index: 2; }
.br-tape { position: absolute; top: 0; left: 0; height: 100%; will-change: transform; }
.br-tick { position: absolute; top: 0; width: 0; }
.br-tick::before { content: ""; position: absolute; left: -.75px; top: 0; width: 1.5px; height: 9px; background: var(--br-fg); opacity: .34; border-radius: 1px; }
.br-tick[data-major="true"]::before { height: 17px; opacity: .8; }
.br-tick[data-out="true"]::before { opacity: .14; }
.br-tick b { position: absolute; left: -20px; top: 33px; width: 40px; text-align: center; font-family: var(--br-display); font-weight: 600; font-size: 13px; line-height: 1; letter-spacing: -.03em; transform-origin: 50% 55%; }

.br-add { position: absolute; left: 16px; right: 16px; bottom: 40px; height: 62px; z-index: 4; border-radius: 31px; background: var(--br-btn); color: var(--br-btn-fg); display: flex; align-items: center; justify-content: space-between; padding: 0 24px 0 22px;
  box-shadow: 0 16px 28px -16px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.14); transition: transform .35s var(--br-spring), background .45s, color .45s; }
.br-add:active { transform: scale(.96); }
.br-add-l { display: inline-flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 600; letter-spacing: -.012em; }
.br-add-l svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.br-add-p { font-family: var(--br-display); font-weight: 500; font-size: 17px; letter-spacing: -.03em; }

/* the bag: an inset Liquid Glass sheet */
.br-scrim { position: absolute; inset: 0; z-index: 6; background: rgba(8,10,8,.34); opacity: 0; pointer-events: none; transition: opacity .35s; cursor: default !important; }
.br-root[data-sheet="true"] .br-scrim { opacity: 1; pointer-events: auto; }
.br-sheet { position: absolute; left: 8px; right: 8px; bottom: 8px; z-index: 7; border-radius: 44px; padding: 22px 20px 20px; color: #121311;
  background: linear-gradient(180deg, rgba(255,255,255,.93), rgba(250,250,248,.86)); -webkit-backdrop-filter: blur(30px) saturate(1.8); backdrop-filter: blur(30px) saturate(1.8);
  box-shadow: inset 0 1px 0 #fff, inset 0 0 0 .5px rgba(255,255,255,.7), 0 -10px 60px -10px rgba(0,0,0,.45);
  transform: translateY(calc(100% + 24px)); transition: transform .42s cubic-bezier(.5,0,.75,.2); visibility: hidden; }
.br-root[data-sheet="true"] .br-sheet { transform: none; visibility: visible; transition: transform .62s cubic-bezier(.22,1.18,.36,1); }
.br-sheet[aria-hidden="true"] { transition: transform .42s cubic-bezier(.5,0,.75,.2), visibility 0s .42s; }
.br-grab { position: absolute; top: 8px; left: 50%; width: 36px; height: 5px; margin-left: -18px; border-radius: 3px; background: rgba(18,19,17,.18); }
.br-sheet-h { display: flex; align-items: center; justify-content: space-between; }
.br-sheet-h p { font-family: var(--br-display); font-size: 19px; font-weight: 600; letter-spacing: -.04em; }
.br-x { width: 32px; height: 32px; border-radius: 50%; background: rgba(18,19,17,.07); display: grid; place-items: center; }
.br-x svg { width: 16px; height: 16px; fill: none; stroke: #121311; stroke-width: 2.2; stroke-linecap: round; }
.br-item { display: flex; align-items: center; gap: 13px; margin-top: 14px; }
.br-thumb { position: relative; width: 64px; height: 64px; flex: none; border-radius: 18px; overflow: hidden; display: grid; place-items: center; background-size: 220% 220% !important; background-position: 20% 10% !important; }
.br-thumb img { width: 52px; margin-top: 4px; filter: drop-shadow(0 4px 4px rgba(0,0,0,.25)); }
.br-item-t { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
.br-item-t b { font-size: 16px; font-weight: 600; letter-spacing: -.012em; }
.br-item-t small { font-size: 13.5px; color: #6c6e68; font-weight: 500; }
.br-item-p { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.br-rows { margin-top: 14px !important; border-top: 1px solid rgba(18,19,17,.08); }
.br-rows > div { display: flex; justify-content: space-between; align-items: center; height: 40px; border-bottom: 1px solid rgba(18,19,17,.08); font-size: 14.5px; }
.br-rows dt { color: #6c6e68; font-weight: 500; }
.br-rows dd { font-weight: 600; letter-spacing: -.008em; }
.br-hold { position: relative; overflow: hidden; width: 100%; height: 62px; margin-top: 16px; border-radius: 31px; background: #121311; color: #fff; display: flex; align-items: center; justify-content: center; gap: 11px; font-size: 17px; font-weight: 600; letter-spacing: -.012em; touch-action: none;
  box-shadow: 0 14px 24px -14px rgba(0,0,0,.6); transition: transform .4s var(--br-spring); }
.br-hold[data-holding="true"] { transform: scale(.965); }
.br-hold-fill { position: absolute; inset: 0; background: var(--br-fill); transform: scaleX(0); transform-origin: 0 50%; transition: transform .32s cubic-bezier(.4,0,.2,1), background .4s; }
.br-hold[data-holding="true"] .br-hold-fill { transform: scaleX(1); transition: transform 1.2s linear; }
.br-hold[data-paid="true"] .br-hold-fill { transform: scaleX(1); transition: none; }
.br-hold-ring, .br-hold-t { position: relative; }
.br-hold-ring svg { width: 28px; height: 28px; display: block; fill: none; stroke: rgba(255,255,255,.3); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transform: rotate(-90deg); }
.br-hold-arc { stroke: #fff; stroke-dasharray: 100; stroke-dashoffset: 100; transition: stroke-dashoffset .3s ease; }
.br-hold[data-holding="true"] .br-hold-arc { stroke-dashoffset: 0; transition: stroke-dashoffset 1.2s linear; }
.br-hold[data-paid="true"] .br-hold-arc { stroke-dashoffset: 0; transition: none; }
.br-hold-tick { stroke: #fff; stroke-width: 2.6; stroke-dasharray: 100; stroke-dashoffset: 100; transform: rotate(90deg); transform-origin: 14px 14px; }
.br-hold[data-paid="true"] .br-hold-tick { stroke-dashoffset: 0; transition: stroke-dashoffset .4s ease .05s; }
.br-hold[data-paid="true"] .br-hold-ring { animation: br-pop2 .55s var(--br-spring); }
@keyframes br-pop2 { 40% { transform: scale(1.3); } }
.br-fine { margin-top: 11px !important; text-align: center; font-size: 12.5px; color: #6c6e68; font-weight: 500; }

.br-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--br-fg); z-index: 9; transition: background .45s; }
.br-root[data-sheet="true"] .br-home { background: #121311; }

@media (prefers-reduced-motion: reduce) {
  .br-steam, .br-sheen { display: none; }
  .br-shadow, .br-swap, .br-sw-name, .br-size-v, .br-count, .br-bag { animation: none !important; }
  .br-roll-d > span, .br-pot-size, .br-sheet, .br-root[data-sheet="true"] .br-sheet { transition-duration: .01s; }
  .br-fly { display: none; }
}
`;
