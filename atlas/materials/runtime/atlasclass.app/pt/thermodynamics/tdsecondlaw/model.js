// The second law: heat engines, refrigerators, reversibility and the Carnot limits. Every number the pages quote and
// the figure draws. Pure functions of one clock; each scene loops on its own run.
import { GAS } from '../props.js';
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
let seed = 1201;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };
export const AIR = GAS.air;
export const K0 = 273.15;

// ---------- 5.0 / 5.1 a heat engine: a power plant taking 100 MW from its furnace ----------
export const ENG = { QH: 100, W: 38, run: 8 };                            // MW
export const ENG_QL = ENG.QH - ENG.W, ENG_ETA = ENG.W / ENG.QH;
// energy packets: n per run, each starting at a fraction of the run; a share ENG_ETA of them leave as work
export const ENG_N = 25;
export const engU = c => frac(c / ENG.run);

// ---------- 5.2 a refrigerator and a heat pump ----------
export const FR = { QL: 300, W: 120, run: 8 };                            // W
export const FR_QH = FR.QL + FR.W, COP_R = FR.QL / FR.W, COP_HP = FR_QH / FR.W;

// ---------- 5.3 an irreversible process: a block sliding to a stop on a rough floor ----------
export const SLIDE = { m: 2.0, V: 3.0, run: 10 };                          // kg, m/s
export const SLIDE_KE = SLIDE.m * SLIDE.V ** 2 / 2;                        // J, all of it ends up as internal energy
export const slideU = c => frac(c / SLIDE.run);
// the block decelerates uniformly over the first 60% of the run, then rests; its distance as a fraction of the stop
export const slideX = u => { const t = Math.min(u / 0.6, 1); return 1 - (1 - t) ** 2; };

// ---------- 5.4 a Carnot cycle: 1 kg of air between 600 K and 400 K ----------
export const CAR = { TH: 600, TL: 400, v1: 0.10, v2: 0.20, run: 20 };
const k = AIR.k;
export const CV3 = CAR.v2 * (CAR.TH / CAR.TL) ** (1 / (k - 1)), CV4 = CAR.v1 * (CAR.TH / CAR.TL) ** (1 / (k - 1));
export const Pof = (T, v) => AIR.R * T / v;                                 // kPa with v in m³/kg
export const CSTATE = [[CAR.v1, CAR.TH], [CAR.v2, CAR.TH], [CV3, CAR.TL], [CV4, CAR.TL]].map(([v, T]) => ({ v, T, P: Pof(T, v) }));
export const QH_C = AIR.R * CAR.TH * Math.log(CAR.v2 / CAR.v1), QL_C = AIR.R * CAR.TL * Math.log(CV3 / CV4);   // kJ/kg
export const W_C = QH_C - QL_C, ETA_C = W_C / QH_C, ETA_CARNOT = 1 - CAR.TL / CAR.TH;
// the four legs: isothermal at TH, adiabatic down to TL, isothermal at TL, adiabatic back up
export const LEGS = [
  { name: "expansão isotérmica a T_H, calor fornecido", T: () => CAR.TH, a: CAR.v1, b: CAR.v2, iso: true },
  { name: "expansão adiabática, T_H → T_L", a: CAR.v2, b: CV3, iso: false, Ta: CAR.TH },
  { name: "compressão isotérmica a T_L, calor rejeitado", T: () => CAR.TL, a: CV3, b: CV4, iso: true },
  { name: "compressão adiabática, T_L → T_H", a: CV4, b: CAR.v1, iso: false, Ta: CAR.TL },
];
export const legOf = c => Math.min(Math.floor(frac(c / CAR.run) * 4), 3);
export const legU = c => smooth(0.04, 0.96, frac(c / CAR.run) * 4 - legOf(c));
// the state on leg i, a fraction u along it (v moves geometrically, so the slow ends don't crowd)
export function carAt(i, u) {
  const L = LEGS[i], v = L.a * (L.b / L.a) ** u;
  const T = L.iso ? L.T() : L.Ta * (L.a / v) ** (k - 1);
  return { v, T, P: Pof(T, v) };
}
export const CAR_GAS = makeGas(28);

// ---------- 5.5 the Carnot limits ----------
export const LIM = { TL: 300, lo: 350, hi: 2000, run: 14 };                // K
export const limT = c => sweep(c, LIM.lo, LIM.hi, LIM.run);
export const etaMax = (TH, TL = LIM.TL) => 1 - TL / TH;
export const EX_ENG = { TH: 800, TL: 300 };                                 // K
export const EX_FR = { TL: 4, TH: 22 };                                     // °C: inside the fridge, the kitchen
export const EX_HP = { TH: 21, TL: -5 };                                    // °C: inside the house, outdoors
export const copR = (TL, TH) => 1 / (TH / TL - 1), copHP = (TH, TL) => 1 / (1 - TL / TH);
export const COPR_MAX = copR(EX_FR.TL + K0, EX_FR.TH + K0), COPHP_MAX = copHP(EX_HP.TH + K0, EX_HP.TL + K0);
// a claimed engine: 500 kJ in from 1000 K, 380 kJ of work, rejecting to 300 K: is it possible?
export const CLAIM = { QH: 500, W: 380, TH: 1000, TL: 300 };
export const CLAIM_ETA = CLAIM.W / CLAIM.QH, CLAIM_MAX = 1 - CLAIM.TL / CLAIM.TH;
