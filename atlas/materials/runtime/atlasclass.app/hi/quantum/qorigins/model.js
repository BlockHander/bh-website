// The quantum idea: every number the pages quote and the figure draws. Each scene reads one clock (seconds), looped by
// its own run; everything that moves within a scene closes on that run. Constants come from ../qm.js (CODATA 2018).
import { H, HBAR, EV, C, ME, H_EV, HC, KB, HB2M, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { clamp01, ease, phase, frac, smooth, sweep, H, HBAR, EV, C, ME, H_EV, HC, KB, HB2M };
const TAU = Math.PI * 2;

// ---------- 1.1 Planck's quantum: the blackbody spectrum against the classical prediction ----------
export const WIEN = 2.897771955e-3;                                        // m·K
export const SUN = { T: 5800, lam: 500 };                                  // K; the 500 nm mode, near the Sun's peak
export const SUN_PEAK = WIEN / SUN.T * 1e9;                                // 499.6 nm
export const SUN_HF = HC / SUN.lam, SUN_KT = KB * SUN.T;                   // eV
export const SUN_X = SUN_HF / SUN_KT;                                      // hf/kT
export const SUN_AVG = SUN_HF / Math.expm1(SUN_X);                         // Planck's average energy of that mode, eV
export const SUN_RATIO = SUN_KT / SUN_AVG;                                 // how far the classical kT overshoots
export const BB = { run: 16, lo: 4000, hi: 6000 };
export const bbT = c => sweep(c, BB.lo, BB.hi, BB.run);
// spectral radiance per wavelength (λ in nm), Planck's and the classical Rayleigh–Jeans, both relative to Planck's peak at BB.hi
const planck = (lam, T) => 1 / (lam ** 5 * Math.expm1(HC / (lam * KB * T)));
const rj = (lam, T) => KB * T / HC / lam ** 4;                             // the λ ≫ hc/kT limit of planck
const PEAK = planck(WIEN / BB.hi * 1e9, BB.hi);
export const bbI = (lam, T) => planck(lam, T) / PEAK;
export const rjI = (lam, T) => rj(lam, T) / PEAK;
// the energy ladder of one mode: rungs hf apart
export const LADDER = 5;

// ---------- 1.2 photons: the photoelectric effect and Compton's shift ----------
export const PE = { phi: 2.30, lam: 400, run: 16, fLo: 4.0e14, fHi: 9.5e14 };   // a hypothetical metal, eV; nm
export const PE_F0 = PE.phi / H_EV;                                        // threshold frequency, Hz
export const PE_LAM0 = HC / PE.phi;                                        // nm
export const PE_E = HC / PE.lam, PE_K = PE_E - PE.phi;                    // eV
export const PE_V = Math.sqrt(2 * PE_K * EV / ME);                          // fastest electron, m/s
export const kmax = f => H_EV * f - PE.phi;
export const peF = c => sweep(c, PE.fLo, PE.fHi, PE.run);
export const COMPTON = H / (ME * C) * 1e12;                                 // pm
export const CO = { th: 90 };
export const CO_SHIFT = COMPTON * (1 - Math.cos(CO.th * Math.PI / 180));    // pm

// ---------- 1.3 matter waves: Davisson and Germer ----------
// an electron accelerated through V volts: λ = h/√(2meV), in nm
export const lamV = V => HC / Math.sqrt(2 * (ME * C * C / EV) * V);
export const DG = { V: 54, d: 0.215, th: 50, run: 14 };                    // volts; nickel's surface row spacing, nm; degrees
export const DG_LAM = lamV(DG.V);                                           // 0.167 nm, de Broglie
export const DG_BRAGG = DG.d * Math.sin(DG.th * Math.PI / 180);             // 0.165 nm, from the peak's angle
export const DG_ERR = (DG_LAM - DG_BRAGG) / DG_BRAGG;
export const BALL = { m: 0.145, v: 40 };                                    // a baseball, kg and m/s
export const BALL_LAM = H / (BALL.m * BALL.v);                              // m
// the detector swings between 20° and 80°; what it counts (relative): a background falling with angle plus the 50° peak
export const dgTh = c => sweep(c, 20, 80, DG.run);
export const dgI = th => 0.35 * Math.exp(-(th - 10) / 45) + 0.62 * Math.exp(-(((th - DG.th) / 7.5) ** 2));

// ---------- 1.4 two slits, one electron at a time ----------
export const SL = { V: 600, d: 1.0e-6, D: 1.0 };                            // volts; slit spacing, m; screen distance, m
export const SL_LAM = lamV(SL.V);                                           // nm
export const SL_DY = SL_LAM * 1e-9 * SL.D / SL.d * 1e6;                     // fringe spacing, μm
export const DUAL = { run: 18, hits: 160, t0: 0.6, t1: 15.6 };
export const dualU = c => phase(c, DUAL.run);
export const dualN = c => Math.min(DUAL.hits, Math.floor(DUAL.hits * clamp01((dualU(c) - DUAL.t0) / (DUAL.t1 - DUAL.t0)) ** 2));
// the screen in figure units y: each slit alone gives a broad hump; the two amplitudes add with a phase k·y
export const one = (y, s) => Math.exp(-(((y - 0.35 * s) / 1.55) ** 2));     // |ψ₁|² (s = +1) or |ψ₂|² (s = −1)
export const both = y => { const a = Math.sqrt(one(y, 1)), b = Math.sqrt(one(y, -1)); return (a * a + b * b + 2 * a * b * Math.cos(5.2 * y)) / 4; };
export const sumOf = y => (one(y, 1) + one(y, -1)) / 4;

// ---------- 1.5 the uncertainty principle: a packet built from waves ----------
export const UN = { dx: 0.10 };                                             // nm, an electron held to an atom's size
export const UN_DP = HBAR / (2 * UN.dx * 1e-9);                             // kg·m/s
export const UN_DV = UN_DP / ME;                                            // m/s
export const UN_KE = HB2M * (1 / (2 * UN.dx)) ** 2;                         // (Δp)²/2m in eV: ħ²/(2m)·(1/2Δx)²
export const PK = { run: 16, sLo: 0.45, sHi: 1.6, k0: 6, waves: 15 };       // figure units: σ sweeps between sLo and sHi
export const pkS = c => sweep(c, PK.sHi, PK.sLo, PK.run);
export const pkSk = s => 1 / (2 * s);                                       // the spread in k of a Gaussian of width σ
// the packet as a sum of PK.waves plane waves, their amplitudes Gaussian in k around k0 (normalized to peak 1)
export function pkSum(x, s, t = 0) {
  const sk = pkSk(s), n = PK.waves, span = 3 * sk;
  let re = 0, norm = 0;
  for (let i = 0; i < n; i++) { const k = PK.k0 - span + 2 * span * i / (n - 1), a = Math.exp(-(((k - PK.k0) / sk) ** 2) / 4); re += a * Math.cos(k * x - t); norm += a; }
  return re / norm;
}
export const pkEnv = (x, s) => Math.exp(-x * x / (4 * s * s));             // |ψ|, the envelope
export const pkA = (k, s) => Math.exp(-(((k - PK.k0) / pkSk(s)) ** 2) / 4); // each wave's amplitude
export const pkPhase = c => TAU * 4 * phase(c, PK.run) / PK.run;            // the carrier drifts, closing on the run
