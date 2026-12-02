// Phase diagrams: every number the pages quote and the figure draws. The Cu–Ni, Pb–Sn and Fe–Fe₃C key points
// (melting points, eutectic and eutectoid compositions and temperatures, solubility limits) are the values given in
// introductory texts (Callister, Chapter 9); the lines between those points are smooth fits through them, drawn to
// read the textbook examples correctly (the Cu–Ni tie line at 1250 °C, the Pb–Sn solvus at 150 °C). Sucrose
// solubility is CRC handbook data. The TTT curves are hypothetical, shaped like a eutectoid steel's.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const lerp = (a, b, t) => a + (b - a) * t;

export const RUN = { sugar: 14, cuni: 18, pbsn: 18, fec: 16, pearlite: 14, ttt: 16 };
export const STILL = { sugar: 7, cuni: 7.2, pbsn: 11, fec: 10, pearlite: 7, ttt: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 5.1 solubility of sucrose in water: [°C, g per 100 g water] (CRC Handbook) ----------
export const SUGAR = [[0, 179.2], [20, 203.9], [40, 238.1], [60, 287.3], [80, 362.1], [100, 487.2]];
export const wtPct = g => g / (100 + g) * 100;
// piecewise-linear through the table, in wt% sugar
export const sugarLimit = tc => { for (let i = 1; i < SUGAR.length; i++) if (tc <= SUGAR[i][0]) { const [a, ga] = SUGAR[i - 1], [b, gb_] = SUGAR[i]; return wtPct(lerp(ga, gb_, (tc - a) / (b - a))); } return wtPct(SUGAR.at(-1)[1]); };
export const SUGAR20 = wtPct(203.9);
export const SUGAR_72 = (() => { let lo = 0, hi = 100; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (sugarLimit(m) < 72) lo = m; else hi = m; } return (lo + hi) / 2; })();   // where a 72 wt% mixture meets the limit

// ---------- 5.2–5.3 Cu–Ni, isomorphous (wt% Ni, °C) ----------
export const CUNI = { tmCu: 1085, tmNi: 1455, tie: 1250, cL: 31.5, cA: 42.5, c0: 35 };
const slope = (CUNI.tmNi - CUNI.tmCu) / 100;
const bowL = (CUNI.tie - CUNI.tmCu - slope * CUNI.cL) / (CUNI.cL * (100 - CUNI.cL));
const bowS = (CUNI.tie - CUNI.tmCu - slope * CUNI.cA) / (CUNI.cA * (100 - CUNI.cA));
export const liquidus = c => CUNI.tmCu + slope * c + bowL * c * (100 - c);
export const solidus = c => CUNI.tmCu + slope * c + bowS * c * (100 - c);
// the composition on a line at temperature t (bisection: both lines rise with c)
const invert = (fn, t) => { let lo = 0, hi = 100; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (fn(m) < t) lo = m; else hi = m; } return (lo + hi) / 2; };
export const cLiquid = t => invert(liquidus, t), cSolid = t => invert(solidus, t);
// the lever rule
export const lever = (c0, ca, cb) => ({ a: (cb - c0) / (cb - ca), b: (c0 - ca) / (cb - ca) });
export const CUNI_W = lever(CUNI.c0, CUNI.cL, CUNI.cA);         // a = W_L, b = W_α
export const CUNI_TL = liquidus(CUNI.c0), CUNI_TS = solidus(CUNI.c0);
// the cooling alloy in the figure: from 1350 °C down to 1150 °C and back
export const cuniT = u => 1350 - 200 * ss(0.05, 0.75, u) + 200 * ss(0.85, 0.98, u);
export function cuniState(t) {
  const c0 = CUNI.c0;
  if (t >= CUNI_TL) return { phase: 'L', wA: 0, cL: c0, cA: null };
  if (t <= CUNI_TS) return { phase: 'α', wA: 1, cL: null, cA: c0 };
  const cL = cLiquid(t), cA = cSolid(t); return { phase: 'α + L', wA: lever(c0, cL, cA).b, cL, cA };
}

