// Force vectors: every number the pages quote and the figure draws. SI units (N, m); angles in degrees from +x,
// counterclockwise. Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with
// reduced motion each holds its still (STILL). 3D scenes use the statics convention, z up: the figure draws a
// statics point (x, y, z) at world (x, z, −y), a right-handed swap, so the page's coordinates are the textbook's.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { eyebolt: 16, parallelogram: 12, components: 12, sum: 16, cartesian: 14, cable: 12, dot: 12 };
export const STILL = { eyebolt: 4, parallelogram: 6.5, components: 6, sum: 11, cartesian: 8, cable: 6, dot: 6.5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
export const polar = (F, a) => [F * Math.cos(rad(a)), F * Math.sin(rad(a))];
export const mag = v => Math.hypot(...v);
export const dir = ([x, y]) => { const a = deg(Math.atan2(y, x)); return a < 0 ? a + 360 : a; };

// ---------- opener: one force on an eyebolt, its direction swinging between 30° and 150° ----------
export const EYE = { F: 500, a0: 30, a1: 150 };
export const eyeAt = t => EYE.a0 + (EYE.a1 - EYE.a0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / RUN.eyebolt));

// ---------- 1.1 the parallelogram law: two forces on the eyebolt ----------
export const PAR = { F1: 400, a1: 20, F2: 300, a2: 95 };
PAR.between = PAR.a2 - PAR.a1;                                         // 75°, the angle between them
PAR.inner = 180 - PAR.between;                                         // 105°, the triangle's angle opposite R
PAR.R = Math.sqrt(PAR.F1 ** 2 + PAR.F2 ** 2 - 2 * PAR.F1 * PAR.F2 * Math.cos(rad(PAR.inner)));   // law of cosines: 558.7 N
PAR.alpha = deg(Math.asin(PAR.F2 * Math.sin(rad(PAR.inner)) / PAR.R)); // law of sines: R is 31.2° past F1
PAR.aR = PAR.a1 + PAR.alpha;                                           // 51.2° from +x
// the loop: F2 slides tip-to-tail onto F1 (triangle rule), R grows from the tail to the tip, then all goes back
export const parAt = t => { const u = t / RUN.parallelogram; return { slide: gb(u, 0.1, 0.32, 0.86, 0.97), grow: gb(u, 0.36, 0.52, 0.82, 0.9), gram: gb(u, 0.55, 0.65, 0.8, 0.88) }; };

// ---------- 1.2 rectangular components: a 500 N force along a 3-4-5 slope ----------
export const CMP = { F: 500, run: 4, rise: 3 };
CMP.hyp = Math.hypot(CMP.run, CMP.rise);                               // 5
CMP.Fx = CMP.F * CMP.run / CMP.hyp;                                    // 400 N
CMP.Fy = CMP.F * CMP.rise / CMP.hyp;                                   // 300 N
CMP.a = deg(Math.atan2(CMP.rise, CMP.run));                            // 36.87°
export const cmpAt = t => { const u = t / RUN.components; return { x: gb(u, 0.1, 0.28, 0.86, 0.96), y: gb(u, 0.32, 0.5, 0.86, 0.96), sum: gb(u, 0.55, 0.65, 0.84, 0.92) }; };

// ---------- 1.3 adding coplanar forces by components: three forces on a gusset plate ----------
// F3 points down and to the right along a 12-5-13 slope
export const SUM = [{ name: 'F<sub>1</sub>', F: 200, a: 30 }, { name: 'F<sub>2</sub>', F: 150, a: 135 }, { name: 'F<sub>3</sub>', F: 260, a: -deg(Math.atan2(5, 12)) }];
for (const s of SUM) [s.x, s.y] = polar(s.F, s.a);                     // F3 = (240, −100) N
export const SUMX = SUM.reduce((a, s) => a + s.x, 0);                  // 307.1 N
export const SUMY = SUM.reduce((a, s) => a + s.y, 0);                  // 106.1 N
export const SUMR = Math.hypot(SUMX, SUMY);                            // 324.9 N
export const SUMA = deg(Math.atan2(SUMY, SUMX));                       // 19.1°
// the loop: each force slides tip-to-tail in turn, the resultant closes the polygon
export const sumAt = t => { const u = t / RUN.sum; return { k: [gb(u, 0.08, 0.2, 0.86, 0.96), gb(u, 0.24, 0.36, 0.86, 0.96), gb(u, 0.4, 0.52, 0.86, 0.96)], R: gb(u, 0.56, 0.66, 0.82, 0.9) }; };

// ---------- 1.4 Cartesian vectors: a 900 N force with direction angles α = 60°, β = 45°, γ from the identity ----------
export const CART = { F: 900, alpha: 60, beta: 45 };
CART.cg = Math.sqrt(1 - Math.cos(rad(CART.alpha)) ** 2 - Math.cos(rad(CART.beta)) ** 2);   // cos γ = 0.5 (γ < 90°: it points up)
CART.gamma = deg(Math.acos(CART.cg));                                  // 60°
CART.Fx = CART.F * Math.cos(rad(CART.alpha));                          // 450 N
CART.Fy = CART.F * Math.cos(rad(CART.beta));                           // 636.4 N
CART.Fz = CART.F * CART.cg;                                            // 450 N
export const cartAt = t => { const u = t / RUN.cartesian; return { x: gb(u, 0.06, 0.18, 0.84, 0.94), y: gb(u, 0.2, 0.32, 0.84, 0.94), z: gb(u, 0.34, 0.46, 0.84, 0.94), F: gb(u, 0.5, 0.6, 0.8, 0.9) }; };

// ---------- 1.5 a force along a line: a guy cable from the top of a 7 m pole to a ground anchor ----------
export const POLE = { A: [0, 0, 7], B: [4, 4, 0], F: 1800 };            // m, m, N
POLE.r = POLE.B.map((b, i) => b - POLE.A[i]);                          // r_AB = (4, 4, −7) m
POLE.L = mag(POLE.r);                                                  // 9 m
POLE.u = POLE.r.map(c => c / POLE.L);                                  // (4/9, 4/9, −7/9)
POLE.Fv = POLE.u.map(c => c * POLE.F);                                 // (800, 800, −1400) N
export const poleAt = t => { const u = t / RUN.cable; return { r: gb(u, 0.08, 0.3, 0.86, 0.96), F: gb(u, 0.36, 0.5, 0.82, 0.92) }; };

// ---------- 1.6 the dot product: a force's part along a pipe ----------
export const DOT = { F: [300, -200, 600], u: [2, 3, 6] };              // N; the pipe's direction (2, 3, 6), length 7
DOT.uL = mag(DOT.u);                                                   // 7
DOT.uh = DOT.u.map(c => c / DOT.uL);
DOT.Fm = mag(DOT.F);                                                   // 700 N
DOT.par = DOT.F.reduce((a, c, i) => a + c * DOT.uh[i], 0);             // 514.3 N along the pipe
DOT.theta = deg(Math.acos(DOT.par / DOT.Fm));                          // 42.7°
DOT.perp = Math.sqrt(DOT.Fm ** 2 - DOT.par ** 2);                      // 474.9 N across it
export const dotAt = t => { const u = t / RUN.dot; return { par: gb(u, 0.12, 0.3, 0.84, 0.94), perp: gb(u, 0.36, 0.52, 0.84, 0.94) }; };

// statics (x, y, z), z up → world (x, z, −y)
export const W3 = ([x, y, z], s = 1) => [x * s, z * s, -y * s];
