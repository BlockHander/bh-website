// Second-order circuits model: the series RLC circuit, 10 mH and 1 µF (ω₀ = 10 krad/s), with three resistances that
// give the three kinds of natural response, the roots of its characteristic equation as R sweeps, the step response
// and the energy passing between C and L. Times are in ms, rates in 1/ms (= krad/s), currents in mA, energies in µJ.
// Every number printed comes from here. Pure functions.

export const RUN = 12, STILL = 3.6;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const cursor = (c, T) => T * smooth(0.04, 0.88, U(c));

export const L = 10e-3, C = 1e-6, V0 = 10;                 // H, F, V (the capacitor's starting voltage)
export const W0 = 1 / Math.sqrt(L * C) / 1000;             // ω₀ in 1/ms: 10
export const alphaOf = R => R / (2 * L) / 1000;            // α in 1/ms
export const R_CRIT = 2 * Math.sqrt(L / C);                // 200 Ω
export const R_OVER = 250, R_UNDER = 56;
export const CASES = [R_OVER, R_CRIT, R_UNDER];
export const T_END = 2;                                    // ms shown on every graph

// the two roots of s² + 2αs + ω₀² = 0: real [s1, s2] (s1 the slower), or complex −α ± jω_d
export const roots = R => { const a = alphaOf(R), d = a * a - W0 * W0;
  return d >= 0 ? { a, re: [-a + Math.sqrt(d), -a - Math.sqrt(d)], im: 0 } : { a, re: [-a, -a], im: Math.sqrt(-d) }; };
export const kind = R => { const d = alphaOf(R) ** 2 - W0 ** 2; return Math.abs(d) < 1e-9 ? "críticamente amortiguado" : d > 0 ? 'overdamped' : 'underdamped'; };

// the natural response with v(0) = V0 and i(0) = 0, so dv/dt(0) = 0
export function coeffs(R) {
  const { a, re, im } = roots(R), d = a * a - W0 * W0;
  if (Math.abs(d) < 1e-9) return { type: 'c', a, B1: V0, B2: a * V0 };
  if (d > 0) { const [s1, s2] = re; return { type: 'o', s1, s2, A1: V0 * s2 / (s2 - s1), A2: -V0 * s1 / (s2 - s1) }; }
  return { type: 'u', a, wd: im, B1: V0, B2: a * V0 / im };
}
export const vNat = (R, t) => { const k = coeffs(R);
  if (k.type === 'o') return k.A1 * Math.exp(k.s1 * t) + k.A2 * Math.exp(k.s2 * t);
  if (k.type === 'c') return (k.B1 + k.B2 * t) * Math.exp(-k.a * t);
  return Math.exp(-k.a * t) * (k.B1 * Math.cos(k.wd * t) + k.B2 * Math.sin(k.wd * t)); };
// the current into the capacitor's + plate, C dv/dt: with C in µF and t in ms it comes out in mA
export const iNat = (R, t, h = 1e-5) => C * 1e6 * (vNat(R, t + h) - vNat(R, t - h)) / (2 * h);

// the underdamped case worked in the text: α = 2.8, ω_d = 9.6 (1/ms)
export const UND = coeffs(R_UNDER);
export const T_D = 2 * Math.PI / UND.wd;                    // ms per ring
export const F_D = 1 / T_D;                                 // kHz

// the roots as R sweeps 0 → 300 Ω and back
export const R_MAX = 300;
export const rSweep = c => R_MAX * wave(c);

// the step response: the switch connects 10 V to the uncharged series RLC (R = 120 Ω)
export const VS = 10;
export const vStep = t => VS * (1 - vNat(R_UNDER, t) / V0);
export const T_PEAK = Math.PI / UND.wd;                     // ms, the first peak
export const V_PEAK = vStep(T_PEAK);
export const OVERSHOOT = (V_PEAK - VS) / VS;

// energy, underdamped natural response: ½Cv² and ½Li², in µJ
export const wC = t => 0.5 * C * vNat(R_UNDER, t) ** 2 * 1e6;
export const wL = t => 0.5 * L * (iNat(R_UNDER, t) / 1000) ** 2 * 1e6;
export const W_TOTAL = 0.5 * C * V0 ** 2 * 1e6;            // 50 µJ
