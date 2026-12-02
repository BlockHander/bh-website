// Quantum mechanics: the constants and the functions every chapter of the book reads (the models, the figures, the
// practice questions and their checks). No three.js here, so node can import it too. Constants are CODATA 2018 (h, e
// and c are exact by definition since the 2019 SI); energies in eV, lengths in nm unless a name says otherwise.
const TAU = Math.PI * 2;

// ---------- the clock helpers every model.js uses ----------
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;                        // seconds into the current loop
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;   // a → b → a once every p seconds

// ---------- constants ----------
export const H = 6.62607015e-34;          // J·s (exact)
export const HBAR = 1.054571817e-34;      // J·s
export const EV = 1.602176634e-19;        // J (exact)
export const C = 2.99792458e8;            // m/s (exact)
export const ME = 9.1093837015e-31;       // kg
export const MP = 1.67262192369e-27;      // kg
export const H_EV = H / EV;               // 4.136e-15 eV·s
export const HBAR_EV = HBAR / EV;         // 6.582e-16 eV·s
export const HC = H * C / EV * 1e9;       // 1239.84 eV·nm
export const HBARC = HBAR * C / EV * 1e9; // 197.327 eV·nm
export const MEC2 = ME * C * C / EV;      // 510 999 eV
export const HB2M = HBARC ** 2 / (2 * MEC2);   // ħ²/2mₑ = 0.0381 eV·nm²: an electron's E = HB2M·k² (k in nm⁻¹)
export const A0 = 0.0529177211;           // nm, the Bohr radius
export const RY = 13.605693;              // eV, ħ²/(2mₑa₀²): hydrogen's binding energy with an infinitely heavy nucleus
export const MU_B = 5.7883818060e-5;      // eV/T, the Bohr magneton
export const KB = 8.617333262e-5;         // eV/K
export const GAMMA_E = 1.76085963e11;     // rad/(s·T), the electron's gyromagnetic ratio (magnitude)

// ---------- the infinite square well, width L, 0 < x < L ----------
export const wellE = (n, L, hb2m = HB2M) => n * n * Math.PI ** 2 * hb2m / (L * L);
export const wellPhi = (n, x, L) => (x <= 0 || x >= L ? 0 : Math.sqrt(2 / L) * Math.sin(n * Math.PI * x / L));
// probability of finding the particle in state n between 0 and a
export const wellP = (n, a, L) => a / L - Math.sin(2 * n * Math.PI * a / L) / (2 * n * Math.PI);

// ---------- the harmonic oscillator, in ξ = x/√(ħ/mω): φₙ(ξ) = Hₙ(ξ)e^(−ξ²/2)/√(2ⁿn!√π) ----------
export function hermite(n, x) { let a = 1, b = 2 * x; if (n === 0) return 1; for (let k = 1; k < n; k++) [a, b] = [b, 2 * x * b - 2 * k * a]; return b; }
const fact = n => (n < 2 ? 1 : n * fact(n - 1));
export const hoPhi = (n, x) => hermite(n, x) * Math.exp(-x * x / 2) / Math.sqrt(2 ** n * fact(n) * Math.sqrt(Math.PI));
// the error function (Abramowitz and Stegun 7.1.26, good to 1.5 × 10⁻⁷)
export function erf(x) {
  const s = Math.sign(x), a = Math.abs(x), t = 1 / (1 + 0.3275911 * a);
  return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a));
}
// the ground state's chance of being found beyond the classical turning points ξ = ±1
export const HO_OUTSIDE = 1 - erf(1);

