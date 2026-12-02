// Parameters, vectors and matrices model: every path drawn and every number printed in the chapter comes from here.
// Pure functions, no three.js (the question bank imports this too). Matrices are [[a, b], [c, d]], vectors [x, y].

// ---------- the clock: each scene loops on its own run (seconds); u = the fraction of the run gone ----------
export const RUN = { open: 12, param: 10, motion: 12, rates: 12, circ: 10, impl: 10, conic: 12, eparam: 10, vec: 10, vfun: 10, mat: 10, inv: 10, lin: 12, comp: 14, markov: 12 };
// the still a reader with reduced motion sees: the moment that best shows each idea
export const STILL = { open: 0.18, param: 0.62, motion: 0.4, rates: 0.5, circ: 0.14, impl: 0.08, conic: 0.12, eparam: 0.1, vec: 0.4, vfun: 0.3, mat: 0.12, inv: 0.35, lin: 0.38, comp: 0.5, markov: 0.78 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
// a smooth back-and-forth over one run: 0 at u = 0, 1 at u = ½, 0 again at u = 1
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;
// a path traced once per run: the head runs from 0 to 1, then the tail catches it up, so the run closes empty
export const head = u => smooth(0.02, 0.72, u), tail = u => smooth(0.8, 0.97, u);

// ---------- opener: a figure-eight, x = 3 sin t, y = 2 sin 2t, 0 ≤ t ≤ 2π ----------
export const OPEN = { a: 3, b: 2, dt: 0.05 };
export const ox = t => OPEN.a * Math.sin(t), oy = t => OPEN.b * Math.sin(2 * t);
// the direction of travel, as the average rate of change over the next dt (no derivatives in precalculus)
export const odir = t => [(ox(t + OPEN.dt) - ox(t)) / OPEN.dt, (oy(t + OPEN.dt) - oy(t)) / OPEN.dt];

// ---------- 4.1 a parametric function from a table: x = t² − 1, y = 2t, −2 ≤ t ≤ 2 ----------
export const px = t => t * t - 1, py = t => 2 * t;
export const P_T = [-2, -1, 0, 1, 2], PT0 = -2, PT1 = 2;

// ---------- 4.2–4.3 a particle: x = t² − 4t + 5, y = t³ − 6t² + 9t, 0 ≤ t ≤ 4 ----------
export const mx = t => t * t - 4 * t + 5, my = t => t ** 3 - 6 * t * t + 9 * t;
export const MT0 = 0, MT1 = 4, M_T = [0, 1, 2, 3, 4];
export const TURN_X = 2;          // x(t) falls until t = 2 (the leftmost point), then rises
export const TURN_Y = [1, 3];     // y(t) rises to t = 1, falls to t = 3, rises again
export const goesX = t => t < TURN_X ? 'left' : 'right';
export const goesY = t => t < TURN_Y[0] || t > TURN_Y[1] ? 'up' : 'down';
// 4.3 average rates of change over [a, b]
export const avg = (f, a, b) => (f(b) - f(a)) / (b - a);
export const R_A = 2, R_B = 4;            // the worked interval
export const R_A2 = 0, R_B2 = 1;          // a second one
export const R_DT = 1;                    // the figure's sliding interval [t, t + 1]
export const slide3 = u => 3 * sweep(u);  // its start, 0 → 3 → 0

// ---------- 4.4 a circle and a segment ----------
export const CIRC = { h: 1, k: 1, r: 2 };
export const cx = t => CIRC.h + CIRC.r * Math.cos(t), cy = t => CIRC.k + CIRC.r * Math.sin(t);
export const SEG = { A: [-3, -2], B: [5, 2] };   // x = −3 + 8t, y = −2 + 4t, 0 ≤ t ≤ 1
export const sx = t => SEG.A[0] + (SEG.B[0] - SEG.A[0]) * t, sy = t => SEG.A[1] + (SEG.B[1] - SEG.A[1]) * t;

// ---------- 4.5 an implicitly defined curve: x² − xy + y² = 3 ----------
export const IMP_C = 3;
export const imp = (x, y) => x * x - x * y + y * y;
// solved for y: y² − xy + (x² − 3) = 0, so y = (x ± √(12 − 3x²))/2, real for −2 ≤ x ≤ 2
export const disc = x => 4 * IMP_C - 3 * x * x;
export const yUp = x => (x + Math.sqrt(Math.max(disc(x), 0))) / 2, yDn = x => (x - Math.sqrt(Math.max(disc(x), 0))) / 2;
export const IMP_X = 2;                                       // the curve spans −2 ≤ x ≤ 2
export const IMP_PTS = [[1, 2], [2, 1], [-1, 1], [1, -1], [-1, -2], [-2, -1]];   // its six points with integer coordinates
// it is an ellipse turned 45°: along y = x it reaches √6 from the centre, along y = −x √2
export const ix = s => (Math.sqrt(6) * Math.cos(s) - Math.sqrt(2) * Math.sin(s)) / Math.SQRT2;
export const iy = s => (Math.sqrt(6) * Math.cos(s) + Math.sqrt(2) * Math.sin(s)) / Math.SQRT2;
export const IMP_SW = 1.9;                                    // the vertical line x = a sweeps |a| ≤ 1.9
export const impA = u => IMP_SW * Math.sin(2 * Math.PI * u);

// ---------- 4.6 conic sections ----------
export const PARA = { p: 1 };                       // x² = 4py: y = x²/4, focus (0, 1), directrix y = −1
export const para = x => x * x / (4 * PARA.p);
export const ELL = { a: 3, b: 2 }, ELL_C = Math.sqrt(ELL.a ** 2 - ELL.b ** 2);    // foci (±√5, 0)
export const HYP = { a: 2, b: 1 }, HYP_C = Math.sqrt(HYP.a ** 2 + HYP.b ** 2);    // foci (±√5, 0); asymptotes y = ±x/2
export const hypX = y => HYP.a * Math.sqrt(1 + (y / HYP.b) ** 2);                 // the right branch, x in terms of y
export const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

// ---------- 4.7 parametrizing the ellipse x²/9 + y²/4 = 1: x = 3 cos t, y = 2 sin t ----------
export const ex = t => ELL.a * Math.cos(t), ey = t => ELL.b * Math.sin(t);
export const E_T = [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2];

// ---------- matrices and vectors ----------
export const dot = (u, v) => u[0] * v[0] + u[1] * v[1];
export const len = v => Math.hypot(v[0], v[1]);
export const add = (u, v) => [u[0] + v[0], u[1] + v[1]];
export const scale = (k, v) => [k * v[0], k * v[1]];
export const angle = (u, v) => Math.acos(dot(u, v) / (len(u) * len(v))) * 180 / Math.PI;   // degrees
export const det = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
export const app = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
export const mul = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
  [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
export const inv = A => { const D = det(A); return [[A[1][1] / D, -A[0][1] / D], [-A[1][0] / D, A[0][0] / D]]; };
export const lerpM = (A, B, u) => A.map((r, i) => r.map((x, j) => x + (B[i][j] - x) * u));
export const I2 = [[1, 0], [0, 1]];

// ---------- 4.8 two vectors ----------
export const VU = [3, 1], VV = [1, 2], VW = add(VU, VV);            // u + v = ⟨4, 3⟩, length 5
export const VDOT = dot(VU, VV), VANG = angle(VU, VV);              // 5, and 45°
export const VK = 2;                                                // a scalar for the text
export const P_FROM = [1, 4], P_TO = [7, -4];                       // the vector from one point to another: ⟨6, −8⟩, length 10

// ---------- 4.9 a vector-valued function: p(t) = ⟨2t, 4t − t²⟩, 0 ≤ t ≤ 4 ----------
export const vx = t => 2 * t, vy = t => 4 * t - t * t;
export const vp = t => [vx(t), vy(t)];
export const VT0 = 0, VT1 = 4, V_A = 1, V_B = 3, V_DT = 1;
export const slide9 = u => 3 * sweep(u);                           // the figure's t, 0 → 3 → 0

// ---------- 4.10 a matrix and its determinant: columns ⟨3, 1⟩ and ⟨1, 2⟩ ----------
export const MA = [[VU[0], VV[0]], [VU[1], VV[1]]];                 // [[3, 1], [1, 2]]
export const MB = [[1, 2], [0, -1]];                                // a second matrix, for a product
export const MAB = mul(MA, MB), MBA = mul(MB, MA);
export const SHEAR = 0.6;                                           // the figure slides the second column along the first, ±0.6 of it
export const shear = u => SHEAR * Math.sin(2 * Math.PI * u);
export const sheared = s => [[MA[0][0], MA[0][1] + s * MA[0][0]], [MA[1][0], MA[1][1] + s * MA[1][0]]];

// ---------- 4.11 the inverse: A⁻¹, a system solved with it, and a matrix with none ----------
export const MAI = inv(MA);                                         // (1/5)[[2, −1], [−1, 3]]
export const SYS_B = [7, 4];                                        // 3x + y = 7, x + 2y = 4
export const SYS_X = app(MAI, SYS_B);                               // ⟨2, 1⟩
export const MS = [[2, 1], [4, 2]];                                 // det 0: no inverse
// the figure: I → A over the first part of the run, held, then A⁻¹ takes it back to I
export const invU = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));

