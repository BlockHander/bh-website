// Thermodynamics and electrochemistry model: every number the pages quote and the figure draws. Pure functions;
// each scene of the figure reads one clock (seconds) through the helpers below. Data are standard values at 298 K.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// 0 → 1 once every p seconds, then again (a loop that restarts)
export const saw = (c, p) => (((c % p) + p) % p) / p;

export const R = 8.314, F = 96485, T0 = 298;          // J/(mol·K), C/mol e⁻, K
export const RT = R * T0;                              // J/mol at 298 K

// ---------- 9.1 microstates: N gas particles let into twice the volume ----------
export const NGAS = 20;
export const WAYS = 2 ** NGAS;                         // the full box has 2^N times as many arrangements
export const ALL_LEFT = 1 / WAYS;                      // chance that all N are found in the left half again

// ---------- 9.2 the absolute entropy of water, 0 to 600 K (ice drawn with S ∝ T: schematic below 273 K) ----------
export const WATER = { tm: 273.15, tb: 373.15, Hfus: 6010, Hvap: 40700, Cl: 75.3, Cg: 33.6, Sice: 41.3, Tmax: 600, run: 16 };
export const dSfus = WATER.Hfus / WATER.tm;            // 22.0 J/(mol·K)
export const dSvap = WATER.Hvap / WATER.tb;            // 109.1 J/(mol·K)
export const Sliq0 = WATER.Sice + dSfus;               // liquid at 273 K
export const Sliq1 = Sliq0 + WATER.Cl * Math.log(WATER.tb / WATER.tm);   // liquid at 373 K
export const Sgas0 = Sliq1 + dSvap;                    // vapour at 373 K
export function Sw(T) {
  const W = WATER;
  if (T <= W.tm) return W.Sice * T / W.tm;
  if (T <= W.tb) return Sliq0 + W.Cl * Math.log(T / W.tm);
  return Sgas0 + W.Cg * Math.log(T / W.tb);
}
export const phase = T => T < WATER.tm ? 'ice' : T < WATER.tb ? 'liquid' : 'vapour';
export const absT = c => sweep(c, 5, WATER.Tmax - 20, WATER.run);
// the worked ΔS°: N₂(g) + 3H₂(g) → 2NH₃(g)
export const S0 = { N2: 191.6, H2: 130.7, NH3: 192.5 };
export const SR = S0.N2 + 3 * S0.H2, SP = 2 * S0.NH3, DS_NH3 = SP - SR;   // 583.7, 385.0, −198.7 J/K

// ---------- 9.3 ΔG° = ΔH° − TΔS°: CaCO₃(s) → CaO(s) + CO₂(g) ----------
export const CACO3 = { Hf: { CaCO3: -1206.9, CaO: -635.1, CO2: -393.5 }, S: { CaCO3: 92.9, CaO: 39.8, CO2: 213.7 }, Tmax: 2000, run: 14 };
export const DH = CACO3.Hf.CaO + CACO3.Hf.CO2 - CACO3.Hf.CaCO3;          // +178.3 kJ
export const DS = CACO3.S.CaO + CACO3.S.CO2 - CACO3.S.CaCO3;             // +160.6 J/K
export const TX = DH * 1000 / DS;                                        // 1110 K, where ΔG° = 0
export const dG = T => DH - T * DS / 1000;                               // kJ
export const gibbsT = c => sweep(c, 0, CACO3.Tmax, CACO3.run);
// the other three sign cases, drawn faint: [ΔH kJ, ΔS J/K]
export const CASES = { favored: [-100, 60], never: [100, -60], low: [-150, -120] };

// ---------- 9.4 thermodynamic and kinetic control: two paths, one ΔG° ----------
export const KIN = { dG: -1, EaHi: 3.0, EaLo: 1.0, run: 6 };
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
// a reaction-energy profile (schematic units) on 0 ≤ x ≤ 1: reactant well near 0.15, product well near 0.85
export const prof = (x, Ea, g = KIN.dG) => g * smooth(0.35, 0.65, x) + (Ea - g / 2) * bump(x, 0.5, 0.11)
  + 2.2 * (Math.max(0, 0.14 - x) / 0.14) ** 2 + 2.2 * (Math.max(0, x - 0.86) / 0.14) ** 2;
export const rockX = c => 0.16 + 0.085 * Math.sin(TAU * c / 1.3) + 0.02 * Math.sin(TAU * c / 0.37);   // trapped, rocking
export const crossU = c => saw(c, KIN.run);                              // the catalysed path: over, again and again
export const crossX = c => 0.1 + 0.8 * smooth(0, 1, crossU(c));
export const DIAMOND = { dG: -2.9 };                                     // C(diamond) → C(graphite), kJ/mol

// ---------- 9.5 ΔG° = −RT ln K: A ⇌ B ----------
export const EQ = { lo: -9, hi: 9, run: 16 };
export const eqG = c => sweep(c + EQ.run / 4, EQ.lo, EQ.hi, EQ.run);     // ΔG° in kJ/mol, swept
export const Kof = g => Math.exp(-g * 1000 / RT);
export const xiEq = g => { const K = Kof(g); return K / (1 + K); };       // the fraction of B at equilibrium
export const Gmix = (xi, g) => xi * g + RT / 1000 * (xi * Math.log(xi) + (1 - xi) * Math.log(1 - xi));   // kJ
export const N2O4 = { dG: 2 * 51.3 - 97.9 };                             // N₂O₄ ⇌ 2NO₂, +4.7 kJ
export const K_N2O4 = Kof(N2O4.dG);                                      // 0.150

