// Property data shared by the thermodynamics chapters: no drawing here, only numbers, so model.js files and the
// pages read the same values. Water and steam are IAPWS-95 (computed with CoolProp 6, which every modern steam table
// matches to the digits quoted); R-134a is CoolProp's, enthalpies on the IIR reference (h = 200 kJ/kg and
// s = 1 kJ/(kg·K) for saturated liquid at 0 °C). Tables on another reference shift every h by one constant, so the
// differences a problem uses agree. Ideal-gas constants are the usual table values at 300 K.

// ---------- saturated water, by temperature: [T °C, P kPa, vf m³/kg, vg m³/kg] ----------
export const SAT = [[0.01, 0.6117, 0.001000, 205.99], [10, 1.228, 0.001000, 106.3], [20, 2.339, 0.001002, 57.757], [30, 4.247, 0.001004, 32.878],
  [40, 7.385, 0.001008, 19.515], [50, 12.35, 0.001012, 12.027], [60, 19.95, 0.001017, 7.6672], [70, 31.2, 0.001023, 5.0395], [80, 47.41, 0.001029, 3.4052],
  [90, 70.18, 0.001036, 2.3591], [100, 101.4, 0.001043, 1.6718], [120, 198.7, 0.001060, 0.89121], [140, 361.5, 0.001080, 0.50845], [160, 618.2, 0.001102, 0.30678],
  [180, 1003, 0.001127, 0.19384], [200, 1555, 0.001157, 0.12721], [220, 2320, 0.001190, 0.086092], [240, 3347, 0.001229, 0.059705], [260, 4692, 0.001276, 0.042173],
  [280, 6417, 0.001333, 0.030153], [300, 8588, 0.001404, 0.02166], [320, 11280, 0.001499, 0.015471], [340, 14600, 0.001638, 0.010781], [350, 16530, 0.001740, 0.0088024],
  [360, 18670, 0.001895, 0.0069493], [365, 19820, 0.002017, 0.0060115], [370, 21040, 0.002215, 0.0049544], [373, 21810, 0.002508, 0.004045]];
export const CRIT = { T: 373.95, P: 22064, v: 0.003106, s: 4.4070 };  // °C, kPa, m³/kg, kJ/(kg·K)
// saturated water for the T–s dome: [T °C, sf, sg] in kJ/(kg·K)
export const SAT_S = [[0.01, 0.0000, 9.1555], [20, 0.2965, 8.6660], [40, 0.5724, 8.2555], [60, 0.8313, 7.9081], [80, 1.0756, 7.6111], [100, 1.3072, 7.3541],
  [120, 1.5279, 7.1291], [140, 1.7392, 6.9293], [160, 1.9426, 6.7491], [180, 2.1392, 6.5840], [200, 2.3305, 6.4302], [220, 2.5177, 6.2840], [240, 2.7020, 6.1423],
  [260, 2.8849, 6.0016], [280, 3.0685, 5.8579], [300, 3.2552, 5.7059], [320, 3.4494, 5.5372], [340, 3.6601, 5.3356], [350, 3.7784, 5.2110], [360, 3.9167, 5.0536],
  [365, 4.0014, 4.9497], [370, 4.1112, 4.8012], [373, 4.2308, 4.6334]];
// between rows, linearly in T (in ln P for the pressure, which is close to exponential in T)
const row = T => { let i = 0; while (i < SAT.length - 2 && SAT[i + 1][0] < T) i++; return [SAT[i], SAT[i + 1], (T - SAT[i][0]) / (SAT[i + 1][0] - SAT[i][0])]; };
export const psat = T => { const [a, b, u] = row(T); return Math.exp(Math.log(a[1]) + u * (Math.log(b[1]) - Math.log(a[1]))); };
export const vfAt = T => { if (T >= CRIT.T) return CRIT.v; const [a, b, u] = row(T); return a[2] + u * (b[2] - a[2]); };
export const vgAt = T => { if (T >= CRIT.T) return CRIT.v; const [a, b, u] = row(T); return Math.exp(Math.log(a[3]) + u * (Math.log(b[3]) - Math.log(a[3]))); };
// the saturation temperature at pressure P (kPa): psat inverted by bisection
export const tsat = P => { let lo = 0.01, hi = CRIT.T; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (psat(m) < P) lo = m; else hi = m; } return (lo + hi) / 2; };

