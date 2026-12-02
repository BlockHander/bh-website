// Systems and properties: every number the pages quote and the figure draws. Pure functions of one clock (seconds);
// each scene loops on its own run, and every moving thing's period divides it, so nothing jumps when it wraps.
import { GAS } from '../props.js';
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };   // 0…1…0, period 2

// ---------- a gas: atoms bouncing in a box, in box fractions; whole round trips per run, so a run closes ----------
let seed = 7919;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };

// ---------- 1.0 / 1.1 three kinds of system: a closed cylinder heated, a nozzle (open), a sealed flask (isolated) ----------
export const SYS = { run: 12, VA: 1.0, VB: 1.6 };                      // the cylinder's gas volume swings A ↔ B (L, as drawn)
export const sysV = c => sweep(c, SYS.VA, SYS.VB, SYS.run);
export const sysRate = c => Math.sin(TAU * c / SYS.run);              // + heating and expanding, − cooling and contracting
export const SYS_GAS = makeGas(26), FLASK_GAS = makeGas(18);
export const sysLaps = c => c / SYS.run * 2;
export const FLOW = { run: 12, n: 30 };                               // beads through the nozzle: two laps per run

// ---------- 1.2 properties: 1.000 m³ of air at 100 kPa and 300 K, split in two ----------
export const AIR = GAS.air;
export const BLK = { P: 100, T: 300, V: 1.000, run: 12 };              // kPa, K, m³
export const BLK_M = BLK.P * BLK.V / (AIR.R * BLK.T);                 // kg: m = PV/(RT)
export const BLK_RHO = BLK_M / BLK.V, BLK_v = BLK.V / BLK_M;          // kg/m³, m³/kg
export const BLK_E = BLK_M * AIR.cv * BLK.T;                          // kJ, internal energy above 0 K (ideal gas, constant cv)
// the partition drops in, the halves part, then they close again and it lifts: 0 whole … 1 split
export const blkSplit = c => { const u = frac(c / BLK.run); return smooth(0.12, 0.3, u) * (1 - smooth(0.78, 0.94, u)); };
export const blkGap = c => { const u = frac(c / BLK.run); return smooth(0.3, 0.45, u) * (1 - smooth(0.66, 0.78, u)); };
export const BLK_GAS = makeGas(40);

// ---------- 1.3 pressure: a tank on a mercury manometer, the tank's pressure swinging ----------
export const RHO_HG = 13600, G = 9.81, PATM = 101.3;                  // kg/m³, m/s², kPa
export const MANO = { lo: 120, hi: 160, run: 12, h: 0.30 };           // kPa absolute; h: the worked example's column, m
export const manoP = c => sweep(c, MANO.lo, MANO.hi, MANO.run);       // kPa absolute
export const manoH = P => (P - PATM) * 1000 / (RHO_HG * G);           // m of mercury
export const EX_GAUGE = RHO_HG * G * MANO.h / 1000, EX_ABS = PATM + EX_GAUGE;   // kPa
// a vacuum gauge: a condenser at 10 kPa absolute
export const VAC = { abs: 10 };

// ---------- 1.4 temperature: one reading on four scales ----------
export const K0 = 273.15;
export const toK = C => C + K0, toF = C => 1.8 * C + 32, toR = C => 1.8 * (C + K0);
export const SCALE = { lo: -10, hi: 110, run: 16, ex: 25 };            // °C
export const scaleC = c => sweep(c, SCALE.lo, SCALE.hi, SCALE.run);
// zeroth law: blocks A and B each in equilibrium with thermometer C read the same, so A and B are in equilibrium
export const ZERO = { TA: 60, TB: 60 };

// ---------- 1.5 processes and cycles on a P-v diagram (air, kPa and m³/kg) ----------
// a cycle of four quasi-equilibrium processes: 1→2 compressed along PV^1.4 = C, 2→3 heated at constant v,
// 3→4 expanded along PV^1.4 = C, 4→1 cooled at constant v (the shape of a gasoline engine's ideal cycle)
export const CYC = { v1: 0.80, v2: 0.20, P1: 100, P3: 1400, n: 1.4, run: 16 };
export const P2 = CYC.P1 * (CYC.v1 / CYC.v2) ** CYC.n, P4 = CYC.P3 * (CYC.v2 / CYC.v1) ** CYC.n;
export const LEGS = [
  { from: 1, to: 2, name: "compresión", v: u => CYC.v1 + (CYC.v2 - CYC.v1) * u, P: v => CYC.P1 * (CYC.v1 / v) ** CYC.n },
  { from: 2, to: 3, name: "calentamiento a volumen constante", v: () => CYC.v2, P: (v, u) => P2 + (CYC.P3 - P2) * u },
  { from: 3, to: 4, name: "expansión", v: u => CYC.v2 + (CYC.v1 - CYC.v2) * u, P: v => CYC.P3 * (CYC.v2 / v) ** CYC.n },
  { from: 4, to: 1, name: "enfriamiento a volumen constante", v: () => CYC.v1, P: (v, u) => P4 + (CYC.P1 - P4) * u },
];
export const cycLeg = c => Math.min(Math.floor(frac(c / CYC.run) * 4), 3);
export const cycU = c => smooth(0.05, 0.95, frac(c / CYC.run) * 4 - cycLeg(c));
export const cycAt = c => { const L = LEGS[cycLeg(c)], u = cycU(c), v = L.v(u); return [v, L.P(v, u)]; };
// the temperature at a state, from Pv = RT
export const Tof = (P, v) => P * v / AIR.R;
