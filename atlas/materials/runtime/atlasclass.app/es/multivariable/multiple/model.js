// Multiple integrals. One example per page:
//   5.1  f = 4 − x²/2 − y²/4 over the square [0, 2] × [0, 2]: volume 12, by columns
//   5.2  f = 1 + y over the region between y = x²/2 and y = x, 0 ≤ x ≤ 2: volume 6/5, by slices
//   5.3  f = 2 − r²/2 over the disk r ≤ 2: volume 4π, by polar wedges
//   5.4  a triangular plate 0 ≤ y ≤ 2 − x with density 1 + x: mass 10/3, balance point (0.8, 0.6)
//   5.5  the tetrahedron x + y + z ≤ 2: volume 4/3, by horizontal slices
//   5.6  the ice-cream cone ρ ≤ 2, φ ≤ π/4: volume (16π/3)(1 − √2/2), in spherical coordinates
//   5.7  x = 2u + v, y = u − v: the unit square becomes a parallelogram of area |J| = 3
// Pure functions. Every number on the pages and in the figure comes from here.
const { PI, sqrt, cos, sin } = Math;
export function simpson(f, a, b, n = 400) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }

// 5.1
export const F1 = (x, y) => 4 - x * x / 2 - y * y / 4;
export const R1 = [0, 2];
export const V1 = 12;                                               // ∫₀² (22/3 − x²) dx
export const NS = [1, 2, 4, 8, 16];
export const mid = n => { const h = 2 / n; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += F1((i + 0.5) * h, (j + 0.5) * h) * h * h; return s; };
// the midpoint sum for this f is exact up to its two curvature terms: V1 + h²·(area)·(f_xx + f_yy)/24 per cell
export const inner1 = x => 22 / 3 - x * x;                          // ∫₀² f dy

// 5.2
export const F2 = (x, y) => 1 + y;
export const LO = x => x * x / 2, HI = x => x;
export const A2 = x => (HI(x) - LO(x)) + (HI(x) ** 2 - LO(x) ** 2) / 2;   // the slice area ∫ (1 + y) dy = x − x⁴/8
export const V2 = 6 / 5;
export const AREA2 = 2 / 3;

// 5.3
export const F3 = r => 2 - r * r / 2;
export const RD = 2;
export const V3 = 4 * PI;                                           // 2π [r² − r⁴/8]₀²
export const WEDGES = [[4, 2], [8, 3], [16, 6], [32, 10]];          // [Δθ count, Δr count]
export const wedgeSum = ([nt, nr]) => { let s = 0; const dr = RD / nr, dt = 2 * PI / nt; for (let i = 0; i < nr; i++) { const r = (i + 0.5) * dr; s += F3(r) * r * dr * dt * nt; } return s; };

// 5.4
export const RHO = (x, y) => 1 + x;
export const MASS = 10 / 3, MX = 8 / 3, MY = 2;                     // ∫∫ρ, ∫∫xρ, ∫∫yρ
export const XBAR = MX / MASS, YBAR = MY / MASS;                    // (0.8, 0.6)
export const CENTROID = [2 / 3, 2 / 3];                             // with no density

// 5.5
export const SIDE = 2;
export const slice5 = z => (SIDE - z) ** 2 / 2;                     // the cross-section at height z
export const V5 = SIDE ** 3 / 6;                                    // 4/3

// 5.6
export const RB = 2, PHI = PI / 4;
export const V6 = 2 * PI * (1 - cos(PHI)) * RB ** 3 / 3;            // (16π/3)(1 − √2/2)
export const BALL = 4 / 3 * PI * RB ** 3;                           // 32π/3

// 5.7
export const MAP = (u, v) => [2 * u + v, u - v];
export const JAC = Math.abs(2 * -1 - 1 * 1);                        // |det [[2, 1], [1, −1]]| = 3
// ∫∫ over the parallelogram of x dA = ∫₀¹∫₀¹ (2u + v)·3 du dv = 4.5
export const XINT = 3 * (1 + 0.5);

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * cos(2 * PI * c / run);
export const RUNS = { boxes: 12, iter: 10, polar: 12, mass: 6, triple: 10, sph: 14, jac: 10 };
