// Vectors and the geometry of space. Two vectors carry the chapter:
//   u = ⟨2, 1, 2⟩ (length 3) and v = ⟨1, 3, 0⟩ (length √10): their sum, dot product, projection and cross product
// then a line, a plane and the quadric surfaces. Pure functions; every number on the pages and in the figure is here.
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => Math.hypot(...a);
export const add = (a, b) => a.map((x, i) => x + b[i]);
export const sub = (a, b) => a.map((x, i) => x - b[i]);
export const mul = (k, a) => a.map(x => k * x);
export const lerp3 = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export const deg = r => r * 180 / Math.PI;

// 1.1 · a point and its box; the distance between two points
export const PT = [3, 2, 4];                              // |OP| = √29
export const DIST0 = len(PT);
export const Q1 = [1, -1, 1], Q2 = [3, 2, 4];             // a second pair: Δ = ⟨2, 3, 3⟩, distance √22
export const D12 = len(sub(Q2, Q1));
// a sphere: centre C, radius R; (x − 1)² + (y − 2)² + (z − 2)² = 4
export const SC = [1, 2, 2], SR = 2;

// 1.2–1.4 · the two vectors
export const U = [2, 1, 2], W = [1, 3, 0];
export const LU = len(U), LW = len(W);                    // 3 and √10
export const SUM = add(U, W);                             // ⟨3, 4, 2⟩
export const UHAT = mul(1 / LU, U);                       // ⟨2/3, 1/3, 2/3⟩
export const DOT = dot(U, W);                             // 5
export const COS = DOT / (LU * LW), ANG = Math.acos(COS); // θ ≈ 58.2°
export const PROJ = mul(DOT / (LU * LU), U);              // proj_u v = (5/9)u
export const COMP = DOT / LU;                             // comp_u v = 5/3
export const CROSS = cross(U, W);                         // ⟨−6, 2, 5⟩
export const AREA = len(CROSS);                           // √65 ≈ 8.06
export const SIN = AREA / (LU * LW);                      // sin θ, the same θ
// 1.3: v swung around a cone about u, so the angle and the projection change through a loop
export const swing = th => {
  // v(φ) has the angle φ with u, in the plane of u and v; its length stays |v|
  const e1 = UHAT, perp = sub(W, PROJ), e2 = mul(1 / len(perp), perp);
  return add(mul(LW * Math.cos(th), e1), mul(LW * Math.sin(th), e2));
};

// 1.5 · a line: r(t) = r₀ + t d
export const L0 = [1, 0, 3], LD = [2, 1, -1];
export const LINE = t => add(L0, mul(t, LD));
export const LT = [-2, 1.2];
// symmetric equations: (x − 1)/2 = y/1 = (z − 3)/(−1)
// a second line, through (0, 3, 1) along ⟨1, −1, 1⟩: skew to the first (not parallel, never meets it)
export const M0 = [0, 3, 1], MD = [1, -1, 1];
export const LINE2 = s => add(M0, mul(s, MD));
// distance between the skew lines: |(M0 − L0) · (LD × MD)| / |LD × MD|
export const LN = cross(LD, MD), SKEW = Math.abs(dot(sub(M0, L0), LN)) / len(LN);

// 1.6 · a plane: n · (r − r₀) = 0, n = ⟨1, 2, 2⟩ through (1, 1, 1): x + 2y + 2z = 5
export const N = [1, 2, 2], P0 = [1, 1, 1], PD = dot(N, P0);
export const PZ = (x, y) => (PD - N[0] * x - N[1] * y) / N[2];
export const PDIST = Math.abs(PD) / len(N);               // distance from the origin: 5/3
export const FOOT = mul(PD / dot(N, N), N);               // nearest point to the origin: (5/9)⟨1, 2, 2⟩
// where the line of 1.5 meets the plane: (1 + 2t) + 2t + 2(3 − t) = 5 → 7 + 2t = 5 → t = −1, the point (−1, −1, 4)
export const TMEET = (PD - dot(N, L0)) / dot(N, LD);
export const MEET = LINE(TMEET);

// 1.7 · the quadric surfaces, each as (r, θ) → point, so one sheet can turn from one into the next
export const QUADRICS = [
  { key: 'ellipsoid', name: "Elipsoide", eq: "x²/4 + y²/4 + z² = 1", f: (s, t) => { const p = Math.PI * s; return [2 * Math.sin(p) * Math.cos(t), 2 * Math.sin(p) * Math.sin(t), Math.cos(p)]; } },
  { key: 'paraboloid', name: "Paraboloide elíptico", eq: "z = x² + y²", f: (s, t) => { const r = 1.5 * s; return [r * Math.cos(t), r * Math.sin(t), r * r]; } },
  { key: 'saddle', name: "Paraboloide hiperbólico", eq: "z = x² − y²", f: (s, t) => { const r = 1.6 * s; return [r * Math.cos(t), r * Math.sin(t), r * r * Math.cos(2 * t)]; } },
  { key: 'cone', name: "Cone", eq: "z² = x² + y²", f: (s, t) => { const r = 2.2 * s; return [r * Math.cos(t), r * Math.sin(t), r]; } },
  { key: 'hyperboloid', name: "Hiperboloide de uma folha", eq: "x² + y² − z² = 1", f: (s, t) => { const z = 2.4 * s - 1.2, r = Math.sqrt(1 + z * z); return [r * Math.cos(t), r * Math.sin(t), z]; } },
];
// the quadric shown at clock u (0..1): each holds, then turns into the next
export function quadricAt(u) {
  const n = QUADRICS.length, x = u * n, k = Math.floor(x) % n, w = x - Math.floor(x);
  const blend = w < 0.7 ? 0 : (w - 0.7) / 0.3, e = blend * blend * (3 - 2 * blend);
  return { k, next: (k + 1) % n, e };
}

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * Math.cos(2 * Math.PI * c / run);   // 0 → 1 → 0, closing on itself
export const RUNS = { coords: 12, vectors: 10, dot: 12, cross: 12, line: 10, plane: 12, quadric: 25 };
