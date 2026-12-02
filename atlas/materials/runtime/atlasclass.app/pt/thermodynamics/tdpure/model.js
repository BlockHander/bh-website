// Pure substances: every number the pages quote and the figure draws, from props.js's water and steam data
// (IAPWS-95). Pure functions of one clock; each scene loops on its own run and closes on itself.
import { SAT, CRIT, SATP, SUP, Z400, RU, psat, tsat, vfAt, vgAt } from '../props.js';
export { SAT, CRIT };
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
let seed = 5003;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const makeGas = n => Array.from({ length: n }, () => ({ a: [rand() * 2, rand() * 2, rand() * 2], k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)) }));
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };

// ---------- 2.0 / 2.1 water heated at 1 atm in a piston-cylinder: liquid, boiling, superheated, and back ----------
export const ATM = SATP[101.325];                                     // saturation at 101.325 kPa: 99.97 °C
export const HOT = SUP['101.325,300'];                                // superheated vapor at 1 atm, 300 °C
export const HEAT = { T1: 20, T5: 300, run: 20, a: 0.2, b: 0.72 };    // °C; the run's stages: warming liquid, boiling, superheating
export const heatU = c => sweep(c, 0, 1, HEAT.run);                  // out and back: heating, then cooling
export const heating = c => Math.sin(TAU * c / HEAT.run) > 0;
// the water's state partway: { T °C, v m³/kg, x (quality, null outside the dome), phase }
export function heatState(u) {
  if (u < HEAT.a) { const T = HEAT.T1 + (ATM.T - HEAT.T1) * u / HEAT.a; return { T, v: vfAt(T), x: null, phase: T < ATM.T - 0.05 ? "líquido comprimido" : "líquido saturado" }; }
  if (u < HEAT.b) { const x = (u - HEAT.a) / (HEAT.b - HEAT.a); return { T: ATM.T, v: ATM.vf + x * (ATM.vg - ATM.vf), x, phase: x < 0.005 ? "líquido saturado" : x > 0.995 ? "vapor saturado" : "mistura saturada de líquido e vapor" }; }
  const w = (u - HEAT.b) / (1 - HEAT.b), T = ATM.T + (HEAT.T5 - ATM.T) * w;
  return { T, v: ATM.vg + (HOT.v - ATM.vg) * w, x: null, phase: w < 0.005 ? "vapor saturado" : "vapor superaquecido" };
}
export const V20 = vfAt(HEAT.T1);                                     // 0.001002 m³/kg
export const EXPAND = ATM.vg / ATM.vf;                                // how many times its volume water grows on boiling at 1 atm
export const HFG_ATM = ATM.hfg;                                       // kJ/kg to boil it
export const HF20 = 83.91, WARM = ATM.hf - HF20;                      // h of liquid at 20 °C (≈ h_f there), and the heat to warm it to boiling
export const HEAT_GAS = makeGas(36);

// ---------- 2.2 saturation pressure and temperature: where water boils ----------
export const PSAT = { lo: 60, hi: 240, run: 16 };                     // kPa, the moving dot's sweep
export const psatNow = c => sweep(c, PSAT.lo, PSAT.hi, PSAT.run);
export { psat, tsat };
// three places: Denver (1609 m) and the summit of Everest (8849 m) in the standard atmosphere, and a pressure cooker
// (about 100 kPa gage on top of 1 atm)
export const stdAtm = z => 101.325 * (1 - 2.25577e-5 * z) ** 5.25588;   // kPa at altitude z (m), the standard atmosphere
// T: each pressure's saturation temperature from the full equation of state (the curve between table rows is drawn
// with psat, close but not exact to the hundredth)
export const PLACES = [
  { name: "Topo do Everest", P: stdAtm(8849), T: 70.18 },
  { name: "Denver", P: stdAtm(1609), T: 94.62 },
  { name: "nível do mar", P: 101.325, T: 99.97 },
  { name: "panela de pressão", P: 200, T: 120.21 },
];

