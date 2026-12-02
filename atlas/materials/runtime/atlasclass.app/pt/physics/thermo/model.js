// Thermodynamics model: every number the pages quote and the figure draws. Pure functions of one clock (seconds);
// each scene loops on its own run, and every moving thing's period divides it, so nothing jumps when it wraps.
// Constants are the AP Physics 2 table's; gases are monatomic (the exam's convention). Temperatures in kelvin are
// T(°C) + 273.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const tri = x => { const u = ((x % 2) + 2) % 2; return u < 1 ? u : 2 - u; };   // 0…1…0, period 2

// ---------- constants (the AP Physics 2 table) ----------
export const KB = 1.38e-23, R = 8.31, NA = 6.02e23, AMU = 1.66e-27;
export const K0 = 273;                                    // 0 °C in kelvin
export const M_AR = 40 * AMU, M_HE = 4 * AMU;             // argon and helium atoms, kg
export const kAvg = T => 1.5 * KB * T;                     // J
export const vrms = (T, m = M_AR) => Math.sqrt(3 * KB * T / m);

// ---------- the atoms of a gas: each bounces between the walls of its box, in box fractions [0, 1] ----------
// An atom's start a and its whole round trips per run k (integers, so a run closes on itself), in each direction.
let seed = 4099;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export function makeGas(n) {
  return Array.from({ length: n }, () => ({
    a: [rand() * 2, rand() * 2, rand() * 2],
    k: [0, 1, 2].map(() => (1 + Math.floor(rand() * 3)) * (rand() < 0.5 ? -1 : 1)),
  }));
}
// where atom g is after `laps` runs (box fractions)
export const gasAt = (g, laps, out = [0, 0, 0]) => { for (let d = 0; d < 3; d++) out[d] = tri(g.a[d] + 2 * g.k[d] * laps); return out; };
// runs since atom g last struck the wall x = 1, and which way it is going along axis d (±1)
export const sinceHit = (g, laps) => { const p = g.a[0] + 2 * g.k[0] * laps; return (((Math.sign(g.k[0]) * (p - 1)) % 2) + 2) % 2 / (2 * Math.abs(g.k[0])); };
export const going = (g, laps, d = 0) => { const p = ((g.a[d] + 2 * g.k[d] * laps) % 2 + 2) % 2; return Math.sign(g.k[d]) * (p < 1 ? 1 : -1); };
// laps(c) for a gas whose temperature changes: its atoms' speed goes as √T, and one run is still one whole lap
export function lapper(T, run, n = 600) {
  const cum = [0];
  for (let i = 1; i <= n; i++) cum.push(cum[i - 1] + Math.sqrt(T((i - 0.5) * run / n)));
  return c => { const r = c / run, w = Math.floor(r), x = (r - w) * n, i = Math.min(Math.floor(x), n - 1); return w + (cum[i] + (cum[i + 1] - cum[i]) * (x - i)) / cum[n]; };
}

// ---------- 9.1 pressure: argon at 300 K, bouncing in a box; one atom traced ----------
export const KIN = { T: 300, run: 12, n: 36 };
export const KIN_GAS = makeGas(KIN.n);
KIN_GAS[0].k = [3, 1, -1];                               // the traced atom: straight-ish across, so its hits are easy to follow
export const kinLaps = c => c / KIN.run;
export const V_KIN = vrms(KIN.T);                          // 432 m/s
export const DP_KIN = 2 * M_AR * V_KIN;                    // momentum given to the wall by one head-on bounce
export const KIN_HITS = Math.abs(KIN_GAS[0].k[0]);         // the traced atom's hits on the right wall per run

// ---------- 9.1 temperature: the Maxwell–Boltzmann distribution of argon's speeds ----------
export const MB = { T1: 300, lo: 300, hi: 900, run: 12, vmax: 1500 };
export const mbT = c => sweep(c, MB.lo, MB.hi, MB.run);
// the fraction of atoms per m/s near speed v (drawn, not quoted: the CED asks only how its shape changes)
export const mb = (v, T, m = M_AR) => { const a = m / (2 * KB * T); return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v); };
export const vPeak = (T, m = M_AR) => Math.sqrt(2 * KB * T / m);
export const RMS_HE = vrms(MB.T1, M_HE) / vrms(MB.T1);     // helium against argon at one temperature: √10

