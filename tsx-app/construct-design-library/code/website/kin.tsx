"use client";
// Construct Design · kin. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=kin

/**
 * KIN · website hero
 *
 * The first screen of a clinic that reads your blood in full. One glass tube
 * of blood lies across a dark screen, lit from behind, and a cold beam of
 * light reads along it. Under the tube runs a scale of 112 ticks, one per
 * biomarker (the flagged ones in red). Wherever the beam stands, that marker's
 * reading rides on the glass in big type (name, value, unit) and the strip at
 * the bottom shows its range, the optimal band and the trend.
 * Move the pointer along the tube to read it yourself: each marker you cross
 * gives a small glassy tick (a lower one for flagged markers). Left alone, the
 * beam glides between the eight markers worth talking about and rests on each.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Kin />
 *   <Kin cta="See what we test" sound={false} />
 *
 * Props
 *   image      the wide photo (tube lying across)   "/design/websites/kin/tube.webp"
 *   imageTall  the phone photo (tube standing)      "/design/websites/kin/tube-tall.webp"
 *   brand      the wordmark                         "Kin"
 *   cta        the main button                      "Book your first draw · £390"
 *   sound      a soft tick per marker read          true
 *   onCta      called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the tube stands upright and
 * the beam reads it top to bottom. Paused off screen. The scale is a slider:
 * focus it and use the arrow keys (Page Up/Down jump ten, Home/End).
 * Sound: silent until the first click or key press, and whenever
 * <html data-cd-mute="1">. Reduced motion: the beam rests on ApoB, no glide;
 * the keys still read every marker.
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  image?: string;
  imageTall?: string;
  brand?: string;
  cta?: string;
  sound?: boolean;
  onCta?: () => void;
};

type Marker = { name: string; panel: string; value: string; unit: string; low: number; high: number; min: number; max: number };

// One patient's 112 results: name | panel | value | unit | optimal low | optimal high | scale min | scale max.
const RAW = `Total cholesterol|Heart|182|mg/dL|125|200|100|300
LDL cholesterol|Heart|98|mg/dL|0|100|40|220
HDL cholesterol|Heart|61|mg/dL|50|90|20|110
Triglycerides|Heart|74|mg/dL|0|100|20|300
ApoB|Heart|72|mg/dL|40|80|40|140
Lp(a)|Heart|18|nmol/L|0|75|0|250
Non-HDL cholesterol|Heart|121|mg/dL|0|130|50|250
LDL particles|Heart|1080|nmol/L|0|1138|400|2500
ApoA1|Heart|158|mg/dL|120|200|80|240
Homocysteine|Heart|8.4|µmol/L|4|10|2|25
hs-Troponin T|Heart|3|ng/L|0|14|0|40
NT-proBNP|Heart|41|pg/mL|0|125|0|400
TG / HDL ratio|Heart|1.2||0|2|0|6
Fasting glucose|Metabolism|86|mg/dL|70|90|50|140
HbA1c|Metabolism|5.2|%|4.6|5.4|4|7
Fasting insulin|Metabolism|5.1|µIU/mL|2|8|0|30
HOMA-IR|Metabolism|1.1||0|1.5|0|6
Adiponectin|Metabolism|11.2|µg/mL|8|30|2|40
Leptin|Metabolism|6.8|ng/mL|2|12|0|40
Uric acid|Metabolism|5.6|mg/dL|3.5|6|2|10
C-peptide|Metabolism|1.6|ng/mL|0.8|3.1|0|6
Fructosamine|Metabolism|228|µmol/L|200|285|150|400
ALT|Liver|22|U/L|7|30|0|120
AST|Liver|24|U/L|10|35|0|120
GGT|Liver|18|U/L|0|30|0|150
Alkaline phosphatase|Liver|64|U/L|40|120|20|200
Bilirubin|Liver|0.7|mg/dL|0.2|1.2|0|3
Albumin|Liver|4.6|g/dL|4|5|3|6
Total protein|Liver|7.1|g/dL|6.3|8.2|5|10
Globulin|Liver|2.5|g/dL|2|3.5|1|5
Creatinine|Kidney|0.94|mg/dL|0.7|1.2|0.3|2
eGFR|Kidney|98|mL/min|90|120|30|140
Cystatin C|Kidney|0.82|mg/L|0.5|1|0.3|2
Urea nitrogen|Kidney|15|mg/dL|7|20|2|40
Urine albumin / creatinine|Kidney|6|mg/g|0|30|0|100
Sodium|Electrolytes|140|mmol/L|136|145|125|155
Potassium|Electrolytes|4.3|mmol/L|3.5|5.1|2.5|6.5
Chloride|Electrolytes|102|mmol/L|98|107|90|115
Bicarbonate|Electrolytes|25|mmol/L|22|29|15|35
Calcium|Electrolytes|9.6|mg/dL|8.6|10.2|7|12
RBC magnesium|Electrolytes|5.4|mg/dL|4.2|6.8|3|8
Phosphate|Electrolytes|3.4|mg/dL|2.5|4.5|1|6
TSH|Thyroid|1.9|mIU/L|0.5|2.5|0|6
Free T4|Thyroid|1.3|ng/dL|0.9|1.7|0.4|2.5
Free T3|Thyroid|3.2|pg/mL|2.5|4|1.5|5.5
Reverse T3|Thyroid|16|ng/dL|9|24|5|35
TPO antibodies|Thyroid|9|IU/mL|0|34|0|100
Thyroglobulin antibodies|Thyroid|1.2|IU/mL|0|4|0|20
Testosterone|Hormones|612|ng/dL|450|900|100|1200
Free testosterone|Hormones|11.8|ng/dL|9|25|2|35
SHBG|Hormones|41|nmol/L|20|60|5|100
Oestradiol|Hormones|28|pg/mL|20|40|5|80
DHEA-S|Hormones|302|µg/dL|200|500|50|700
Morning cortisol|Hormones|14.2|µg/dL|10|20|2|30
LH|Hormones|4.6|IU/L|1.7|8.6|0|15
FSH|Hormones|5.1|IU/L|1.5|12.4|0|20
Prolactin|Hormones|9.4|ng/mL|4|15|0|30
IGF-1|Hormones|168|ng/mL|115|307|50|450
Progesterone|Hormones|0.6|ng/mL|0.2|1.4|0|3
PSA|Hormones|0.8|ng/mL|0|2.5|0|6
Haemoglobin|Blood cells|14.8|g/dL|13.5|17.5|10|20
Haematocrit|Blood cells|44|%|40|52|30|60
Red cells|Blood cells|4.9|×10¹²/L|4.5|5.9|3|7
MCV|Blood cells|90|fL|82|95|70|110
MCH|Blood cells|30.2|pg|27|33|22|38
MCHC|Blood cells|33.6|g/dL|32|36|28|38
RDW|Blood cells|12.4|%|11.5|13|10|18
White cells|Blood cells|5.6|×10⁹/L|4|8|2|14
Neutrophils|Blood cells|3.1|×10⁹/L|2|5.5|0|10
Lymphocytes|Blood cells|1.8|×10⁹/L|1|3.2|0|6
Monocytes|Blood cells|0.42|×10⁹/L|0.2|0.8|0|1.5
Eosinophils|Blood cells|0.16|×10⁹/L|0|0.4|0|1
Basophils|Blood cells|0.04|×10⁹/L|0|0.1|0|0.3
Platelets|Blood cells|242|×10⁹/L|150|350|50|500
Neutrophil / lymphocyte|Blood cells|1.7||0.7|2.5|0|6
Ferritin|Iron|48|ng/mL|50|150|5|400
Serum iron|Iron|92|µg/dL|60|170|20|250
TIBC|Iron|318|µg/dL|250|400|150|500
Transferrin saturation|Iron|29|%|25|45|5|70
Transferrin|Iron|262|mg/dL|200|360|100|450
Vitamin D|Vitamins|36|ng/mL|40|70|10|100
Vitamin B12|Vitamins|520|pg/mL|400|900|100|1400
RBC folate|Vitamins|612|ng/mL|400|1000|100|1400
Vitamin B6|Vitamins|14|µg/L|5|50|0|80
Vitamin A|Vitamins|54|µg/dL|30|80|10|120
Vitamin E|Vitamins|11.8|mg/L|5.5|17|0|25
Coenzyme Q10|Vitamins|0.9|µg/mL|0.5|1.5|0|2.5
Zinc|Minerals|92|µg/dL|80|120|40|160
Copper|Minerals|98|µg/dL|70|140|40|200
Selenium|Minerals|128|µg/L|110|165|50|220
Omega-3 index|Fatty acids|6.1|%|8|12|2|14
Omega-6 / omega-3|Fatty acids|7.2||1|4|0|20
EPA|Fatty acids|1.1|%|1|3|0|5
DHA|Fatty acids|4.2|%|4|7|1|10
Arachidonic acid|Fatty acids|11.6|%|8|14|4|20
hs-CRP|Inflammation|1.8|mg/L|0|1|0|5
ESR|Inflammation|6|mm/h|0|15|0|50
Fibrinogen|Inflammation|284|mg/dL|200|350|100|600
Interleukin-6|Inflammation|1.6|pg/mL|0|3.4|0|10
GlycA|Inflammation|352|µmol/L|0|400|200|600
IgA|Immunity|214|mg/dL|70|400|0|600
IgG|Immunity|1080|mg/dL|700|1600|300|2200
IgM|Immunity|96|mg/dL|40|230|0|400
Amylase|Pancreas|58|U/L|28|100|0|200
Lipase|Pancreas|32|U/L|13|60|0|150
Creatine kinase|Muscle|142|U/L|39|308|0|600
LDH|Muscle|168|U/L|140|280|80|400
Prothrombin time|Clotting|11.8|s|11|13.5|9|18
D-dimer|Clotting|0.28|mg/L|0|0.5|0|2
Lead|Metals|0.9|µg/dL|0|3.5|0|10
Mercury|Metals|2.1|µg/L|0|10|0|20
Biological age|Ageing|34.2|years|0|38|20|60`;

const MARKERS: Marker[] = RAW.split("\n").map((r) => {
  const [name, panel, value, unit, low, high, min, max] = r.split("|");
  return { name, panel, value, unit, low: +low, high: +high, min: +min, max: +max };
});
const N = MARKERS.length; // 112

// What the physician would say about the ones worth a conversation; the beam rests on these when left alone.
const NOTES: Record<string, string> = {
  ApoB: "Down 9 since September",
  HbA1c: "Steady for two years",
  "hs-CRP": "Up 0.6 after a cold in February",
  "Vitamin D": "Up 14 since you started 2,000 IU",
  Ferritin: "Just under the band · we'll talk iron",
  "Omega-3 index": "Up from 4.8 · keep the sardines",
  Testosterone: "Same as March",
  "Biological age": "3.8 years younger than your passport",
};
const TOUR = Object.keys(NOTES).map((n) => MARKERS.findIndex((m) => m.name === n));
const START = TOUR[0];

const flagged = (m: Marker) => +m.value < m.low || +m.value > m.high;
const status = (m: Marker) => (+m.value < m.low ? "Low" : +m.value > m.high ? "High" : "In range");
const nf = (x: number) => (x >= 1000 ? x.toLocaleString("en-GB") : String(x));

// Where the blood sits in each photo (image pixels), so the beam and the scale line up at any size.
const WIDE = { w: 1536, h: 1024, a0: 150, a1: 1215, c: 613, t: 200, px: 0.5, py: 0.5 };
const TALL = { w: 1024, h: 1536, a0: 652, a1: 1300, c: 643, t: 130, px: 0.5, py: 0.5 };

export default function Kin({
  image = "/design/websites/kin/tube.webp",
  imageTall = "/design/websites/kin/tube-tall.webp",
  brand = "Kin",
  cta = "Book your first draw · £390",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(START);
  const idxRef = useRef(START);
  const target = useRef(START / (N - 1));
  const manual = useRef(0); // time of the last pointer/key read; the tour waits 2.6 s after it
  const geo = useRef({ a0: 140, a1: 1140, tall: false });
  const ac = useRef<AudioContext | null>(null);
  const lastTick = useRef(0);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const m = MARKERS[idx];

  // A short glassy tick; a lower one for a flagged marker. Never before a gesture, never when muted.
  const tick = (flag: boolean) => {
    const a = ac.current;
    if (!a || !soundRef.current || document.documentElement.dataset.cdMute === "1") return;
    const now = performance.now();
    if (now - lastTick.current < 34) return;
    lastTick.current = now;
    const t = a.currentTime;
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(flag ? 0.05 : 0.035, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    g.connect(a.destination);
    const o = a.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(flag ? 1180 : 2350, t);
    o.frequency.exponentialRampToValueAtTime(flag ? 1020 : 2150, t + 0.05);
    o.connect(g);
    o.start(t);
    o.stop(t + 0.055);
  };
  const unlock = () => {
    if (!soundRef.current || typeof window === "undefined") return;
    if (!ac.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (C) ac.current = new C();
    }
    if (ac.current && ac.current.state === "suspended") void ac.current.resume();
  };

  // Lay the beam's track over the blood in the photo (cover-fit maths), on every resize.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const tall = w <= 640;
      const I = tall ? TALL : WIDE;
      const s = Math.max(w / I.w, h / I.h);
      const ox = (w - I.w * s) * I.px;
      const oy = (h - I.h * s) * I.py;
      const along = tall ? oy : ox;
      const across = tall ? ox : oy;
      const a0 = along + I.a0 * s;
      const a1 = along + I.a1 * s;
      geo.current = { a0, a1, tall };
      el.style.setProperty("--kn-a0", `${a0.toFixed(1)}px`);
      el.style.setProperty("--kn-len", `${(a1 - a0).toFixed(1)}px`);
      el.style.setProperty("--kn-c", `${(across + I.c * s).toFixed(1)}px`);
      el.style.setProperty("--kn-t", `${(I.t * s).toFixed(1)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The beam: eased toward the pointer, or touring the eight notable markers when left alone.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let p = target.current;
    let raf = 0;
    let visible = true;
    let stop = 0;
    let rest = performance.now() + 1800; // the first rest is longer
    const place = () => {
      el.style.setProperty("--kn-p", p.toFixed(4));
      const n = Math.round(p * (N - 1));
      if (n !== idxRef.current) {
        idxRef.current = n;
        setIdx(n);
        if (performance.now() - manual.current < 400) tick(flagged(MARKERS[n]));
      }
    };
    const frame = (now: number) => {
      const human = now - manual.current < 2600;
      if (!human && now - rest > 3400) {
        stop = (stop + 1) % TOUR.length;
        target.current = TOUR[stop] / (N - 1);
        rest = now + 1400; // the glide itself takes about 1.4 s
      }
      p += (target.current - p) * (human ? 0.16 : 0.045);
      if (Math.abs(target.current - p) < 0.0004) p = target.current;
      place();
      if (visible) raf = requestAnimationFrame(frame);
    };
    place();
    if (still) {
      const id = setInterval(() => {
        if (p !== target.current) {
          p = target.current;
          place();
        }
      }, 60);
      return () => clearInterval(id);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const readAt = (clientX: number, clientY: number) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const g = geo.current;
    const v = g.tall ? clientY - r.top : clientX - r.left;
    target.current = Math.max(0, Math.min(1, (v - g.a0) / (g.a1 - g.a0)));
    manual.current = performance.now();
  };
  const step = (d: number) => {
    unlock();
    const n = Math.max(0, Math.min(N - 1, Math.round(target.current * (N - 1)) + d));
    target.current = n / (N - 1);
    manual.current = performance.now();
  };
  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    const d = k === "ArrowRight" || k === "ArrowDown" ? 1 : k === "ArrowLeft" || k === "ArrowUp" ? -1 : k === "PageDown" ? 10 : k === "PageUp" ? -10 : k === "Home" ? -N : k === "End" ? N : 0;
    if (!d) return;
    e.preventDefault();
    step(d);
  };

  const pct = (x: number) => Math.max(0, Math.min(100, ((x - m.min) / (m.max - m.min)) * 100));
  const at = Math.max(1.5, Math.min(98.5, pct(+m.value)));
  const flag = flagged(m);
  const note = NOTES[m.name] ?? (flag ? "On the list for your physician call" : "In range at both draws this year");

  return (
    <div
      ref={root}
      className="kn-root"
      style={{ "--kn-img": `url("${image}")`, "--kn-img-tall": `url("${imageTall}")` } as CSSProperties}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" || (e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) readAt(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        unlock();
        if ((e.target as HTMLElement).closest(".kn-scale")) {
          readAt(e.clientX, e.clientY);
          if (e.pointerType !== "mouse") (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }
      }}
      onPointerUp={(e) => {
        const el = e.currentTarget as HTMLElement;
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      }}
    >
      <style>{css}</style>
      <div className="kn-photo" aria-hidden />
      <div className="kn-beam" aria-hidden />
      <div className="kn-shade" aria-hidden />

      <header className="kn-nav">
        <a className="kn-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 28 28" aria-hidden>
            <circle cx="10" cy="14" r="7.2" />
            <circle cx="18" cy="14" r="7.2" />
          </svg>
          {brand}
        </a>
        <nav className="kn-links" aria-label="Main">
          <a href="#">What we test</a>
          <a href="#">Physicians</a>
          <a href="#">Clinics</a>
          <a href="#">Pricing</a>
        </nav>
        <a className="kn-signin" href="#">
          Sign in
        </a>
      </header>

      <h1 className="kn-title">
        <span>A full read</span>
        <span>of your blood.</span>
      </h1>

      <div className="kn-side">
        <p className="kn-sub">112 biomarkers from one morning draw in Marylebone, read with you by a physician on a 30‑minute call. Twice a year.</p>
        <div className="kn-actions">
          <button type="button" className="kn-btn" onClick={onCta}>
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <a className="kn-more" href="#">
            See all 112 markers
          </a>
        </div>
      </div>

      {/* The reading rides the beam along the glass. */}
      <div className="kn-ride" aria-live="polite">
        <div className={flag ? "kn-read kn-flag" : "kn-read"} data-side={idx / (N - 1) > 0.56 ? "l" : "r"}>
          <p className="kn-meta">
            <span className="kn-num">{String(idx + 1).padStart(3, "0")}</span>
            <span>/ {N}</span>
            <span className="kn-panel">{m.panel}</span>
          </p>
          <p className="kn-name">{m.name}</p>
          <p className="kn-value" key={idx}>
            {nf(+m.value)}
            {m.unit && <span>{m.unit}</span>}
          </p>
        </div>
      </div>

      <div
        className="kn-scale"
        role="slider"
        tabIndex={0}
        aria-label="Biomarker"
        aria-valuemin={1}
        aria-valuemax={N}
        aria-valuenow={idx + 1}
        aria-valuetext={`${m.name}, ${m.value} ${m.unit}, ${status(m)}`}
        onKeyDown={onKey}
      >
        {MARKERS.map((x, n) => (
          <i key={x.name} className={(flagged(x) ? "kn-f" : "") + (n === idx ? " kn-on" : "")} />
        ))}
      </div>

      <div className={flag ? "kn-strip kn-flag" : "kn-strip"}>
        <p className="kn-status">
          <span aria-hidden />
          {status(m)}
        </p>
        <div className="kn-range" aria-hidden>
          <div className="kn-track">
            <div className="kn-band" style={{ left: `${pct(m.low)}%`, width: `${pct(m.high) - pct(m.low)}%` }} />
            <div className="kn-knob" style={{ left: `${at}%` }} />
          </div>
          <div className="kn-ticks">
            <span>{nf(m.min)}</span>
            <span>
              optimal {nf(m.low)}–{nf(m.high)}
            </span>
            <span>{nf(m.max)}</span>
          </div>
        </div>
        <p className="kn-note">{note}</p>
        <p className="kn-sample">Sample 4417 · drawn 08:12 · Marylebone</p>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&display=swap');

