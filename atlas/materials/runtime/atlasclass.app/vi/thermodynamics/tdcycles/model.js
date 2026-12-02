// Power and refrigeration cycles: the air-standard Otto, Diesel and Brayton cycles, the ideal Rankine steam cycle and
// the ideal vapor-compression refrigeration cycle. Every number the pages quote and the figure draws. Pure functions of
// one clock; each scene loops on its own run.
import { GAS, SATP, SUP, R134A } from '../props.js';
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
let seed = 1701;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };
export const AIR = GAS.air;
const { R, cp, cv, k } = AIR;
export const K0 = 273.15;

// a closed air-standard cycle as four legs; each leg maps u ∈ [0, 1] to a state { v, T, P }
const isen = (a, b) => u => { const v = a.v * (b.v / a.v) ** u, T = a.T * (a.v / v) ** (k - 1); return { v, T, P: R * T / v }; };
const constV = (a, b) => u => { const T = a.T + (b.T - a.T) * u; return { v: a.v, T, P: R * T / a.v }; };
const constP = (a, b) => u => { const v = a.v + (b.v - a.v) * u, T = a.T * v / a.v; return { v, T, P: a.P }; };
const st = (v, T) => ({ v, T, P: R * T / v });
// the state a fraction of the way around: the four legs share the run equally, each eased at its ends
export const cycleAt = (legs, c, run) => { const w = frac(c / run) * 4, i = Math.min(Math.floor(w), 3); return { i, ...legs[i](smooth(0.04, 0.96, w - i)) }; };

// ---------- 7.1 the Otto cycle: r = 8, 100 kPa and 300 K at the start of compression, 800 kJ/kg added ----------
export const OT = { r: 8, T1: 300, P1: 100, qin: 800, run: 12 };
export const OT_S = (() => { const s1 = st(R * OT.T1 / OT.P1, OT.T1), v2 = s1.v / OT.r, T2 = OT.T1 * OT.r ** (k - 1), T3 = T2 + OT.qin / cv, T4 = T3 / OT.r ** (k - 1); return [s1, st(v2, T2), st(v2, T3), st(s1.v, T4)]; })();
export const OT_LEGS = [isen(OT_S[0], OT_S[1]), constV(OT_S[1], OT_S[2]), isen(OT_S[2], OT_S[3]), constV(OT_S[3], OT_S[0])];
export const OT_QOUT = cv * (OT_S[3].T - OT_S[0].T), OT_W = OT.qin - OT_QOUT, OT_ETA = OT_W / OT.qin;
export const etaOtto = r => 1 - 1 / r ** (k - 1);

// ---------- 7.2 the Diesel cycle: r = 18, cutoff ratio 2, same start ----------
export const DI = { r: 18, rc: 2, T1: 300, P1: 100, run: 12 };
export const DI_S = (() => { const s1 = st(R * DI.T1 / DI.P1, DI.T1), v2 = s1.v / DI.r, T2 = DI.T1 * DI.r ** (k - 1), T3 = T2 * DI.rc, T4 = T3 * (DI.rc / DI.r) ** (k - 1); return [s1, st(v2, T2), st(v2 * DI.rc, T3), st(s1.v, T4)]; })();
export const DI_LEGS = [isen(DI_S[0], DI_S[1]), constP(DI_S[1], DI_S[2]), isen(DI_S[2], DI_S[3]), constV(DI_S[3], DI_S[0])];
export const DI_QIN = cp * (DI_S[2].T - DI_S[1].T), DI_QOUT = cv * (DI_S[3].T - DI_S[0].T), DI_W = DI_QIN - DI_QOUT, DI_ETA = DI_W / DI_QIN;
export const etaDiesel = (r, rc) => 1 - (rc ** k - 1) / (k * (rc - 1) * r ** (k - 1));

// ---------- 7.3 the Brayton cycle: pressure ratio 10, 300 K into the compressor, 1300 K into the turbine ----------
export const BR = { rp: 10, T1: 300, T3: 1300, m: 20, run: 8 };            // m: kg/s of air
export const BR_T2 = BR.T1 * BR.rp ** ((k - 1) / k), BR_T4 = BR.T3 / BR.rp ** ((k - 1) / k);
export const BR_WC = cp * (BR_T2 - BR.T1), BR_WT = cp * (BR.T3 - BR_T4), BR_QIN = cp * (BR.T3 - BR_T2);
export const BR_W = BR_WT - BR_WC, BR_ETA = BR_W / BR_QIN, BR_BWR = BR_WC / BR_WT, BR_POWER = BR.m * BR_W / 1000;   // MW
export const etaBrayton = rp => 1 - 1 / rp ** ((k - 1) / k);

// ---------- 7.4 the ideal Rankine cycle: steam at 3 MPa, 350 °C into the turbine, condenser at 10 kPa ----------
const C10 = SATP[10], B30 = SATP[3000], T3S = SUP['3000,350'];
export const RK = { PH: 3000, PL: 10, T3: 350, m: 15, run: 12 };            // kPa, °C, kg/s
export const RK_H1 = C10.hf, RK_S1 = C10.sf, RK_T1 = C10.T;
export const RK_WP = C10.vf * (RK.PH - RK.PL), RK_H2 = RK_H1 + RK_WP;
export const RK_H3 = T3S.h, RK_S3 = T3S.s;
export const RK_X4 = (RK_S3 - C10.sf) / C10.sfg, RK_H4 = C10.hf + RK_X4 * C10.hfg;
export const RK_QIN = RK_H3 - RK_H2, RK_WT = RK_H3 - RK_H4, RK_W = RK_WT - RK_WP, RK_QOUT = RK_H4 - RK_H1, RK_ETA = RK_W / RK_QIN;
export const RK_POWER = RK.m * RK_W / 1000;                                // MW
export const RK_TB = B30.T;                                                // boiling at 3 MPa, °C
// the superheating at 3 MPa on T–s: [T °C, s] (IAPWS-95)
export const RK_SUPER = [[233.85, 6.1856], [260, 6.3459], [290, 6.4959], [320, 6.6266], [350, 6.7449]];
export const RK_SB = [B30.sf, B30.sg];
export const rkU = c => frac(c / RK.run);

// ---------- 7.5 the ideal vapor-compression refrigerator: R-134a between 0.14 and 0.8 MPa, 0.05 kg/s ----------
const E = R134A[140], Cd = R134A[800];
export const VC = { PL: 140, PH: 800, m: 0.05, run: 10 };
export const VC_H1 = E.hg, VC_H2 = R134A.comp.h, VC_H3 = Cd.hf, VC_H4 = Cd.hf, VC_T1 = E.T, VC_T2 = R134A.comp.T, VC_T3 = Cd.T;
export const VC_QL = VC.m * (VC_H1 - VC_H4), VC_W = VC.m * (VC_H2 - VC_H1), VC_QH = VC.m * (VC_H2 - VC_H3), VC_COP = VC_QL / VC_W;   // kW
export const VC_X4 = (VC_H4 - E.hf) / (E.hg - E.hf);
