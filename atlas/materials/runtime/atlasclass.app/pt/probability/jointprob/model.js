// Joint distributions: every number the pages quote and the figure draws. Pure functions of the clock; every
// "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, gauss, sum, binomPdf } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const STILL = { grid: 7.5, cloud: 4, conv: 6, adam: 30 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export { binomPdf };

// ---------- 5.1 and 5.2 two dice: L = the smaller, H = the larger ----------
export const FACES = [1, 2, 3, 4, 5, 6];
// P(L = i, H = j): 1/36 on the diagonal (both dice show i), 2/36 above it (either die can be the small one)
export const joint = (i, j) => i > j ? 0 : i === j ? 1 / 36 : 2 / 36;
export const PL = FACES.map(i => sum(FACES.map(j => joint(i, j))));     // (13 − 2i)/36
export const PH = FACES.map(j => sum(FACES.map(i => joint(i, j))));     // (2j − 1)/36
export const EL = sum(FACES.map((i, k) => i * PL[k])), EH = sum(FACES.map((j, k) => j * PH[k]));   // 91/36, 161/36
export const VL = sum(FACES.map((i, k) => i * i * PL[k])) - EL * EL, VH = sum(FACES.map((j, k) => j * j * PH[k])) - EH * EH;
export const ELH = sum(FACES.flatMap(i => FACES.map(j => i * j * joint(i, j))));   // = E(D1 D2) = 3.5² = 12.25
export const COV_LH = ELH - EL * EH, CORR_LH = COV_LH / Math.sqrt(VL * VH);
// the slice the figure lights: L = given; the conditional PMF of H given it
export const GRID = { each: 2.5 };
export const sliceOf = c => Math.floor(c / GRID.each) % 6;        // index 0..5, L = index + 1
export const condH = i => FACES.map(j => joint(i, j) / PL[i - 1]);
export const P_H6_GIVEN_L2 = condH(2)[5], E_H_GIVEN_L = FACES.map(i => sum(FACES.map((j, k) => j * condH(i)[k])));

// ---------- 5.3 covariance and correlation: a cloud of 400 standard bivariate normal points, ρ sweeping ----------
export const CLOUD = { n: 400, lo: -0.9, hi: 0.9, period: 16, seed: 5301 };
const g = gauss(rng(CLOUD.seed));
export const Z1 = Array.from({ length: CLOUD.n }, () => g()), Z2 = Array.from({ length: CLOUD.n }, () => g());
export const rhoAt = c => sweep(c, CLOUD.hi, CLOUD.lo, CLOUD.period);
export const yOf = (i, r) => r * Z1[i] + Math.sqrt(1 - r * r) * Z2[i];
export function corrOf(r) {
  const n = CLOUD.n, ys = Z1.map((_, i) => yOf(i, r)), mx = sum(Z1) / n, my = sum(ys) / n;
  const sxy = sum(Z1.map((x, i) => (x - mx) * (ys[i] - my))), sxx = sum(Z1.map(x => (x - mx) ** 2)), syy = sum(ys.map(y => (y - my) ** 2));
  return sxy / Math.sqrt(sxx * syy);
}
// heights (hypothetical, in inches): X ~ N(68, 3²), Y ~ N(70, 3²) with correlation 0.5
export const HT = { sx: 3, sy: 3, r: 0.5 };
export const VAR_SUM_HT = HT.sx ** 2 + HT.sy ** 2 + 2 * HT.r * HT.sx * HT.sy, VAR_DIFF_HT = HT.sx ** 2 + HT.sy ** 2 - 2 * HT.r * HT.sx * HT.sy;

// ---------- 5.4 convolution: T = U1 + U2, two independent Unif(0, 1) ----------
export const CONV = { n: 400, period: 12, seed: 5401 };
const rc = rng(CONV.seed);
export const UV = Array.from({ length: CONV.n }, () => [rc(), rc()]);
export const tAt = c => sweep(c, 0, 2, CONV.period);
export const triPdf = t => t <= 0 || t >= 2 ? 0 : t <= 1 ? t : 2 - t;
export const triCdf = t => t <= 0 ? 0 : t >= 2 ? 1 : t <= 1 ? t * t / 2 : 1 - (2 - t) ** 2 / 2;
export const P_T_LE_HALF = triCdf(0.5), P_T_LE_1_5 = triCdf(1.5);      // 0.125, 0.875
export const belowShare = t => UV.filter(([a, b]) => a + b <= t).length / CONV.n;

// ---------- 5.5 conditional expectation: roll a die X, flip X fair coins, Y = the heads ----------
export const ADAM = { n: 120, each: 0.45, rest: 4, seed: 5501 };
const ra = rng(ADAM.seed);
export const TRIALS = Array.from({ length: ADAM.n }, () => { const x = 1 + Math.floor(ra() * 6), coins = Array.from({ length: x }, () => ra() < 0.5); return { x, coins, y: coins.filter(Boolean).length }; });
export const ADAM_RUN = ADAM.n * ADAM.each;
export const trialAt = c => { const t = c % (ADAM_RUN + ADAM.rest); return Math.min(ADAM.n, Math.floor(t / ADAM.each) + 1); };
export const meanY = k => sum(TRIALS.slice(0, k).map(t => t.y)) / k;
export const E_X = 3.5, VAR_X = 35 / 12;
export const E_Y = E_X / 2;                                   // Adam: E(E(Y | X)) = E(X/2)
export const E_VAR = E_X / 4, VAR_E = VAR_X / 4, VAR_Y = E_VAR + VAR_E;   // Eve: 0.875 + 0.729 = 1.604
// the exact PMF of Y, by the law of total probability, as a check on Adam and Eve
export const PY = Array.from({ length: 7 }, (_, y) => sum(FACES.map(x => binomPdf(y, x, 0.5) / 6)));
