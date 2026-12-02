// Exponential and logarithmic functions model: every function drawn and every number printed in the chapter comes
// from here. Pure functions of the clock, no three.js (the question bank may import this too).

// ---------- the clock ----------
// Every scene loops on RUN seconds; a sweep is a smooth there-and-back that closes on its run. With reduced motion
// each scene holds its own still moment (STILL, seconds into its run).
export const RUN = 10;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { open: 3.4, seq: 4.2, lin: 3.6, exp: 2.2, shift: 4, decay: 4.2, resid: 6.4, comp: 3.2, inv: 3.6, scale: 3.4, swap: 4, log: 4.2, lshift: 4, solve: 3.6, lmodel: 3.4, semi: 3.8 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

const ln = Math.log, log10 = Math.log10, log2 = Math.log2;
export { log2, log10 };
// least squares y = a + b x
export function fitLine(xs, ys) {
  const n = xs.length, mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
  const b = sxy / sxx; return { a: my - b * mx, b };
}

// ---------- opener: 2^x and log₂ x, mirror images across y = x ----------
export const BASE = 2;
export const exp2 = x => BASE ** x;
export const open = c => sweep(c, -2, 2.6);                 // the input riding the exponential

// ---------- 2.1 arithmetic and geometric sequences ----------
export const A0 = 2, D = 3;                                 // a_n = 2 + 3n: add 3 each step
export const G0 = 2, R = 1.5;                               // g_n = 2 · 1.5^n: multiply by 1.5 each step
export const NSEQ = 6;
export const arith = n => A0 + D * n, geom = n => G0 * R ** n;
export const SEQ_K = [2, 5];                                // the worked examples: a_2, a_5 and g_1, g_4
export const GEO_K = [1, 4];
// which step the figure is showing (n → n + 1) and how far its rise has grown
export const seqStep = c => { const t = frac(c) * NSEQ, k = Math.floor(t); return { k, w: smooth((t - k) / 0.6) }; };

// ---------- 2.2 linear and exponential functions: the same two rules, for every real x ----------
export const lin = x => A0 + D * x, expo = x => G0 * R ** x;
export const DX = 1;                                        // the window's width
export const win = c => sweep(c, 0, 5);                     // its left end

// ---------- 2.3 exponential functions: f(x) = a·b^x, b swept through 1 ----------
export const A3 = 1;
export const b3 = c => 2 ** sweep(c, 1, -1);                // b from 2 down to 1/2 and back
export const EX3 = { a: 3, b: 0.5, x: 2 };                  // the worked example f(x) = 3(1/2)^x

// ---------- 2.4 manipulation: 2^(x + k) = 2^k · 2^x ----------
export const X4 = 1;                                        // the point (1, 2) on y = 2^x that both moves start from
export const k4 = c => sweep(c, 0, 2);
export const SHIFT4 = 3;                                    // the worked example 2^(x + 3) = 8 · 2^x

// ---------- 2.5 an exponential in context: carbon-14 decay ----------
// Half-life 5730 years: H. Godwin, "Half-life of radiocarbon", Nature 195, 984 (1962), the value radiocarbon dating uses.
export const HALF = 5730, C0 = 100;                         // percent of the original carbon-14 left
export const c14 = t => C0 * 0.5 ** (t / HALF);
export const age5 = c => sweep(c, 0, 3 * HALF);
export const LEFT5 = 30, AGE5 = HALF * ln(LEFT5 / C0) / ln(0.5);    // 30% left: about 9953 years
// compound interest: $1000 at 6% for 10 years, monthly and continuously
export const P5 = 1000, RATE5 = 0.06, YRS5 = 10, NPER5 = 12;
export const MONTHLY5 = P5 * (1 + RATE5 / NPER5) ** (NPER5 * YRS5), CONT5 = P5 * Math.exp(RATE5 * YRS5);
// two points (hypothetical town): 1200 people in year 0, 1500 in year 4 → y = 1200 · b^x
export const TWO5 = [[0, 1200], [4, 1500]];
export const B5 = (TWO5[1][1] / TWO5[0][1]) ** (1 / (TWO5[1][0] - TWO5[0][0]));

// ---------- 2.6 and 2.15: a hypothetical bacteria count, every hour for 6 hours ----------
export const HOURS = [0, 1, 2, 3, 4, 5, 6], COUNTS = [52, 77, 131, 202, 322, 532, 834];
export const LIN6 = fitLine(HOURS, COUNTS);                                   // the least-squares line
const LOGFIT = fitLine(HOURS, COUNTS.map(log10));                             // exponential regression: a line in log y
export const EXP6 = { a: 10 ** LOGFIT.a, b: 10 ** LOGFIT.b, la: LOGFIT.a, lb: LOGFIT.b };
export const linHat = x => LIN6.a + LIN6.b * x, expHat = x => EXP6.a * EXP6.b ** x;
export const RES_LIN = HOURS.map((x, i) => COUNTS[i] - linHat(x));
export const RES_EXP = HOURS.map((x, i) => COUNTS[i] - expHat(x));
export const pick6 = c => Math.floor(frac(c) * HOURS.length);                                 // the point whose residual is shown

// ---------- 2.7 composition: g(x) = x − 1, then f(u) = 2^u ----------
export const g7 = x => x - 1, f7 = u => 2 ** u;
export const x7 = c => sweep(c, 0, 4);
export const X7 = 3;                                        // the worked example

// ---------- 2.8 inverse functions: y = x² on x ≥ 0, and its inverse √x ----------
export const c8 = c => sweep(c, 0.4, 5.6);                  // the height of the horizontal line
export const LIN8 = { m: 3, b: -4, x: 3 };                  // the worked example f(x) = 3x − 4

// ---------- 2.9 logarithms: an exponent line over a log scale ----------
export const u9 = c => sweep(c, 0, 3);                      // the exponent; the value is 10^u
export const EX9 = [[5, 125], [2, 1 / 16], [10, 1000], [3, 1]];   // log_b c, for each [b, c]
export const EST9 = 50;

// ---------- 2.10 inverses of exponentials: the table of 2^x, swapped ----------
export const XS10 = [-2, -1, 0, 1, 2, 3];
export const w10 = c => smooth(sweep(c, -0.15, 1.15));      // 0: on y = 2^x, 1: on y = log₂ x

// ---------- 2.11 logarithmic functions: y = log₂ x, the input doubling ----------
export const u11 = c => sweep(c, -1, 4);                    // x = 2^u
export const DOUBLES = [1, 2, 4, 8, 16];

// ---------- 2.12 manipulation: log₂(kx) = log₂ k + log₂ x ----------
export const X12 = 2;
export const k12 = c => 2 ** sweep(c, 0, 2);                // k from 1 to 4 and back
export const EX12 = { a: 8, b: 5, q: [24, 3], cb: [3, 20] };    // log₂ 40 = log₂ 8 + log₂ 5; log₂ 24 − log₂ 3; log₃ 20

// ---------- 2.13 equations and inequalities: 3·2^x against a level c ----------
export const A13 = 3;
export const f13 = x => A13 * 2 ** x;
export const solve13 = c => log2(c / A13);
export const c13 = c => sweep(c, 4.5, 42);
export const LEVEL13 = 24;                                  // 3·2^x = 24 → x = 3
export const EX13 = { a: 5, k: 0.2, y: 20 };                // 5e^(0.2t) = 20 → t = 5 ln 4

// ---------- 2.14 a logarithmic model: hypothetical typing speeds over 8 weeks of practice ----------
export const WEEKS = [1, 2, 3, 4, 5, 6, 7, 8], WPM = [21, 30, 37, 40, 45, 46, 50, 51];
export const LOG14 = fitLine(WEEKS.map(ln), WPM);           // y = a + b ln x
export const logHat = x => LOG14.a + LOG14.b * ln(x);
export const x14 = c => sweep(c, 1, 8);
export const DB14 = 10 * log10(2);                          // doubling the intensity adds 3.01 dB

// ---------- 2.15 semi-log plots: the bacteria counts with log₁₀ y ----------
export const x15 = c => sweep(c, 0, 6);
