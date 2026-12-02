// Inequalities and limit theorems: every number the pages quote and the figure draws. Pure functions of the clock;
// every "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, sum, normCdf, normPdf, binomPdf, binomCdf } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const STILL = { ineq: 7, lln: 13, mgf: 3, clt: 13, approx: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export { normCdf, normPdf, binomPdf };

// ---------- 6.1 Markov and Chebyshev, against X ~ Expo(1) (mean 1, SD 1) ----------
export const INEQ = { lo: 1, hi: 5, period: 14 };
export const aAt = c => sweep(c, INEQ.lo, INEQ.hi, INEQ.period);
export const tailE = a => Math.exp(-a);                 // P(X ≥ a)
export const markov = a => 1 / a;                       // E(X)/a
export const P_GE3 = tailE(3), MARKOV3 = markov(3);      // 0.0498 against 1/3
// Chebyshev at k = 2: P(|X − 1| ≥ 2) = P(X ≥ 3) for X ≥ 0
export const CHEB2 = 1 / 4, NORM2 = 2 * (1 - normCdf(2));   // the bound, and what a normal gives: 0.0455

// ---------- 6.2 the law of large numbers: running means of die rolls, five paths ----------
export const LLN = { paths: 5, n: 500, run: 14, rest: 3, seed: 6201 };
const rl = rng(LLN.seed);
export const PATHS = Array.from({ length: LLN.paths }, () => { let s = 0; return Array.from({ length: LLN.n }, (_, i) => (s += 1 + Math.floor(rl() * 6)) / (i + 1)); });
export const llnN = c => Math.max(1, Math.round(LLN.n * smooth(loop(c, LLN.run, LLN.rest))));
export const D_VAR = 35 / 12;
export const chebLLN = (n, e) => Math.min(1, D_VAR / (n * e * e));      // P(|X̄ − 3.5| ≥ e) ≤ σ²/(n e²)
export const CHEB_100 = chebLLN(100, 0.5), CHEB_1000 = chebLLN(1000, 0.1);

// ---------- 6.3 the moment generating function of Expo(1): M(t) = 1/(1 − t), t < 1 ----------
export const MGF = { lo: -1.5, hi: 0.6, period: 12 };
export const mgfE = t => 1 / (1 - t);
export const dmgfE = t => 1 / (1 - t) ** 2;
export const mgfN = t => Math.exp(t * t / 2);
export const tAt = c => sweep(c, MGF.lo, MGF.hi, MGF.period);
export const fact = n => n <= 1 ? 1 : n * fact(n - 1);

// ---------- 6.4 the central limit theorem: the sum of n dice, standardized, against φ ----------
export const CLT = { ns: [1, 2, 3, 5, 10, 30], each: 3 };
export const nAt = c => CLT.ns[Math.floor(c / CLT.each) % CLT.ns.length];
const DIE = [1, 1, 1, 1, 1, 1].map(p => p / 6);
// the exact PMF of the sum of n dice, by repeated convolution: index s − n
export const dicePmf = n => { let p = [1]; for (let k = 0; k < n; k++) { const q = Array(p.length + 5).fill(0); p.forEach((a, i) => DIE.forEach((b, j) => { q[i + j] += a * b; })); p = q; } return p; };
export const PMFS = Object.fromEntries(CLT.ns.map(n => [n, dicePmf(n)]));
// the chance the sum of 30 dice is at most 100, exact and by the CLT with a continuity correction
export const S30 = { n: 30, s: 100 };
export const P30_EXACT = sum(PMFS[30].slice(0, S30.s - S30.n + 1));
export const P30_CLT = normCdf(S30.s + 0.5, 3.5 * S30.n, Math.sqrt(D_VAR * S30.n));

// ---------- 6.5 the normal approximation to Bin(100, 1/2): P(X ≥ cut) ----------
export const APX = { n: 100, p: 0.5, cut: 60, lo: 50, hi: 64, period: 15 };
export const A_MU = APX.n * APX.p, A_SD = Math.sqrt(APX.n * APX.p * (1 - APX.p));
export const exactGE = k => 1 - binomCdf(k - 1, APX.n, APX.p);
export const ccGE = k => 1 - normCdf(k - 0.5, A_MU, A_SD);
export const rawGE = k => 1 - normCdf(k, A_MU, A_SD);
export const P60 = { exact: exactGE(APX.cut), cc: ccGE(APX.cut), raw: rawGE(APX.cut) };   // 0.0284, 0.0287, 0.0228
export const cutAt = c => Math.round(sweep(c, APX.lo, APX.hi, APX.period));
