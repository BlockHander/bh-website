// Thermochemistry model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds), looped by its own period.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;                       // seconds into the current loop

// ---------- constants (the values AP tables use) ----------
export const C_WATER = 4.18;      // J/(g·°C), also taken for dilute solutions (density 1.00 g/mL)
export const C_ICE = 2.09, C_STEAM = 2.01, C_CU = 0.385, C_FE = 0.449, C_AL = 0.897;
export const M_H2O = 18.02;       // g/mol
export const DH_FUS = 6.01, DH_VAP = 40.7;    // kJ/mol for water, at 0 °C and 100 °C

// ---------- 6.1 a cold pack and a hot pack: 10.0 g of salt dissolved in 100.0 g of water at 22.0 °C ----------
export const PACK = { salt: 10.0, water: 100.0, T0: 22.0, run: 10, t0: 1, t1: 7 };
export const SALTS = {
  cold: { html: "NH<sub>4</sub>NO<sub>3</sub>", M: 80.04, dH: 25.7 },     // kJ/mol: endothermic
  hot: { html: "CaCl<sub>2</sub>", M: 110.98, dH: -82.8 },               // exothermic
};
export const packN = k => PACK.salt / SALTS[k].M;                                   // mol dissolved
export const packQ = k => packN(k) * SALTS[k].dH;                                   // kJ absorbed by the system (+) or released (−)
export const packDT = k => -packQ(k) * 1000 / ((PACK.salt + PACK.water) * C_WATER);  // the surroundings' ΔT
export const packU = c => ease((phase(c, PACK.run) - PACK.t0) / (PACK.t1 - PACK.t0)); // fraction dissolved
export const packT = (k, c) => PACK.T0 + packDT(k) * packU(c);

// ---------- 6.2 and 6.8: methane burning, and nitrogen and oxygen making NO ----------
export const DHF = { CH4: -74.8, CO2: -393.5, H2Ol: -285.8, H2Og: -241.8, CO: -110.5, NO: 90.3, C2H2: 226.7, O2: 0, N2: 0, H2: 0 };
export const DH_COMB = DHF.CO2 + 2 * DHF.H2Ol - DHF.CH4;      // CH4 + 2 O2 → CO2 + 2 H2O(l): −890.6 kJ/mol rxn
export const DH_NO = 2 * DHF.NO;                                // N2 + O2 → 2 NO: +180.6
export const DIAG = { run: 8 };
export const diagU = c => ease((phase(c, DIAG.run) - 0.6) / 5.4);   // the ball's progress along the reaction coordinate
// a schematic energy profile on 0 ≤ x ≤ 1: from level r to level p over a hump peaking near `top`
export const profile = (r, p, top) => x => {
  const s = ease((x - 0.2) / 0.6), mid = r + (p - r) * 0.5;
  return r + (p - r) * s + (top - mid) * Math.exp(-(((x - 0.5) / 0.14) ** 2));
};

// ---------- 6.3 a hot copper block in cold water ----------
export const EQ = { mCu: 50.0, TCu: 95.0, mW: 100.0, TW: 22.0, tau: 2.2, run: 13, t0: 0.8 };
export const CCU = EQ.mCu * C_CU, CW = EQ.mW * C_WATER;                     // heat capacities, J/°C
export const T_FINAL = (CCU * EQ.TCu + CW * EQ.TW) / (CCU + CW);
const relax = c => { const t = phase(c, EQ.run) - EQ.t0; return t < 0 ? 1 : Math.exp(-t / EQ.tau); };
export const eqTime = c => Math.max(phase(c, EQ.run) - EQ.t0, 0);
export const tCu = c => T_FINAL + (EQ.TCu - T_FINAL) * relax(c);
export const tW = c => T_FINAL - (T_FINAL - EQ.TW) * relax(c);
export const eqQ = c => CCU * (EQ.TCu - tCu(c));                          // J passed from copper to water so far
export const Q_EQ = CCU * (EQ.TCu - T_FINAL);

// ---------- 6.4 a coffee-cup calorimeter: 50.0 mL 1.00 M HCl + 50.0 mL 1.00 M NaOH ----------
export const CAL = { V: 50.0, M: 1.00, Ti: 22.0, Tf: 28.8, run: 14, mix: 2.5, tau: 1.0 };
export const CAL_DT = +(CAL.Tf - CAL.Ti).toFixed(1);
export const CAL_MASS = 2 * CAL.V * 1.00;                                 // g of solution
export const CAL_Q = CAL_MASS * C_WATER * CAL_DT;                         // J gained by the solution
export const CAL_N = CAL.V / 1000 * CAL.M;                                // mol of water formed
export const CAL_DH = -CAL_Q / 1000 / CAL_N;                              // kJ/mol rxn
export const calTime = c => phase(c, CAL.run);
export const calT = c => { const t = calTime(c) - CAL.mix; return t < 0 ? CAL.Ti : CAL.Ti + CAL_DT * (1 - Math.exp(-t / CAL.tau)); };
export const calTofT = t => t < CAL.mix ? CAL.Ti : CAL.Ti + CAL_DT * (1 - Math.exp(-(t - CAL.mix) / CAL.tau));

