// The Big Bang: every number the pages quote and the figure draws. Pure functions of one clock (seconds).
// Real data carry their source; made-up data for an example are marked hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

export const C_KMS = 299792;                                                     // speed of light, km/s
// ---------- 2.1 spectra and redshift ----------
// hydrogen's visible (Balmer) lines, nm in air (NIST)
export const LINES = [['Hα', 656.3], ['Hβ', 486.1], ['Hγ', 434.0], ['Hδ', 410.2]];
export const SPEC = { lo: 380, hi: 720, run: 12, zMax: 0.06 };
export const zAt = c => sweep(c, 0, SPEC.zMax, SPEC.run);
export const shifted = (lam, z) => lam * (1 + z);
// the worked example (hypothetical galaxy): Hα observed at 669.4 nm
export const EX = { rest: 656.3, seen: 669.4 };
export const EX_Z = (EX.seen - EX.rest) / EX.rest;                               // 0.0200
export const EX_V = EX_Z * C_KMS;                                                // about 6,000 km/s (v = cz for small z)

// ---------- 2.2 Hubble's law ----------
// a round value; measurements range from about 67 (Planck 2018, from the background radiation) to 73 km/s/Mpc
// (SH0ES 2022, from supernovae): the "Hubble tension"
export const H0 = 70, H0_LO = 67.4, H0_HI = 73.0;                                // km/s per megaparsec
export const MPC_KM = 3.0857e19, MPC_LY = 3.26e6, YR_S = 3.156e7;
export const hubbleAge = h => MPC_KM / h / YR_S / 1e9;                           // 1/H₀ in billions of years
export const AGE_H = hubbleAge(H0);                                              // 14.0
export const AGE = 13.8;                                                         // billion years (Planck 2018: 13.787 ± 0.020)
export const EX_D = EX_V / H0;                                                   // 85.6 Mpc
// hypothetical survey: galaxies' distances (Mpc) and speeds scattered about v = H₀ d
let seed = 5; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const SURVEY = [...Array(14)].map((_, i) => { const d = 25 + 33 * i + 10 * rand(); return [d, H0 * d * (1 + 0.16 * (rand() - 0.5))]; });
export const HUB = { run: 14, dMax: 500, vMax: 40000 };
export const hubD = c => sweep(c, 30, 470, HUB.run);
// Hubble's own 1929 slope, about 500 km/s/Mpc: his distances were too small by a factor of about 7
export const H_1929 = 500;

// ---------- 2.3 an expanding universe ----------
export const EXP = { run: 12, n: 5, gap: 1.6 };
export const scale = c => sweep(c, 1, 2, EXP.run);                               // the scale factor: 1 → 2 → 1 (the figure replays the doubling)

// ---------- 2.4 the cosmic microwave background ----------
export const T_CMB = 2.725;                                                      // K (COBE/FIRAS, Fixsen 2009: 2.72548 K)
export const T_REC = 3000;                                                       // K when atoms formed and light went free
export const REC_YR = 380000;                                                    // years after the Big Bang
export const STRETCH = T_REC / T_CMB;                                            // about 1,100: wavelengths stretched that much since
export const WIEN = 2.898;                                                       // mm·K (Wien's law: λ_peak = b / T)
export const peakMM = T => WIEN / T;                                             // 1.063 mm today
// Planck's law, B_λ normalised to 1 at its peak (x = λ/λ_peak; hc/(λ_peak k T) = 4.965)
const X5 = 4.965114;
export const planck = x => x <= 0 ? 0 : (Math.exp(X5) - 1) / (x ** 5 * (Math.exp(X5 / x) - 1));
export const CMB = { run: 16, lo: -4, hi: 1 };                                   // the graph: log₁₀ of wavelength in mm
export const tempAt = c => T_REC * (T_CMB / T_REC) ** smooth(frac(c / CMB.run) / 0.8);
// the background's tiny ripples: 1 part in about 100,000 (COBE, WMAP, Planck)
export const RIPPLE = 1e5;

// ---------- 2.5 the first elements ----------
// at about 3 minutes, about one neutron for every seven protons (standard Big Bang nucleosynthesis)
export const NP = { n: 2, p: 14 };
export const HE_MASS = 2 * NP.n / (NP.n + NP.p);                                 // every neutron ends up in helium-4: 25% by mass
export const HE_NUM = (HE_MASS / 4) / (1 - HE_MASS);                             // helium nuclei per hydrogen nucleus: 1 in 12
export const BBN = { minutes: 3, end: 20, run: 12 };                             // fusion ran from about 3 to 20 minutes
// observed: the oldest gas and stars are about 75% hydrogen and 25% helium by mass (primordial helium about 24.5%)
export const OBS_HE = 0.245;
export const abundU = c => frac(c / BBN.run);