// ---------- 2.3 the T-v diagram: three isobars across the dome ----------
// each isobar: liquid up the saturated-liquid line to Tsat, straight across the dome, then superheated. The superheated
// legs are drawn through two table states (sketched between them, not quoted)
export const ISOBARS = [
  { P: 101.325, name: "0.1 MPa", Ts: ATM.T, hot: [[300, HOT.v]] },
  { P: 1000, name: "1 MPa", Ts: 179.88, hot: [[350, 0.28250]] },
  { P: 10000, name: "10 MPa", Ts: 311.00, hot: [[400, SUP['10000,400'].v]] },
];
export const DOME = { run: 18 };
export const domeIsobar = c => Math.min(Math.floor(frac(c / DOME.run) * 3), 2);
export const domeU = c => smooth(0.06, 0.94, frac(c / DOME.run) * 3 - domeIsobar(c));
// a point along isobar i: a fraction u of the way from 20 °C liquid to its hot end, in three equal stretches
export function isobarAt(i, u) {
  const b = ISOBARS[i], [Th, vh] = b.hot[0];
  if (u < 1 / 3) { const T = 20 + (b.Ts - 20) * u * 3; return [vfAt(T), T]; }
  if (u < 2 / 3) { const w = u * 3 - 1, lv = Math.log10(vfAt(b.Ts)) + w * (Math.log10(vgAt(b.Ts)) - Math.log10(vfAt(b.Ts))); return [10 ** lv, b.Ts]; }
  const w = u * 3 - 2; return [10 ** (Math.log10(vgAt(b.Ts)) + w * (Math.log10(vh) - Math.log10(vgAt(b.Ts)))), b.Ts + (Th - b.Ts) * w];
}

// ---------- 2.4 quality: a rigid tank of saturated water at 200 kPa ----------
export const Q2 = SATP[200];
export const QUAL = { lo: 0.1, hi: 0.9, run: 14, m: 2.00, x: 0.60 };   // the worked example: 2.00 kg at x = 0.60
export const qualX = c => sweep(c, QUAL.lo, QUAL.hi, QUAL.run);
export const mix = (x, f, fg) => f + x * fg;
export const EX_v = mix(QUAL.x, Q2.vf, Q2.vg - Q2.vf), EX_V = QUAL.m * EX_v;
export const EX_u = mix(QUAL.x, Q2.uf, Q2.ug - Q2.uf), EX_h = mix(QUAL.x, Q2.hf, Q2.hfg);
// the other way: a 0.500 m³ tank holding 1.50 kg at 200 kPa: v tells the quality
export const INV = { V: 0.500, m: 1.50 };
export const INV_v = INV.V / INV.m, INV_x = (INV_v - Q2.vf) / (Q2.vg - Q2.vf);
export const QUAL_GAS = makeGas(40);

// ---------- 2.5 the ideal gas: Pv = RT, and how far steam strays from it ----------
export const M_WATER = 18.015, R_WATER = RU / M_WATER;               // kJ/(kg·K)
export { Z400 };
export const ZEX = { P: 10000, T: 400 };                              // kPa, °C
export const ZEX_TABLE = SUP['10000,400'].v, ZEX_IDEAL = R_WATER * (ZEX.T + 273.15) / ZEX.P;
export const ZEX_ERR = (ZEX_IDEAL - ZEX_TABLE) / ZEX_TABLE, ZEX_Z = ZEX.P * ZEX_TABLE / (R_WATER * (ZEX.T + 273.15));
export const ZRUN = { run: 14, lo: 0.1, hi: 28 };                     // MPa
export const zP = c => sweep(c, ZRUN.lo, ZRUN.hi, ZRUN.run);
// Z between the table points (linear in P; the points are what the pages quote)
export const zAt = P => { let i = 0; while (i < Z400.length - 2 && Z400[i + 1][0] < P) i++; const [a, b] = [Z400[i], Z400[i + 1]]; return a[1] + (b[1] - a[1]) * (P - a[0]) / (b[0] - a[0]); };
// air in a car tire: 300 kPa absolute, 25 °C, 0.025 m³: the mass, from Pv = RT
export const TIRE = { P: 300, T: 25, V: 0.025, R: 0.2870 };
export const TIRE_M = TIRE.P * TIRE.V / (TIRE.R * (TIRE.T + 273.15));
export { CRIT as CRITICAL };
