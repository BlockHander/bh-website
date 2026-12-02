// Light as particles: every number the pages quote and the figure draws. Pure functions; each scene reads one clock
// (seconds), looped by its own run. Constants are CODATA values, rounded; hc = 1239.84 eV·nm.
const TAU = Math.PI * 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const C = 2.998e8, H = 6.626e-34, EV = 1.602e-19, HC = 1239.84, H_EV = 4.1357e-15, KB = 1.381e-23;
export const ME = 0.511;                                        // MeV
export const WIEN = 2.898e-3, SIGMA = 5.670e-8;                 // m·K, W/(m²·K⁴)
export const HCK = 14388;                                       // hc/k in μm·K
export const LC = 2.426;                                        // the Compton wavelength h/(mc), pm

// ---------- 4.1 blackbody: Planck's law against Rayleigh–Jeans ----------
export const BB = { run: 16, tlo: 4000, thi: 6000, lmax: 3.0, ymax: 1.15 };
export const bbT = c => sweep(c, BB.tlo, BB.thi, BB.run);
const planckRaw = (l, T) => l ** -5 / (Math.exp(HCK / (l * T)) - 1);                // λ in μm
export const NORM = planckRaw(WIEN * 1e6 / BB.thi, BB.thi);
export const planck = (l, T) => planckRaw(l, T) / NORM;                              // 1 at the 6000 K peak
export const rj = (l, T) => l ** -4 * T / HCK / NORM;                                // the classical prediction
export const peakUm = T => WIEN * 1e6 / T;
export const SUN_T = 5772, SUN_PEAK = WIEN / SUN_T * 1e9;                            // 502 nm
export const BODY_T = 310, BODY_PEAK = WIEN / BODY_T * 1e6;                          // 9.35 μm
export const SUN_FLUX = SIGMA * SUN_T ** 4;                                          // 6.29 × 10⁷ W/m²

// ---------- 4.2 the photoelectric effect ----------
export const PE = { run: 16, flo: 3.5e14, fhi: 1.05e15 };
export const peF = c => sweep(c, PE.flo, PE.fhi, PE.run);
export const NA = { phi: 2.28 };                                                     // sodium, eV
export const F0 = NA.phi / H_EV;                                                     // 5.51 × 10¹⁴ Hz
export const L0 = HC / NA.phi;                                                       // 544 nm
export const EX2 = { lam: 400 };
export const EX2_E = HC / EX2.lam;                                                   // 3.10 eV
export const EX2_K = EX2_E - NA.phi;                                                 // 0.82 eV
export const EX2_V = Math.sqrt(2 * EX2_K * EV / 9.109e-31);                          // 5.4 × 10⁵ m/s
export const kmax = f => H_EV * f - NA.phi;

// ---------- 4.3 X-rays: the cutoff wavelength and Bragg reflection ----------
export const XR = { run: 14, vlo: 15, vhi: 35 };                                    // kV
export const xrV = c => sweep(c, XR.vlo, XR.vhi, XR.run);
export const lmin = kv => HC / (kv * 1000);                                          // nm
export const CU = { ka: 0.1541, kb: 0.1392, edge: 8.98 };                            // nm, nm, keV
export const kramers = (l, kv) => { const m = lmin(kv); return l <= m ? 0 : (l / m - 1) / (l * l); };
export const EX3 = { kv: 30 };
export const EX3_L = lmin(EX3.kv);                                                   // 0.0413 nm
export const NACL = { d: 0.282 };                                                    // nm
export const BRAGG = Math.asin(CU.ka / (2 * NACL.d)) * 180 / Math.PI;                // 15.8°
export const BRAGG2 = Math.asin(2 * CU.ka / (2 * NACL.d)) * 180 / Math.PI;           // 33.1°, second order

// ---------- 4.4 Compton scattering ----------
export const CO = { run: 9, hit: 3.0, n: 3 };
export const ANGLES = [60, 90, 150];
export const coU = c => phase(c, CO.run);
export const coAngle = c => ANGLES[Math.floor(phase(c, CO.run * CO.n) / CO.run)];
export const dLam = th => LC * (1 - Math.cos(th * Math.PI / 180));                   // pm
export const EX4 = { lam: 71.1, th: 90 };                                            // pm: molybdenum Kα X-rays
export const EX4_L2 = EX4.lam + dLam(EX4.th);                                        // 73.5 pm
export const EX4_E = HC / EX4.lam;                                                   // keV (eV·nm / pm = keV)
export const EX4_E2 = HC / EX4_L2;
export const EX4_K = EX4_E - EX4_E2;                                                 // 0.58 keV to the electron
// recoil: photon in along +x with p = 1/λ, out at θ with 1/λ′ (units h/pm); the electron takes the difference
export const recoil = (lam, th) => { const r = th * Math.PI / 180, l2 = lam + dLam(th); return [1 / lam - Math.cos(r) / l2, -Math.sin(r) / l2]; };

// ---------- 4.5 pair production and annihilation ----------
export const PP = { run: 14, hit: 2.0, ann: 8.0 };
export const ppU = c => phase(c, PP.run);
export const THRESH = 2 * ME;                                                        // 1.022 MeV
export const EX5 = { E: 2.50 };
export const EX5_K = EX5.E - THRESH;                                                 // 1.478 MeV between them
export const ANN_E = ME * 1000;                                                      // 511 keV each
export const ANN_L = HC / (ANN_E * 1000) * 1000;                                     // 2.43 pm