// ---------- 5.4–5.5 Pb–Sn, binary eutectic (wt% Sn, °C) ----------
export const PBSN = { tmPb: 327, tmSn: 232, tE: 183, cE: 61.9, aMax: 18.3, bMax: 97.8, a0: 2, b0: 99.5 };
// solvus lines from 183 °C down to 0 °C, fitted to the 150 °C example: C_α = 11, C_β = 98 wt% Sn
export const PBSN_EX = { t: 150, c0: 40, cA: 11, cB: 98 };
const pA = Math.log((PBSN_EX.cA - PBSN.a0) / (PBSN.aMax - PBSN.a0)) / Math.log(PBSN_EX.t / PBSN.tE);
const pB = Math.log((PBSN.b0 - PBSN_EX.cB) / (PBSN.b0 - PBSN.bMax)) / Math.log(PBSN_EX.t / PBSN.tE);
export const solvusA = t => PBSN.a0 + (PBSN.aMax - PBSN.a0) * (Math.max(t, 0) / PBSN.tE) ** pA;   // wt% Sn at t °C
export const solvusB = t => PBSN.b0 - (PBSN.b0 - PBSN.bMax) * (Math.max(t, 0) / PBSN.tE) ** pB;
export const liqA = c => PBSN.tmPb - (PBSN.tmPb - PBSN.tE) * c / PBSN.cE;                        // °C, 0 ≤ c ≤ 61.9
export const liqB = c => PBSN.tmSn - (PBSN.tmSn - PBSN.tE) * (100 - c) / (100 - PBSN.cE);        // 61.9 ≤ c ≤ 100
export const solA = c => PBSN.tmPb - (PBSN.tmPb - PBSN.tE) * c / PBSN.aMax;                       // 0 ≤ c ≤ 18.3
export const solB = c => PBSN.tmSn - (PBSN.tmSn - PBSN.tE) * (100 - c) / (100 - PBSN.bMax);       // 97.8 ≤ c ≤ 100
export const PBSN_W = lever(PBSN_EX.c0, PBSN_EX.cA, PBSN_EX.cB);   // a = W_α, b = W_β at 150 °C
// just below 183 °C, the 40 wt% Sn alloy: primary α and eutectic (the eutectic is the liquid that was there at 183 °C)
export const PBSN_PRIMARY = lever(PBSN_EX.c0, PBSN.aMax, PBSN.cE).a;   // W_α′
export const PBSN_EUT = 1 - PBSN_PRIMARY;
export const pbsnT = u => 300 - 160 * ss(0.05, 0.8, u) + 160 * ss(0.88, 0.98, u);   // the 40 wt% alloy cooling
// fraction of the final solid already formed as primary α at t (lever between liquidus and the α solidus/solvus)
export function pbsnState(t) {
  const c0 = PBSN_EX.c0, tL = liqA(c0);
  if (t >= tL) return { stage: 'liquid', prim: 0, eut: 0 };
  if (t > PBSN.tE) { const cL = PBSN.cE * (PBSN.tmPb - t) / (PBSN.tmPb - PBSN.tE), cA = PBSN.aMax * (PBSN.tmPb - t) / (PBSN.tmPb - PBSN.tE); return { stage: 'α + L', prim: lever(c0, cA, cL).a, eut: 0, cL, cA }; }
  return { stage: "प्राथमिक α + यूटेक्टिक", prim: PBSN_PRIMARY, eut: PBSN_EUT };
}

