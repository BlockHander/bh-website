"use client";
// Construct Design · ledger. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ledger

/**
 * LEDGER · iPhone app screen (Finance)
 *
 * One asset in a crypto/stock wallet, built around the chart. The price chart
 * runs edge to edge and you scrub it with a finger: a hairline follows you,
 * the line after your finger goes grey, the big price and the change under it
 * follow the point, and every point you cross ticks, pitched by its price, so
 * you can hear the month go up and down.
 *
 * Switch the asset (BTC, ETH, SOL) or the range (1D to ALL) and the line
 * morphs from one shape to the next. When idle the last price keeps ticking
 * live. Buy opens a sheet with an amount keypad, quick amounts and a hold-to-buy
 * button; the position updates when it goes through, then the demo resets.
 *
 * One file, React only. Geist + Geist Mono come from Google Fonts.
 *
 *   <Ledger />
 *   <Ledger asset="btc" currency="$" accent="#0a7d4f" />
 *
 * Props
 *   asset     which holding opens first: "btc" | "eth" | "sol"            "eth"
 *   currency  the currency sign                                           "€"
 *   accent    the colour of the scrub head and the buy progress           "#1f4dff"
 *   sound     a tick per chart point, keypad clicks, a chime on buy      true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: focus the chart and use ←/→ (Shift for ×10) to scrub, Esc to let go;
 * the keypad takes digits and Backspace. Reduced motion: no morph, no live tick.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  asset?: "btc" | "eth" | "sol";
  currency?: string;
  accent?: string;
  sound?: boolean;
};

type AssetId = "btc" | "eth" | "sol";
type Range = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";

const N = 96; // every series is resampled to N points so shapes can morph
const W = 393;
const H = 250;
const PAD_T = 34;
const PAD_B = 22;

const ASSETS: Record<AssetId, { name: string; sym: string; price: number; own: number; cost: number; since: string; seed: number; vol: number }> = {
  btc: { name: "Bitcoin", sym: "BTC", price: 84210.55, own: 0.1842, cost: 61840, since: "Jan 2025", seed: 11, vol: 0.9 },
  eth: { name: "Ethereum", sym: "ETH", price: 3309.84, own: 2.4816, cost: 2904.1, since: "Mar 2025", seed: 23, vol: 1.15 },
  sol: { name: "Solana", sym: "SOL", price: 162.47, own: 38.5, cost: 171.2, since: "Jun 2025", seed: 37, vol: 1.6 },
};
// How much each range moved, start → now (so every number is consistent).
const MOVE: Record<AssetId, Record<Range, number>> = {
  btc: { "1D": 0.012, "1W": -0.021, "1M": 0.048, "3M": 0.11, "1Y": 0.36, ALL: 2.9 },
  eth: { "1D": 0.0141, "1W": 0.032, "1M": 0.0692, "3M": -0.04, "1Y": 0.21, ALL: 4.6 },
  sol: { "1D": -0.0183, "1W": -0.054, "1M": 0.021, "3M": 0.17, "1Y": -0.08, ALL: 7.2 },
};
// Your recurring buys (Mondays, €100) as points on the 1M chart.
const BUYS = [14, 41, 73];
const RANGES: Range[] = ["1D", "1W", "1M", "3M", "1Y", "ALL"];
const RANGE_WORD: Record<Range, string> = { "1D": "Today", "1W": "Past week", "1M": "Past month", "3M": "Past 3 months", "1Y": "Past year", ALL: "All time" };

// Deterministic random walk, shaped to end at the price and start where the range says.
function series(a: AssetId, r: Range): number[] {
  const A = ASSETS[a];
  let s = A.seed * 977 + RANGES.indexOf(r) * 131;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const raw: number[] = [0];
  let v = 0;
  let mom = 0;
  for (let i = 1; i < N; i++) {
    mom = mom * 0.72 + (rnd() - 0.5) * A.vol;
    v += mom + (rnd() - 0.5) * A.vol * 0.6;
    raw.push(v);
  }
  const end = A.price;
  const start = end / (1 + MOVE[a][r]);
  // Remove the walk's own drift, then lay the move on top.
  const drift = raw[N - 1];
  const amp = Math.abs(end - start) * 0.55 + end * 0.012;
  const lo = Math.min(...raw.map((x, i) => x - (drift * i) / (N - 1)));
  const hi = Math.max(...raw.map((x, i) => x - (drift * i) / (N - 1)));
  const span = hi - lo || 1;
  return raw.map((x, i) => {
    const t = i / (N - 1);
    const wob = ((x - (drift * i) / (N - 1) - (lo + hi) / 2) / span) * amp;
    const ease = t * t * (3 - 2 * t);
    const edge = Math.sin(Math.PI * t); // pin both ends exactly
    return start + (end - start) * (t * 0.35 + ease * 0.65) + wob * edge;
  });
}

function stamp(r: Range, i: number) {
  const t = i / (N - 1);
  const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // "Now" is Tue 17 Nov 2026, 14:20.
  const nowMin = 14 * 60 + 20;
  if (r === "1D") {
    const m = Math.round(nowMin - (1 - t) * 24 * 60);
    const mm = ((m % 1440) + 1440) % 1440;
    return `${m < 0 ? "Mon 16" : "Today"} · ${String(Math.floor(mm / 60)).padStart(2, "0")}:${String(Math.floor((mm % 60) / 15) * 15).padStart(2, "0")}`;
  }
  const days = { "1W": 7, "1M": 30, "3M": 91, "1Y": 365, ALL: 365 * 4 }[r];
  const back = Math.round((1 - t) * days);
  const d = new Date(Date.UTC(2026, 10, 17 - back));
  if (r === "1W") return `${DAY[(d.getUTCDay() + 6) % 7]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]} · ${String(Math.round(((t * 7 * 24) % 24) / 2) * 2 % 24).padStart(2, "0")}:00`;
  if (r === "1Y" || r === "ALL") return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return `${DAY[(d.getUTCDay() + 6) % 7]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`;
}

const fmt = (v: number, dp = 2) =>
  v.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });

export default function Ledger({ asset = "eth", currency = "€", accent = "#1f4dff", sound = true }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [a, setA] = useState<AssetId>(asset);
  const [r, setR] = useState<Range>("1M");
  const [scrub, setScrub] = useState<number | null>(null);
  const [live, setLive] = useState(0); // tiny live offset on the last price
  const [owned, setOwned] = useState<Record<AssetId, number>>({ btc: ASSETS.btc.own, eth: ASSETS.eth.own, sol: ASSETS.sol.own });
  const [sheet, setSheet] = useState(false);
  const [amount, setAmount] = useState("250");
  const [hold, setHold] = useState(0);
  const [done, setDone] = useState(false);
  const play = useSound(sound);
  const lastIdx = useRef<number | null>(null);

  useEffect(() => setA(asset), [asset]);

  const target = useMemo(() => {
    const s = series(a, r);
    s[N - 1] += live;
    return s;
  }, [a, r, live]);
  const pts = useMorph(target);

  const lo = Math.min(...pts);
  const hi = Math.max(...pts);
  const y = (v: number) => PAD_T + (1 - (v - lo) / (hi - lo || 1)) * (H - PAD_T - PAD_B);
  const x = (i: number) => (i / (N - 1)) * (W - 22);
  const line = smooth(pts.map((v, i) => [x(i), y(v)] as [number, number]));
  const area = `${line} L${x(N - 1)} ${H} L0 ${H} Z`;

  const idx = scrub ?? N - 1;
  const price = target[idx];
  const start = target[0];
  const ch = price - start;
  const pct = (ch / start) * 100;
  const up = ch >= 0;
  const A = ASSETS[a];
  const bal = owned[a] * A.price + owned[a] * live;
  const ret = owned[a] * (A.price - A.cost);

  // Idle: the last price ticks live (paused while scrubbing or under reduced motion).
  useEffect(() => {
    if (scrub !== null || sheet) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let s = 7;
    const id = window.setInterval(() => {
      s = (s * 48271) % 2147483647;
      const k = (s / 2147483647 - 0.47) * A.price * 0.0009;
      setLive((v) => Math.max(-A.price * 0.004, Math.min(A.price * 0.004, v + k)));
    }, 1400);
    return () => window.clearInterval(id);
  }, [scrub, sheet, A.price]);

  const scrubTo = useCallback(
    (i: number) => {
      const c = Math.max(0, Math.min(N - 1, i));
      setScrub(c);
      if (lastIdx.current !== c) {
        lastIdx.current = c;
        // The tick is pitched by the price at that point: you hear the shape.
        const n = (target[c] - Math.min(...target)) / (Math.max(...target) - Math.min(...target) || 1);
        play({ f: 380 + n * 900, d: 0.028, g: 0.032, type: "triangle" });
      }
    },
    [play, target]
  );
  const fromPointer = (e: RPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    const k = (e.clientX - b.left) / (b.width * ((W - 22) / W));
    scrubTo(Math.round(k * (N - 1)));
  };
  const release = () => {
    setScrub(null);
    lastIdx.current = null;
  };

  const switchAsset = (n: AssetId) => {
    if (n === a) return;
    setLive(0);
    setA(n);
    play([{ f: 660, d: 0.035, g: 0.03, type: "sine" }, { f: 990, d: 0.04, g: 0.022, type: "sine", at: 0.045 }]);
  };
  const switchRange = (n: Range) => {
    if (n === r) return;
    setR(n);
    play({ f: 520, d: 0.03, g: 0.03, type: "sine" });
  };

  // ---- Buy sheet ----
  const amt = Number(amount || "0");
  const qty = amt / A.price;
  const key = (k: string) => {
    play({ f: 1700, d: 0.012, g: 0.026, noise: true });
    setAmount((s) => {
      if (k === "del") return s.slice(0, -1);
      if (k === "." && s.includes(".")) return s;
      if (s.includes(".") && s.split(".")[1].length >= 2) return s;
      const next = s === "0" && k !== "." ? k : s + k;
      return Number(next) > 99999 ? s : next;
    });
  };
  const holdRef = useRef<{ raf: number; t0: number } | null>(null);
  const startHold = () => {
    if (amt < 1 || done) return;
    play({ f: 300, d: 0.03, g: 0.03, type: "sine" });
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 900);
      setHold(k);
      if (k < 1) holdRef.current = { raf: requestAnimationFrame(step), t0 };
      else {
        holdRef.current = null;
        setDone(true);
        play([{ f: 784, d: 0.05, g: 0.04, type: "sine" }, { f: 1175, d: 0.06, g: 0.035, type: "sine", at: 0.07 }]);
        setOwned((o) => ({ ...o, [a]: o[a] + qty }));
      }
    };
    holdRef.current = { raf: requestAnimationFrame(step), t0 };
  };
  const endHold = () => {
    if (holdRef.current) cancelAnimationFrame(holdRef.current.raf);
    holdRef.current = null;
    if (!done) setHold(0);
  };
  // Demo: after a buy, close the sheet and reset (remove in a real app).
  useEffect(() => {
    if (!done) return;
    const t1 = window.setTimeout(() => setSheet(false), 1300);
    const t2 = window.setTimeout(() => {
      setDone(false);
      setHold(0);
      setAmount("250");
      setOwned({ btc: ASSETS.btc.own, eth: ASSETS.eth.own, sol: ASSETS.sol.own });
    }, 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [done]);
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9.]$/.test(e.key)) key(e.key);
      else if (e.key === "Backspace") key("del");
      else if (e.key === "Escape") setSheet(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheet]);

  const pv = splitMoney(price);
  const sx = x(idx);
  const sy = y(pts[idx]);
  const labelX = Math.max(52, Math.min(W - 52, sx));

  return (
    <div className="lg-root" style={{ "--lg-accent": accent } as CSSProperties} data-sheet={sheet}>
      <style>{css}</style>
      <StatusBar />

      <div className="lg-main" aria-hidden={sheet}>
        <header className="lg-bar">
          <button type="button" className="lg-circle" aria-label="Back to wallet">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M14.5 5.5 8 12l6.5 6.5" />
            </svg>
          </button>
          <div className="lg-assets" role="tablist" aria-label="Holding">
            <span className="lg-assets-thumb" style={{ transform: `translateX(${(["btc", "eth", "sol"] as AssetId[]).indexOf(a) * 100}%)` }} />
            {(["btc", "eth", "sol"] as AssetId[]).map((id) => (
              <button key={id} type="button" role="tab" aria-selected={a === id} className="lg-asset" onClick={() => switchAsset(id)}>
                {ASSETS[id].sym}
              </button>
            ))}
          </div>
          <button type="button" className="lg-circle" aria-label="Price alerts">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14Z" />
              <path d="M10 20.2a2.2 2.2 0 0 0 4 0" />
            </svg>
          </button>
        </header>

        <section className="lg-head" aria-live="polite">
          <p className="lg-name">
            <Glyph a={a} />
            {A.name}
            <span className="lg-time">{scrub === null ? "Live" : stamp(r, idx)}</span>
          </p>
          <p className="lg-price">
            <span className="lg-cur">{currency}</span>
            {pv.whole}
            <span className="lg-dec">.{pv.cents}</span>
          </p>
          <p className="lg-change" data-up={up}>
            <svg viewBox="0 0 10 10" aria-hidden>
              <path d={up ? "M5 2 9 8H1Z" : "M5 8 9 2H1Z"} />
            </svg>
            {currency}
            {fmt(Math.abs(ch))} · {fmt(Math.abs(pct))}%<span className="lg-range-word">{scrub === null ? RANGE_WORD[r] : "from start"}</span>
          </p>
        </section>

        <div
          className="lg-chart"
          tabIndex={0}
          role="slider"
          aria-label={`${A.name} price chart, ${RANGE_WORD[r]}`}
          aria-valuemin={0}
          aria-valuemax={N - 1}
          aria-valuenow={idx}
          aria-valuetext={`${stamp(r, idx)}, ${currency}${fmt(price)}`}
          data-scrub={scrub !== null}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e);
          }}
          onPointerMove={(e) => {
            if (e.buttons || e.pointerType !== "mouse") fromPointer(e);
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              const d = (e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 10 : 1);
              scrubTo((scrub ?? N - 1) + d);
            } else if (e.key === "Escape") release();
          }}
          onBlur={release}
        >
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden>
            <defs>
              <linearGradient id={`${uid}-fill`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#111214" stopOpacity=".09" />
                <stop offset="1" stopColor="#111214" stopOpacity="0" />
              </linearGradient>
              <clipPath id={`${uid}-past`}>
                <rect x="0" y="0" width={scrub === null ? W : sx} height={H} />
              </clipPath>
              <pattern id={`${uid}-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r=".9" fill="#111214" fillOpacity=".09" />
              </pattern>
            </defs>
            <rect x="0" y="0" width={W} height={H} fill={`url(#${uid}-dots)`} />
            <line x1="0" x2={W} y1={y(start)} y2={y(start)} className="lg-base" />
            <path d={area} fill={`url(#${uid}-fill)`} clipPath={`url(#${uid}-past)`} />
            <path d={line} className="lg-line-ghost" />
            <path d={line} className="lg-line" clipPath={`url(#${uid}-past)`} />
            {scrub !== null ? (
              <g>
                <line x1={sx} x2={sx} y1={18} y2={H} className="lg-hair" />
                <circle cx={sx} cy={sy} r="9" className="lg-halo" />
                <circle cx={sx} cy={sy} r="5" className="lg-head-dot" />
              </g>
            ) : (
              <g>
                {r === "1M"
                  ? BUYS.map((i) => (
                      <g key={i} className="lg-buy-mark" transform={`translate(${x(i).toFixed(1)} ${y(pts[i]).toFixed(1)})`}>
                        <line x1="0" x2="0" y1="8" y2={(H - y(pts[i]) - 4).toFixed(1)} />
                        <circle r="4" />
                        <text x="-8" y="4">{currency}100</text>
                      </g>
                    ))
                  : null}
                <circle cx={x(N - 1)} cy={y(pts[N - 1])} r="4.5" className="lg-live-ring" />
                <circle cx={x(N - 1)} cy={y(pts[N - 1])} r="4.5" className="lg-live" />
              </g>
            )}
          </svg>
          {scrub !== null ? (
            <span className="lg-stamp" style={{ left: labelX }}>
              {stamp(r, idx)}
            </span>
          ) : (
            <>
              <span className="lg-hl lg-hl-hi" style={{ top: Math.max(4, y(hi) - 24) }}>
                {currency}
                {fmt(hi, a === "sol" ? 2 : 0)}
              </span>
              <span className="lg-hl lg-hl-lo" style={{ top: Math.min(H - 18, y(lo) + 6) }}>
                {currency}
                {fmt(lo, a === "sol" ? 2 : 0)}
              </span>
            </>
          )}
        </div>

        <div className="lg-ranges" role="tablist" aria-label="Range">
          {RANGES.map((n) => (
            <button key={n} type="button" role="tab" aria-selected={r === n} className="lg-rng" onClick={() => switchRange(n)}>
              {n}
            </button>
          ))}
        </div>

        <section className="lg-pos" aria-label="Your position">
          <div className="lg-pos-row">
            <span className="lg-k">Balance</span>
            <span className="lg-v">
              {currency}
              {fmt(bal)}
            </span>
          </div>
          <div className="lg-pos-row lg-sub">
            <span>
              {fmt(owned[a], 4)} {A.sym}
            </span>
            <span>
              Avg. cost {currency}
              {fmt(A.cost)}
            </span>
          </div>
          <div className="lg-pos-row lg-ret">
            <span className="lg-k">Total return</span>
            <span className="lg-v" data-up={ret >= 0}>
              {ret >= 0 ? "+" : "−"}
              {currency}
              {fmt(Math.abs(ret))}
              <small> {fmt(Math.abs(((A.price - A.cost) / A.cost) * 100), 1)}%</small>
            </span>
          </div>
          <dl className="lg-stats">
            <div>
              <dt>Market cap</dt>
              <dd>{currency}{a === "btc" ? "1.67T" : a === "eth" ? "399.2B" : "78.4B"}</dd>
            </div>
            <div>
              <dt>Volume 24h</dt>
              <dd>{currency}{a === "btc" ? "31.8B" : a === "eth" ? "18.2B" : "3.9B"}</dd>
            </div>
            <div>
              <dt>Auto-buy</dt>
              <dd className="lg-auto">{currency}100 Mon</dd>
            </div>
          </dl>
        </section>

        <div className="lg-actions">
          <button type="button" className="lg-btn lg-sell">
            Sell
          </button>
          <button
            type="button"
            className="lg-btn lg-buy"
            onClick={() => {
              setSheet(true);
              play({ f: 440, to: 620, d: 0.05, g: 0.03, type: "sine" });
            }}
          >
            Buy {A.sym}
          </button>
        </div>
      </div>

      <div className="lg-scrim" onClick={() => setSheet(false)} aria-hidden />
      <section className="lg-sheet" role="dialog" aria-modal="true" aria-label={`Buy ${A.name}`} aria-hidden={!sheet}>
        <div className="lg-grab" />
        <div className="lg-sheet-top">
          <button type="button" className="lg-x" aria-label="Close" onClick={() => setSheet(false)} tabIndex={sheet ? 0 : -1}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="m7 7 10 10M17 7 7 17" />
            </svg>
          </button>
          <p className="lg-sheet-title">Buy {A.name}</p>
          <span className="lg-x-spacer" />
        </div>
        <div className="lg-amount" data-done={done}>
          <p className="lg-amt">
            <span className="lg-amt-cur">{currency}</span>
            {amount === "" ? "0" : amount}
            <i className="lg-caret" />
          </p>
          <p className="lg-qty">
            {done ? "Bought" : "≈"} {fmt(qty, a === "btc" ? 6 : 4)} {A.sym}
            <span> at {currency}{fmt(A.price)}</span>
          </p>
        </div>
        <div className="lg-quick">
          {["50", "100", "250", "500"].map((q) => (
            <button
              key={q}
              type="button"
              tabIndex={sheet ? 0 : -1}
              aria-pressed={amount === q}
              onClick={() => {
                setAmount(q);
                play({ f: 1400, d: 0.014, g: 0.025, noise: true });
              }}
            >
              {currency}
              {q}
            </button>
          ))}
        </div>
        <div className="lg-pad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"].map((k) => (
            <button key={k} type="button" tabIndex={sheet ? 0 : -1} className="lg-key" onClick={() => key(k)} aria-label={k === "del" ? "Delete" : k}>
              {k === "del" ? (
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M9 5.5h10.5v13H9L3.5 12Z" />
                  <path d="m12 9.5 5 5M17 9.5l-5 5" />
                </svg>
              ) : (
                k
              )}
            </button>
          ))}
        </div>
        <div className="lg-payrow">
          <span className="lg-card" aria-hidden>
            <i />
          </span>
          <span>Visa ·· 4021</span>
          <span className="lg-fee">Fee {currency}{fmt(Math.max(0.99, amt * 0.0049))}</span>
        </div>
        <button
          type="button"
          tabIndex={sheet ? 0 : -1}
          className="lg-hold"
          data-done={done}
          disabled={amt < 1}
          style={{ "--lg-k": hold } as CSSProperties}
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              startHold();
            }
          }}
          onKeyUp={endHold}
        >
          <span className="lg-hold-fill" />
          <span className="lg-hold-label">
            {done ? (
              <>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="m5.5 12.5 4 4 9-9" />
                </svg>
                Done
              </>
            ) : (
              <>Hold to buy {currency}{amount || "0"}</>
            )}
          </span>
        </button>
      </section>

      <div className="lg-home" aria-hidden />
    </div>
  );
}

// Catmull-Rom through the points, as cubic Béziers: a calm line, no zigzag.
function smooth(p: [number, number][]) {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    const c1x = b[0] + (c[0] - a[0]) / 6, c1y = b[1] + (c[1] - a[1]) / 6;
    const c2x = c[0] - (e[0] - b[0]) / 6, c2y = c[1] - (e[1] - b[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}

function splitMoney(v: number) {
  const s = fmt(v);
  const [w, c] = s.split(".");
  return { whole: w, cents: c };
}

// Interpolates from the shape on screen to the new one (asset or range switch).
function useMorph(target: number[]) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    const from = cur.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Rescale the old shape into the new one's band first, so it morphs and doesn't fly.
    const fl = Math.min(...from), fh = Math.max(...from);
    const tl = Math.min(...target), th = Math.max(...target);
    const big = Math.abs(fh - th) / (th || 1) > 0.05;
    const base = big ? from.map((p) => tl + ((p - fl) / (fh - fl || 1)) * (th - tl)) : from;
    if (reduce) {
      cur.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = big || from.every((p, i) => Math.abs(p - target[i]) < (th - tl) * 0.02) ? 520 : 560;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      // A spring-ish ease: quick, a hair of overshoot, settle.
      const e = 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * 0.06 * (1 - k);
      const nx = base.map((p, i) => p + (target[i] - p) * e);
      cur.current = nx;
      setV(nx);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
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

function Glyph({ a }: { a: AssetId }) {
  return (
    <span className="lg-glyph" aria-hidden>
      <svg viewBox="0 0 20 20">
        {a === "eth" ? (
          <>
            <path d="M10 2.5 5 10.4l5 2.9 5-2.9Z" />
            <path d="M5 11.6 10 17.5l5-5.9-5 2.9Z" opacity=".55" />
          </>
        ) : a === "btc" ? (
          <path d="M7.2 4.5h4.1c1.9 0 3.1.9 3.1 2.4 0 1-.6 1.7-1.5 2 1.2.3 2 1.2 2 2.4 0 1.7-1.3 2.7-3.4 2.7H7.2Zm2 1.7v2.9h1.9c1 0 1.5-.5 1.5-1.4 0-.9-.6-1.5-1.6-1.5Zm0 4.4v3.2h2.2c1.1 0 1.7-.6 1.7-1.6s-.6-1.6-1.8-1.6ZM8.6 3v2M11 3v2M8.6 15v2M11 15v2" />
        ) : (
          <>
            <path d="M6.5 5h9.5l-2.5 2.6H4Z" />
            <path d="M4 8.7h9.5l2.5 2.6H6.5Z" opacity=".7" />
            <path d="M6.5 12.4h9.5L13.5 15H4Z" />
          </>
        )}
      </svg>
    </span>
  );
}

function StatusBar() {
  return (
    <div className="lg-status" aria-hidden>
      <span className="lg-clock">9:41</span>
      <span className="lg-sys">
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
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap');

.lg-root {
  --lg-ink: #111214;
  --lg-ink2: #6b6c70;
  --lg-ink3: #9a9a9e;
  --lg-tile: #f2f2f3;
  --lg-track: #e7e7e9;
  --lg-rule: rgba(17,18,20,.07);
  --lg-up: var(--lg-accent);
  --lg-down: #e5484d;
  --lg-spring: cubic-bezier(.3,1.3,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: #fff; color: var(--lg-ink);
  font-family: "Geist", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.lg-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lg-root button:focus-visible, .lg-chart:focus-visible { outline: 2px solid var(--lg-accent); outline-offset: 2px; border-radius: 12px; }
.lg-root p { margin: 0; }

.lg-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.lg-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.lg-sys { display: flex; gap: 6px; align-items: center; }
.lg-sys svg { fill: currentColor; display: block; }

.lg-main { position: absolute; inset: 0; transition: transform .5s var(--lg-spring), filter .4s; transform-origin: 50% 0; }
.lg-root[data-sheet="true"] .lg-main { transform: scale(.94) translateY(8px); filter: saturate(.6); }

.lg-bar { position: absolute; top: 56px; left: 16px; right: 16px; height: 44px; display: flex; align-items: center; justify-content: space-between; }
.lg-circle { width: 44px; height: 44px; border-radius: 50%; background: var(--lg-tile); display: grid; place-items: center; transition: transform .25s var(--lg-spring), background .2s; }
.lg-circle:active { transform: scale(.92); background: var(--lg-track); }
.lg-circle svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.lg-assets { position: relative; display: grid; grid-template-columns: repeat(3, 62px); height: 36px; padding: 3px; border-radius: 18px; background: var(--lg-tile); }
.lg-assets-thumb { position: absolute; top: 3px; left: 3px; width: 62px; height: 30px; border-radius: 15px; background: #fff; box-shadow: 0 1px 2px rgba(17,18,20,.08), 0 4px 12px -4px rgba(17,18,20,.16); transition: transform .45s var(--lg-spring); }
.lg-asset { position: relative; font-size: 13px; font-weight: 600; letter-spacing: .01em; color: var(--lg-ink2); transition: color .2s; }
.lg-asset[aria-selected="true"] { color: var(--lg-ink); }

.lg-head { position: absolute; top: 116px; left: 20px; right: 20px; }
.lg-name { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 500; height: 24px; }
.lg-glyph { width: 24px; height: 24px; border-radius: 50%; background: var(--lg-ink); color: #fff; display: grid; place-items: center; }
.lg-glyph svg { width: 15px; height: 15px; fill: currentColor; stroke: none; }
.lg-glyph svg path[d^="M7.2"] { fill: currentColor; stroke: currentColor; stroke-width: .3; }
.lg-time { margin-left: auto; font-family: "Geist Mono", ui-monospace, monospace; font-size: 12px; color: var(--lg-ink2); font-weight: 450; display: inline-flex; align-items: center; gap: 6px; }
.lg-time::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--lg-up); box-shadow: 0 0 0 3px color-mix(in oklab, var(--lg-up) 18%, transparent); }
.lg-root:has(.lg-chart[data-scrub="true"]) .lg-time::before { background: var(--lg-accent); box-shadow: none; }
.lg-price { margin-top: 10px !important; font-size: 50px; font-weight: 600; letter-spacing: -.045em; line-height: 1; font-variant-numeric: tabular-nums; display: flex; align-items: baseline; }
.lg-cur { font-weight: 600; letter-spacing: -.045em; margin-right: 1px; }
.lg-dec { letter-spacing: -.045em; }
.lg-change { margin-top: 10px !important; display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--lg-up); }
.lg-change[data-up="false"] { color: var(--lg-down); }
.lg-change svg { width: 9px; height: 9px; fill: currentColor; }
.lg-range-word { color: var(--lg-ink2); font-weight: 400; margin-left: 4px; }

.lg-chart { position: absolute; top: 236px; left: 0; width: 393px; height: 250px; touch-action: none; cursor: crosshair; outline: none; }
.lg-chart svg { display: block; overflow: visible; }
.lg-base { stroke: var(--lg-ink); stroke-opacity: .16; stroke-width: 1; stroke-dasharray: 2 4; }
.lg-line { fill: none; stroke: var(--lg-ink); stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; }
.lg-line-ghost { fill: none; stroke: var(--lg-ink); stroke-opacity: .16; stroke-width: 2.2; stroke-linejoin: round; }
.lg-buy-mark circle { fill: #fff; stroke: var(--lg-accent); stroke-width: 2; }
.lg-buy-mark line { stroke: var(--lg-accent); stroke-opacity: .3; stroke-width: 1; stroke-dasharray: 2 3; }
.lg-buy-mark text { fill: var(--lg-accent); font-family: "Geist Mono", ui-monospace, monospace; font-size: 10px; font-weight: 500; text-anchor: end; paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; }
.lg-hair { stroke: var(--lg-ink); stroke-opacity: .22; stroke-width: 1; }
.lg-halo { fill: var(--lg-accent); fill-opacity: .16; }
.lg-head-dot { fill: var(--lg-accent); stroke: #fff; stroke-width: 2; }
.lg-live { fill: var(--lg-ink); }
.lg-live-ring { fill: none; stroke: var(--lg-ink); stroke-width: 1.4; transform-box: fill-box; transform-origin: center; animation: lg-ping 1.4s cubic-bezier(.2,.6,.3,1) infinite; }
@keyframes lg-ping { from { transform: scale(1); opacity: .6; } to { transform: scale(3.4); opacity: 0; } }
.lg-stamp { position: absolute; top: 0; transform: translateX(-50%); font-family: "Geist Mono", ui-monospace, monospace; font-size: 11.5px; color: var(--lg-ink2); white-space: nowrap; background: #fff; padding: 2px 6px; border-radius: 6px; }
.lg-hl { position: absolute; right: 16px; font-family: "Geist Mono", ui-monospace, monospace; font-size: 11px; color: var(--lg-ink3); font-variant-numeric: tabular-nums; transition: top .5s var(--lg-spring); }
.lg-hl-lo { left: 16px; right: auto; }

.lg-ranges { position: absolute; top: 496px; left: 16px; right: 16px; display: grid; grid-template-columns: repeat(6, 1fr); height: 36px; }
.lg-rng { border-radius: 18px; font-size: 13px; font-weight: 600; color: var(--lg-ink2); font-variant-numeric: tabular-nums; transition: background .3s, color .2s, transform .25s var(--lg-spring); }
.lg-rng:active { transform: scale(.94); }
.lg-rng[aria-selected="true"] { background: var(--lg-ink); color: #fff; }

.lg-pos { position: absolute; top: 550px; left: 20px; right: 20px; }
.lg-pos-row { display: flex; justify-content: space-between; align-items: baseline; }
.lg-k { font-size: 15px; color: var(--lg-ink2); }
.lg-v { font-size: 20px; font-weight: 600; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.lg-v small { font-size: 13px; font-weight: 500; }
.lg-v[data-up="true"] { color: var(--lg-up); }
.lg-v[data-up="false"] { color: var(--lg-down); }
.lg-sub { margin-top: 4px; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--lg-ink2); padding-bottom: 12px; border-bottom: 1px solid var(--lg-rule); }
.lg-ret { margin-top: 12px; }
.lg-stats { display: grid; grid-template-columns: 1fr 1fr auto; margin: 14px 0 0; padding: 12px 0 0; border-top: 1px solid var(--lg-rule); }
.lg-auto { color: var(--lg-accent); }
.lg-stats dt { font-size: 12px; color: var(--lg-ink2); }
.lg-stats dd { margin: 2px 0 0; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
.lg-since { margin-top: 14px !important; font-size: 12.5px; color: var(--lg-ink3); }
.lg-since-buys { color: var(--lg-accent); font-weight: 500; }

.lg-actions { position: absolute; left: 16px; right: 16px; bottom: 42px; display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px; }
.lg-btn { height: 56px; border-radius: 28px; font-size: 17px; font-weight: 600; letter-spacing: -.01em; transition: transform .25s var(--lg-spring), background .2s; }
.lg-btn:active { transform: scale(.96); }
.lg-sell { background: var(--lg-tile); }
.lg-buy { background: var(--lg-ink); color: #fff; }

.lg-scrim { position: absolute; inset: 0; background: rgba(17,18,20,.28); opacity: 0; pointer-events: none; transition: opacity .35s; z-index: 6; }
.lg-root[data-sheet="true"] .lg-scrim { opacity: 1; pointer-events: auto; }
.lg-sheet {
  position: absolute; left: 0; right: 0; bottom: 0; height: 640px; z-index: 7; background: #fff;
  border-radius: 34px 34px 0 0; padding: 8px 16px 0; box-shadow: 0 -10px 40px -12px rgba(17,18,20,.25);
  transform: translateY(105%); transition: transform .55s var(--lg-spring);
}
.lg-root[data-sheet="true"] .lg-sheet { transform: none; }
.lg-grab { width: 36px; height: 5px; border-radius: 3px; background: var(--lg-track); margin: 0 auto 6px; }
.lg-sheet-top { display: flex; align-items: center; justify-content: space-between; height: 44px; }
.lg-x { width: 36px; height: 36px; border-radius: 50%; background: var(--lg-tile); display: grid; place-items: center; }
.lg-x svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
.lg-x-spacer { width: 36px; }
.lg-sheet-title { font-size: 17px; font-weight: 600; }
.lg-amount { text-align: center; padding: 34px 0 22px; }
.lg-amt { font-size: 64px; font-weight: 600; letter-spacing: -.05em; line-height: 1; font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; }
.lg-amt-cur { font-size: 34px; color: var(--lg-ink3); margin-right: 4px; align-self: flex-start; margin-top: 6px; }
.lg-caret { width: 2.5px; height: 52px; background: var(--lg-accent); margin-left: 4px; border-radius: 2px; animation: lg-blink 1s steps(1) infinite; }
.lg-amount[data-done="true"] .lg-caret { display: none; }
@keyframes lg-blink { 50% { opacity: 0; } }
.lg-qty { margin-top: 10px !important; font-size: 14px; font-variant-numeric: tabular-nums; color: var(--lg-ink); }
.lg-qty span { color: var(--lg-ink3); }
.lg-amount[data-done="true"] .lg-qty { color: var(--lg-up); }
.lg-quick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 6px; }
.lg-quick button { height: 36px; border-radius: 18px; background: var(--lg-tile); font-size: 14px; font-weight: 500; font-variant-numeric: tabular-nums; transition: background .2s, color .2s, transform .2s var(--lg-spring); }
.lg-quick button:active { transform: scale(.94); }
.lg-quick button[aria-pressed="true"] { background: var(--lg-ink); color: #fff; }
.lg-pad { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 14px; }
.lg-key { height: 56px; border-radius: 16px; font-size: 26px; font-weight: 500; display: grid; place-items: center; transition: background .15s, transform .2s var(--lg-spring); }
.lg-key:active { background: var(--lg-tile); transform: scale(.94); }
.lg-key svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }
.lg-payrow { display: flex; align-items: center; gap: 10px; height: 40px; font-size: 14px; font-weight: 500; border-top: 1px solid var(--lg-rule); margin-top: 10px; height: 52px; }
.lg-card { width: 30px; height: 20px; border-radius: 4px; background: var(--lg-ink); position: relative; }
.lg-card i { position: absolute; left: 4px; top: 6px; width: 7px; height: 5px; border-radius: 1.5px; background: #d9d9dc; }
.lg-fee { margin-left: auto; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--lg-ink2); font-weight: 400; }
.lg-hold { position: relative; width: 100%; height: 58px; border-radius: 29px; background: var(--lg-ink); color: #fff; overflow: hidden; margin-top: 6px; touch-action: none; user-select: none; -webkit-user-select: none; transition: transform .25s var(--lg-spring); }
.lg-hold:active { transform: scale(.98); }
.lg-hold:disabled { opacity: .35; }
.lg-hold-fill { position: absolute; inset: 0; background: var(--lg-accent); transform-origin: 0 50%; transform: scaleX(var(--lg-k)); }
.lg-hold[data-done="true"] .lg-hold-fill { background: var(--lg-up); transform: none; transition: background .3s; }
.lg-hold-label { position: relative; display: inline-flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; }
.lg-hold-label svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }

.lg-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--lg-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .lg-live-ring, .lg-caret { animation: none; }
  .lg-main, .lg-sheet, .lg-assets-thumb, .lg-hl { transition-duration: .01s; }
}
`;
