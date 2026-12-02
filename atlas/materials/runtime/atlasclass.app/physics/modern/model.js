// Modern physics model: every number the pages quote and the figure draws. Pure functions; each scene of the figure
// reads one clock (seconds), looped by its own run, and everything that moves within a scene closes on that run.
// Constants are the AP Physics 2 equation sheet's, to its digits.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;                       // seconds into the current loop
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- the equation sheet ----------
export const H = 6.63e-34, H_EV = 4.14e-15, HC = 1240;       // J·s, eV·s, eV·nm
export const C = 3.00e8, EV = 1.60e-19, ME = 9.11e-31, MP = 1.67e-27, K = 9.0e9, QE = 1.60e-19;
export const WIEN = 2.90e-3, SIGMA = 5.67e-8;                 // m·K, W/(m²·K⁴)
export const U_MEV = 931;                                     // 1 u = 931 MeV/c²
export const ln2 = Math.LN2;

// ---------- 15.1 photons and matter waves ----------
export const PH = { lam: 500, n: 1.50 };                      // green light, nm; glass
export const PH_F = C / (PH.lam * 1e-9);                      // 6.00 × 10¹⁴ Hz
export const PH_E = HC / PH.lam;                              // 2.48 eV
export const PH_EJ = H * PH_F;                                // J
export const PH_P = H / (PH.lam * 1e-9);                      // kg·m/s
export const PH_V = C / PH.n, PH_LAMG = PH.lam / PH.n;        // in glass: slower, shorter, same f and E
export const EL = { v: 2.00e6 };                              // an electron, m/s
export const EL_P = ME * EL.v, EL_LAM = H / EL_P;             // λ = h/p: 3.64 × 10⁻¹⁰ m
export const BALL = { m: 0.145, v: 40.0 };                    // a baseball
export const BALL_LAM = H / (BALL.m * BALL.v);
// the double slit, electron by electron: hits accumulate over the run
export const DUAL = { run: 16, hits: 140, t0: 0.6, t1: 14.2 };
export const dualU = c => phase(c, DUAL.run);
// arrivals come slowly at first (one at a time can be followed), then faster: n = N·u²
export const dualN = c => Math.min(DUAL.hits, Math.floor(DUAL.hits * clamp01((dualU(c) - DUAL.t0) / (DUAL.t1 - DUAL.t0)) ** 2));
// the pattern on the screen (relative), y in figure units across the screen: fringes inside a single-slit envelope
export const fringe = y => { const s = Math.abs(y) < 1e-6 ? 1 : Math.sin(1.1 * y) / (1.1 * y); return (Math.cos(2.6 * y) ** 2) * s * s; };

// ---------- 15.2 the Bohr model of hydrogen ----------
export const R1 = 5.29e-11;                                   // m, the smallest orbit (given)
export const E1 = -13.6;                                      // eV, the ground state (given)
export const bohrR = n => R1 * n * n;
export const bohrV = n => Math.sqrt(K * QE * QE / (ME * bohrR(n)));   // Coulomb force = mv²/r
export const bohrLam = n => H / (ME * bohrV(n));                       // de Broglie wavelength in orbit n
export const BOHR_F1 = K * QE * QE / R1 ** 2;                          // N, on the electron in n = 1
export const BOHR = { run: 18 };
// which orbit is shown (1, 2, 3, a third of the run each) and how far through it, and the electron's angle
export const bohrN = c => 1 + Math.min(Math.floor(3 * phase(c, BOHR.run) / BOHR.run), 2);
export const bohrA = c => TAU * 6 * phase(c, BOHR.run) / BOHR.run;     // six turns a run, two per orbit
export const bohrW = c => Math.cos(TAU * 12 * phase(c, BOHR.run) / BOHR.run);   // the standing wave's swing

