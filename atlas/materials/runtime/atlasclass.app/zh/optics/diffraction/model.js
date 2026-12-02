// Diffraction: every number the pages quote and the figure draws. Each scene reads one clock through T(s, key), looped
// by its run. Bessel J₁ by its power series (exact to double precision over the range drawn, x < 20).

export const frac = x => x - Math.floor(x);
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const RUN = { huygens: 16, single: 16, airy: 16, grating: 16, bragg: 16 };
export const STILL = { huygens: 4.5, single: 4, airy: 6, grating: 4, bragg: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const PERIOD = 2;
const D = Math.PI / 180;
export const RAD2ARCSEC = 180 / Math.PI * 3600;

// ---------- 6.1 Huygens: a gap a few wavelengths wide; the narrower, the more the wave spreads ----------
export const HUY = { lo: 1.5, hi: 7 };                                     // gap width, in wavelengths
export const gapOf = c => sweep(c, HUY.hi, HUY.lo, RUN.huygens);
export const spreadOf = a => (a > 1 ? Math.asin(1 / a) / D : 90);        // the first dark direction, sin θ = λ/a

// ---------- 6.2 the single slit: a sin θ = mλ (dark), I = I₀ (sin β / β)², β = π a sin θ / λ ----------
export const SS = { lam: 632.8, L: 1.00, lo: 0.06, hi: 0.2, ex: 0.10 };   // nm, m, mm
export const sinc2 = b => (Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2);
export const slitI = (ymm, amm, lam = SS.lam, L = SS.L) => { const th = Math.atan(ymm * 1e-3 / L); return sinc2(Math.PI * amm * 1e-3 * Math.sin(th) / (lam * 1e-9)); };
export const slitA = c => sweep(c, SS.hi, SS.lo, RUN.single);
export const centralWidth = (amm, lam = SS.lam, L = SS.L) => 2 * lam * 1e-9 * L / (amm * 1e-3) * 1e3;   // mm, small angles
export const darkY = (m, amm, lam = SS.lam, L = SS.L) => L * Math.tan(Math.asin(m * lam * 1e-9 / (amm * 1e-3))) * 1e3;   // mm
export const SS_W = centralWidth(SS.ex);                                    // 12.7 mm
export const SIDE1 = 0.0472;                                                // the first side maximum, as a fraction of the central peak

// ---------- 6.3 circular apertures and the Rayleigh criterion: θ = 1.22 λ / D ----------
export function J1(x) {
  let term = x / 2, sum = term;
  for (let k = 1; k < 60; k++) { term *= -(x * x / 4) / (k * (k + 1)); sum += term; if (Math.abs(term) < 1e-17) break; }
  return sum;
}
export const airy = x => (Math.abs(x) < 1e-9 ? 1 : (2 * J1(x) / x) ** 2);  // x = π D sin θ / λ
export const FIRST_ZERO = 3.8317;                                           // the first zero of J₁: 1.22 = 3.8317/π
export const rayleigh = (lam, Dm) => 1.22 * lam / Dm;                      // radians
export const EYE = { D: 3e-3, lam: 550e-9 }, HUBBLE = { D: 2.4, lam: 550e-9 };
export const EYE_TH = rayleigh(EYE.lam, EYE.D), HUBBLE_TH = rayleigh(HUBBLE.lam, HUBBLE.D);
export const AI = { lo: 0.6, hi: 1.6 };                                     // the sources' separation, in Rayleigh limits
export const sepOf = c => sweep(c, AI.lo, AI.hi, RUN.airy);

// ---------- 6.4 the diffraction grating: d sin θ = mλ ----------
export const GR = { lpmm: 600, lam: [450, 532, 650], lo: 300, hi: 700 };   // lines per mm; blue, green (a laser pointer), red
export const dOf = lpmm => 1e6 / lpmm;                                      // nm between lines
export const orderAngle = (m, lam, lpmm = GR.lpmm) => { const s = m * lam / dOf(lpmm); return Math.abs(s) <= 1 ? Math.asin(s) / D : NaN; };
export const gratingLines = c => sweep(c, GR.lo, GR.hi, RUN.grating);
export const NA_D = [588.995, 589.592];                                     // nm: the sodium D lines
export const NA_R = (NA_D[0] + NA_D[1]) / 2 / (NA_D[1] - NA_D[0]);        // resolving power needed, about 987
export const linesNeeded = m => Math.ceil(NA_R / m);

// ---------- 6.5 Bragg diffraction: 2d sin θ = mλ ----------
export const NACL = { a: 0.5640, d: 0.5640 / 2 };                           // nm: rock salt's cube edge; (200) planes a/2 apart
export const CU_KA = 0.15406;                                               // nm: the copper Kα line
export const braggAngle = (m, lam = CU_KA, d = NACL.d) => Math.asin(m * lam / (2 * d)) / D;
export const BR = { lo: 8, hi: 24 };
export const braggTheta = c => sweep(c, BR.lo, BR.hi, RUN.bragg);
export const braggPath = th => 2 * NACL.d * Math.sin(th * D) / CU_KA;     // the path difference between planes, in λ
