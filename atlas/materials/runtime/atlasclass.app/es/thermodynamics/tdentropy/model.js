// Entropy: the Clausius inequality, entropy change and generation, T–s diagrams, ideal gases and liquids, isentropic
// processes and isentropic efficiency. Every number the pages quote and the figure draws. Pure functions of one clock;
// each scene loops on its own run.
import { GAS, SATP } from '../props.js';
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
let seed = 1601;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };
export const AIR = GAS.air;
export const K0 = 273.15;

// ---------- 6.0 / 6.2 heat through a wall: 1000 kJ from a block at 800 K to one at 300 K ----------
export const XFER = { Q: 1000, TH: 800, TL: 300, run: 10 };               // kJ, K
export const DS_H = -XFER.Q / XFER.TH, DS_L = XFER.Q / XFER.TL, S_GEN = DS_H + DS_L;   // kJ/K
export const xferF = c => smooth(0.08, 0.78, frac(c / XFER.run));          // the fraction of Q passed so far

// ---------- 6.1 boiling 1 kg of water at 1 atm: heat in at one temperature ----------
export const B1 = SATP[101.325];
export const BOIL = { m: 1, run: 12 };
export const BOIL_TK = B1.T + K0;                                          // 373.12 K
export const BOIL_DS = B1.hfg / BOIL_TK;                                   // kJ/(kg·K), = sfg
export const boilX = c => smooth(0.1, 0.82, frac(c / BOIL.run));           // quality

// ---------- 6.3 the Carnot cycle of chapter 5 on a T–s diagram (air, 600 K and 400 K, v doubled) ----------
export const CT = { TH: 600, TL: 400, run: 16 };
export const CT_DS = AIR.R * Math.log(2);                                  // kJ/(kg·K) on each isotherm
export const CT_QH = CT.TH * CT_DS, CT_QL = CT.TL * CT_DS, CT_W = CT_QH - CT_QL, CT_ETA = CT_W / CT_QH;
// the four corners, s measured from state 1, and the state a fraction u around the cycle
export const CT_PTS = [[0, CT.TH], [CT_DS, CT.TH], [CT_DS, CT.TL], [0, CT.TL]];
export const ctLeg = c => Math.min(Math.floor(frac(c / CT.run) * 4), 3);
export const ctAt = c => { const i = ctLeg(c), u = smooth(0.05, 0.95, frac(c / CT.run) * 4 - i), a = CT_PTS[i], b = CT_PTS[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };

// ---------- 6.4 entropy change of an ideal gas and of a liquid ----------
// air from 300 K, 100 kPa to 500 K, 300 kPa (constant specific heats); s measured from state 1
export const GS = { T1: 300, P1: 100, T2: 500, P2: 300, run: 14 };
export const sAir = (T, P) => AIR.cp * Math.log(T / GS.T1) - AIR.R * Math.log(P / GS.P1);
export const GS_DS = sAir(GS.T2, GS.P2);
export const GS_A = sAir(GS.T2, GS.P1);                                    // after heating at 100 kPa
// two legs: heat at constant P to T2, then compress at constant T to P2
export function gsAt(c) {
  const u = frac(c / GS.run);
  if (u < 0.45) { const T = GS.T1 + (GS.T2 - GS.T1) * smooth(0.05, 0.45, u); return { T, P: GS.P1, s: sAir(T, GS.P1) }; }
  const P = GS.P1 * (GS.P2 / GS.P1) ** smooth(0.5, 0.9, u); return { T: GS.T2, P, s: sAir(GS.T2, P) };
}
// liquid water warmed from 20 °C to 80 °C, c = 4.18 kJ/(kg·K)
export const LIQ = { c: 4.18, T1: 20, T2: 80 };
export const LIQ_DS = LIQ.c * Math.log((LIQ.T2 + K0) / (LIQ.T1 + K0));

// ---------- 6.5 isentropic compression: air 100 kPa, 300 K to 800 kPa ----------
export const IS = { T1: 300, P1: 100, P2: 800, run: 12 };
export const isT = P => IS.T1 * (P / IS.P1) ** ((AIR.k - 1) / AIR.k);
export const IS_T2 = isT(IS.P2);                                           // 543.4 K
export const IS_W = AIR.cp * (IS_T2 - IS.T1);                              // kJ/kg, a steady-flow compressor
export const isP = c => IS.P1 * (IS.P2 / IS.P1) ** ((1 - Math.cos(TAU * c / IS.run)) / 2);   // kPa: in and back out, geometrically
export const isV = P => AIR.R * isT(P) / P;                                // m³/kg
export const IS_GAS = makeGas(26);

// ---------- 6.6 isentropic efficiency of the same compressor, η_C = 0.85 ----------
export const EFF = { eta: 0.85, run: 12 };
export const EFF_WA = IS_W / EFF.eta;                                      // kJ/kg
export const EFF_T2 = IS.T1 + (IS_T2 - IS.T1) / EFF.eta;                   // 586.4 K
export const EFF_S2 = AIR.cp * Math.log(EFF_T2 / IS.T1) - AIR.R * Math.log(IS.P2 / IS.P1);   // kJ/(kg·K), > 0
// the isobars on the T–s board: T at entropy s (from state 1) and pressure P
export const isobarT = (s, P) => IS.T1 * Math.exp((s + AIR.R * Math.log(P / IS.P1)) / AIR.cp);
export const effU = c => frac(c / EFF.run);
