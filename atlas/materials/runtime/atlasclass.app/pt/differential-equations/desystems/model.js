// Linear systems model: every matrix, eigenvalue and trajectory in the chapter comes from here.
// Pure functions of the clock, no three.js.
import { orbit, eig2, linF, rk4, at } from '../ode.js';
export { eig2, linF };

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { spiral: 8, convert: 7, saddle: 7, node: 7, trdet: 2.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const grow = (c, end) => end * smooth(frac(c) / 0.8);

// trajectories of x′ = Ax from a ring of starting points (each run both ways), for drawing a portrait
export const ring = (n, r, phase = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(phase + 2 * Math.PI * i / n), r * Math.sin(phase + 2 * Math.PI * i / n)]);
export const portrait = (A, starts, T = 8) => starts.map(p => orbit(linF(A), p, T, T, 400, 50));
// one solution from p, as a table [t, x, y] for the moving point
export const flow = (A, p, T, n = 600) => rk4((t, [x, y]) => linF(A)(x, y), 0, p, T, n);
export const pos = (tab, t) => at(tab, t).slice(1);

// ---------- opener and 6.4 · complex eigenvalues: a spiral ----------
export const A_SP = [[-0.5, 1], [-1, -0.5]];                      // λ = −½ ± i
export const SP_P = [2.6, 0], SP_T = 9;
export const SP_TAB = flow(A_SP, SP_P, SP_T);

// ---------- 6.1 · a second-order equation as a system: y″ + 0.5y′ + 4y = 0 (chapter 3’s spring) ----------
export const A_CV = [[0, 1], [-4, -0.5]];
export const CV_P = [1, 0], CV_T = 12;
export const CV_TAB = flow(A_CV, CV_P, CV_T, 1200);

// ---------- 6.2 · a saddle: A = [[1, 1], [4, 1]], λ = 3, −1 ----------
export const A_SA = [[1, 1], [4, 1]];
export const SA_V = [[1, 2], [1, -2]];                            // eigenvectors for 3 and −1
export const SA_P = [-1.2, 2.6], SA_T = 1.1;                      // c₁ = 0.05, c₂ = −1.25: comes in along v₂, leaves along v₁
export const SA_TAB = flow(A_SA, SA_P, SA_T);

// ---------- 6.3 · a stable node: A = [[−3, √2], [√2, −2]], λ = −1, −4 ----------
export const R2 = Math.SQRT2;
export const A_NO = [[-3, R2], [R2, -2]];
export const NO_V = [[1, R2], [-R2, 1]];                          // eigenvectors for −1 (slow) and −4 (fast)
export const NO_P = [-2.6, 1.2], NO_T = 6;
export const NO_TAB = flow(A_NO, NO_P, NO_T);

// ---------- 6.5 · the trace–determinant plane ----------
// (T, D) goes round a loop through every region; the matrix [[T/2, 1], [T²/4 − D, T/2]] has that trace and determinant
export const tdAt = c => { const th = 2 * Math.PI * frac(c); return [3 * Math.cos(th), 1.5 + 2.5 * Math.sin(th)]; };
export const matOf = (T, D) => [[T / 2, 1], [T * T / 4 - D, T / 2]];
export function kindOf(T, D) {
  if (D < -1e-9) return 'saddle';
  const disc = T * T - 4 * D;
  if (Math.abs(T) < 0.08 && disc < 0) return 'center';
  if (disc < 0) return T < 0 ? "sorvedouro espiral" : "fonte espiral";
  return T < 0 ? "sorvedouro nodal" : "fonte nodal";
}
