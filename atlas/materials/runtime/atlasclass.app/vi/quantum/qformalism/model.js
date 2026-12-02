// The formalism: every number the pages quote and the figure draws. Each scene reads one clock (seconds), looped by its
// own run; everything that moves closes on that run.
import { HBAR_EV, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { clamp01, ease, phase, frac, smooth, sweep };
const TAU = Math.PI * 2;

// ---------- 5.1 a state as a vector: |ψ⟩ = (1, 2, 3)/√14 in an orthonormal basis ----------
export const PSI = [1, 2, 3].map(x => x / Math.sqrt(14));
export const PROBS = PSI.map(c => c * c);                                   // 1/14, 4/14, 9/14
export const PHI = [1, 1, 0].map(x => x / Math.SQRT2);                       // a second state, (|1⟩ + |2⟩)/√2
export const OVERLAP = PSI.reduce((s, c, i) => s + c * PHI[i], 0);           // ⟨φ|ψ⟩ = 3/√28
export const OVERLAP2 = OVERLAP ** 2;                                        // the chance of finding φ in ψ
export const VEC = { run: 16, wob: 0.18 };
// the drawn state wanders a little around (1, 2, 3)/√14 and back, so its components visibly trade
export function vecAt(c) {
  const a = TAU * phase(c, VEC.run) / VEC.run, w = VEC.wob;
  const v = [PSI[0] + w * Math.cos(a), PSI[1] + w * Math.sin(a), PSI[2] - w * 0.5 * Math.sin(a)];
  const n = Math.hypot(...v); return v.map(x => x / n);
}

// ---------- 5.2 a Hermitian operator: A = [[2, 1], [1, 2]] ----------
export const A = [[2, 1], [1, 2]];
export const EIG = [{ val: 3, vec: [1 / Math.SQRT2, 1 / Math.SQRT2] }, { val: 1, vec: [1 / Math.SQRT2, -1 / Math.SQRT2] }];
export const apply = (m, v) => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]];
export const HERM = { run: 16 };
export const hermTh = c => TAU * phase(c, HERM.run) / HERM.run;              // the test vector's angle

// ---------- 5.3 measurement: |ψ⟩ = (√3/2)|a₁⟩ + (1/2)|a₂⟩ for the operator above (a₁ = 3, a₂ = 1) ----------
export const MS = { th: 30 };                                               // degrees from |a₁⟩
export const P1 = Math.cos(MS.th * Math.PI / 180) ** 2, P2 = 1 - P1;         // 0.75, 0.25
export const MEAN_A = P1 * EIG[0].val + P2 * EIG[1].val;                     // ⟨A⟩ = 2.5
export const SIG_A = Math.sqrt(P1 * EIG[0].val ** 2 + P2 * EIG[1].val ** 2 - MEAN_A ** 2);
export const TRIAL = { run: 24, n: 12 };                                    // 12 fresh copies a run, 2 s each
// each trial's outcome, drawn once (seeded) with probability P1 for a₁
let seed = 77;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const OUTCOMES = Array.from({ length: TRIAL.n }, () => (rand() < P1 ? 0 : 1));
export function trialAt(c) {
  const t = phase(c, TRIAL.run) / (TRIAL.run / TRIAL.n), k = Math.floor(t), u = t - k;
  const done = OUTCOMES.slice(0, k + (u > 0.55 ? 1 : 0));
  return { k, u, snap: smooth(0.35, 0.55, u), out: OUTCOMES[k], n1: done.filter(o => o === 0).length, n: done.length };
}

// ---------- 5.4 commutators: rotations about x and z, in two orders ----------
export const ROT = { run: 14 };
// phase 1 turns 90° about the first axis, phase 2 about the second; then a hold, then back to the start
export function rotAt(c) {
  const u = phase(c, ROT.run) / ROT.run;
  return { a: smooth(0.08, 0.3, u) * (1 - smooth(0.88, 0.98, u)), b: smooth(0.36, 0.58, u) * (1 - smooth(0.88, 0.98, u)) };
}
// hydrogen's 2p state: lifetime and the natural width of its line, ΔE ≈ ħ/τ
export const TAU2P = 1.596e-9;                                               // s
export const WIDTH_EV = HBAR_EV / TAU2P;
export const WIDTH_HZ = 1 / (TAU * TAU2P);

// ---------- 5.5 Ehrenfest: a coherent state swings like the classical ball (ξ units, ħω = 1) ----------
export const EH = { run: 12, x0: 2.4 };
export const ehX = c => EH.x0 * Math.cos(TAU * phase(c, EH.run) / EH.run);
export const ehRho = (x, c) => Math.exp(-((x - ehX(c)) ** 2)) / Math.sqrt(Math.PI);   // |ψ|², the ground state's shape