.kn-root {
  --kn-p: 0.04; --kn-a0: 140px; --kn-len: 1000px; --kn-c: 545px; --kn-t: 188px;
  --kn-ink: #05080c; --kn-fg: #eef2f6; --kn-dim: rgba(222,230,238,.62); --kn-red: #ff3347;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--kn-ink); color: var(--kn-fg);
  font-family: "Mona Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; touch-action: pan-y;
}
.kn-photo {
  position: absolute; inset: 0; z-index: -4;
  background: var(--kn-img) 50% 50% / cover no-repeat;
  animation: kn-settle 2.2s cubic-bezier(.2,.7,.2,1) both;
}
@keyframes kn-settle { from { opacity: 0; filter: brightness(.4); } }

/* The beam: a cold column of light standing on the tube, screen-blended so the blood glows where it passes. */
.kn-beam {
  position: absolute; z-index: -2; pointer-events: none; mix-blend-mode: screen;
  left: calc(var(--kn-a0) + var(--kn-p) * var(--kn-len)); top: calc(var(--kn-c) - var(--kn-t) * 1.05);
  width: 230px; height: calc(var(--kn-t) * 2.1); transform: translateX(-50%);
  background:
    linear-gradient(90deg, transparent calc(50% - .5px), rgba(255,255,255,.85) calc(50% - .5px), rgba(255,255,255,.85) calc(50% + .5px), transparent calc(50% + .5px)) 50% 50% / 100% 100% no-repeat,
    radial-gradient(closest-side, rgba(255,140,150,.7), rgba(255,40,70,.3) 45%, transparent 100%);
  -webkit-mask: linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent);
          mask: linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent);
}
.kn-shade {
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: linear-gradient(180deg, rgba(5,8,12,.55) 0%, rgba(5,8,12,0) 24%, rgba(5,8,12,0) 72%, rgba(5,8,12,.7) 100%);
}

