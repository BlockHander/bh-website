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
  { key: 'nose', name: "Cavidad nasal", does: "calienta, humedece y filtra el aire", zone: 'conducting' },
  { key: 'pharynx', name: "Faringe", does: "la garganta: la comparten el aire y los alimentos", zone: 'conducting' },
  { key: 'larynx', name: "Laringe", does: "la caja de la voz; la epiglotis la cierra cuando tragas", zone: 'conducting' },
  { key: 'trachea', name: "Tráquea", does: "se mantiene abierta con anillos de cartílago en forma de C; está revestida de moco y cilios", zone: 'conducting' },
  { key: 'bronchi', name: "Bronquios", does: "se ramifican hacia cada pulmón, y luego una y otra vez", zone: 'conducting' },
  { key: 'bronchioles', name: "Bronquiolos", does: "tubos pequeños con músculo liso y sin cartílago: regulan el flujo de aire", zone: 'conducting' },
  { key: 'alveoli', name: "Alvéolos", does: "diminutos sacos de aire donde se intercambian los gases", zone: 'respiratory' },
];

// ---------- 7.1 the alveolus ----------
export const ALV_CELLS = [["Células alveolares tipo I", "delgadas y planas: casi toda la pared", "intercambio de gases"], ["Células alveolares tipo II", 'scattered', "secretan surfactante, que reduce la tensión superficial para que los alvéolos no se colapsen"], ["Macrófagos alveolares", "recorren la superficie", "engullen polvo y microbios"]];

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
export const spSay = t => t < 8 || t >= 20 ? `respiración tranquila: volumen corriente ${VOL.tv} mL` : t < 12 ? "la inspiración más profunda: hasta la capacidad pulmonar total" : t < 16 ? "la espiración más profunda: sale la capacidad vital y queda el volumen residual" : "de vuelta a la respiración tranquila";

// ---------- 7.4 partial pressures (mm Hg) ----------
export const O2_FRAC = 0.21;
export const PP = { air: { o2: Math.round(O2_FRAC * ATM) }, alv: { o2: 104, co2: 40 }, venous: { o2: 40, co2: 45 }, arterial: { o2: 100, co2: 40 } };
export const GAS_STEPS = ["la sangre llega del cuerpo: poco O₂, mucho CO₂", "el O₂ se difunde a la sangre y el CO₂ sale hacia el alvéolo", "la sangre sale hacia el cuerpo: O₂ cerca de 100, CO₂ 40"];
export const gasAt = u => Math.min(Math.floor(u * 3), 2);

// ---------- 7.5 transport: the oxygen–hemoglobin curve ----------
export const HILL = { n: 2.7, p50: 26.8 };
export const satAt = (p, p50 = HILL.p50) => 100 / (1 + (p50 / Math.max(p, 1e-6)) ** HILL.n);
export const SHIFT = 32;                          // an illustrative right shift (more CO₂, more acid, warmer)
export const shiftAt = u => smooth(0.15, 0.4, u) * (1 - smooth(0.65, 0.9, u));
export const CO2T = [["Iones bicarbonato (HCO₃⁻) en el plasma", "cerca de 70%"], ["Unido a la hemoglobina (carbaminohemoglobina)", "cerca de 20%"], ["Disuelto en el plasma", '7–10%']];

// ---------- 7.6 control of breathing (illustrative loop) ----------
export const RATE = [12, 20];                     // breaths per minute at rest, adults
export const ctlAt = u => { const hold = u < 0.4, x = hold ? u / 0.4 : (u - 0.4) / 0.6;
  return hold ? { co2: lerp(40, 46, x), rate: 0, say: "al contener la respiración: el CO₂ se acumula en la sangre" }
    : { co2: lerp(46, 40, smooth(0, 0.7, x)), rate: lerp(28, 14, smooth(0, 0.8, x)), say: x < 0.6 ? "los quimiorreceptores detectan el CO₂ (como ácido): el bulbo raquídeo provoca una respiración más rápida y profunda" : "el CO₂ vuelve a la normalidad: la respiración se calma" }; };
