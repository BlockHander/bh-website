// Linear equations model: every line, plane and number the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Vectors are arrays, matrices arrays of rows.

// ---------- the clock: each scene loops on its own run (seconds); u = the fraction of the run gone ----------
export const RUN = { open: 12, cases: 10, rows: 14, cols: 10, span: 12, sols: 10, indep: 12 };
// the still a reader with reduced motion sees: the moment that best shows each idea
export const STILL = { open: 0.54, cases: 0.3, rows: 0.9, cols: 0.62, span: 0.3, sols: 0.3, indep: 0.6 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;   // 0 → 1 → 0 over one run
// in and out: 0 until a, up to 1 by b, held, down from c, 0 again by d
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const sub = (u, v) => u.map((x, i) => x - v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const lerp = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
export const det3 = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
// a square system by Cramer's rule (2 × 2 or 3 × 3): the figures only solve small systems with det ≠ 0
export function solve(A, b) {
  const D = A.length === 2 ? det2 : det3, d = D(A);
  return A.map((_, j) => D(A.map((r, i) => r.map((x, k) => k === j ? b[i] : x))) / d);
}
export const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
export const norm = v => Math.hypot(...v), unit = v => scale(1 / norm(v), v);

// ---------- opener: three planes meeting at one point ----------
// x₁ + x₂ + x₃ = 6, x₁ − x₂ + 2x₃ = 5, 2x₁ + x₂ − x₃ = 1: the solution is (1, 2, 3)
export const P3 = [[1, 1, 1], [1, -1, 2], [2, 1, -1]], B3 = [6, 5, 1];
export const X3 = solve(P3, B3);
// each plane slides along its normal and back (offsets in the right side), at its own harmonic, so the point moves
export const SLIDE = [1.2, 1.4, 1.1];
export const openB = u => B3.map((b, i) => b + SLIDE[i] * Math.sin(2 * Math.PI * (i === 1 ? 2 : 1) * u + i * 2.1) * (1 - smooth(0.42, 0.5, u) * (1 - smooth(0.58, 0.66, u))));
// two directions in each plane, for drawing its patch: perpendicular to its normal and to each other
export const inPlane = n => { const e = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], a = unit(cross(n, e)); return [a, unit(cross(n, a))]; };

// ---------- 1.1 three systems of two equations: one solution, none, infinitely many ----------
// each line a·x + b·y = c as [a, b, c]
export const CASES = [
  { L1: [1, 1, 3], L2: [1, -1, 1], kind: 'one' },        // meet at (2, 1)
  { L1: [1, 1, 3], L2: [1, 1, 1], kind: 'none' },        // parallel
  { L1: [1, 1, 3], L2: [2, 2, 6], kind: 'infinite' },    // the same line
];
export const CASE_X = solve([CASES[0].L1.slice(0, 2), CASES[0].L2.slice(0, 2)], [CASES[0].L1[2], CASES[0].L2[2]]);   // (2, 1)
// a point riding the first line x + y = 3, x from −0.5 to 4 and back
export const rideX = u => -0.5 + 4.5 * sweep(u);
export const onLine = (L, p) => Math.abs(L[0] * p[0] + L[1] * p[1] - L[2]) < 0.06;

// ---------- 1.2 row reduction: x + 2y = 5, 3x − y = 1 ----------
export const AUG = [[1, 2, 5], [3, -1, 1]];
export const ROWX = solve(AUG.map(r => r.slice(0, 2)), AUG.map(r => r[2]));     // (1, 2)
// the steps: R₂ ← R₂ − 3R₁, then R₂ ← −⅐R₂, then R₁ ← R₁ − 2R₂
export const STEP1 = [AUG[0], sub(AUG[1], scale(3, AUG[0]))];                    // [0, −7, −14]
export const STEP2 = [STEP1[0], scale(-1 / 7, STEP1[1])];                         // [0, 1, 2]
export const STEP3 = [sub(STEP2[0], scale(2, STEP2[1])), STEP2[1]];              // [1, 0, 1]
// the figure lerps the rows: first row 2 (to its echelon form), then row 1 (to reduced form), held, then back.
// Scaling row 2 by −⅐ draws the same line, so the figure keeps [0, −7, −14] for it (a lerp to [0, 1, 2] would pass 0 = 0).
export function rowsAt(u) {
  const a = smooth(0.08, 0.3, u), b = smooth(0.42, 0.64, u), back = smooth(0.84, 0.98, u);
  const r2 = lerp(AUG[1], STEP1[1], a), r1 = lerp(AUG[0], STEP3[0], b);
  return [lerp(r1, AUG[0], back), lerp(r2, AUG[1], back)];
}
export const rowStage = u => u < 0.08 || u > 0.92 ? "el sistema" : u < 0.36 ? "R₂ ← R₂ − 3R₁" : u < 0.7 ? "R₁ ← R₁ − 2R₂" : "reducido: x = 1, y = 2";

// ---------- 1.3 the column picture: x₁a₁ + x₂a₂ = b, the same system read down its columns ----------
export const A1 = [AUG[0][0], AUG[1][0]], A2 = [AUG[0][1], AUG[1][1]], BV = [AUG[0][2], AUG[1][2]];   // ⟨1, 3⟩, ⟨2, −1⟩, ⟨5, 1⟩
export const W = ROWX;                                                                               // weights 1 and 2
// the weights grow: x₁ first, then x₂, held, then both shrink away
export const wts = u => [W[0] * smooth(0.06, 0.3, u) * (1 - smooth(0.86, 0.98, u)), W[1] * smooth(0.36, 0.6, u) * (1 - smooth(0.86, 0.98, u))];

// ---------- 1.4 span: two vectors in R³ span a plane; b is a combination of them or not ----------
export const S1 = [1, 0, 1], S2 = [0, 1, 1];                 // the plane x₃ = x₁ + x₂
export const BIN = [1, 1, 2], BOUT = [1, 1, 0];              // a₁ + a₂, and the point below it, off the plane
export const BIN_W = [1, 1];
export const offBy = b => b[2] - b[0] - b[1];                // how far x₃ misses x₁ + x₂: 0 on the plane
// a combination s·a₁ + t·a₂ wandering the plane: s and t each go round once (closed)
export const comb = u => [1.6 * Math.cos(2 * Math.PI * u), 1.6 * Math.sin(2 * Math.PI * u) + 0.4 * Math.sin(4 * Math.PI * u)];

// ---------- 1.5 solution sets: x₁ + 2x₂ = 4, and its homogeneous partner x₁ + 2x₂ = 0 ----------
export const EQ = [1, 2, 4];
export const PART = [2, 1];                                  // one particular solution: 2 + 2(1) = 4
export const NULLV = [-2, 1];                                // the free variable's direction: −2 + 2(1) = 0
export const tSol = u => 1.4 * Math.sin(2 * Math.PI * u);    // the parameter t, swinging −1.4 → 1.4
export const solAt = t => add(PART, scale(t, NULLV)), homAt = t => scale(t, NULLV);

// ---------- 1.6 linear independence: v₃ = v₁ + v₂, a closed loop v₁ + v₂ − v₃ = 0 ----------
export const V1 = [2, 1], V2 = [1, 2], V3 = add(V1, V2);    // ⟨3, 3⟩
export const DEP = [1, 1, -1];                               // 1·v₁ + 1·v₂ − 1·v₃ = 0
// the loop drawn tip to tail: v₁, then v₂ from its tip, then −v₃ home
export const legs = u => [smooth(0.05, 0.25, u), smooth(0.28, 0.48, u), smooth(0.51, 0.71, u)].map(k => k * (1 - smooth(0.86, 0.98, u)));