.kn-nav { position: absolute; inset: 26px 44px auto; display: flex; align-items: center; gap: 40px; z-index: 2; }
.kn-brand {
  display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none;
  font-size: 21px; font-weight: 600; font-stretch: 110%; letter-spacing: -.03em;
}
.kn-brand svg { width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.kn-links { display: flex; gap: 30px; font-size: 14px; }
.kn-links a, .kn-signin { color: var(--kn-dim); text-decoration: none; transition: color .2s; }
.kn-links a:hover, .kn-signin:hover { color: var(--kn-fg); }
.kn-signin { margin-left: auto; font-size: 14px; }
.kn-root a:focus-visible, .kn-root button:focus-visible, .kn-scale:focus-visible { outline: 2px solid var(--kn-fg); outline-offset: 4px; border-radius: 6px; }

.kn-title {
  position: absolute; left: 44px; top: 13%; margin: 0; z-index: 1;
  font-weight: 500; font-stretch: 118%; font-size: clamp(54px, 7.4cqi, 128px); line-height: .9; letter-spacing: -.05em;
}
.kn-title span { display: block; animation: kn-in 1.2s cubic-bezier(.2,.8,.2,1) both; }
.kn-title span + span { animation-delay: .1s; color: rgba(222,230,238,.42); }
@keyframes kn-in { from { opacity: 0; transform: translateY(22px); filter: blur(6px); } }

.kn-side {
  position: absolute; right: 44px; top: calc(13% + 10px); width: 330px; z-index: 1;
  animation: kn-in 1.2s .25s cubic-bezier(.2,.8,.2,1) both;
}
.kn-sub { margin: 0; font-size: 16px; line-height: 1.5; color: var(--kn-dim); text-wrap: pretty; }
.kn-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 14px 22px; margin-top: 24px; }
.kn-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 20px; border: 0; border-radius: 12px; cursor: pointer;
  font: inherit; font-size: 15px; font-weight: 600; color: var(--kn-ink); background: var(--kn-fg);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.kn-btn svg { width: 16px; height: 16px; transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.kn-btn:hover { background: #fff; }
.kn-btn:hover svg { transform: translateX(3px); }
.kn-btn:active { transform: scale(.97); }
.kn-more { color: var(--kn-fg); font-size: 14px; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(238,242,246,.35); }

/* The reading on the glass. */
.kn-ride {
  position: absolute; top: calc(var(--kn-c) - var(--kn-t) * .5 - 74px); left: 0; z-index: 1; pointer-events: none;
  transform: translateX(calc(var(--kn-a0) + var(--kn-p) * var(--kn-len)));
}
.kn-read {
  position: absolute; left: 0; top: 0; white-space: nowrap;
  transform: translateX(34px); transition: transform .7s cubic-bezier(.3,1.25,.4,1);
}
.kn-read[data-side="l"] { transform: translateX(calc(-100% - 34px)); text-align: right; }
.kn-meta {
  margin: 0; display: flex; gap: 8px; align-items: baseline; font-size: 12px; font-weight: 500; letter-spacing: .02em;
  color: var(--kn-dim); font-variant-numeric: tabular-nums;
}
.kn-read[data-side="l"] .kn-meta { justify-content: flex-end; }
.kn-num { color: var(--kn-fg); }
.kn-panel { margin-left: 6px; text-transform: uppercase; letter-spacing: .12em; font-size: 11px; }
.kn-name { margin: 4px 0 calc(var(--kn-t) * .3); font-size: 22px; font-weight: 600; font-stretch: 110%; letter-spacing: -.02em; }
.kn-value {
  margin: 0; font-size: clamp(76px, 9.6cqi, 168px); font-weight: 300; font-stretch: 112%; line-height: .92; letter-spacing: -.06em;
  font-variant-numeric: tabular-nums; animation: kn-flip .28s cubic-bezier(.2,.9,.3,1.2) both;
  text-shadow: 0 2px 30px rgba(5,8,12,.45);
}
.kn-value span { font-size: 18px; font-weight: 500; font-stretch: 100%; letter-spacing: 0; margin-left: 10px; color: var(--kn-dim); }
.kn-flag .kn-name { color: var(--kn-red); }
@keyframes kn-flip { from { opacity: .55; transform: translateY(8px); } }

/* 112 ticks under the tube, the flagged ones in red. */
.kn-scale {
  position: absolute; z-index: 1; display: flex; justify-content: space-between; align-items: flex-start;
  left: var(--kn-a0); width: var(--kn-len); top: calc(var(--kn-c) + var(--kn-t) * .5 + 26px); height: 34px;
  cursor: ew-resize; outline-offset: 6px; touch-action: none;
}
.kn-scale i {
  display: block; width: 1px; height: 9px; background: rgba(222,230,238,.34);
  transition: height .35s cubic-bezier(.3,1.5,.5,1), background .2s;
}
.kn-scale i.kn-f { background: var(--kn-red); height: 13px; }
.kn-scale i.kn-on { height: 28px; background: #fff; width: 2px; }
.kn-scale i.kn-on.kn-f { background: var(--kn-red); }

.kn-strip {
  position: absolute; left: 44px; right: 44px; bottom: 34px; z-index: 1;
  display: grid; grid-template-columns: 116px 340px 1fr auto; gap: 28px; align-items: center;
  font-size: 13px; color: var(--kn-dim);
}
.kn-status { margin: 0; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: var(--kn-fg); }
.kn-status span { width: 7px; height: 7px; border-radius: 50%; background: var(--kn-fg); }
.kn-flag .kn-status { color: var(--kn-red); }
.kn-flag .kn-status span { background: var(--kn-red); box-shadow: 0 0 0 4px rgba(255,51,71,.18); }
.kn-track { position: relative; height: 6px; border-radius: 4px; background: rgba(222,230,238,.14); }
.kn-band {
  position: absolute; top: 0; bottom: 0; border-radius: 4px; background: rgba(222,230,238,.5);
  transition: left .6s cubic-bezier(.5,0,.2,1), width .6s cubic-bezier(.5,0,.2,1);
}
.kn-knob {
  position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
  background: #fff; box-shadow: 0 0 0 3px var(--kn-ink);
  transition: left .75s cubic-bezier(.34,1.5,.5,1) .06s;
}
.kn-flag .kn-knob { background: var(--kn-red); }
.kn-ticks { display: flex; justify-content: space-between; margin-top: 9px; font-size: 11px; font-variant-numeric: tabular-nums; }
.kn-ticks span:nth-child(2) { color: var(--kn-fg); }
.kn-note { margin: 0; color: var(--kn-fg); font-size: 14px; }
.kn-sample { margin: 0; font-variant-numeric: tabular-nums; }

@container (max-width: 1180px) {
  .kn-links { display: none; }
  .kn-side { width: 290px; }
  .kn-title { font-size: 7cqi; }
  .kn-strip { grid-template-columns: 100px 280px 1fr; }
  .kn-sample { display: none; }
}

/* Phone: the tube stands up on the right, the beam reads it top to bottom, the reading sits beside it. */
@container (max-width: 640px) {
  .kn-photo { background-image: var(--kn-img-tall); }
  .kn-nav { inset: 18px 20px auto; }
  .kn-brand { font-size: 19px; }
  .kn-title { left: 20px; right: 20px; top: 76px; font-size: 12.4cqi; font-stretch: 112%; }
  .kn-side { position: static; width: auto; animation: none; }
  .kn-sub { position: absolute; left: 20px; right: 20px; top: 178px; font-size: 14px; line-height: 1.45; animation: kn-in 1.2s .25s cubic-bezier(.2,.8,.2,1) both; }
  .kn-actions { position: absolute; left: 20px; right: 20px; bottom: 20px; margin: 0; animation: kn-in 1.2s .35s cubic-bezier(.2,.8,.2,1) both; }
  .kn-btn { flex: 1; justify-content: center; height: 52px; }
  .kn-more { display: none; }
  .kn-beam {
    left: calc(var(--kn-c) - var(--kn-t) * .85); top: calc(var(--kn-a0) + var(--kn-p) * var(--kn-len));
    width: calc(var(--kn-t) * 1.7); height: 150px; transform: translateY(-50%);
    background:
      linear-gradient(180deg, transparent calc(50% - .5px), rgba(255,255,255,.85) calc(50% - .5px), rgba(255,255,255,.85) calc(50% + .5px), transparent calc(50% + .5px)),
      radial-gradient(closest-side, rgba(255,120,130,.55), rgba(255,40,70,.22) 45%, transparent 100%);
    -webkit-mask: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
            mask: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
  }
  .kn-ride {
    left: auto; right: calc(100cqi - var(--kn-c) + var(--kn-t) * .5 + 16px); top: 0;
    transform: translateY(calc(var(--kn-a0) + var(--kn-p) * var(--kn-len) - 58px));
  }
  .kn-read, .kn-read[data-side="l"] { position: relative; transform: none; text-align: right; }
  .kn-read .kn-meta { justify-content: flex-end; }
  .kn-name { font-size: 16px; margin-bottom: 2px; }
  .kn-value { font-size: 52px; }
  .kn-value span { display: block; margin: 6px 0 0; font-size: 13px; letter-spacing: 0; }
  .kn-scale {
    flex-direction: column; align-items: flex-start; cursor: ns-resize;
    left: calc(var(--kn-c) + var(--kn-t) * .5 + 14px); width: 34px; top: var(--kn-a0); height: var(--kn-len);
  }
  .kn-scale i { width: 9px; height: 1px; }
  .kn-scale i.kn-f { width: 13px; height: 1px; }
  .kn-scale i.kn-on { width: 24px; height: 2px; }
  .kn-strip { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .kn-photo, .kn-title span, .kn-side, .kn-sub, .kn-actions, .kn-value { animation: none; }
  .kn-read, .kn-knob, .kn-band, .kn-scale i { transition: none; }
}
`;
