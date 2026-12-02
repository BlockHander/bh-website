// Functions of two variables and their partial derivatives. One hill carries the chapter:
//   f(x, y) = 3 − x²/4 − y²/2 + xy/4 over −2 ≤ x, y ≤ 2, with its top at the origin and the worked point (1, 1)
// and, for limits, g(x, y) = 2xy/(x² + y²), which is sin 2θ in polar form: no limit at the origin.
// Pure functions. Every number on the pages and in the figure comes from here.
export const F = (x, y) => 3 - x * x / 4 - y * y / 2 + x * y / 4;
export const FX = (x, y) => -x / 2 + y / 4;                    // ∂f/∂x
export const FY = (x, y) => -y + x / 4;                        // ∂f/∂y
export const FXX = -1 / 2, FYY = -1, FXY = 1 / 4;              // second partials (constants: f is quadratic)
export const BOX = [-2, 2];
export const X0 = 1, Y0 = 1, Z0 = F(X0, Y0);                   // the worked point: f(1, 1) = 2.5
export const A0 = FX(X0, Y0), B0 = FY(X0, Y0);                 // −1/4, −3/4
export const L = (x, y) => Z0 + A0 * (x - X0) + B0 * (y - Y0); // the tangent plane, the linearization
export const DX = 0.1, DY = -0.1;                              // 3.5: the step to (1.1, 0.9)
export const LA = L(X0 + DX, Y0 + DY), FA = F(X0 + DX, Y0 + DY);
export const DZ = A0 * DX + B0 * DY;                           // dz = f_x dx + f_y dy
// 3.2: level curves f = c, c = 0.5 … 2.5
export const LEVELS = [0.5, 1, 1.5, 2, 2.5];
// 3.3: g = 2xy/(x² + y²), along the ray at angle θ always sin 2θ
export const G = (x, y) => (x === 0 && y === 0 ? NaN : 2 * x * y / (x * x + y * y));
export const RAYS = [0, Math.PI / 8, Math.PI / 4, 3 * Math.PI / 8, Math.PI / 2, 3 * Math.PI / 4];
// a second function that does have a limit: h = x²y/(x² + y²), |h| ≤ |y|, squeezed to 0
export const H = (x, y) => x * x * y / (x * x + y * y);
// 3.6: a path around the hill, x = 1.5 cos t, y = 1.5 sin t
export const RP = 1.5;
export const PX = t => RP * Math.cos(t), PY = t => RP * Math.sin(t);
export const PZ = t => F(PX(t), PY(t));
export const dzdt = t => FX(PX(t), PY(t)) * -RP * Math.sin(t) + FY(PX(t), PY(t)) * RP * Math.cos(t);
export const TC = Math.PI / 2;                                 // the worked instant: (0, 1.5)

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * Math.cos(2 * Math.PI * c / run);
export const RUNS = { graph: 14, level: 12, limit: 12, partial: 10, tplane: 10, chain: 14 };
