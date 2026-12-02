// Curves in space. Two curves carry the chapter:
//   the helix      r(t) = ⟨2 cos t, 2 sin t, t/4⟩, 0 ≤ t ≤ 4π   (2.1–2.5: tangent, length, curvature, the moving frame)
//   a projectile   r(t) = ⟨3t, 2t, 8t − 4.9t²⟩ (metres, seconds)  (2.6: velocity and acceleration in space)
// Pure functions. Every number on the pages and in the figure comes from here.
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => Math.hypot(...a);
export const add = (a, b) => a.map((x, i) => x + b[i]);
export const sub = (a, b) => a.map((x, i) => x - b[i]);
export const mul = (k, a) => a.map(x => k * x);
export const unit = a => mul(1 / len(a), a);

// ---------- the helix ----------
export const A = 2, B = 0.25;                                   // radius, rise per radian
export const T1 = 4 * Math.PI;                                  // two turns
export const R = t => [A * Math.cos(t), A * Math.sin(t), B * t];
export const R1 = t => [-A * Math.sin(t), A * Math.cos(t), B];  // r′(t)
export const R2 = t => [-A * Math.cos(t), -A * Math.sin(t), 0]; // r″(t)
export const SPEED = Math.hypot(A, B);                          // |r′| = √(4 + 1/16) = √65/4, the same at every t
export const TURN = 2 * Math.PI * SPEED;                        // the length of one turn
export const PITCH = 2 * Math.PI * B;                           // the rise in one turn: π/2
export const KAPPA = A / (A * A + B * B);                       // curvature a/(a² + b²) = 32/65
export const TAU = B / (A * A + B * B);                         // torsion b/(a² + b²) = 4/65
export const RHO = 1 / KAPPA;                                   // radius of the osculating circle
// the moving frame: T, N, B
export const Tv = t => unit(R1(t));
export const Nv = t => [-Math.cos(t), -Math.sin(t), 0];         // toward the axis, level
export const Bv = t => cross(Tv(t), Nv(t));                     // (b sin t, −b cos t, a)/|r′|
export const TS = Math.PI / 3;                                  // the worked instant
// 2.2: the secant (r(t + h) − r(t))/h closing in on r′(t)
export const HS = [2, 1, 0.5, 0.25, 0.1];
export const secant = (t, h) => mul(1 / h, sub(R(t + h), R(t)));
// 2.3: chords over one turn
export const CHORD_NS = [3, 4, 6, 8, 12, 24];
export const chordLen = (n, a = 0, b = 2 * Math.PI) => { let s = 0; for (let i = 0; i < n; i++) s += len(sub(R(a + (b - a) * (i + 1) / n), R(a + (b - a) * i / n))); return s; };
// a parabola for comparison of curvature: y = x², κ = 2/(1 + 4x²)^(3/2)
export const kParab = x => 2 / (1 + 4 * x * x) ** 1.5;

// ---------- the projectile ----------
export const G = 9.8, V0 = [3, 2, 8];
export const P = t => [V0[0] * t, V0[1] * t, V0[2] * t - G / 2 * t * t];
export const PV = t => [V0[0], V0[1], V0[2] - G * t];
export const PA = [0, 0, -G];
export const TLAND = 2 * V0[2] / G;                             // back to z = 0
export const TTOP = V0[2] / G, ZTOP = V0[2] ** 2 / (2 * G);
export const RANGE = Math.hypot(V0[0], V0[1]) * TLAND;          // horizontal distance from launch to landing
export const SPEED0 = len(V0);
// tangential and normal parts of the acceleration: a_T = (v · a)/|v|, a_N = |v × a|/|v|
export const aT = t => dot(PV(t), PA) / len(PV(t));
export const aN = t => len(cross(PV(t), PA)) / len(PV(t));

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * Math.cos(2 * Math.PI * c / run);
export const RUNS = { helix: 16, tangent: 12, arc: 12, curv: 16, frame: 16, motion: 6 };
