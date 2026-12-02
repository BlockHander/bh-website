// Breathing and gas exchange: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 22): tidal volume about 500 mL, expiratory reserve up to 1200 mL, vital
// capacity 4000–5000 mL, total lung capacity about 6000 mL (adult male); alveolar PO₂ 104 and PCO₂ 40 mm Hg, blood
// arriving at the lungs PO₂ 40 and PCO₂ 45, leaving PO₂ about 100; CO₂ carried about 70% as bicarbonate, about 20% on
// hemoglobin, 7–10% dissolved. The inspiratory reserve and residual volumes are the usual adult-male values that make
// those totals add up. The oxygen–hemoglobin curve is the standard sigmoid (Hill, n = 2.7, P₅₀ = 26.8 mm Hg); its
// shifted copy is an illustration, and the text says so. Each scene reads one clock (seconds); reduced motion holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { airway: 21, alveolus: 4, boyle: 5, spiro: 24, gas: 6, curve: 8, control: 16 };
export const STILL = { airway: 17, alveolus: 2, boyle: 1.4, spiro: 10.5, gas: 3, curve: 2, control: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the airway, lit from the nose down ----------
export const AIRWAY = [
  { key: 'nose', name: "Cavidade nasal", does: "aquece, umedece e filtra o ar", zone: 'conducting' },
  { key: 'pharynx', name: "Faringe", does: "a garganta: usada pelo ar e pelo alimento", zone: 'conducting' },
  { key: 'larynx', name: "Laringe", does: "a caixa da voz; a epiglote a fecha quando você engole", zone: 'conducting' },
  { key: 'trachea', name: "Traqueia", does: "mantida aberta por anéis de cartilagem em forma de C; revestida de muco e cílios", zone: 'conducting' },
  { key: 'bronchi', name: "Brônquios", does: "se ramificam para cada pulmão e depois várias vezes", zone: 'conducting' },
  { key: 'bronchioles', name: "Bronquíolos", does: "tubos pequenos com músculo liso, sem cartilagem: regulam o fluxo de ar", zone: 'conducting' },
  { key: 'alveoli', name: "Alvéolos", does: "minúsculos sacos de ar onde os gases são trocados", zone: 'respiratory' },
];

// ---------- 7.1 the alveolus ----------
export const ALV_CELLS = [["Pneumócitos tipo I", "finos e achatados: a maior parte da parede", "trocas gasosas"], ["Pneumócitos tipo II", 'scattered', "secretam surfactante, que reduz a tensão superficial para que os alvéolos não colapsem"], ["Macrófagos alveolares", "patrulham a superfície", "engolfam poeira e micróbios"]];

// ---------- 7.2 Boyle's law: the chest as a jar (volumes in L, pressures in mm Hg, illustrative) ----------
export const ATM = 760;
export const BOY = { v0: 3.0, dv: 0.5 };    // lung volume at rest and the change in a quiet breath
export const breathAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);    // 0 rest, 1 full breath
export const pressNow = (u) => { const ph = frac(u); const flow = Math.sin(2 * Math.PI * ph); return ATM - 1.5 * flow; };   // inside the lungs: below 760 while air flows in
export const BOYLE = (p1, v1, v2) => p1 * v1 / v2;

// ---------- 7.3 lung volumes (mL, adult male) ----------
export const VOL = { tv: 500, irv: 3100, erv: 1200, rv: 1200 };
export const VC = VOL.tv + VOL.irv + VOL.erv, TLC = VC + VOL.rv, IC = VOL.tv + VOL.irv, FRC = VOL.erv + VOL.rv;
// the spirogram: quiet breaths, one deepest breath in, the deepest breath out, quiet again (volume in the lungs, mL)
export const SP = { span: 24, quiet: 4 };
export const spAt = t => { const base = FRC, q = VOL.tv * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / SP.quiet));
  if (t < 8 || t >= 20) return base + q;
  if (t < 12) return lerp(base, TLC, smooth(8, 11, t));
  if (t < 16) return lerp(TLC, VOL.rv, smooth(12, 15.5, t));
  return lerp(VOL.rv, base, smooth(16, 20, t)); };
export const spSay = t => t < 8 || t >= 20 ? `respiração tranquila: volume corrente ${VOL.tv} mL` : t < 12 ? "a inspiração mais profunda: até a capacidade pulmonar total" : t < 16 ? "a expiração mais profunda: sai a capacidade vital, fica o volume residual" : "de volta à respiração tranquila";

// ---------- 7.4 partial pressures (mm Hg) ----------
export const O2_FRAC = 0.21;
export const PP = { air: { o2: Math.round(O2_FRAC * ATM) }, alv: { o2: 104, co2: 40 }, venous: { o2: 40, co2: 45 }, arterial: { o2: 100, co2: 40 } };
export const GAS_STEPS = ["o sangue chega do corpo: pouco O₂, muito CO₂", "o O₂ se difunde para o sangue e o CO₂ para o alvéolo", "o sangue sai para o corpo: O₂ cerca de 100, CO₂ 40"];
export const gasAt = u => Math.min(Math.floor(u * 3), 2);

// ---------- 7.5 transport: the oxygen–hemoglobin curve ----------
export const HILL = { n: 2.7, p50: 26.8 };
export const satAt = (p, p50 = HILL.p50) => 100 / (1 + (p50 / Math.max(p, 1e-6)) ** HILL.n);
export const SHIFT = 32;                          // an illustrative right shift (more CO₂, more acid, warmer)
export const shiftAt = u => smooth(0.15, 0.4, u) * (1 - smooth(0.65, 0.9, u));
export const CO2T = [["Íons bicarbonato (HCO₃⁻) no plasma", "cerca de 70%"], ["Ligado à hemoglobina (carbaminoemoglobina)", "cerca de 20%"], ["Dissolvido no plasma", '7–10%']];

// ---------- 7.6 control of breathing (illustrative loop) ----------
export const RATE = [12, 20];                     // breaths per minute at rest, adults
export const ctlAt = u => { const hold = u < 0.4, x = hold ? u / 0.4 : (u - 0.4) / 0.6;
  return hold ? { co2: lerp(40, 46, x), rate: 0, say: "prender a respiração: o CO₂ se acumula no sangue" }
    : { co2: lerp(46, 40, smooth(0, 0.7, x)), rate: lerp(28, 14, smooth(0, 0.8, x)), say: x < 0.6 ? "os quimiorreceptores detectam o CO₂ (como ácido): o bulbo comanda uma respiração mais rápida e mais profunda" : "CO₂ de volta ao normal: a respiração se acalma" }; };
