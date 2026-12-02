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
  { key: 'nose', name: "नासिका गुहा", does: "हवा को गर्म, नम और साफ़ करती है", zone: 'conducting' },
  { key: 'pharynx', name: "ग्रसनी", does: "गला: हवा और भोजन दोनों का साझा मार्ग", zone: 'conducting' },
  { key: 'larynx', name: "स्वरयंत्र", does: "आवाज़ का डिब्बा; निगलते समय घाँटी का ढक्कन इसे बंद कर देता है", zone: 'conducting' },
  { key: 'trachea', name: "श्वासनली", does: "उपास्थि के C-आकार के छल्लों से खुली रहती है; श्लेष्मा और रोमों से आस्तरित", zone: 'conducting' },
  { key: 'bronchi', name: "श्वसनियाँ", does: "हर फेफड़े में शाखित होती हैं, फिर बार-बार शाखित", zone: 'conducting' },
  { key: 'bronchioles', name: "श्वसनिकाएँ", does: "अरेखित पेशी वाली छोटी नलियाँ, उपास्थि नहीं: ये हवा का प्रवाह तय करती हैं", zone: 'conducting' },
  { key: 'alveoli', name: "वायुकोशिकाएँ", does: "नन्हे वायु थैले जहाँ गैसों का विनिमय होता है", zone: 'respiratory' },
];

// ---------- 7.1 the alveolus ----------
export const ALV_CELLS = [["प्रकार I वायुकोशिका कोशिकाएँ", "पतली, चपटी: दीवार का अधिकांश भाग", "गैस विनिमय"], ["प्रकार II वायुकोशिका कोशिकाएँ", 'scattered', "सर्फैक्टेंट स्रावित करती हैं, जो पृष्ठ तनाव घटाता है ताकि वायुकोशिकाएँ पिचक न जाएँ"], ["वायुकोशिकीय मैक्रोफेज", "सतह पर घूमते रहते हैं", "धूल और सूक्ष्मजीवों को निगल लेते हैं"]];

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
export const spSay = t => t < 8 || t >= 20 ? `शांत श्वसन: ज्वारीय आयतन ${VOL.tv} mL` : t < 12 ? "सबसे गहरी अंतःश्वास: कुल फेफड़ा धारिता तक" : t < 16 ? "सबसे गहरी उच्छ्वास: जैव धारिता बाहर जाती है, अवशिष्ट आयतन रह जाता है" : "फिर शांत श्वसन";

// ---------- 7.4 partial pressures (mm Hg) ----------
export const O2_FRAC = 0.21;
export const PP = { air: { o2: Math.round(O2_FRAC * ATM) }, alv: { o2: 104, co2: 40 }, venous: { o2: 40, co2: 45 }, arterial: { o2: 100, co2: 40 } };
export const GAS_STEPS = ["रक्त शरीर से आता है: कम O₂, अधिक CO₂", "O₂ रक्त में विसरित होती है, CO₂ बाहर वायुकोशिका में", "रक्त शरीर के लिए निकलता है: O₂ लगभग 100, CO₂ 40"];
export const gasAt = u => Math.min(Math.floor(u * 3), 2);

// ---------- 7.5 transport: the oxygen–hemoglobin curve ----------
export const HILL = { n: 2.7, p50: 26.8 };
export const satAt = (p, p50 = HILL.p50) => 100 / (1 + (p50 / Math.max(p, 1e-6)) ** HILL.n);
export const SHIFT = 32;                          // an illustrative right shift (more CO₂, more acid, warmer)
export const shiftAt = u => smooth(0.15, 0.4, u) * (1 - smooth(0.65, 0.9, u));
export const CO2T = [["प्लाज़्मा में बाइकार्बोनेट आयन (HCO₃⁻)", "लगभग 70%"], ["हीमोग्लोबिन से बंधी (कार्बैमिनोहीमोग्लोबिन)", "लगभग 20%"], ["प्लाज़्मा में घुली हुई", '7–10%']];

// ---------- 7.6 control of breathing (illustrative loop) ----------
export const RATE = [12, 20];                     // breaths per minute at rest, adults
export const ctlAt = u => { const hold = u < 0.4, x = hold ? u / 0.4 : (u - 0.4) / 0.6;
  return hold ? { co2: lerp(40, 46, x), rate: 0, say: "साँस रोकने पर: रक्त में CO₂ बढ़ती है" }
    : { co2: lerp(46, 40, smooth(0, 0.7, x)), rate: lerp(28, 14, smooth(0, 0.8, x)), say: x < 0.6 ? "रसायनग्राही CO₂ को (अम्ल के रूप में) पहचानते हैं: मेडुला तेज़, गहरी साँस चलवाता है" : "CO₂ सामान्य हुई: साँस स्थिर हो जाती है" }; };