// ---------- 15.3 spectra on hydrogen's levels ----------
export const LEVELS = [-13.60, -3.40, -1.51, -0.85, -0.54];  // eV, n = 1…5 (given, rounded)
export const lev = n => LEVELS[n - 1];
export const dE = (a, b) => Math.abs(lev(a) - lev(b));                  // eV between two levels
export const lamOf = e => HC / e;                                        // nm for a photon of e eV
export const IONIZE = -lev(1);                                           // 13.60 eV from the ground state
// the loop: at n = 2, a 486 nm photon is absorbed (2 → 4); the atom drops 4 → 3 (infrared), then 3 → 2 (656 nm, red)
export const SPEC = { run: 15, abs: [1.0, 3.4], d43: [6.0, 7.6], d32: [10.0, 11.6] };
export const SPEC_STEPS = [[2, 4], [4, 3], [3, 2]];
export const specU = c => phase(c, SPEC.run);
// the electron's level (fractional while it jumps)
export function specLevel(c) {
  const t = specU(c), { abs, d43, d32 } = SPEC;
  if (t < abs[1] - 0.5) return 2;
  if (t < abs[1]) return 2 + 2 * ease((t - abs[1] + 0.5) / 0.5);
  if (t < d43[0]) return 4;
  if (t < d43[0] + 0.5) return 4 - ease((t - d43[0]) / 0.5);
  if (t < d32[0]) return 3;
  if (t < d32[0] + 0.5) return 3 - ease((t - d32[0]) / 0.5);
  return 2;
}
// energy at a fractional level, between the two rungs
export const levE = x => { const a = Math.floor(x), b = Math.min(a + 1, 5); return lev(a) + (lev(b) - lev(a)) * (x - a); };

// ---------- 15.4 blackbody radiation ----------
export const SUN = { T: 5800, R: 6.96e8 };
export const wien = T => WIEN / T;                                      // m
export const SUN_LAM = wien(SUN.T) * 1e9;                               // 500 nm
export const SUN_A = 4 * Math.PI * SUN.R ** 2;
export const SUN_FLUX = SIGMA * SUN.T ** 4;                             // W/m²
export const SUN_P = SUN_A * SUN_FLUX;                                  // W
export const LAMP = { T: 2900 };
export const LAMP_LAM = wien(LAMP.T) * 1e9;                             // 1000 nm
export const BODY = { T: 310 };
export const BODY_LAM = wien(BODY.T) * 1e6;                             // μm
export const BB = { run: 14, lo: 4000, hi: 6000 };
export const bbT = c => sweep(c, BB.lo, BB.hi, BB.run);
// Planck's spectrum, relative to its peak at BB.hi (λ in nm); drawn, never quoted
const KB = 1.38e-23;
const planck = (lam, T) => { const l = lam * 1e-9; return 1 / (l ** 5 * (Math.exp(H * C / (l * KB * T)) - 1)); };
const PEAK = planck(wien(BB.hi) * 1e9, BB.hi);
export const bbI = (lam, T) => planck(lam, T) / PEAK;

// ---------- 15.5 the photoelectric effect ----------
export const PE = { phi: 2.30, lamA: 400, lamB: 600, run: 16, fLo: 4.0e14, fHi: 9.5e14 };   // φ given, eV
export const PE_F0 = PE.phi / H_EV;                                     // threshold frequency, Hz
export const PE_LAM0 = HC / PE.phi;                                     // longest wavelength that frees electrons, nm
export const kmax = f => H_EV * f - PE.phi;                             // eV (negative: none freed)
export const PE_EA = HC / PE.lamA, PE_KA = PE_EA - PE.phi;              // 400 nm: 3.10 eV, K_max 0.80 eV
export const PE_EB = HC / PE.lamB;                                       // 600 nm: 2.07 eV, below φ
export const PE_VS = PE_KA;                                              // stopping potential, V (K_max/e)
export const PE_VMAX = Math.sqrt(2 * PE_KA * EV / ME);                   // fastest electron at 400 nm, m/s
export const peF = c => sweep(c, PE.fLo, PE.fHi, PE.run);