// ---------- 4.12 linear transformations: a rotation, turning 0° → 90° and back ----------
export const rot = deg => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [[c, -s], [s, c]]; };
export const ROT = 90, R90 = [[0, -1], [1, 0]];
export const rotDeg = u => ROT * smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));
export const LP = VU;                                               // the point ⟨3, 1⟩ and where it goes
export const REFL_X = [[1, 0], [0, -1]], DIL = 2;

// ---------- 4.13 matrices as functions: rotate 90° (A), then stretch x by 2 (B) ----------
export const CA = R90, CB = [[2, 0], [0, 1]];
export const CBA = mul(CB, CA), CAB = mul(CA, CB);                  // BA: A first; AB: B first
export const CP = [1, 2];                                           // a point taken through both
export const CBAI = inv(CBA);
// the figure: I → A → BA, held, then back to I
export function compM(u) {
  const a = smooth(0.04, 0.3, u), b = smooth(0.36, 0.62, u), back = smooth(0.78, 0.97, u);
  return lerpM(b > 0 ? lerpM(CA, CBA, b) : lerpM(I2, CA, a), I2, back);
}
export const compStage = u => u < 0.33 ? "A: putar 90°" : u < 0.78 ? "BA: lalu regangkan x dengan faktor 2" : "kembali ke I";