// ---------- 5.6–5.8 the iron–iron carbide diagram (wt% C, °C) ----------
export const FEC = { tmFe: 1538, a3Fe: 912, tEd: 727, cEd: 0.76, aMax: 0.022, gMax: 2.14, tEt: 1147, cEt: 4.30, cFe3C: 6.70, d: 1394 };
// the lines, as polylines of [wt% C, °C] (straight between the key points, which is close to the real diagram)
export const FEC_LINES = {
  a3: [[0, FEC.a3Fe], [FEC.cEd, FEC.tEd]],                         // γ → α + γ boundary
  acm: [[FEC.cEd, FEC.tEd], [FEC.gMax, FEC.tEt]],                  // γ solvus (cementite)
  aSolvus: [[0, FEC.a3Fe], [FEC.aMax, FEC.tEd]],                   // α + γ / α
  eutectoid: [[FEC.aMax, FEC.tEd], [FEC.cFe3C, FEC.tEd]],
  eutectic: [[FEC.gMax, FEC.tEt], [FEC.cFe3C, FEC.tEt]],
  liquidus: [[0, FEC.tmFe], [FEC.cEt, FEC.tEt]],
  liquidus2: [[FEC.cEt, FEC.tEt], [FEC.cFe3C, 1252]],              // toward cementite (approximate)
  solidus: [[0, FEC.tmFe], [FEC.gMax, FEC.tEt]],                   // drawn without the small δ-ferrite corner
  fe3c: [[FEC.cFe3C, 400], [FEC.cFe3C, 1252]],
};
export const FEC_C0 = 0.40;                                         // a hypoeutectoid steel
export const PRO_A = lever(FEC_C0, FEC.aMax, FEC.cEd).a;            // proeutectoid ferrite, just below 727 °C
export const PEARL = 1 - PRO_A;
export const TOT_A = lever(FEC_C0, FEC.aMax, FEC.cFe3C).a;          // total ferrite
export const TOT_C = 1 - TOT_A;                                     // total cementite
export const PEARL_C = lever(FEC.cEd, FEC.aMax, FEC.cFe3C).b;       // cementite inside pearlite
export const FEC_C1 = 1.20;                                         // a hypereutectoid steel
export const PRO_C = lever(FEC_C1, FEC.cEd, FEC.cFe3C).b;           // proeutectoid cementite
// the A3 line at a carbon content: where a hypoeutectoid steel starts to form ferrite on cooling
export const a3At = c => FEC.a3Fe + (FEC.tEd - FEC.a3Fe) * c / FEC.cEd;
export const fecT = u => 950 - 300 * ss(0.05, 0.8, u) + 300 * ss(0.88, 0.98, u);   // the 0.40 wt% C steel cooling
export function fecState(t) {
  const c0 = FEC_C0, t3 = a3At(c0);
  if (t >= t3) return { stage: "γ (ऑस्टेनाइट)", pro: 0, pearl: 0 };
  if (t > FEC.tEd) { const cG = FEC.cEd * (FEC.a3Fe - t) / (FEC.a3Fe - FEC.tEd), cA = FEC.aMax * (FEC.a3Fe - t) / (FEC.a3Fe - FEC.tEd); return { stage: "α + γ", pro: lever(c0, cA, cG).a, pearl: 0 }; }
  return { stage: "प्रोयूटेक्टॉइड α + पर्लाइट", pro: PRO_A, pearl: PEARL };
}
export const pearlAt = u => ss(0.1, 0.75, u) - ss(0.88, 0.98, u);   // the pearlite colony growing

// ---------- 5.9 heat treating steel: isothermal transformation (hypothetical, eutectoid-like) ----------
export const TTT = { tE: 727, nose: 540, tNose: 0.0, w: 105, k: 60, span: 1.3, ms: 220, mf: 110 };   // °C; log₁₀ s
export const tttStart = t => TTT.tNose + ((t - TTT.nose) / TTT.w) ** 2 + TTT.k / (TTT.tE - t) - TTT.k / (TTT.tE - TTT.nose);   // log₁₀ s
export const tttFinish = t => tttStart(t) + TTT.span;
// the temperatures between which a curve stays on the 10⁵ s board (bisection either side of the nose)
const edge = (fn, a, b) => { for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if ((fn(m) < 5) === (fn(a) < 5)) a = m; else b = m; } return (a + b) / 2; };
export const TTT_S = [edge(tttStart, TTT.nose, 200), edge(tttStart, TTT.nose, TTT.tE - 0.01)];
export const TTT_F = [edge(tttFinish, TTT.nose, 200), edge(tttFinish, TTT.nose, TTT.tE - 0.01)];
// two cooling paths in (log₁₀ t, °C): a quench straight past the nose, and an isothermal hold at 650 °C
export const QUENCH = [[-1, 760], [-0.6, 600], [-0.3, 400], [0, 200], [0.3, 60]];
export const HOLD = { t: 650 };
export const tttAt = u => ({ q: ss(0.05, 0.4, u), h: ss(0.5, 0.92, u) });