// ---------- 9.2 the ideal gas law: a rigid 10.0 L box, warmed from 0 °C to 100 °C ----------
export const LAW = { V: 10.0, n: 0.400, n2: 0.200, lo: 0, hi: 100, run: 12 };   // L, mol, °C
export const lawP = (Tc, n = LAW.n) => n * R * (Tc + K0) / (LAW.V / 1000);          // Pa
export const lawT = c => sweep(c, LAW.lo, LAW.hi, LAW.run);                          // °C
export const lawLaps = lapper(c => lawT(c) + K0, LAW.run);
export const LAW_GAS = makeGas(30);
export const LAW_N = LAW.n * NA;                                                     // atoms
export const LAW_DATA = [0, 25, 50, 75, 100];                                        // °C, the measured points

// ---------- 9.3 two identical metal blocks touching, toward one temperature ----------
export const EQ = { TA: 80, TB: 20, tau: 2.0, run: 14, t0: 1.2 };                    // °C, s
export const T_EQ = (EQ.TA + EQ.TB) / 2;                                             // same mass, same metal
const relax = c => { const t = frac(c / EQ.run) * EQ.run - EQ.t0; return t < 0 ? 1 : Math.exp(-t / EQ.tau); };
export const eqTime = c => Math.max(frac(c / EQ.run) * EQ.run - EQ.t0, 0);
export const tA = c => T_EQ + (EQ.TA - T_EQ) * relax(c);
export const tB = c => T_EQ - (T_EQ - EQ.TB) * relax(c);

// ---------- 9.4 the first law: 0.400 mol in a cylinder under a weighted piston (constant pressure) ----------
export const PIST = { P: 1.00e5, VA: 10.0, VB: 15.0, n: 0.400, run: 12 };           // Pa, L, mol
export const pistV = c => sweep(c, PIST.VA, PIST.VB, PIST.run);                      // L
export const pistT = c => PIST.P * pistV(c) / 1000 / (PIST.n * R);                   // K
export const pistLaps = lapper(pistT, PIST.run);
export const PIST_GAS = makeGas(34);
export const T_A = pistT(0), T_B = PIST.P * PIST.VB / 1000 / (PIST.n * R);
// from state A to volume V (L): work done ON the gas, its change in internal energy, the heat into it (J)
export const pistW = V => -PIST.P * (V - PIST.VA) / 1000;
export const pistDU = V => 1.5 * PIST.P * (V - PIST.VA) / 1000;                       // ΔU = (3/2)nRΔT = (3/2)PΔV
export const pistQ = V => pistDU(V) - pistW(V);
export const W_AB = pistW(PIST.VB), DU_AB = pistDU(PIST.VB), Q_AB = pistQ(PIST.VB);   // −500, 750, 1250
export const U_A = 1.5 * PIST.n * R * T_A;

