// Interference: every number the pages quote and the figure draws. Wavelengths in nm unless named otherwise; the
// figures draw waves in units of their own wavelength. Each scene reads one clock through T(s, key), looped by its run.
// Indices: MgF₂ 1.38 and crown glass 1.52 (the usual textbook values at 550 nm).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const RUN = { superpose: 16, young: 16, film: 16, michelson: 16, rings: 16 };
export const STILL = { superpose: 2.7, young: 5, film: 5, michelson: 3, rings: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const PERIOD = 2;                                               // s: a drawn wave's period (divides every run)
const TAU = 2 * Math.PI;

// ---------- 5.1 superposition: two equal waves, phase difference δ ----------
export const deltaOf = c => TAU * c / RUN.superpose;                   // δ sweeps once round per loop
export const intensity = d => 4 * Math.cos(d / 2) ** 2;                 // in units of one wave's intensity I₀
export const ampOf = d => 2 * Math.abs(Math.cos(d / 2));                // the sum's amplitude, in units of one wave's
export const COH = { white: 1e3, hene: 3e8 };                           // nm: coherence lengths, about (white light ~1 µm; a stabilized HeNe laser ~ hundreds of m)

// ---------- 5.2 Young's double slit: d sin θ = mλ (bright), fringe spacing λL/d ----------
export const YOUNG = { lam: 632.8, d: 0.25, L: 1.00 };                  // nm, mm, m: a helium-neon laser
export const fringe = ({ lam, d, L } = YOUNG) => lam * 1e-9 * L / (d * 1e-3) * 1e3;   // mm
export const Y_DY = fringe();                                            // 2.53 mm
export const Y_TH1 = Math.asin(YOUNG.lam * 1e-9 / (YOUNG.d * 1e-3)) * 180 / Math.PI;   // the first bright fringe's angle
// the figure, in wavelengths: slits d apart, screen L away
export const YF = { d: 4, L: 20, ys: 11 };
export const YF_DY = YF.L / YF.d;                                       // 5: the drawn fringe spacing (small-angle)
export const pathDiff = y => Math.hypot(YF.L, y - YF.d / 2) - Math.hypot(YF.L, y + YF.d / 2);   // in λ, at height y on the screen (upper slit minus lower)
export const youngI = y => Math.cos(Math.PI * pathDiff(y)) ** 2;       // relative intensity
export const probeY = c => sweep(c, 0, 2 * YF_DY, RUN.young);           // the point on the screen sweeps from the center to the second bright fringe

// ---------- 5.3 thin films: a quarter-wave anti-reflection coating ----------
export const N_AIR = 1.00, N_MGF2 = 1.38, N_GLASS = 1.52, N_SOAP = 1.33;
export const rr = (n1, n2) => (n1 - n2) / (n1 + n2);                     // amplitude reflection at normal incidence
export const R_BARE = rr(N_AIR, N_GLASS) ** 2;                            // 4.26%
export const R1 = rr(N_AIR, N_MGF2), R2 = rr(N_MGF2, N_GLASS);
// two-beam reflectance of a film of thickness t (nm) at wavelength λ (nm), normal incidence: both reflections flip
// phase here (each goes to a higher index), so only the extra path 2nt counts
export const filmR = (t, lam) => R1 ** 2 + R2 ** 2 + 2 * R1 * R2 * Math.cos(4 * Math.PI * N_MGF2 * t / lam);
export const AR = { lam: 550 };
export const AR_T = AR.lam / (4 * N_MGF2);                               // 99.6 nm
export const R_COATED = filmR(AR_T, AR.lam);                             // 1.24% at 550 nm
export const FILM = { lo: 70, hi: 150, lam: [400, 700] };
export const filmT = c => sweep(c, FILM.lo, FILM.hi, RUN.film);
export const filmMin = t => 4 * N_MGF2 * t;                              // the wavelength reflected least
// a soap film in air: one flip, so bright when 2nt = (m + ½)λ; the thinnest that reflects 550 nm strongest
export const SOAP_T = AR.lam / (4 * N_SOAP);                              // 103 nm

// ---------- 5.4 the Michelson interferometer: each λ/2 of mirror travel passes one fringe ----------
export const MICH = { lam: 632.8, N: 500 };
export const MICH_D = MICH.N * MICH.lam / 2 / 1e6;                        // mm the mirror moves: 0.1582
export const MF = { lo: 0, hi: 2 };                                       // the drawn mirror travel, in wavelengths
export const michD = c => sweep(c, MF.lo, MF.hi, RUN.michelson);
export const michI = d => Math.cos(2 * Math.PI * d) ** 2;                 // round trip 2d: bright each λ/2
export const LIGO = { arm: 4, h: 1e-21 };                                  // km; a strain the detectors register
export const LIGO_DL = LIGO.arm * 1e3 * LIGO.h;                           // m: 4 × 10⁻¹⁸

// ---------- 5.5 Newton's rings: dark where the air gap is a whole number of half-wavelengths ----------
export const NR = { R: 1.00, lam: 589, lo: 450, hi: 650 };               // m, nm: the sodium D line
export const ringR = (m, lam = NR.lam, R = NR.R) => Math.sqrt(m * lam * 1e-9 * R) * 1e3;   // mm: the m-th dark ring
export const gap = (rmm, R = NR.R) => (rmm * 1e-3) ** 2 / (2 * R) * 1e9;   // nm: the air gap at radius r
export const ringI = (rmm, lam) => Math.sin(2 * Math.PI * gap(rmm) / lam) ** 2;   // reflected: dark at the center
export const ringLam = c => sweep(c, NR.lo, NR.hi, RUN.rings);
