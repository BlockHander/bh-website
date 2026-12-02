// Energy and the first law (closed systems): every number the pages quote and the figure draws. Air is an ideal gas
// with the constant specific heats of props.js (300 K). Sign convention: Q is heat INTO the system, W is work done BY
// it (the engineering convention), so Q − W = ΔE. Pure functions of one clock; each scene loops on its own run.
import { GAS } from '../props.js';
export { GAS };
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
let seed = 2711;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };
export const AIR = GAS.air;

// ---------- 3.0 / 3.4 0.500 kg of air heated at constant pressure, 300 K → 500 K ----------
export const PIST = { m: 0.500, P: 200, T1: 300, T2: 500, run: 14 };   // kg, kPa, K
export const pistT = c => sweep(c, PIST.T1, PIST.T2, PIST.run);
export const heating = c => Math.sin(TAU * c / PIST.run) > 0;
export const pistV = T => PIST.m * AIR.R * T / PIST.P;                  // m³
export const V1 = pistV(PIST.T1), V2 = pistV(PIST.T2);
// from state 1 to temperature T: work done by the air, its change in internal energy, the heat in (kJ)
export const pistW = T => PIST.P * (pistV(T) - V1);
export const pistDU = T => PIST.m * AIR.cv * (T - PIST.T1);
export const pistQ = T => pistDU(T) + pistW(T);
export const W12 = pistW(PIST.T2), DU12 = pistDU(PIST.T2), Q12 = pistQ(PIST.T2);   // 28.7, 71.8, 100.5
export const Q12_CP = PIST.m * AIR.cp * (PIST.T2 - PIST.T1);            // the same Q, as m cp ΔT
export const PIST_GAS = makeGas(32);
export const lapsAt = (Tfn, run, n = 600) => {     // laps(c) for a gas whose speed goes as √T: one run is still one whole lap
  const cum = [0];
  for (let i = 1; i <= n; i++) cum.push(cum[i - 1] + Math.sqrt(Tfn((i - 0.5) * run / n)));
  return c => { const r = c / run, w = Math.floor(r), x = (r - w) * n, i = Math.min(Math.floor(x), n - 1); return w + (cum[i] + (cum[i + 1] - cum[i]) * (x - i)) / cum[n]; };
};
export const pistLaps = lapsAt(pistT, PIST.run);

// ---------- 3.1 forms of energy: 1 kg of water moving, raised, warmed ----------
export const G = 9.81, C_WATER = 4.18;                                   // m/s², kJ/(kg·K)
export const FORM = { m: 1.0, V: 100, z: 100, dT: 10, run: 12 };         // kg, m/s, m, K
export const KE = FORM.m * FORM.V ** 2 / 2 / 1000, PE = FORM.m * G * FORM.z / 1000, DU_W = FORM.m * C_WATER * FORM.dT;   // kJ
export const KE_dT = KE / (FORM.m * C_WATER);                            // the warming the same energy would give, K
export const formU = c => frac(c / FORM.run);

// ---------- 3.2 heat and work as boundary crossings: a tank with a heater and a paddle wheel ----------
export const TANK = { heater: 1.2, paddle: 0.050, t: 10, Qout: 150, run: 12 };   // kW, kW, min, kJ
export const W_ELEC = TANK.heater * TANK.t * 60, W_SHAFT = TANK.paddle * TANK.t * 60;   // kJ
export const DU_TANK = W_ELEC + W_SHAFT - TANK.Qout;
export const TANK_GAS = makeGas(30);
export const tankSpin = c => TAU * 3 * c / TANK.run;                     // the paddle's angle: three turns a run

// ---------- 3.3 boundary work: three paths from 400 kPa, 0.10 m³ to 0.30 m³ ----------
export const BW = { P1: 400, V1: 0.10, V2: 0.30, run: 18 };
export const POLY = [0, 1, 1.3].map(n => {
  const P = V => BW.P1 * (BW.V1 / V) ** n, P2 = P(BW.V2);
  const W = n === 1 ? BW.P1 * BW.V1 * Math.log(BW.V2 / BW.V1) : (P2 * BW.V2 - BW.P1 * BW.V1) / (1 - n);
  return { n, P, P2, W, name: n === 0 ? "presión constante (n = 0)" : n === 1 ? "gas ideal isotérmico (n = 1)" : `politrópico, n = ${n}` };
});
export const bwStage = c => Math.min(Math.floor(frac(c / BW.run) * 3), 2);
export const bwU = c => { const w = frac(c / BW.run) * 3 - bwStage(c); return smooth(0.08, 0.62, w) * (1 - smooth(0.82, 0.98, w)); };
// the work done so far a fraction u of the way along path p, summed in thin strips under P(V)
export const bwWork = (p, u, n = 400) => { const b = BW.V1 + (BW.V2 - BW.V1) * u; let s = 0; for (let i = 0; i < n; i++) s += p.P(BW.V1 + (b - BW.V1) * (i + 0.5) / n) * (b - BW.V1) / n; return s; };

// ---------- 3.5 specific heats: the same 0.500 kg of air warmed 300 K → 500 K at constant volume and at constant pressure ----------
export const QV = PIST.m * AIR.cv * (PIST.T2 - PIST.T1), QP = PIST.m * AIR.cp * (PIST.T2 - PIST.T1);   // 71.8, 100.5 kJ
export const CV_GAS = makeGas(26), CP_GAS = makeGas(26);
// helium against air: monatomic, so cp/cv = 5/3
export const HE = GAS.helium;
