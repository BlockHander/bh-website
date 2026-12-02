// The wave function: every number the pages quote and the figure draws. Each scene reads one clock (seconds), looped by
// its own run; everything that moves closes on that run. Physics and constants from ../qm.js.
import { H, HBAR, EV, ME, H_EV, HBAR_EV, HB2M, wellE, wellPhi, wellP, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { clamp01, ease, phase, frac, smooth, sweep, wellPhi, wellP, HBAR, H_EV, HB2M };
const TAU = Math.PI * 2;

// ---------- 2.1 Born's rule: the ground state of a well of width L (figure units: L = 1) ----------
export const L = 1;                                                    // nm, for the electron examples
export const BORN = { run: 14, a: 0.25 };                              // the worked probability: 0 to L/4
export const BORN_P = wellP(1, BORN.a, 1);                             // 1/4 − 1/2π = 0.0908
export const bornB = c => sweep(c, 0.08, 0.92, BORN.run);              // the shaded region's right edge sweeps
// normalizing ψ = A x(L − x): ∫ A²x²(L − x)² dx = A²L⁵/30, so A = √(30/L⁵)
export const NORM_A2 = 30;                                             // A²L⁵

// ---------- 2.2 expectation values: many measurements of x in the ground state ----------
export const MEAN = 0.5;                                               // ⟨x⟩/L
export const X2 = 1 / 3 - 1 / (2 * Math.PI ** 2);                      // ⟨x²⟩/L²
export const SIGMA = Math.sqrt(X2 - MEAN ** 2);                        // σx/L = 0.181
export const EXP = { run: 18, n: 400, bins: 20, t0: 0.6, t1: 15.4 };
let seed = 4021;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// measured positions, drawn once from |ψ₁|² by rejection (seeded)
export const SAMPLES = [];
while (SAMPLES.length < EXP.n) { const x = rand(), y = rand() * 2; if (y < 2 * Math.sin(Math.PI * x) ** 2) SAMPLES.push(x); }
export const expN = c => Math.min(EXP.n, Math.floor(EXP.n * clamp01((phase(c, EXP.run) - EXP.t0) / (EXP.t1 - EXP.t0)) ** 1.5));
export const hist = n => { const h = new Array(EXP.bins).fill(0); for (let i = 0; i < n; i++) h[Math.min(EXP.bins - 1, Math.floor(SAMPLES[i] * EXP.bins))]++; return h; };
export const runMean = n => (n ? SAMPLES.slice(0, n).reduce((s, x) => s + x, 0) / n : NaN);
export const runSigma = n => { if (n < 2) return NaN; const m = runMean(n); return Math.sqrt(SAMPLES.slice(0, n).reduce((s, x) => s + (x - m) ** 2, 0) / n); };

// ---------- 2.3 and 2.4 plane waves: momentum ħk, and the phase turning at ω = ħk²/2m ----------
export const PW = { lam: 0.5 };                                        // nm, the example electron
export const PW_K = TAU / PW.lam;                                      // nm⁻¹
export const PW_P = HBAR * PW_K * 1e9;                                 // kg·m/s
export const PW_E = HB2M * PW_K ** 2;                                  // eV
export const PW_V = PW_P / ME;                                         // m/s, the particle's speed
export const PW_W = PW_E / HBAR_EV;                                    // rad/s
export const PW_VPH = PW_W / (PW_K * 1e9);                             // m/s, the phase velocity: half the particle's
export const PLANE = { run: 12, k: 2 };                                // figure: k and 2k; the 2k wave turns 4 times as fast
export const planePh = (c, mult) => -TAU * mult * phase(c, PLANE.run) / PLANE.run;   // −ωt, closing on the run

// ---------- 2.5 stationary states and a superposition: an electron in a 1 nm well ----------
export const E1 = wellE(1, L), E2 = wellE(2, L), DE = E2 - E1;          // eV
export const PERIOD = H_EV / DE * 1e15;                                // fs: |Ψ|² repeats every h/(E₂ − E₁)
export const W21 = DE / HBAR_EV;                                       // rad/s
// ∫ x φ₁ φ₂ dx = −16L/9π², so for (φ₁ + φ₂)/√2: ⟨x⟩ = L/2 − (16L/9π²) cos ωt
export const XAMP = 16 / (9 * Math.PI ** 2);
// the figure's loop holds three beats: E₂ = 4E₁, so the beat (E₂ − E₁ = 3E₁) turns three times while the ground state turns once
export const SLOSH = { run: 18 };
export const sloshW = c => 3 * TAU * phase(c, SLOSH.run) / SLOSH.run;   // the beat's phase ωt
// Ψ(x, t) = [φ₁e^(−iE₁t/ħ) + φ₂e^(−iE₂t/ħ)]/√2, with ωt the beat's phase (E₁t/ħ = ωt/3)
export function psi12(x, wt) {
  const a = -wt / 3, b = -4 * wt / 3, p1 = wellPhi(1, x, 1), p2 = wellPhi(2, x, 1);
  return [(p1 * Math.cos(a) + p2 * Math.cos(b)) / Math.SQRT2, (p1 * Math.sin(a) + p2 * Math.sin(b)) / Math.SQRT2];
}
export const rho12 = (x, wt) => { const [r, i] = psi12(x, wt); return r * r + i * i; };
export const xMean = wt => 0.5 - XAMP * Math.cos(wt);
export const E_MEAN = (E1 + E2) / 2;
