// Gradients and optimization. Four functions carry the chapter:
//   the hill   f(x, y) = 3 − x²/4 − y²/2 + xy/4 of Chapter 3       (4.1–4.2: directional derivatives, the gradient)
//   g(x, y) = (x³ − 3x − y³ + 3y)/4: a peak, a pit and two saddles  (4.3: the second derivative test)
//   h(x, y) = x² + 2y² − 2x on the disk x² + y² ≤ 4                (4.4: absolute extrema on a closed region)
//   xy on the circle x² + y² = 2                                    (4.5: Lagrange multipliers)
// Pure functions. Every number on the pages and in the figure comes from here.
export const len2 = (a, b) => Math.hypot(a, b);

// ---------- the hill ----------
export const F = (x, y) => 3 - x * x / 4 - y * y / 2 + x * y / 4;
export const FX = (x, y) => -x / 2 + y / 4, FY = (x, y) => -y + x / 4;
export const GRAD = (x, y) => [FX(x, y), FY(x, y)];
export const X0 = 1, Y0 = 1, Z0 = F(X0, Y0);                       // (1, 1, 2.5)
export const G0 = GRAD(X0, Y0), GN = len2(...G0);                  // ⟨−1/4, −3/4⟩, |∇f| = √10/4
export const DU = phi => G0[0] * Math.cos(phi) + G0[1] * Math.sin(phi);   // D_u f at (1, 1), u at angle φ
export const UPHILL = Math.atan2(G0[1], G0[0]);                    // the direction of ∇f
export const U45 = DU(Math.PI / 4);                                // toward ⟨1, 1⟩/√2: −1/√2
export const U34 = G0[0] * 3 / 5 + G0[1] * 4 / 5;                  // toward ⟨3, 4⟩/5: −0.75
// steepest ascent from a start point: follow ∇f (small Euler steps), stopped near the top
export function ascent(x = 1.8, y = -1.6, h = 0.02, n = 600) {
  const pts = [[x, y]];
  for (let i = 0; i < n; i++) { const [gx, gy] = GRAD(x, y); if (Math.hypot(gx, gy) < 0.02) break; x += h * gx * 4; y += h * gy * 4; pts.push([x, y]); }
  return pts;
}

// ---------- the second derivative test ----------
export const G = (x, y) => (x ** 3 - 3 * x - y ** 3 + 3 * y) / 4;
export const GXX = x => 1.5 * x, GYY = y => -1.5 * y, GXY = 0;
export const DISC = (x, y) => GXX(x) * GYY(y) - GXY ** 2;
export const CRIT = [[-1, 1], [1, -1], [1, 1], [-1, -1]].map(([x, y]) => {
  const D = DISC(x, y), kind = D < 0 ? "अश्व-पीठ बिंदु" : GXX(x) < 0 ? 'local maximum' : 'local minimum';
  return { x, y, z: G(x, y), D, fxx: GXX(x), kind };
});
export const RING = 0.45;                                          // the little circle drawn around each

// ---------- absolute extrema on the disk ----------
export const HR = 2;
export const Hf = (x, y) => x * x + 2 * y * y - 2 * x;
export const HMIN = [1, 0, Hf(1, 0)];                              // interior critical point: −1
export const HB = th => Hf(HR * Math.cos(th), HR * Math.sin(th));  // on the edge: 8 − x² − 2x
export const HMAX = [[-1, Math.sqrt(3)], [-1, -Math.sqrt(3)]].map(([x, y]) => [x, y, Hf(x, y)]);   // 9
export const HEND = [[2, 0, Hf(2, 0)], [-2, 0, Hf(-2, 0)]];       // 0 and 8: the edge's other candidates
export const HZ = 1 / 3;                                           // the figure draws h at a third of its height

// ---------- Lagrange: xy on x² + y² = 2 ----------
export const LR = Math.SQRT2;
export const P = (x, y) => x * y;
export const LAM = 0.5;                                            // ∇(xy) = λ∇(x² + y²) at the extremes
export const LMAX = [[1, 1], [-1, -1]], LMIN = [[1, -1], [-1, 1]];

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * Math.cos(2 * Math.PI * c / run);
export const RUNS = { dir: 14, grad: 9, crit: 8, abs: 16, lagr: 16 };
