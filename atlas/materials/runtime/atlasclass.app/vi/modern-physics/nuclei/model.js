// Nuclei: every number the pages quote and the figure draws. Pure functions; each scene reads one clock (seconds),
// looped by its own run. Atomic masses in u (AME 2020, rounded); 1 u = 931.494 MeV/c².
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const U = 931.494, MH = 1.007825, MN = 1.008665, AMU = 1.6605e-27, YEAR = 3.156e7, NA = 6.022e23;
export const MASS = {
  H2: 2.014102, H3: 3.016049, He4: 4.002603, Li6: 6.015123, C12: 12.000000, C14: 14.003242, N14: 14.003074, O16: 15.994915,
  Fe56: 55.934936, Ni62: 61.928345, Kr92: 91.926173, Ba141: 140.914411, Th234: 234.043601, U235: 235.043930, U238: 238.050788,
};
export const NUC = [                                                                // [name, Z, A, atomic mass]
  ['²H', 1, 2, MASS.H2], ['⁴He', 2, 4, MASS.He4], ['⁶Li', 3, 6, MASS.Li6], ['¹²C', 6, 12, MASS.C12], ['¹⁶O', 8, 16, MASS.O16],
  ['⁵⁶Fe', 26, 56, MASS.Fe56], ['⁶²Ni', 28, 62, MASS.Ni62], ['²³⁵U', 92, 235, MASS.U235], ['²³⁸U', 92, 238, MASS.U238],
];
export const bind = (Z, A, m) => (Z * MH + (A - Z) * MN - m) * U;                    // MeV
export const perN = (Z, A, m) => bind(Z, A, m) / A;

// ---------- 6.1 size and density ----------
export const R0 = 1.2;                                                              // fm
export const radius = A => R0 * Math.cbrt(A);
export const DENS = AMU / (4 / 3 * Math.PI * (R0 * 1e-15) ** 3);                    // 2.3 × 10¹⁷ kg/m³
export const SZ = { run: 15, list: [4, 12, 56, 238] };
export const szIndex = c => Math.floor(phase(c, SZ.run) / SZ.run * SZ.list.length);

// ---------- 6.2 the binding-energy curve (Weizsäcker's formula along the valley of stability) ----------
export const zStable = A => A / (1.98 + 0.0155 * A ** (2 / 3));
export const semf = A => { const Z = zStable(A); return (15.75 * A - 17.8 * A ** (2 / 3) - 0.711 * Z * Z / Math.cbrt(A) - 23.7 * (A - 2 * Z) ** 2 / A) / A; };
export const BC = { run: 14, amin: 4, amax: 240 };
export const bcA = c => sweep(c, 12, 236, BC.run);
export const HE_B = bind(2, 4, MASS.He4);                                            // 28.3 MeV
export const FE_BA = perN(26, 56, MASS.Fe56), NI_BA = perN(28, 62, MASS.Ni62);      // 8.790, 8.795

// ---------- 6.3 the decay law ----------
export const DE = { run: 14, halves: 4, n: 144 };
export const deT = c => phase(c, DE.run) / DE.run * DE.halves * 1.12;                // time in half-lives, a little past 4
// each nucleus's moment of decay, in half-lives: evenly spread quantiles of the exponential, the same each loop
export const LIFE = Array.from({ length: DE.n }, (_, i) => -Math.log2(1 - ((i * 89) % DE.n + 0.5) / DE.n));   // shuffled so neighbors differ
export const C14 = { half: 5730 };
export const EX3 = { frac: 1 / 8 };
export const EX3_T = C14.half * Math.log2(1 / EX3.frac);                              // 17,190 y
export const RA = { half: 1600, A: 226 };
export const RA_ACT = Math.LN2 / (RA.half * YEAR) * NA / RA.A;                        // 3.66 × 10¹⁰ Bq from 1 g

// ---------- 6.4 alpha, beta, gamma ----------
export const MO = { run: 12, hit: 3.0 };
export const moU = c => phase(c, MO.run);
export const QA = (MASS.U238 - MASS.Th234 - MASS.He4) * U;                            // 4.27 MeV
export const KA = QA * 234 / 238;                                                     // 4.20 MeV to the alpha
export const QB = (MASS.C14 - MASS.N14) * U;                                          // 0.156 MeV
export const ME = 0.511;
export const betaSpec = K => K <= 0 || K >= QB ? 0 : Math.sqrt(K * K + 2 * K * ME) * (QB - K) ** 2 * (K + ME);
export const CO60 = [1.173, 1.333];                                                   // MeV, the gammas from ⁶⁰Ni

// ---------- 6.5 fission and fusion ----------
export const FI = { run: 14, hit: 3.0, fuse: 10.0 };
export const fiU = c => phase(c, FI.run);
export const QF = (MASS.U235 + MN - MASS.Ba141 - MASS.Kr92 - 3 * MN) * U;             // 173 MeV
export const QDT = (MASS.H2 + MASS.H3 - MASS.He4 - MN) * U;                           // 17.6 MeV
export const QPP = (4 * MH - MASS.He4) * U;                                           // 26.7 MeV
export const FISS_JKG = 200 * 1.602e-13 / (235 * AMU);                                // 8.2 × 10¹³ J/kg at 200 MeV a fission