// ---------- 4.14 a transition matrix: bikes between two stations (hypothetical) ----------
// each night 80% of the bikes at A stay and 20% move to B; 70% at B stay and 30% move to A. Columns: from A, from B.
export const TM = [[0.8, 0.3], [0.2, 0.7]];
export const S0 = [100, 100], TOTAL = S0[0] + S0[1];
export const stateN = n => { let s = S0; for (let i = 0; i < n; i++) s = app(TM, s); return s; };
export const TMI = inv(TM);                                         // [[1.4, −0.6], [−0.4, 1.6]]
// steady state: T s = s with a + b = 200 → 0.2a = 0.3b → a:b = 3:2
export const STEADY = [TOTAL * TM[0][1] / (TM[0][1] + TM[1][0]), TOTAL * TM[1][0] / (TM[0][1] + TM[1][0])].map(v => +v.toFixed(9));   // ⟨120, 80⟩
export const DAYS = 7;                                              // the figure shows nights 0 to 7
// the figure: the nights' bars rise one after another, stand, then all sink together so the run closes
export const dayGrow = (u, d) => Math.min(Math.max(smooth(0.02, 0.75, u) * (DAYS + 1) - d, 0), 1) * (1 - smooth(0.86, 0.98, u));
export const nightOf = u => Math.min(DAYS, Math.floor(smooth(0.02, 0.75, u) * (DAYS + 1)));
