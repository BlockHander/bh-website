// Vector spaces model: every subspace, basis and number the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are arrays of rows.

// ---------- the clock ----------
export const RUN = { open: 12, sub: 12, nulcol: 14, basis: 12, coord: 12, rank: 14 };
export const STILL = { open: 0.3, sub: 0.3, nulcol: 0.3, basis: 0.45, coord: 0.62, rank: 0.45 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const hold = (u, a = 0.05, b = 0.35, c = 0.65, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));
const TAU = 2 * Math.PI;

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
export const norm = v => Math.hypot(...v), unit = v => scale(1 / norm(v), v);
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const comb = (ws, vs) => vs.reduce((s, v, i) => add(s, scale(ws[i], v)), vs[0].map(() => 0));

// ---------- opener: the plane spanned by two vectors, a subspace of R³ ----------
export const OA = [2, 1, 0], OB = [0, 1, 2];
export const ON = cross(OA, OB);                                      // ⟨2, −4, 2⟩: the plane x₁ − 2x₂ + x₃ = 0
// two weights wandering round, closed: the combination stays on the plane
export const owts = u => [Math.cos(TAU * u), Math.sin(TAU * u) * 0.9 + 0.2 * Math.sin(2 * TAU * u)];

// ---------- 4.1 subspaces: a line through 0 is closed under sums; a line missing 0 is not ----------
export const LD = [2, 1], LOFF = [0, 1];
export const subST = u => [0.9 * Math.sin(TAU * u), 0.7 * Math.cos(TAU * u)];   // the two points' parameters

// ---------- 4.2 null space and column space of a 3 × 3 matrix of rank 2 ----------
export const NA = [[1, 0, 1], [0, 1, 1], [1, 1, 2]];                 // column 3 = column 1 + column 2
export const NULL = [-1, -1, 1];                                      // NA⟨−1, −1, 1⟩ = 0
export const COLS = [[1, 0, 1], [0, 1, 1]];                           // a basis for Col A: the pivot columns
export const COL_N = cross(...COLS);                                  // ⟨−1, −1, 1⟩: Col A is x₃ = x₁ + x₂
export const RANK = 2, NULLITY = 1;
// a point wandering through space, and where A sends it
export const wander = u => [1.2 * Math.cos(TAU * u), 1.2 * Math.sin(TAU * u), 0.9 * Math.sin(2 * TAU * u)];
export const nullT = u => 1.4 * Math.sin(TAU * u);

// ---------- 4.3–4.4 a basis of R² and coordinates in it ----------
export const B1 = [2, 1], B2 = [-1, 1];
export const PB = [[B1[0], B2[0]], [B1[1], B2[1]]];                  // the change-of-coordinates matrix
export const XC = [3, 2], XV = comb(XC, [B1, B2]);                    // [x]_B = ⟨3, 2⟩, x = ⟨4, 5⟩
export const PBI = (() => { const d = PB[0][0] * PB[1][1] - PB[0][1] * PB[1][0]; return [[PB[1][1] / d, -PB[0][1] / d], [-PB[1][0] / d, PB[0][0] / d]]; })();
export const basisAt = u => [[1 + (PB[0][0] - 1) * hold(u), PB[0][1] * hold(u)], [PB[1][0] * hold(u), 1 + (PB[1][1] - 1) * hold(u)]];
// 4.4: walk 3 steps of b₁, then 2 of b₂, held, then back
export function walk(u) {
  const a = XC[0] * smooth(0.05, 0.35, u), b = XC[1] * smooth(0.4, 0.6, u), back = smooth(0.82, 0.97, u);
  return [a * (1 - back), b * (1 - back)];
}

// ---------- 4.5 rank and dimension: the lattice of R³ crushed onto Col A, the null line onto 0 ----------
export const LATTICE = (() => { const out = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) out.push([x, y, z]); return out; })();
export const rankAt = u => lerpM(I3, NA, hold(u, 0.05, 0.4, 0.62, 0.95));
