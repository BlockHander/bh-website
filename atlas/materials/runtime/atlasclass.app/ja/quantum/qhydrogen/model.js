// The hydrogen atom: every number the pages quote and the figure draws. Each scene reads one clock (seconds), looped by
// its own run. Physics and constants from ../qm.js; energies include the proton's recoil (the reduced mass).
import { HC, A0, RY, hE, hEr, MU_RED, hR, hP, hRmean, Lmag, coneAngle, clamp01, ease, phase, frac, smooth, sweep } from '../qm.js';
export { MU_RED, hEr, hE, clamp01, ease, phase, frac, smooth, sweep, hR, hP, hRmean, Lmag, coneAngle, A0, RY, HC };
const TAU = Math.PI * 2;

// ---------- 6.2 angular momentum: ℓ = 2, its five cones ----------
export const ANG = { l: 2, m: 1, run: 12 };
export const L_MAG = Lmag(ANG.l);                                         // √6 = 2.449 (units of ħ)
export const CONES = [2, 1, 0, -1, -2].map(m => ({ m, deg: coneAngle(ANG.l, m) }));
export const angPhi = c => TAU * phase(c, ANG.run) / ANG.run;             // L turns once round its cone a run
export const angM = c => [2, 1, 0, -1, -2][Math.floor(phase(c, ANG.run * 5) / ANG.run)];   // each cone takes a turn

// ---------- 6.3 energy levels and lines ----------
export const LEV = [1, 2, 3, 4, 5].map(hEr);                               // eV
export const E_INF = [1, 2, 3].map(hE);                                    // the same without the recoil
export const line = (a, b) => HC / (hEr(a) - hEr(b));                      // nm, for a drop a → b (a > b), in vacuum
export const LY_A = line(2, 1), H_A = line(3, 2), H_B = line(4, 2), PA_A = line(4, 3);
export const ALPHA_FS = 1 / 137.035999;                                    // the fine-structure constant
export const ION = -LEV[0];
// the loop, one jump each 3 s: 1s is lifted to 4p by an ultraviolet photon, then falls 4p → 3d (infrared, Paschen α),
// 3d → 2p (red, Hα) and 2p → 1s (ultraviolet, Lyman α): every step changes ℓ by one
export const SEQ = [[1, 0], [4, 1], [3, 2], [2, 1], [1, 0]];
export const SPEC = { run: 12, step: 3, jump: [0.8, 1.4] };
export function specAt(c) {
  const t = phase(c, SPEC.run), k = Math.floor(t / SPEC.step), w = t - k * SPEC.step;
  const [a, b] = [SEQ[k], SEQ[k + 1]], u = smooth(SPEC.jump[0], SPEC.jump[1], w);
  return { k, w, u, from: a, to: b, n: a[0] + (b[0] - a[0]) * u, l: a[1] + (b[1] - a[1]) * u, absorb: k === 0 };
}
export const ABS_41 = HC / (hEr(4) - hEr(1));                               // nm, the photon that lifts it

// ---------- 6.4 radial probability ----------
export const STATES = [[1, 0, '1s'], [2, 0, '2s'], [2, 1, '2p'], [3, 0, '3s'], [3, 1, '3p'], [3, 2, '3d']];
export const PEAK_1S = 1;                                                  // a₀
export const MEAN_1S = hRmean(1, 0);                                       // 1.5 a₀
export const IN_A0 = 1 - 5 * Math.exp(-2);                                 // ∫₀^a₀ 4r²e^(−2r) dr: P(r < a₀) in 1s
export const NODE_2S = 2;                                                  // a₀
export const RAD = { run: 18 };
export const radR = c => sweep(c, 0, 14, RAD.run);                        // a marker sweeps out along r
export const cumP = (n, l, R) => { let s = 0; const d = 0.002; for (let r = 0; r < R; r += d) s += hP(n, l, r + d / 2) * d; return s; };

// ---------- 6.5 orbitals: points where the electron may be found, drawn once (seeded) from |ψ|² ----------
let seed = 9137;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// |ψ|² up to a constant, with z the axis: 1s, 2p_z, 3d_z²
const DENS = {
  s1: (r, ct) => Math.exp(-2 * r),
  p2: (r, ct) => r * r * Math.exp(-r) * ct * ct,
  d3: (r, ct) => r ** 4 * Math.exp(-2 * r / 3) * (3 * ct * ct - 1) ** 2,
};
const RMAX = { s1: 4, p2: 11, d3: 22 }, MAXD = { s1: 1, p2: 4 * Math.exp(-2), d3: 4 * 6 ** 4 * Math.exp(-4) };
export const CLOUD_N = 900;
export const CLOUDS = Object.fromEntries(Object.keys(DENS).map(k => {
  const out = [];
  while (out.length < CLOUD_N) {
    const x = (rand() * 2 - 1) * RMAX[k], y = (rand() * 2 - 1) * RMAX[k], z = (rand() * 2 - 1) * RMAX[k], r = Math.hypot(x, y, z);
    if (r > RMAX[k] || r < 1e-6) continue;
    if (rand() * MAXD[k] * 1.05 < DENS[k](r, z / r)) out.push([x, y, z]);
  }
  return [k, out];
}));
export const ORB = { run: 24 };
export const orbTurn = c => TAU * phase(c, ORB.run) / ORB.run;            // the clouds turn once about their axis a run
