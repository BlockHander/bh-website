// Bound states: every number the pages quote and the figure draws. Each scene reads one clock (seconds), looped by its own
// run; everything that moves closes on that run. Physics and constants from ../qm.js.
import { HBAR, HBARC, H_EV, HC, HB2M, MEC2, wellE, wellPhi, hoPhi, HO_OUTSIDE, finiteWell, finitePhi, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { clamp01, ease, phase, frac, smooth, sweep, wellPhi, hoPhi, finitePhi, HO_OUTSIDE, HC };
const TAU = Math.PI * 2;

// ---------- 3.1 the infinite square well ----------
export const L = 1.0;                                                     // nm, an electron
export const E = [1, 2, 3, 4].map(n => wellE(n, L));                      // eV
export const LAM21 = HC / (E[1] - E[0]);                                  // nm, the photon for 2 → 1
// a proton held in a nucleus-sized box, 10 fm: E₁ = π²(ħc)²/(2mₚc²L²), in MeV
export const MPC2 = 938.27208816;                                          // MeV
export const NUC = { L: 10 };                                              // fm
export const NUC_E1 = Math.PI ** 2 * HBARC ** 2 / (2 * MPC2 * NUC.L ** 2);   // ħc = 197.327 eV·nm = 197.327 MeV·fm
export const WELL = { run: 16 };
// each level's standing wave breathes as cos(n²ωt): the ground state once a run, the others n² times
export const wellBreath = (c, n) => Math.cos(TAU * n * n * phase(c, WELL.run) / WELL.run);

// ---------- 3.2 superposition and completeness ----------
// the worked state: ψ = √(30/L⁵) x(L − x); cₙ = 8√15/(nπ)³ for odd n, 0 for even
export const cPar = n => (n % 2 ? 8 * Math.sqrt(15) / (n * Math.PI) ** 3 : 0);
export const PAR_C1SQ = cPar(1) ** 2;                                       // 960/π⁶ = 0.9986
export const PAR_H = 10 / Math.PI ** 2;                                     // ⟨H⟩/E₁ = 5ħ²/(mL²) over π²ħ²/(2mL²)
// the figure's state: the particle spread evenly over the left half, ψ = √2 on (0, ½); cₙ = 2(1 − cos(nπ/2))/(nπ)
export const cHalf = n => 2 * (1 - Math.cos(n * Math.PI / 2)) / (n * Math.PI);
export const half = x => (x > 0 && x < 0.5 ? Math.SQRT2 : 0);
export const partial = (x, N) => { let s = 0; for (let n = 1; n <= N; n++) s += cHalf(n) * wellPhi(n, x, 1); return s; };
export const EXPAND = { run: 18, max: 12 };
// terms join one at a time, then the sum dissolves and starts again
export const expandN = c => Math.max(1, Math.min(EXPAND.max, 1 + Math.floor((phase(c, EXPAND.run) - 0.5) / 1.25)));
export const HALF_SUM = N => { let s = 0; for (let n = 1; n <= N; n++) s += cHalf(n) ** 2; return s; };

// ---------- 3.3 the finite square well: an electron, depth 2.00 eV, width 1.00 nm ----------
export const FW = { V0: 2.0, L: 1.0 };
export const FIN = finiteWell(FW.V0, FW.L);                                // z0 and its bound states
export const FIN_N = FIN.states.length;
export const FIN_DEPTH = FIN.states.map(s => 1 / s.kappa);                 // nm, how far each leaks into the wall
export const FIN_INF = [1, 2, 3].map(n => wellE(n, FW.L));                // the infinite well's, for comparison
// each bound state's peak, for drawing it at a common height
export const finPeak = st => { let m = 0; for (let x = -FW.L; x <= FW.L; x += 0.002) m = Math.max(m, Math.abs(finitePhi(st, x, FW.L))); return m; };
export const FIN_PEAKS = FIN.states.map(finPeak);
export const FIN_RUN = 16;
export const finBreath = (c, j) => Math.cos(TAU * (j + 1) * phase(c, FIN_RUN) / FIN_RUN);

// ---------- 3.4 the harmonic oscillator: levels (n + ½)ħω ----------
export const hoE = n => n + 0.5;                                           // in units of ħω
// carbon monoxide's vibration: 2143 cm⁻¹ (its fundamental absorption band)
export const CO = { nu: 2143, m1: 12.000, m2: 15.995 };                    // cm⁻¹; u
export const CO_HW = HC * 1e-7 * CO.nu;                                    // ħω in eV (hc in eV·cm × wavenumber)
export const CO_ZPE = CO_HW / 2;
export const CO_LAM = 1e4 / CO.nu;                                         // μm, the infrared photon it absorbs
export const U = 1.66053906660e-27;                                        // kg
export const CO_MU = CO.m1 * CO.m2 / (CO.m1 + CO.m2) * U;                  // kg, the reduced mass
export const CO_W = CO_HW / (HBAR / 1.602176634e-19);                      // rad/s
export const CO_X0 = Math.sqrt(HBAR / (CO_MU * CO_W)) * 1e12;              // pm, the ground state's length scale
export const OSC = { run: 18, top: 4 };
// the ladder: a climb 0 → 4 with a⁺, then back down with a⁻, one rung per stretch
export const LAD = { run: 18 };
export function ladderAt(c) {
  const t = phase(c, LAD.run) / LAD.run * 10, k = Math.floor(t), u = smooth(0.3, 0.8, t - k);
  if (k < 4) return { n: k + u, up: true, from: k };
  if (k === 4) return { n: 4, up: null, from: 4 };
  if (k < 9) return { n: 4 - (k - 5) - u, up: false, from: 4 - (k - 5) };
  return { n: 0, up: null, from: 0 };
}
export const hoBreath = (c, n) => Math.cos(TAU * (2 * n + 1) * phase(c, OSC.run) / OSC.run);   // frequency ∝ n + ½
