// Determinants model: every area, volume and matrix the chapter draws or prints comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are arrays of rows.

// ---------- the clock ----------
export const RUN = { open: 12, area: 12, cof: 12, props: 16, prod: 14, orient: 12, cramer: 14 };
export const STILL = { open: 0.45, area: 0.7, cof: 0.3, props: 0.3, prod: 0.62, orient: 0.82, cramer: 0.62 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const hold = (u, a = 0.05, b = 0.35, c = 0.65, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- small linear algebra ----------
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const scale = (k, v) => v.map(x => k * x);
export const app = (A, v) => A.map(r => dot(r, v));
export const tr = A => A[0].map((_, j) => A.map(r => r[j]));
export const mul = (A, B) => A.map(r => tr(B).map(c => dot(r, c)));
export const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
export const det3 = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I2 = [[1, 0], [0, 1]], I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const col = (A, j) => A.map(r => r[j]);
export const fromCols = (...cs) => cs[0].map((_, i) => cs.map(c => c[i]));
// the minor: A without row i and column j
export const minor = (A, i, j) => A.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));

// ---------- opener (and 3.2): the unit cube carried by a 3 × 3 matrix into a box of volume |det A| ----------
export const A3 = [[2, 1, 0], [0, 2, 1], [1, 0, 1]];
export const D3 = det3(A3);                                                   // 5
export const COF = [0, 1, 2].map(j => (j % 2 ? -1 : 1) * det2(minor(A3, 0, j)));  // cofactors along row 1: 2, 1, −2
export const openAt = u => lerpM(I3, A3, hold(u, 0.05, 0.4, 0.62, 0.95));
// 3.2: the third column slides along the first, a3 + s·a1: the box leans, its volume stays 5
export const SLIDE = 0.8;
export const cofAt = u => { const s = SLIDE * Math.sin(2 * Math.PI * u); return fromCols(col(A3, 0), col(A3, 1), add(col(A3, 2), scale(s, col(A3, 0)))); };

// ---------- 3.1 the 2 × 2 determinant as an area: a rectangle minus its corners ----------
export const AR = [[3, 1], [1, 2]];                                            // columns ⟨3, 1⟩ and ⟨1, 2⟩
export const ARD = det2(AR);                                                  // 5
export const BOX = [AR[0][0] + AR[0][1], AR[1][0] + AR[1][1]];                // the bounding rectangle, 4 × 3
// the pieces outside the parallelogram: two pairs of triangles and two small rectangles, each [corners, area]
export const PIECES = (() => {
  const [a, b] = [AR[0][0], AR[0][1]], [c, d] = [AR[1][0], AR[1][1]], W = a + b, Hh = c + d;
  return [
    { pts: [[0, 0], [a, c], [a, 0]], area: a * c / 2, kind: 'tri' }, { pts: [[W, Hh], [b, d], [b, Hh]], area: a * c / 2, kind: 'tri' },
    { pts: [[0, 0], [b, d], [0, d]], area: b * d / 2, kind: 'tri' }, { pts: [[W, Hh], [a, c], [W, c]], area: b * d / 2, kind: 'tri' },
    { pts: [[a, 0], [W, 0], [W, c], [a, c]], area: b * c, kind: 'rect' }, { pts: [[0, d], [b, d], [b, Hh], [0, Hh]], area: b * c, kind: 'rect' },
  ];
})();
export const PIECE_SUM = PIECES.reduce((s, p) => s + p.area, 0);             // 12 − 5 = 7
// pieces appear one after another over the run, then all fade
export const pieceOn = (u, k) => smooth(0.06 + k * 0.08, 0.1 + k * 0.08, u) * (1 - smooth(0.86, 0.95, u));

// ---------- 3.3 row (column) operations: a shear keeps the area, a scaling multiplies it ----------
export const PR = [[3, 1], [1, 2]];
// shear the second column back to vertical-ish: c₂ − (1/3)c₁ makes its first entry 0 (a replacement), then double it (a scaling)
export const PR_K = -PR[0][1] / PR[0][0];
export const PR_SHEARED = fromCols(col(PR, 0), add(col(PR, 1), scale(PR_K, col(PR, 0))));   // [[3, 0], [1, 5/3]]
export const PR_SCALED = fromCols(col(PR_SHEARED, 0), scale(2, col(PR_SHEARED, 1)));
export function propsAt(u) {
  const a = smooth(0.05, 0.25, u), b = smooth(0.4, 0.55, u), back = smooth(0.82, 0.97, u);
  const M1 = lerpM(PR, PR_SHEARED, a), M2 = lerpM(M1, PR_SCALED, b);
  return lerpM(M2, PR, back);
}
export const propsStage = u => u < 0.05 || u > 0.9 ? 'A' : u < 0.32 ? "reemplazo: el área se conserva" : u < 0.62 ? "escalamiento por 2: el área se duplica" : 'held';

// ---------- 3.4 det(AB) = det A · det B ----------
export const PB = [[1, 1], [0, 2]], PA = [[3, 0], [1, 1]];                   // det 2, det 3
export const PAB = mul(PA, PB);                                               // det 6
export function prodAt(u) {
  const a = smooth(0.04, 0.28, u), b = smooth(0.36, 0.6, u), back = smooth(0.82, 0.97, u);
  const M1 = lerpM(I2, PB, a), M2 = lerpM(M1, PAB, b);
  return lerpM(M2, I2, back);
}

// ---------- 3.5 orientation: from I to a reflection, the determinant passes through 0 ----------
export const REF = [[-1, 0], [0, 1]];
export const orientAt = u => lerpM(I2, REF, hold(u, 0.05, 0.45, 0.62, 0.96));
export const FLAG = [[0, 0], [1, 0], [1, 0.5], [0.4, 0.5], [0.4, 1.5], [0, 1.5]];

// ---------- 3.6 Cramer's rule: x₁ = det A₁(b) / det A as a ratio of areas ----------
export const CA = [[2, 1], [1, 3]], CX = [2, 1], CB = app(CA, CX);           // b = ⟨5, 5⟩
export const CD = det2(CA);                                                   // 5
export const CA1 = [[CB[0], CA[0][1]], [CB[1], CA[1][1]]], CA2 = [[CA[0][0], CB[0]], [CA[1][0], CB[1]]];
export const CD1 = det2(CA1), CD2 = det2(CA2);                               // 10, 5
// the first side grows from a₁ to x₁a₁ (area ×x₁), then slides along a₂ to b = x₁a₁ + x₂a₂ (area kept)
export function cramerSide(u) {
  const a1 = col(CA, 0), a2 = col(CA, 1), s = 1 + (CX[0] - 1) * smooth(0.06, 0.3, u), t = CX[1] * smooth(0.4, 0.62, u), back = smooth(0.84, 0.97, u);
  const v = add(scale(s, a1), scale(t, a2));
  return v.map((x, i) => x + (a1[i] - x) * back);
}
