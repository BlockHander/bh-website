// Optical instruments: every number the pages quote and the figure draws. Lengths in cm. The eye is the "reduced eye"
// treated as one thin lens in air with the retina 1.70 cm behind it, a textbook simplification (the real eye's
// lens sits in fluid of index 1.34; the powers come out close). Near point 25 cm (the standard), so a magnifier's
// angular magnification is 25 cm / f. Each scene reads one clock through T(s, key), looped by its run.

export { traceThin } from '../paraxial.js';
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const RUN = { eye: 16, magnifier: 16, microscope: 8, telescope: 16, aperture: 16 };
export const STILL = { eye: 8, magnifier: 4, microscope: 2, telescope: 4, aperture: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const imageAt = (f, so) => 1 / (1 / f - 1 / so);
export const power = fcm => 100 / fcm;                                    // diopters, f in cm
export const NEAR = 25;                                                   // the standard near point, cm

// ---------- 4.1 the eye: accommodation, and lenses for near- and farsight ----------
export const RETINA = 1.70;                                               // cm behind the (reduced) lens
export const P_RELAXED = power(RETINA);                                   // 58.8 D: focused at infinity
export const P_NEAR = P_RELAXED + power(NEAR);                            // 62.8 D: focused at 25 cm
export const ACCOMMODATION = P_NEAR - P_RELAXED;                          // 4.0 D
// the object's vergence sweeps 0 D (infinitely far) to 4 D (25 cm): s = 100/V cm
export const eyeV = c => sweep(c, 0, ACCOMMODATION, RUN.eye);
export const eyeS = V => (V > 1e-6 ? 100 / V : Infinity);
export const MYOPE = { far: 50 };                                         // can't see beyond 50 cm
export const MYOPE_F = -MYOPE.far, MYOPE_P = power(MYOPE_F);              // −50 cm, −2.0 D (a lens at the eye)
export const HYPER = { near: 100 };                                       // can't focus nearer than 100 cm
export const HYPER_F = 1 / (1 / NEAR - 1 / HYPER.near), HYPER_P = power(HYPER_F);   // 33.3 cm, +3.0 D

// ---------- 4.2 the magnifier: angular magnification 25/f (image at infinity) to 1 + 25/f (image at 25 cm) ----------
export const MAG = { f: 5, h: 1, far: 4.5 };
export const MAG_INF = NEAR / MAG.f;                                      // 5×
export const MAG_NEAR = 1 + NEAR / MAG.f;                                 // 6×
export const MAG_SO_NEAR = 1 / (1 / MAG.f + 1 / NEAR);                    // 4.17 cm: the image lands at 25 cm
export const magSo = c => sweep(c, MAG.far, MAG_SO_NEAR, RUN.magnifier);   // the image between 45 and 25 cm

// ---------- 4.3 the compound microscope: M = −(L/f_obj)(25/f_eye) ----------
export const MIC = { fo: 1.0, fe: 2.5, so: 1.1, h: 0.3 };                // the figure's (scaled) microscope
export const MIC_SI = imageAt(MIC.fo, MIC.so);                            // 11 cm: the intermediate image
export const MIC_MO = -MIC_SI / MIC.so;                                   // −10
export const MIC_ME = NEAR / MIC.fe;                                      // 10
export const MIC_X = MIC_SI + MIC.fe;                                     // the eyepiece, so the image sits at its focus
export const MIC_M = MIC_MO * MIC_ME;                                     // −100
export const LAB = { L: 16, fo: 0.40, fe: 2.5 };                           // a lab microscope: 160 mm tube, 4 mm objective, 25 mm eyepiece
export const LAB_M = -(LAB.L / LAB.fo) * (NEAR / LAB.fe);                 // −400

// ---------- 4.4 the refracting telescope: M = −f_obj/f_eye ----------
export const TEL = { fo: 40, fe: 5, lo: -1.6, hi: 1.6, ap: 4 };           // the figure's telescope; the star's angle sweeps (degrees)
export const TEL_M = -TEL.fo / TEL.fe;                                    // −8
export const telA = c => sweep(c, TEL.lo, TEL.hi, RUN.telescope);
export const telOut = a => Math.atan(TEL.fo / TEL.fe * Math.tan(a * Math.PI / 180)) * 180 / Math.PI;   // the angle out (inverted)
export const SCOPE = { fo: 900, fe: 25 };                                 // mm: a small refractor and a 25 mm eyepiece
export const SCOPE_M = SCOPE.fo / SCOPE.fe;                               // 36×
export const MOON = 0.52;                                                 // degrees: the full Moon's angular diameter, about

// ---------- 4.5 aperture, f-number and chromatic aberration ----------
export const STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16];                    // the standard full stops: each lets in half the light
export const lightRatio = (N1, N2) => (N2 / N1) ** 2;
export const AP = { f: 10, lo: 2.0, hi: 5.0 };                            // a 10 cm lens; its stop's diameter sweeps (cm)
export const apD = c => sweep(c, AP.lo, AP.hi, RUN.aperture);
export const fNumber = D => AP.f / D;
// a single N-SF11 lens with f = 10 cm in yellow (d line): f ∝ 1/(n − 1)
export const N_SF11 = { F: 1.80652, d: 1.78471, C: 1.77595 };            // from Schott's Sellmeier coefficients (Chapter 1)
export const fAt = line => AP.f * (N_SF11.d - 1) / (N_SF11[line] - 1);
export const F_BLUE = fAt('F'), F_RED = fAt('C'), LCA = F_RED - F_BLUE;   // 9.73, 10.11: 0.38 cm apart