// ---------- saturated water by pressure, the rows the chapters quote (kPa): T °C, v m³/kg, u h s in kJ/kg and kJ/(kg·K) ----------
export const SATP = {
  10: { T: 45.81, vf: 0.001010, vg: 14.670, uf: 191.80, ug: 2437.2, hf: 191.81, hfg: 2392.1, hg: 2583.9, sf: 0.6492, sfg: 7.4996, sg: 8.1488 },
  15: { T: 53.97, vf: 0.001014, vg: 10.020, uf: 225.93, ug: 2448.0, hf: 225.94, hfg: 2372.3, hg: 2598.3, sf: 0.7549, sfg: 7.2522, sg: 8.0071 },
  100: { T: 99.61, vf: 0.001043, vg: 1.6939, uf: 417.40, ug: 2505.6, hf: 417.50, hfg: 2257.4, hg: 2675.0, sf: 1.3028, sfg: 6.0561, sg: 7.3588 },
  101.325: { T: 99.97, vf: 0.001043, vg: 1.6732, uf: 418.95, ug: 2506.0, hf: 419.06, hfg: 2256.5, hg: 2675.5, sf: 1.3069, sfg: 6.0475, sg: 7.3544 },
  200: { T: 120.21, vf: 0.001061, vg: 0.88568, uf: 504.49, ug: 2529.1, hf: 504.70, hfg: 2201.5, hg: 2706.2, sf: 1.5302, sfg: 5.5967, sg: 7.1269 },
  3000: { T: 233.85, vf: 0.001217, vg: 0.06666, uf: 1004.7, ug: 2603.2, hf: 1008.3, hfg: 1794.8, hg: 2803.2, sf: 2.6455, sfg: 3.5400, sg: 6.1856 },
};
// superheated steam (kPa, °C): v, u, h, s
export const SUP = {
  '3000,350': { v: 0.09056, u: 2844.4, h: 3116.1, s: 6.7449 },
  '3000,450': { v: 0.10789, u: 3021.2, h: 3344.8, s: 7.0856 },
  '10000,400': { v: 0.02644, u: 2833.1, h: 3097.5, s: 6.2141 },
  '101.325,300': { v: 2.6043, u: 2810.6, h: 3074.5, s: 8.2110 },
};
// steam at 400 °C: the compressibility factor Z = Pv/(RT) at each pressure (MPa), from the same equation of state
export const Z400 = [[0.1, 0.9987], [1, 0.9869], [5, 0.9308], [10, 0.8509], [20, 0.6406], [30, 0.2702]];

// ---------- ideal gases at 300 K: R, cp, cv in kJ/(kg·K), k = cp/cv, molar mass M in kg/kmol ----------
export const RU = 8.314;                                               // kJ/(kmol·K)
export const GAS = {
  air: { name: "वायु", M: 28.97, R: 0.2870, cp: 1.005, cv: 0.718, k: 1.400 },
  helium: { name: "हीलियम", M: 4.003, R: 2.0769, cp: 5.1926, cv: 3.1156, k: 1.667 },
  nitrogen: { name: "नाइट्रोजन", M: 28.01, R: 0.2968, cp: 1.039, cv: 0.743, k: 1.400 },
  co2: { name: "कार्बन डाइऑक्साइड", M: 44.01, R: 0.1889, cp: 0.846, cv: 0.657, k: 1.289 },
};

// ---------- R-134a (IIR reference), the states the chapters use: T °C, h kJ/kg, s kJ/(kg·K) ----------
export const R134A = {
  120: { T: -22.31, hf: 170.65, hg: 385.12, sf: 0.8884, sg: 1.7435 },      // saturated, by pressure (kPa)
  140: { T: -18.76, hf: 175.24, hg: 387.32, sf: 0.9066, sg: 1.7402 },
  800: { T: 31.33, hf: 243.65, hg: 415.46, sf: 1.1497, sg: 1.7140 },
  comp: { P: 800, T: 38.98, h: 423.53 },                                  // 0.8 MPa at s = sg(0.14 MPa): the ideal compressor's exit
};