// ---------- 9.4 four processes from one state A, on a PV diagram ----------
export const PV = { PA: 200, VA: 10, VB: 20, run: 16 };                              // kPa, L; four stages of a quarter-run
const G = 5 / 3;                                                                      // monatomic: PV^(5/3) constant on an adiabat
export const PROC = [
  { key: 'isobaric', name: 'isobaric', P: V => PV.PA, V0: PV.VA, V1: PV.VB },
  { key: 'isothermal', name: 'isothermal', P: V => PV.PA * PV.VA / V, V0: PV.VA, V1: PV.VB },
  { key: 'adiabatic', name: 'adiabatic', P: V => PV.PA * (PV.VA / V) ** G, V0: PV.VA, V1: PV.VB },
  { key: 'isochoric', name: "isovolumétrico", P: null, V0: PV.VA, V1: PV.VA, P1: PV.PA / 2 },
];
// each process's end state, the work done ON the gas, ΔU and Q (J; kPa·L = J). Work on the isotherm is the area
// under P = PAVA/V, summed in thin strips (the page quotes only its sign and size against the others)
const area = (P, a, b, n = 4000) => { let s = 0; for (let i = 0; i < n; i++) s += P(a + (b - a) * (i + 0.5) / n) * (b - a) / n; return s; };
for (const p of PROC) {
  p.P1 ??= p.P(p.V1);
  p.W = p.P ? -area(p.P, p.V0, p.V1) : 0;
  p.dU = 1.5 * (p.P1 * p.V1 - PV.PA * PV.VA);                                         // U = (3/2)PV
  p.Q = Math.abs(p.dU - p.W) < 0.01 ? 0 : p.dU - p.W;                                 // the adiabat's strips leave a few µJ
}
export const pvStage = c => Math.min(Math.floor(frac(c / PV.run) * 4), 3);
// progress along the current path: out from A, a pause, then back along the same path to A, so the next one starts
// where this one did (run backward, each process is the reverse process: the same path, the opposite signs)
export const pvU = c => { const w = frac(c / PV.run) * 4 - pvStage(c); return smooth(0.08, 0.6, w) - smooth(0.78, 0.98, w); };
// the state partway along process p
// the work done on the gas so far, a fraction u of the way along process p
export const pvWork = (p, u) => p.P ? -area(p.P, p.V0, p.V0 + (p.V1 - p.V0) * u, 200) : 0;
export const pvAt = (p, u) => p.P ? [p.V0 + (p.V1 - p.V0) * u, p.P(p.V0 + (p.V1 - p.V0) * u)] : [p.V0, PV.PA + (p.P1 - PV.PA) * u];

// ---------- 9.5 specific heat: equal heat into 0.500 kg of water and of aluminum ----------
export const C_SP = { water: 4180, aluminum: 900, iron: 450, copper: 385 };         // J/(kg·K)
export const HEAT = { m: 0.500, Q: 2.00e4, run: 12 };                                 // kg, J
export const heatQ = c => sweep(c, 0, HEAT.Q, HEAT.run);
export const heatDT = (Q, k) => Q / (HEAT.m * C_SP[k]);
// conduction through a copper rod between 100 °C and 20 °C
export const K_TH = { copper: 400, aluminum: 240, glass: 0.80, wood: 0.12 };          // W/(m·K)
export const ROD = { k: K_TH.copper, A: 1.0e-4, L: 0.50, TH: 100, TC: 20, run: 12, n: 12 };
export const ROD_RATE = ROD.k * ROD.A * (ROD.TH - ROD.TC) / ROD.L;                    // 6.4 W
export const ROD_GLASS = K_TH.glass * ROD.A * (ROD.TH - ROD.TC) / ROD.L;
export const rodU = (c, i) => frac(c / ROD.run * 2 + i / ROD.n);                      // packet i's place along the rod

// ---------- 9.6 entropy: a gas let into the empty half of its box ----------
export const ENT = { n: 40, run: 15, lift: [1.2, 2.2], spread: [2.0, 6.5], fade: 0.06 };
export const ENT_GAS = makeGas(ENT.n);
export const entLaps = c => c / ENT.run * 2;                                           // two laps per run
export const entSpread = c => smooth(ENT.spread[0], ENT.spread[1], frac(c / ENT.run) * ENT.run);
// the partition lifts early in the run, and drops back as the gas fades out at its end (to start again)
export const entLift = c => { const t = frac(c / ENT.run) * ENT.run; return smooth(ENT.lift[0], ENT.lift[1], t) * (1 - smooth(ENT.run * (1 - ENT.fade), ENT.run, t)); };
// atom g's x across the whole box: confined to the left half, then spread over all of it
export const entX = (g, c) => { const s = entSpread(c), p = gasAt(g, entLaps(c), [0, 0, 0]); return (1 - s) * 0.5 * p[0] + s * tri(g.a[0] * 1.7 + 2 * g.k[0] * entLaps(c) + 0.3); };
export const entLeft = c => ENT_GAS.filter(g => entX(g, c) < 0.5).length;
export const ALL_LEFT = 0.5 ** ENT.n;                                                   // the chance all 40 are found in the left half