// ---------- 15.6 Compton scattering ----------
export const CO = { lam: 0.0100, th: 90, run: 12, hit: 4.2 };           // nm, degrees
export const CO_SHIFT = H / (ME * C) * (1 - Math.cos(CO.th * Math.PI / 180)) * 1e9;   // nm
export const CO_LAM2 = CO.lam + CO_SHIFT;
export const CO_E0 = HC / CO.lam / 1000, CO_E2 = HC / CO_LAM2 / 1000;   // keV
export const CO_KE = CO_E0 - CO_E2;                                      // keV given to the electron
export const CO_P0 = H / (CO.lam * 1e-9), CO_P2 = H / (CO_LAM2 * 1e-9); // kg·m/s
// θ = 90°: the scattered photon goes straight up, so the electron carries p0 along x and −p2 along y
export const CO_PE = Math.hypot(CO_P0, CO_P2);
export const CO_PHI = Math.atan2(CO_P2, CO_P0) * 180 / Math.PI;          // degrees below the incoming line
export const coU = c => phase(c, CO.run);

// ---------- 15.7 fission and fusion: masses in u (given) ----------
export const MU = { n: 1.008665, H2: 2.014102, H3: 3.016049, He4: 4.002603, U235: 235.043930, Ba141: 140.914411, Kr92: 91.926156 };
export const FU_IN = MU.H2 + MU.H3, FU_OUT = MU.He4 + MU.n, FU_DM = FU_IN - FU_OUT;
export const FU_E = FU_DM * U_MEV;                                       // MeV released
// products from rest share momentum equally, so kinetic energy splits inversely with mass
export const FU_KN = FU_E * MU.He4 / (MU.He4 + MU.n), FU_KHE = FU_E - FU_KN;
export const FI_IN = MU.n + MU.U235, FI_OUT = MU.Ba141 + MU.Kr92 + 3 * MU.n, FI_DM = FI_IN - FI_OUT;
export const FI_E = FI_DM * U_MEV;
export const FI_KG = FI_DM * 1.66e-27, FI_J = FI_KG * C * C;             // the same, from E = mc² in SI
export const NUC = { run: 12 };
export const nucU = c => phase(c, NUC.run);

// ---------- 15.7 decay and half-life: a hypothetical isotope ----------
export const DEC = { half: 6.0, N0: 100, run: 16, span: 24.0, t0: 0.8, t1: 14.6 };   // hours; 100 nuclei shown
export const DEC_L = ln2 / DEC.half;                                    // per hour
export const decN = t => DEC.N0 * Math.exp(-DEC_L * t);
export const decT = c => DEC.span * clamp01((phase(c, DEC.run) - DEC.t0) / (DEC.t1 - DEC.t0));   // hours shown
export const EX = { N0: 8.0e6, t: 18.0, t2: 10.0 };                     // the worked example
export const EX_N = EX.N0 * Math.exp(-DEC_L * EX.t), EX_N2 = EX.N0 * Math.exp(-DEC_L * EX.t2);
// each nucleus's decay time, drawn once (seeded) from the exponential law
let seed = 2348;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const DEC_TIMES = Array.from({ length: DEC.N0 }, () => -Math.log(1 - rand()) / DEC_L);
export const decCount = t => DEC_TIMES.filter(x => x > t).length;

// ---------- 15.8 types of decay: [A, Z] of each nucleus and particle ----------
export const DECAYS = {
  alpha: { from: ['U', 238, 92], to: ['Th', 234, 90], out: [['He', 4, 2]] },
  betam: { from: ['C', 14, 6], to: ['N', 14, 7], out: [['e', 0, -1], ['nu', 0, 0]] },
  betap: { from: ['Na', 22, 11], to: ['Ne', 22, 10], out: [['e+', 0, 1], ['nu', 0, 0]] },
  gamma: { from: ['Ni*', 60, 28], to: ['Ni', 60, 28], out: [['g', 0, 0]] },
};
// nucleon number and charge, before and after: always equal
export const sums = k => { const d = DECAYS[k]; return { A: [d.from[1], d.to[1] + d.out.reduce((s, o) => s + o[1], 0)], Z: [d.from[2], d.to[2] + d.out.reduce((s, o) => s + o[2], 0)] }; };
export const TYPES = { run: 16, at: { alpha: 1.5, betam: 5.0, betap: 8.5, gamma: 12.0 }, fly: 2.6 };
export const typesU = c => phase(c, TYPES.run);
