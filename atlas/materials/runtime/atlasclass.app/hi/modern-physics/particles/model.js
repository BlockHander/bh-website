// Particles and the cosmos: every number the pages quote and the figure draws. Pure functions; each scene reads one
// clock (seconds), looped by its own run. Masses are PDG values, rounded; ħc = 197.3 MeV·fm.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const C = 2.998e8, HBARC = 197.3, G = 6.674e-11, GM = 3.986e14, RE = 6.371e6;

// ---------- 7.1 the Standard Model ----------
// [symbol, name, mass label, charge label, kind]
export const QUARKS = [['u', 'up', "2.2 MeV", '+2/3'], ['c', 'charm', "1.27 GeV", '+2/3'], ['t', 'top', "173 GeV", '+2/3'],
  ['d', 'down', "4.7 MeV", '−1/3'], ['s', 'strange', "93 MeV", '−1/3'], ['b', 'bottom', "4.18 GeV", '−1/3']];
export const LEPTONS = [['e', 'electron', "0.511 MeV", '−1'], ['μ', 'muon', "105.7 MeV", '−1'], ['τ', 'tau', "1.777 GeV", '−1'],
  ["ν<sub>e</sub>", "इलेक्ट्रॉन न्यूट्रिनो", "< 1 eV", '0'], ["ν<sub>μ</sub>", "म्यूऑन न्यूट्रिनो", "< 1 eV", '0'], ["ν<sub>τ</sub>", "टाउ न्यूट्रिनो", "< 1 eV", '0']];
export const BOSONS = [['g', 'gluon', '0', 'strong'], ['γ', 'photon', '0', 'electromagnetic'], ['Z', "Z बोसॉन", "91.2 GeV", 'weak'], ['W', "W बोसॉन", "80.4 GeV", 'weak'], ['H', "हिग्स बोसॉन", "125 GeV", "द्रव्यमान देता है"]];
export const SM = { run: 18 };
export const smIndex = c => Math.floor(phase(c, SM.run) / SM.run * 6);
export const P_QUARKS = 2 * 2.2 + 4.7;                                               // MeV: the proton's quark masses
export const P_FRAC = P_QUARKS / 938.272;                                            // about 1%

// ---------- 7.2 conservation laws ----------
export const CO = { run: 10, hit: 3.0 };
export const coU = c => phase(c, CO.run);
export const N_LIFE = 879;                                                           // s, the free neutron
export const P_LIFE = 2.4e34;                                                        // years, lower limit (Super-Kamiokande)
export const N_Q = (939.565 - 938.272 - 0.511);                                      // 0.782 MeV

// ---------- 7.3 quarks and the weak force ----------
export const WK = { run: 12, hit: 4.0, split: 5.2 };
export const wkU = c => phase(c, WK.run);
export const MW = 80377, MPI = 139.57;                                               // MeV
export const RANGE_W = HBARC / MW;                                                   // 0.0025 fm
export const RANGE_PI = HBARC / MPI;                                                 // 1.41 fm

// ---------- 7.4 gravity: the equivalence principle, Pound–Rebka, GPS ----------
export const GR = { run: 16 };
export const grU = c => phase(c, GR.run);
export const PR = { h: 22.5, g: 9.81 };
export const PR_SHIFT = PR.g * PR.h / C ** 2;                                        // 2.46 × 10⁻¹⁵
export const GPS = { r: 2.656e7 };
export const GPS_V = Math.sqrt(GM / GPS.r);                                          // 3.87 km/s
export const GPS_GR = GM / C ** 2 * (1 / RE - 1 / GPS.r) * 86400 * 1e6;              // +45.7 μs/day
export const GPS_SR = -(GPS_V ** 2) / (2 * C ** 2) * 86400 * 1e6;                    // −7.2 μs/day
export const GPS_NET = GPS_GR + GPS_SR;                                              // +38.5 μs/day
export const GPS_KM = GPS_NET * 1e-6 * C / 1000;                                     // 11.5 km a day of error
export const GPS_T = TAU * Math.sqrt(GPS.r ** 3 / GM) / 3600;                        // 11.97 h

// ---------- 7.5 the expanding universe ----------
export const CS = { run: 14, a0: 0.55 };
export const csA = c => { const u = phase(c, CS.run) / CS.run; return CS.a0 + (1 - CS.a0) * u; };
export const H0 = 70;                                                                // km/s/Mpc
export const MPC = 3.086e19;                                                         // km
export const HUBBLE_T = MPC / H0 / 3.156e16;                                         // Gyr: 14.0
export const EX5 = { d: 100 };
export const EX5_V = H0 * EX5.d, EX5_Z = EX5_V / 2.998e5;                            // 7000 km/s, z ≈ 0.023
export const CMB_T = 2.725, CMB_PEAK = 2.898e-3 / CMB_T * 1000;                      // K, mm: 1.06
export const CMB_Z = 3000 / CMB_T - 1;                                               // ≈ 1100
// galaxies on a jittered grid: a fixed set, drawn at a(t) × their positions
export const GALAXIES = (() => { const out = []; let k = 0; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const s = Math.sin(++k * 91.7) * 0.28, t = Math.cos(k * 37.3) * 0.28; out.push([i + s, j + t]); } return out; })();
