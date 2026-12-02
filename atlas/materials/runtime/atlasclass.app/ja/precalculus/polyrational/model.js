// Polynomial and rational functions model: every function drawn and every number printed in the chapter comes from here.
// Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 10;                            // seconds
export const STILL = 3.2;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const wave = (c, p = RUN) => (1 - Math.cos(2 * Math.PI * c / p)) / 2;   // 0 → 1 → 0, smooth, closes on p
export const sweep = (c, a, b, p = RUN) => a + (b - a) * wave(c, p);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// the average rate of change of f over [a, b]: the slope of the secant through (a, f(a)) and (b, f(b))
export const aroc = (f, a, b) => (f(b) - f(a)) / (b - a);
// a zero of f between a and b where f changes sign, by bisection
export function root(f, a, b) {
  let lo = a, hi = b; const s = Math.sign(f(a));
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

// ---------- opener: a cubic with three zeros, and a secant sliding along it ----------
export const p0 = x => (x + 2) * (x - 1) * (x - 3) / 2;
export const ZEROS0 = [-2, 1, 3];
export const W0 = 1.6;                             // the secant's interval width
export const sec0 = c => sweep(c, -2, 1.8);        // its left end
export const EX0 = [0, 2];                         // the interval worked in the text

// ---------- 1.1 change in tandem: f(x) = x³ − 3x ----------
export const f1 = x => x ** 3 - 3 * x;
export const TURN1 = [-1, 1];                      // where it turns from increasing to decreasing and back
export const TABLE1 = [-2, -1, 0, 1, 2];
export const ZERO1 = Math.sqrt(3);
export const pt1 = c => -2 + 4 * wave(c);

// ---------- 1.2 rates of change: f(x) = x²/2 near x = 2 ----------
export const f2 = x => x * x / 2;
export const A2 = 2, B2 = 1;                       // the point, and a second point to compare
export const RATE2 = A2, RATE2B = B2;              // the rates there (x²/2 has rate x)
export const H2 = 1.6;
export const h2 = c => 0.04 + (H2 - 0.04) * (1 - wave(c));   // the secants' width: shrinks, then opens again
export const HS2 = [1, 0.5, 0.1, 0.01];

// ---------- 1.3 linear and quadratic: equal steps of x ----------
export const L3 = x => 2 * x + 1;
export const Q3 = x => x * x - 4 * x + 5;
export const XS3 = [0, 1, 2, 3, 4];
export const diffs = ys => ys.slice(1).map((y, i) => y - ys[i]);
export const D1L = diffs(XS3.map(L3)), D1Q = diffs(XS3.map(Q3)), D2Q = diffs(D1Q);

// ---------- 1.4 polynomials and rates of change: x⁴/4 − 2x² + 1 ----------
export const p4 = x => x ** 4 / 4 - 2 * x * x + 1;
export const r4 = x => x ** 3 - 4 * x;             // its rate of change at x (the slope of the curve there)
export const MIN4 = [-2, 2], MAX4 = 0, VMIN4 = p4(2), VMAX4 = p4(0);
export const INF4 = 2 / Math.sqrt(3);              // inflection points at ±2/√3
export const ZEROS4 = [-(Math.sqrt(3) + 1), -(Math.sqrt(3) - 1), Math.sqrt(3) - 1, Math.sqrt(3) + 1];
export const x4 = c => sweep(c, -2.6, 2.6);

// ---------- 1.5 complex zeros: (x + 2)²(x − 1)(x² + 1)/10, degree 5 ----------
export const p5q = q => x => (x + 2) ** 2 * (x - 1) * (x * x + q) / 10;
export const p5 = p5q(1);
export const REAL5 = [[-2, 2], [1, 1]];            // [zero, multiplicity]
export const DEG5 = 5;
// the figure trades the last factor x² + 1 for x² + q: for q < 0 its two zeros ±√(−q) are real, at q = 0 they merge,
// for q > 0 they leave the x-axis as the pair ±i√q
export const q5 = c => sweep(c, -1, 1);
export const pair5 = q => q < 0 ? { real: true, v: Math.sqrt(-q) } : { real: false, v: Math.sqrt(q) };

// ---------- 1.6 end behavior: −x³ + 3x² + x − 3 = −(x + 1)(x − 1)(x − 3), seen from farther and farther away ----------
export const p6 = x => -(x ** 3) + 3 * x * x + x - 3;
export const lead6 = x => -(x ** 3);
export const ZEROS6 = [-1, 1, 3];
export const WIN6 = [4, 8];                         // the window at zoom 1: |x| ≤ 4, |y| ≤ 8
export const ZOOM6 = 12;
export const zoom6 = c => Math.exp(sweep(c, 0, Math.log(ZOOM6)));   // the window grows to 12× and comes back

// ---------- 1.7 rational end behavior: three degree cases ----------
export const r7a = x => 3 * x / (x * x + 1);                 // lower top degree: → 0
export const r7b = x => (2 * x * x - 1) / (x * x + 2);       // equal degrees: → 2/1
export const r7c = x => (x * x + x + 1) / (x - 1);           // top one higher: slant asymptote y = x + 2
export const HA7 = [0, 2], SLANT7 = [1, 2];                  // y = mx + b
export const far7 = c => sweep(c, 1, 7.5);

// ---------- 1.8 zeros of a rational function: (x + 2)(x − 1)/((x + 1)(x − 3)) ----------
export const r8 = x => (x + 2) * (x - 1) / ((x + 1) * (x - 3));
export const ZEROS8 = [-2, 1], VA8 = [-1, 3], HA8 = 1;
export const TEST8 = [-3, -1.5, 0, 2, 4];                    // one test input in each interval of the sign chart
export const x8 = c => sweep(c, -4.6, 5.6);

// ---------- 1.9 vertical asymptotes: 4/((x + 1)(x − 2)²) ----------
export const r9 = x => 4 / ((x + 1) * (x - 2) ** 2);
export const VA9 = [-1, 2];
export const H9 = 1.1;
export const h9 = c => 0.03 + (H9 - 0.03) * (1 - wave(c));

// ---------- 1.10 holes: (x² + x − 6)/(x² − x − 2) = (x + 3)/(x + 1), x ≠ 2 ----------
export const r10 = x => (x * x + x - 6) / (x * x - x - 2);
export const s10 = x => (x + 3) / (x + 1);                   // the simplified form
export const HOLE10 = [2, 5 / 3], VA10 = -1, HA10 = 1, ZERO10 = -3;
export const H10 = 1.5;
export const h10 = c => 0.03 + (H10 - 0.03) * (1 - wave(c));

// ---------- 1.11 equivalent forms: (x² + x + 1)/(x − 1) = x + 2 + 3/(x − 1) ----------
export const r11 = x => (x * x + x + 1) / (x - 1);
export const Q11 = [1, 2], REM11 = 3, D11 = 1;               // quotient x + 2, remainder 3, divisor x − 1
export const slant11 = x => Q11[0] * x + Q11[1];
export const x11 = c => sweep(c, 1.6, 6.5);
export const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
export const PASCAL = [0, 1, 2, 3, 4].map(n => Array.from({ length: n + 1 }, (_, k) => binom(n, k)));
export const BIN11 = 3, B11 = 2;                             // (x + 2)³
export const binTerms = (n, b) => Array.from({ length: n + 1 }, (_, k) => binom(n, k) * b ** k);   // coefficients of x^(n−k)

// ---------- 1.12 transformations: g(x) = a·f(b(x − h)) + k, f(x) = x³ − 3x on [−2, 2] ----------
export const f12 = f1, DOM12 = [-2, 2], RANGE12 = [-2, 2];
export const FIN12 = { h: 1.5, k: 1, a: 1.5, b: 2 };
// one parameter at a time, then all four back together, so the run closes
export function tf12(c) {
  const u = U(c), back = smooth(0.82, 0.98, u), s = p => p * (1 - back);
  const { h, k, a, b } = FIN12;
  return { h: h * s(smooth(0.02, 0.17, u)), k: k * s(smooth(0.22, 0.37, u)), a: 1 + (a - 1) * s(smooth(0.42, 0.57, u)), b: 1 + (b - 1) * s(smooth(0.62, 0.77, u)) };
}
export const g12 = ({ h, k, a, b }) => x => a * f12(b * (x - h)) + k;
export const dom12 = ({ h, b }) => [h + DOM12[0] / b, h + DOM12[1] / b];
export const range12 = ({ k, a }) => [k + Math.min(a * RANGE12[0], a * RANGE12[1]), k + Math.max(a * RANGE12[0], a * RANGE12[1])];

// ---------- 1.13 model selection: a ball's height (hypothetical data) ----------
export const T13 = [0, 1, 2, 3, 4];
export const m13 = t => -5 * t * t + 20 * t + 1;            // the quadratic model, metres after t seconds
export const H13 = T13.map(m13);                           // the data: 1, 16, 21, 16, 1
export const D1_13 = diffs(H13), D2_13 = diffs(D1_13);
export const lin13 = t => H13[0] + D1_13[0] * t;           // a line through the first two points
export const LAND13 = root(m13, 3, 5);                     // where the model says it lands
export const t13 = c => sweep(c, 0, LAND13);

// ---------- 1.14 model construction: an open box from a 12 × 8 sheet, squares of side x cut from the corners ----------
export const L14 = 12, W14 = 8;
export const V14 = x => x * (L14 - 2 * x) * (W14 - 2 * x);
export const DOM14 = [0, W14 / 2];
export const XMAX14 = (2 * (L14 + W14) - Math.sqrt(4 * (L14 + W14) ** 2 - 12 * L14 * W14)) / 12;   // where the volume peaks
export const VMAX14 = V14(XMAX14);
export const GOAL14 = 60;
export const SOL14 = [root(x => V14(x) - GOAL14, 0, XMAX14), root(x => V14(x) - GOAL14, XMAX14, DOM14[1])];
export const x14 = c => sweep(c, 0.35, 3.5);
