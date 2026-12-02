// Spin and entanglement: every number the pages quote and the figure draws. Each scene reads one clock (seconds),
// looped by its own run. Physics and constants from ../qm.js.
import { MU_B, EV, GAMMA_E, upProb, singletE, chsh, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { MU_B, GAMMA_E, upProb, singletE, chsh, clamp01, ease, phase, frac, smooth, sweep };
const TAU = Math.PI * 2;
// a fixed stream of random numbers, one per index (so loops replay the same atoms)
const hash = i => { let x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

// ---------- 7.1 Stern–Gerlach: a silver atom's moment is μ_B, up or down ----------
export const U = 1.66053906660e-27;                      // kg, atomic mass unit
export const AG = { m: 107.8682 * U, G: 1000, v: 500, L: 0.035 };   // a worked example: 10 T/cm gradient, 500 m/s, 3.5 cm of magnet
export const MU_B_J = MU_B * EV;                         // 9.274e-24 J/T
export const SG_F = MU_B_J * AG.G;                       // N, the force on one atom
export const SG_A = SG_F / AG.m;                         // m/s²
export const SG_T = AG.L / AG.v;                         // s in the magnet
export const SG_Z = 0.5 * SG_A * SG_T ** 2;              // m, the deflection at the magnet's end, each way
export const SG = { run: 12, n: 80, period: 3 };         // 80 atoms a run, each takes 3 s to cross
// atom i: when it leaves the oven (s into the run), and whether it goes up (+1) or down (−1)
export const sgAtom = i => ({ t0: (i / SG.n) * SG.run, s: hash(i) < 0.5 ? 1 : -1, j: hash(i + 500) - 0.5, k: hash(i + 900) - 0.5 });
export const sgCount = c => Math.floor(phase(c, SG.run) / SG.run * SG.n);   // atoms launched so far this run

// ---------- 7.2 sequential Stern–Gerlach: z, then x, then z again ----------
export const SEQ = { run: 8, n: 64 };
// each atom: where it goes at each box (1 = the upper exit); the first two boxes block their lower exit
export const seqAtom = i => ({ t0: (i / SEQ.n) * SEQ.run, a: hash(i + 1300) < 0.5, b: hash(i + 1700) < 0.5, c: hash(i + 2100) < 0.5 });
export const SEQ_FR = [1, 1 / 2, 1 / 4, 1 / 8, 1 / 8];   // in, after z, after x, then z up and z down

// ---------- 7.3 spin in a magnetic field: precession at the Larmor frequency ----------
export const BLOCH = { th: 60, run: 8 };                 // the spin's tilt from +z (degrees); one turn per 8 s
export const P_UP = upProb(BLOCH.th * Math.PI / 180, 0);  // cos²(30°) = 0.75
export const blochPhi = c => TAU * phase(c, BLOCH.run) / BLOCH.run;
export const F_E = GAMMA_E / TAU;                        // Hz per tesla, the electron: 28.0 GHz/T
export const GAMMA_P = 2.6752218744e8;                   // rad/(s·T), the proton
export const F_P = GAMMA_P / TAU;                        // 42.58 MHz/T
export const MRI = [1.5, 3].map(B => B * F_P);           // Hz in 1.5 T and 3 T scanners

// ---------- 7.4 two identical particles in a box (states 1 and 2): symmetric or antisymmetric ----------
const phi = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x);
export const pairD = (x1, x2, sign) => 0.5 * (phi(1, x1) * phi(2, x2) + sign * phi(2, x1) * phi(1, x2)) ** 2;   // |ψ±|²
export const OVL = 4 / (3 * Math.PI);                    // ∫₀^½ φ₁φ₂ dx
export const BOTH_LEFT = { dist: 0.25, bose: 0.25 + OVL ** 2, fermi: 0.25 - OVL ** 2 };
export const PAIR = { run: 10 };
export const pairS = c => sweep(c, 0.02, 0.98, PAIR.run);          // a pair of equal positions x₁ = x₂ slides along the diagonal

// ---------- 7.5 entanglement: singlet pairs, measured along a (Alice) and b (Bob) ----------
export const BELL = { run: 24, period: 1.5 };            // a pair every 1.5 s; Bob's analyzer swings 0 → 180° → 0 a run
export const bobDeg = c => sweep(c, 0, 180, BELL.run);
// pair k (launched at k·period): Alice's result A = ±1, and Bob's, which agrees with probability sin²(θ/2)
export function bellPair(k, deg) {
  const A = hash(k + 3100) < 0.5 ? 1 : -1, same = hash(k + 4700) < Math.sin(deg * Math.PI / 360) ** 2;
  return { A, B: same ? A : -A };
}
export const E_Q = deg => singletE(0, deg * Math.PI / 180);       // −cos θ
export const E_LHV = deg => -1 + 2 * deg / 180;                    // the simplest local model: a straight line
const r = d => d * Math.PI / 180;
export const S_Q = chsh(r(0), r(90), r(45), r(135));               // 2√2