// ---------- 6.5 the heating curve: 50.0 g of ice at −20.0 °C to steam at 120.0 °C ----------
export const HEAT = { m: 50.0, T0: -20.0, T1: 120.0, run: 17, t0: 0.6, t1: 14.6 };
export const HEAT_N = HEAT.m / M_H2O;
export const HEAT_STEPS = [            // [what happens, q in kJ, T from, T to]
  ["el hielo se calienta", HEAT.m * C_ICE * (0 - HEAT.T0) / 1000, HEAT.T0, 0],
  ['melting', HEAT_N * DH_FUS, 0, 0],
  ["el agua se calienta", HEAT.m * C_WATER * 100 / 1000, 0, 100],
  ['boiling', HEAT_N * DH_VAP, 100, 100],
  ["el vapor se calienta", HEAT.m * C_STEAM * (HEAT.T1 - 100) / 1000, 100, HEAT.T1],
];
export const HEAT_AT = HEAT_STEPS.reduce((a, s) => [...a, a.at(-1) + s[1]], [0]);   // q at the corners
export const HEAT_TOTAL = HEAT_AT.at(-1);
export const heatQ = c => HEAT_TOTAL * clamp01((phase(c, HEAT.run) - HEAT.t0) / (HEAT.t1 - HEAT.t0));
export function heatT(q) {
  for (let i = 0; i < 5; i++) if (q <= HEAT_AT[i + 1] + 1e-9) { const [, dq, a, b] = HEAT_STEPS[i]; return a + (b - a) * (q - HEAT_AT[i]) / dq; }
  return HEAT.T1;
}
export const melted = q => clamp01((q - HEAT_AT[1]) / HEAT_STEPS[1][1]);     // fraction liquid or gas
export const boiled = q => clamp01((q - HEAT_AT[3]) / HEAT_STEPS[3][1]);     // fraction gas
export const heatStage = q => HEAT_STEPS[Math.min(HEAT_AT.findIndex(a => a >= q - 1e-9) - 1, 4)]?.[0] ?? HEAT_STEPS[0][0];

// ---------- 6.6 hydrogen burning: ΔH goes with the equation as written ----------
export const DH_H2 = 2 * DHF.H2Ol;                         // 2 H2 + O2 → 2 H2O(l): −571.6 kJ/mol rxn
export const RXN = { events: 3, run: 13, first: 1.2, every: 3.4, dur: 2.2 };
export const rxnDone = c => { const t = phase(c, RXN.run) - RXN.first; let k = 0; for (let e = 0; e < RXN.events; e++) k += clamp01((t - e * RXN.every) / RXN.dur); return k; };

// ---------- 6.7 bond enthalpies: CH4 + 2 O2 → CO2 + 2 H2O(g) ----------
export const BE = { 'C–H': 413, 'O=O': 495, 'C=O': 799, 'O–H': 463 };
export const BROKEN = [['C–H', 4], ['O=O', 2]], FORMED = [['C=O', 2], ['O–H', 4]];
export const sumBE = list => list.reduce((s, [b, n]) => s + n * BE[b], 0);
export const BE_IN = sumBE(BROKEN), BE_OUT = sumBE(FORMED), DH_BOND = BE_IN - BE_OUT;    // 2642, 3450, −808
// the twelve steps in order, each a bond broken (+) or made (−)
export const BSTEPS = [...BROKEN.flatMap(([b, n]) => Array(n).fill([b, +BE[b]])), ...FORMED.flatMap(([b, n]) => Array(n).fill([b, -BE[b]]))];
export const BLEVEL = BSTEPS.reduce((a, [, e]) => [...a, a.at(-1) + e], [0]);
export const BOND = { run: 15, b0: 1, b1: 5.5, f0: 6.5, f1: 11 };
// progress (0…12, fractional) through the steps
export function bondStep(c) {
  const t = phase(c, BOND.run), { b0, b1, f0, f1 } = BOND;
  if (t < b0) return 0;
  if (t < b1) return 6 * (t - b0) / (b1 - b0);
  if (t < f0) return 6;
  if (t < f1) return 6 + 6 * (t - f0) / (f1 - f0);
  return 12;
}
// the enthalpy at a fractional step: each step eased in its own interval
export const bondH = s => { const k = Math.min(Math.floor(s), 11); return s >= 12 ? BLEVEL[12] : BLEVEL[k] + (BLEVEL[k + 1] - BLEVEL[k]) * ease((s - k) / 0.8); };

// ---------- 6.8 formation and 6.9 Hess's law ----------
export const FORM = { run: 10 };
export const formU = c => clamp01((phase(c, FORM.run) - 0.8) / 7);       // 0…0.5: up to the elements; 0.5…1: down to products
export const HESS = { co: DHF.CO, co2: DHF.CO2, run: 12 };
export const HESS_2 = HESS.co2 - HESS.co;                                  // CO + ½O2 → CO2: −283.0
export const hessU = c => phase(c, HESS.run);
// the worked example: 2 C(s) + H2(g) → C2H2(g) from three combustions
export const ACET = { c2h2: 2 * DHF.CO2 + DHF.H2Ol - DHF.C2H2, c: DHF.CO2, h2: DHF.H2Ol };   // −1299.5, −393.5, −285.8
export const ACET_DH = 2 * ACET.c + ACET.h2 - ACET.c2h2;                    // +226.7
export const DH_COMB_G = DHF.CO2 + 2 * DHF.H2Og - DHF.CH4;    // the same burning, water as gas: −802.3, what bond enthalpies estimate
export const M_H2 = 2.016;
export const BURN = { g: 10.0 };                                 // 10.0 g of H2 burned
export const BURN_NRXN = BURN.g / M_H2 / 2;                      // mol of reaction as written (2 H2 per mole of reaction)
export const BURN_Q = BURN_NRXN * DH_H2;                          // kJ