// ---------- 9.6 the free energy of dissolution: NaCl(s) → Na⁺(aq) + Cl⁻(aq) ----------
export const NACL = { dH: 3.9, dS: 43.4, run: 9 };
export const NACL_TDS = T0 * NACL.dS / 1000;                             // 12.9 kJ
export const NACL_DG = NACL.dH - NACL_TDS;                               // −9.0 kJ

// ---------- 9.7 coupled reactions: Cu₂S → 2Cu + S, then S + O₂ → SO₂ ----------
export const COUPLE = { up: 86.2, down: -300.1, run: 8 };
export const COUPLE_NET = COUPLE.up + COUPLE.down;                       // −213.9 kJ
export const ATP = { glu: 14.2, atp: -30.5 };                            // glutamate + NH₃ → glutamine; ATP → ADP + Pᵢ (kJ/mol)

// ---------- 9.8–9.11 cells ----------
// standard reduction potentials (V), with the electrons each half-reaction takes
export const HALF = [
  { key: 'Ag', ion: "Ag<sup>+</sup>", E: 0.80, n: 1 },
  { key: 'Cu', ion: "Cu<sup>2+</sup>", E: 0.34, n: 2 },
  { key: 'H', ion: "2H<sup>+</sup>", E: 0.00, n: 2, metal: "H<sub>2</sub>" },
  { key: 'Ni', ion: "Ni<sup>2+</sup>", E: -0.25, n: 2 },
  { key: 'Fe', ion: "Fe<sup>2+</sup>", E: -0.44, n: 2 },
  { key: 'Zn', ion: "Zn<sup>2+</sup>", E: -0.76, n: 2 },
  { key: 'Al', ion: "Al<sup>3+</sup>", E: -1.66, n: 3 },
  { key: 'Mg', ion: "Mg<sup>2+</sup>", E: -2.37, n: 2 },
];
export const half = k => HALF.find(h => h.key === k);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
export const nOf = (a, c) => { const x = half(a).n, y = half(c).n; return x * y / gcd(x, y); };
export const Ecell = (a, c) => half(c).E - half(a).E;                    // E°cathode − E°anode
export const dGcell = (a, c) => -nOf(a, c) * F * Ecell(a, c) / 1000;     // kJ
export const E_ZNCU = Ecell('Zn', 'Cu');                                 // 1.10 V
export const DG_ZNCU = dGcell('Zn', 'Cu');                               // −212 kJ
export const LOGK_ZNCU = nOf('Zn', 'Cu') * F * E_ZNCU / (RT * Math.LN10);   // log K = 37.2

// 9.9 the ladder steps through these cells (anode, cathode), each held, then eased to the next
export const PAIRS = [['Zn', 'Cu'], ['Ni', 'Ag'], ['Al', 'Cu'], ['Zn', 'Ag']];
export const LAD = { hold: 4, move: 1.2 };
export function ladderAt(c) {
  const per = LAD.hold + LAD.move, n = PAIRS.length, k = Math.floor(((c % (per * n)) + per * n) % (per * n) / per);
  const t = ((c % per) + per) % per, u = smooth(LAD.hold, per, t);
  const [a0, c0] = PAIRS[k], [a1, c1] = PAIRS[(k + 1) % n];
  return { k: u < 0.5 ? k : (k + 1) % n, ya: half(a0).E + (half(a1).E - half(a0).E) * u, yc: half(c0).E + (half(c1).E - half(c0).E) * u };
}

// 9.10 the Zn–Cu cell running down: [Zn²⁺] starts at 0.010 M, [Cu²⁺] at 1.0 M; log Q climbs until E = 0 (Q = K)
export const NERNST = { zn0: 0.010, cu0: 1.0, run: 14, lo: -2 };
export const Enernst = (E0, n, Q) => E0 - RT / (n * F) * Math.log(Q);
export const nernstLogQ = c => NERNST.lo + (LOGK_ZNCU - NERNST.lo) * smooth(0, 0.85, saw(c, NERNST.run));
export function nernstConc(logQ) {             // x mol/L reacted: Q = (zn0 + x)/(cu0 − x)
  const Q = 10 ** logQ, x = (Q * NERNST.cu0 - NERNST.zn0) / (1 + Q);
  return { zn: NERNST.zn0 + x, cu: NERNST.cu0 - x };
}
export const E_nernst = logQ => Enernst(E_ZNCU, 2, 10 ** logQ);
export const NEX = { zn: 0.10, cu: 1.0 };                                // the worked example
export const E_NEX = Enernst(E_ZNCU, 2, NEX.zn / NEX.cu);                // 1.13 V

// 9.11 copper plated by 2.00 A for 30.0 min
export const CU = { I: 2.0, min: 30, M: 63.55, n: 2, run: 15 };
export const CU_Q = CU.I * CU.min * 60;                                  // 3600 C
export const CU_MOLE = CU_Q / F;                                         // mol e⁻
export const CU_MASS = CU_MOLE / CU.n * CU.M;                            // 1.19 g
export const plateMin = c => CU.min * saw(c, CU.run);
