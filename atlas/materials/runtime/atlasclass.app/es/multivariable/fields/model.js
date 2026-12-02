// Vector fields and line integrals. Three fields carry the chapter:
//   the whirl     F = ⟨−y, x⟩: around and around, not conservative       (6.1, 6.3, 6.5)
//   a fence       f = 1 + xy/2 standing on a quarter circle of radius 2   (6.2: ∫ f ds)
//   a gradient    F = ⟨y, x⟩ = ∇(xy): the work depends only on the ends    (6.4)
// Pure functions. Every number on the pages and in the figure comes from here.
const { PI, cos, sin, hypot } = Math;
export function simpson(f, a, b, n = 400) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }

// ---------- the whirl ----------
export const W = (x, y) => [-y, x];
export const CURLW = 2;                                          // ∂Q/∂x − ∂P/∂y = 1 − (−1)
export const RQ = 2;                                             // the quarter circle's radius
export const QC = t => [RQ * cos(t), RQ * sin(t)], QD = t => [-RQ * sin(t), RQ * cos(t)];
export const WORK_ARC = simpson(t => { const [x, y] = QC(t), [dx, dy] = QD(t), [P, Q] = W(x, y); return P * dx + Q * dy; }, 0, PI / 2);   // 2π
export const SEG = t => [RQ - RQ * t, RQ * t], SEGD = [-RQ, RQ];  // the straight way from (2, 0) to (0, 2)
export const WORK_SEG = simpson(t => { const [x, y] = SEG(t), [P, Q] = W(x, y); return P * SEGD[0] + Q * SEGD[1]; }, 0, 1);              // 4

// ---------- the fence ----------
export const FENCE = (x, y) => 1 + x * y / 2;
export const FENCE_AREA = simpson(t => { const [x, y] = QC(t); return FENCE(x, y) * hypot(...QD(t)); }, 0, PI / 2);   // π + 2
export const FENCE_X = simpson(t => { const [x, y] = QC(t); return FENCE(x, y) * QD(t)[0]; }, 0, PI / 2);             // ∫ f dx = −2 − 4/3 = −10/3

// ---------- the gradient field ----------
export const PHI = (x, y) => x * y;
export const G = (x, y) => [y, x];
export const END = [2, 1];
export const PATHS = [
  { key: 'line', name: "línea recta", r: t => [2 * t, t], d: () => [2, 1] },
  { key: 'curve', name: "parábola y = x²/4", r: t => [2 * t, t * t], d: t => [2, 2 * t] },
  { key: 'bend', name: "a lo largo de los ejes", r: t => t < 0.5 ? [4 * t, 0] : [2, 2 * t - 1], d: t => t < 0.5 ? [4, 0] : [0, 2] },
];
export const workOn = (p, a = 0, b = 1) => simpson(t => { const [x, y] = p.r(t), [dx, dy] = p.d(t), [P, Q] = G(x, y); return P * dx + Q * dy; }, a, b, 2000);
// the bend has a corner at t = 1/2: integrate each leg on its own
const LEGS = [{ r: t => [2 * t, 0], d: () => [2, 0] }, { r: t => [2, t], d: () => [0, 1] }];
export const WORKS = PATHS.map(p => p.key === 'bend' ? workOn(LEGS[0]) + workOn(LEGS[1]) : workOn(p));
export const DPHI = PHI(...END) - PHI(0, 0);                      // 2

// ---------- Green: the whirl around a circle of radius 2 ----------
export const RG = 2;
export const CIRC = 2 * PI * RG * RG;                             // ∮ F · dr = 2 × area = 8π
export const AREA_G = PI * RG * RG;
// for the questions' route: ∬ y dA over the upper half disk of radius 2 = 16/3
export const HALF_Y = 16 / 3;

// ---------- the clock ----------
export const frac = x => x - Math.floor(x);
export const loop = (time, run) => frac(time / run);
export const sweep = (c, run) => 0.5 - 0.5 * cos(2 * PI * c / run);
export const RUNS = { field: 2 * PI * 2, scalar: 10, work: 10, cons: 10, green: 2 * PI * 2 };
