// Relativistic energy and momentum: every number the pages quote and the figure draws. Pure functions; each scene
// reads one clock (seconds), looped by its own run. Masses are rest energies in MeV (PDG/CODATA values, rounded).
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const C = 2.998e8, EV = 1.602e-19;
export const gamma = b => 1 / Math.sqrt(1 - b * b);
export const MEV = { e: 0.511, p: 938.272, n: 939.565, d: 1875.613, pi: 139.570, mu: 105.658 };   // MeV
export const ME_KG = 9.109e-31;

// ---------- 3.1 momentum ----------
export const MOM = { run: 14, bmax: 0.95 };
export const momBeta = c => sweep(c, 0, MOM.bmax, MOM.run);
export const pRel = b => gamma(b) * b;                         // p/(mc)
// a constant force from rest: p grows steadily, v approaches c. In units where F/(mc) = 1 per unit time
export const vOfT = t => t / Math.sqrt(1 + t * t);             // v/c after time t
export const EX1 = { beta: 0.90 };
export const EX1_RATIO = gamma(EX1.beta);                      // relativistic over classical momentum: 2.29
export const EX1_P = gamma(EX1.beta) * ME_KG * EX1.beta * C;   // an electron at 0.90c, kg·m/s

// ---------- 3.2 energy ----------
export const ENE = { run: 14, bmax: 0.95 };
export const eneBeta = c => sweep(c, 0, ENE.bmax, ENE.run);
export const kRel = b => gamma(b) - 1;                         // K/(mc²)
export const kCl = b => b * b / 2;
export const EX2 = { K: 1.00 };                                // MeV: an electron through 1.00 MV
export const EX2_G = 1 + EX2.K / MEV.e;                        // 2.96
export const EX2_B = Math.sqrt(1 - 1 / EX2_G ** 2);            // 0.941
export const EX2_BCL = Math.sqrt(2 * EX2.K / MEV.e);           // 1.98: the classical answer, faster than light
export const EX2_E = EX2_G * MEV.e;                            // total energy, 1.51 MeV
// the rest energy of 1 g, in J and in tonnes of TNT (4.184 × 10⁹ J a tonne)
export const GRAM_J = 1e-3 * C * C, GRAM_TNT = GRAM_J / 4.184e9;

// ---------- 3.3 the energy–momentum triangle ----------
export const TRI = { run: 14, pmax: 2.4 };                     // p in units of mc
export const triP = c => sweep(c, 0, TRI.pmax, TRI.run);
export const EX3 = { p: 1000 };                                // a proton at 1.00 GeV/c
export const EX3_E = Math.hypot(EX3.p, MEV.p);                 // 1371 MeV
export const EX3_K = EX3_E - MEV.p;                            // 433 MeV
export const EX3_B = EX3.p / EX3_E;                            // pc/E = 0.729
export const EX3_G = EX3_E / MEV.p;

// ---------- 3.4 binding energy and mass ----------
export const BIND = { run: 12, hit: 4.0 };
export const D_B = MEV.p + MEV.n - MEV.d;                      // 2.224 MeV: the deuteron's binding energy
export const D_FRAC = D_B / (MEV.p + MEV.n);                   // 0.12% of the mass
export const H_B = 13.6e-6;                                    // MeV: hydrogen's binding
export const H_FRAC = H_B / (MEV.p + MEV.e);                   // 1.45 × 10⁻⁸
export const bindU = c => phase(c, BIND.run);

// ---------- 3.5 a pion decays at rest: π⁺ → μ⁺ + ν ----------
export const PI_P = (MEV.pi ** 2 - MEV.mu ** 2) / (2 * MEV.pi);   // 29.8 MeV/c each, opposite
export const PI_EMU = Math.hypot(PI_P, MEV.mu);                // 109.8 MeV
export const PI_KMU = PI_EMU - MEV.mu;                         // 4.12 MeV
export const PI_ENU = PI_P;                                    // the (nearly massless) neutrino: E = pc
export const PI_BMU = PI_P / PI_EMU;                           // 0.271
export const PI_Q = MEV.pi - MEV.mu;                           // 33.9 MeV shared as kinetic energy
export const DEC = { run: 10, hit: 3.0, fly: 4.5 };
export const decU = c => phase(c, DEC.run);
