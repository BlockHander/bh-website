// Eigenvalues model: every matrix, eigenvector, orbit and number the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are arrays of rows.

// ---------- the clock ----------
export const RUN = { open: 14, eig: 12, char: 14, diag: 12, cplx: 16, markov: 16 };
export const STILL = { open: 0.125, eig: 0.45, char: 0.3, diag: 0.45, cplx: 0.7, markov: 0.75 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const hold = (u, a = 0.05, b = 0.35, c = 0.65, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));
const TAU = 2 * Math.PI;

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const sub = (u, v) => u.map((x, i) => x - v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const norm = v => Math.hypot(...v), unit = v => scale(1 / norm(v), v);
export const tr = A => A[0].map((_, j) => A.map(r => r[j]));
export const mul = (A, B) => A.map(r => tr(B).map(c => dot(r, c)));
export const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
export const inv2 = A => { const d = det2(A); return [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]; };
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I2 = [[1, 0], [0, 1]];
export const ang = v => Math.atan2(v[1], v[0]);

// ---------- the chapter's matrix: eigenvalues 5 and 2 ----------
export const A = [[4, 1], [2, 3]];
export const L1 = 5, V1 = [1, 1], L2 = 2, V2 = [1, -2];               // A v₁ = 5 v₁, A v₂ = 2 v₂
export const TR = A[0][0] + A[1][1], DET = det2(A);                    // 7 and 10: λ² − 7λ + 10
export const charP = l => l * l - TR * l + DET;
export const minusL = l => [[A[0][0] - l, A[0][1]], [A[1][0], A[1][1] - l]];

// opener: x round the unit circle, and Ax
export const circ = u => [Math.cos(TAU * u), Math.sin(TAU * u)];
export const CIRCLE = Array.from({ length: 96 }, (_, i) => circ(i / 96));
export const ELLIPSE = CIRCLE.map(p => app(A, p));
// the angle between x and Ax, in degrees (0 on an eigenvector)
export const turn = x => { let d = (ang(app(A, x)) - ang(x)) * 180 / Math.PI; while (d > 180) d -= 360; while (d < -180) d += 360; return d; };

// 5.1: a fan of unit vectors carried part way to A·v and back
export const FAN = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]);
export const EIG = [unit(V1), scale(-1, unit(V1)), unit(V2), scale(-1, unit(V2))];
export const eigAt = u => lerpM(I2, A, hold(u));

// 5.2: λ sliding from 0 to 6; the parallelogram on the columns of A − λI has signed area p(λ)
export const LMAX = 6;
export const lamAt = u => LMAX * (0.5 - 0.5 * Math.cos(TAU * u));
export const PGRAPH = Array.from({ length: 61 }, (_, i) => [i / 10, charP(i / 10)]);

// 5.3: A = P D P⁻¹ with the eigenvectors as P's columns
export const P = [[V1[0], V2[0]], [V1[1], V2[1]]], D = [[L1, 0], [0, L2]], PI = inv2(P);
export const CELL = 0.5;                                              // the eigen-cell drawn: ½v₁ by ½v₂
export const diagAt = u => lerpM(I2, A, hold(u));

// 5.4: a rotation-scaling matrix: eigenvalues a ± bi, |λ| = r, angle φ
export const CA = 0.8, CB = 0.5, C = [[CA, -CB], [CB, CA]];
export const CR = Math.hypot(CA, CB), CPHI = Math.atan2(CB, CA) * 180 / Math.PI;   // 0.943…, 32.0°
export const X0 = [3, 0], STEPS = 14;
export const ORBIT = (() => { const o = [X0]; for (let k = 0; k < STEPS; k++) o.push(app(C, o.at(-1))); return o; })();
export const orbitAt = u => Math.min(STEPS, Math.floor(smooth(0.03, 0.85, u) * (STEPS + 1)));      // how many steps are shown

// 5.5: tomorrow's weather from today's: a Markov chain (columns sum to 1)
export const MK = [[0.9, 0.5], [0.1, 0.5]];
export const Q = [5 / 6, 1 / 6], L_2 = MK[0][0] + MK[1][1] - 1;      // the steady state; the other eigenvalue, 0.4
export const S0 = [0, 1], DAYS = 8;
export const STATES = (() => { const o = [S0]; for (let k = 0; k < DAYS; k++) o.push(app(MK, o.at(-1))); return o; })();
export const dayAt = u => Math.min(DAYS, Math.floor(smooth(0.03, 0.8, u) * (DAYS + 1)));