// ---------- the finite square well: depth V0, width L (an electron unless hb2m says otherwise) ----------
// bound states from z tan z = √(z0² − z²) (even) and −z cot z = √(z0² − z²) (odd), z = kL/2; energies above the bottom
export function finiteWell(V0, L, hb2m = HB2M) {
  const z0 = (L / 2) * Math.sqrt(V0 / hb2m), out = [];
  const solve = (g, a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
  for (let j = 0; j * Math.PI / 2 < z0; j++) {
    const a = j * Math.PI / 2 + 1e-9, b = Math.min((j + 1) * Math.PI / 2 - 1e-9, z0);
    const g = j % 2 === 0 ? z => z * Math.tan(z) - Math.sqrt(Math.max(z0 * z0 - z * z, 0)) : z => -z / Math.tan(z) - Math.sqrt(Math.max(z0 * z0 - z * z, 0));
    if (g(a) * g(b) > 0) continue;
    const z = solve(g, a, b);
    out.push({ z, E: hb2m * (2 * z / L) ** 2, k: 2 * z / L, kappa: Math.sqrt(Math.max(z0 * z0 - z * z, 0)) * 2 / L, even: j % 2 === 0 });
  }
  return { z0, states: out };
}
// one bound state's (unnormalized) wave function, the well centered on 0
export function finitePhi(st, x, L) {
  const h = L / 2, inside = st.even ? Math.cos(st.k * x) : Math.sin(st.k * x);
  if (Math.abs(x) <= h) return inside;
  const edge = st.even ? Math.cos(st.k * h) : Math.sin(st.k * h) * Math.sign(x);
  return edge * Math.exp(-st.kappa * (Math.abs(x) - h));
}

// ---------- steps and barriers (an electron; E and V0 in eV, widths in nm) ----------
export const kOf = (E, hb2m = HB2M) => Math.sqrt(E / hb2m);                        // nm⁻¹
export const stepR = (E, V0) => { const k1 = kOf(E), k2 = kOf(E - V0); return ((k1 - k2) / (k1 + k2)) ** 2; };   // E > V0
// the exact transmission through a rectangular barrier of height V0 and width a, for E < V0 (and E > V0)
export function barrierT(E, V0, a, hb2m = HB2M) {
  if (E < V0) { const ka = Math.sqrt((V0 - E) / hb2m) * a; return 1 / (1 + V0 * V0 * Math.sinh(ka) ** 2 / (4 * E * (V0 - E))); }
  const ka = Math.sqrt((E - V0) / hb2m) * a; return 1 / (1 + V0 * V0 * Math.sin(ka) ** 2 / (4 * E * (E - V0)));
}
export const kappaOf = (V0, E, hb2m = HB2M) => Math.sqrt((V0 - E) / hb2m);         // decay constant, nm⁻¹

// ---------- a free Gaussian packet, in units ħ = m = 1: width σ at t = 0, mean momentum k0, centered on x0 ----------
// returns [Re ψ, Im ψ] (normalized)
export function packet(x, t, { s = 1, k0 = 0, x0 = 0 } = {}) {
  const X = x - x0, tau = t / (2 * s * s), d = 1 + tau * tau;
  // exponent N/(1 + iτ), N = −X²/4σ² + i(k0X − k0²t/2)
  const nr = -X * X / (4 * s * s), ni = k0 * X - k0 * k0 * t / 2;
  const er = (nr + ni * tau) / d, ei = (ni - nr * tau) / d;
  // prefactor (2πσ²)^(−1/4) (1 + iτ)^(−1/2)
  const mag = (2 * Math.PI * s * s) ** -0.25 * d ** -0.25, arg = -Math.atan(tau) / 2, m = mag * Math.exp(er);
  return [m * Math.cos(ei + arg), m * Math.sin(ei + arg)];
}
export const packetWidth = (t, s = 1) => s * Math.sqrt(1 + (t / (2 * s * s)) ** 2);

// ---------- hydrogen ----------
export const hE = n => -RY / (n * n);                                               // eV (infinite nuclear mass)
export const MU_RED = 1 / (1 + ME / MP);                                            // the reduced-mass factor, 0.99946
export const hEr = n => hE(n) * MU_RED;                                             // eV, with the proton's recoil
// radial functions R_nℓ(r), r in units of a₀ (normalized so ∫R²r²dr = 1)
export function hR(n, l, r) {
  const e = Math.exp;
  if (n === 1) return 2 * e(-r);
  if (n === 2 && l === 0) return (1 / Math.sqrt(2)) * (1 - r / 2) * e(-r / 2);
  if (n === 2 && l === 1) return (1 / Math.sqrt(24)) * r * e(-r / 2);
  if (n === 3 && l === 0) return (2 / Math.sqrt(27)) * (1 - 2 * r / 3 + 2 * r * r / 27) * e(-r / 3);
  if (n === 3 && l === 1) return (8 / (27 * Math.sqrt(6))) * r * (1 - r / 6) * e(-r / 3);
  if (n === 3 && l === 2) return (4 / (81 * Math.sqrt(30))) * r * r * e(-r / 3);
  throw new Error(`hR: n = ${n}, l = ${l}`);
}
export const hP = (n, l, r) => r * r * hR(n, l, r) ** 2;                          // radial probability density
// ⟨r⟩ = (a₀/2)[3n² − ℓ(ℓ+1)]
export const hRmean = (n, l) => (3 * n * n - l * (l + 1)) / 2;

// ---------- angular momentum ----------
export const Lmag = l => Math.sqrt(l * (l + 1));                                  // |L| in units of ħ
export const coneAngle = (l, m) => Math.acos(m / Lmag(l)) * 180 / Math.PI;        // degrees from the z-axis

// ---------- spin ½ ----------
// probability that a spin prepared along the angle a (from +z, in the x–z plane) is found up along b
export const upProb = (a, b) => Math.cos((a - b) / 2) ** 2;
// the singlet's correlation E(a, b) = −cos(a − b); CHSH S at the best angles is 2√2
export const singletE = (a, b) => -Math.cos(a - b);
export const chsh = (a, a2, b, b2) => Math.abs(singletE(a, b) - singletE(a, b2) + singletE(a2, b) + singletE(a2, b2));
