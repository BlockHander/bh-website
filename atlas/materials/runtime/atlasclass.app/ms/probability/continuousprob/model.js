// Continuous random variables: every number the pages quote and the figure draws. Pure functions of the clock; every
// "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, sum, normCdf, normPdf, lnGamma } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const STILL = { pdf: 4.2, universal: 11, expo: 6.5, normal: 9, transform: 11, process: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export { normCdf, normPdf };

// ---------- 4.1 a PDF and its CDF: f(x) = (3/4) x (2 − x) on [0, 2] ----------
export const pdf1 = x => x < 0 || x > 2 ? 0 : 0.75 * x * (2 - x);
export const cdf1 = x => x <= 0 ? 0 : x >= 2 ? 1 : (3 * x * x - x ** 3) / 4;
export const A1 = 0.5, B1 = 1.5, P_AB = cdf1(B1) - cdf1(A1);          // 0.6875
export const E1 = 1, EX2_1 = 0.75 * (2 * 2 ** 4 / 4 - 2 ** 5 / 5), VAR1 = EX2_1 - E1 * E1;   // 1.2, 0.2
export const PDF = { period: 8 };
export const pdfX = c => sweep(c, 0.02, 1.98, PDF.period);            // the right end of the shaded area

// ---------- 4.2 universality of the uniform: X = −ln(1 − U) is Expo(1) ----------
export const UNI = { n: 300, each: 0.035, travel: 1.4, rest: 3, seed: 4201, bins: 10, w: 0.5 };
const ru = rng(UNI.seed);
export const US = Array.from({ length: UNI.n }, () => ru());
export const toExpo = u => -Math.log(1 - u);
export const XS = US.map(toExpo);
export const UNI_RUN = UNI.n * UNI.each + UNI.travel;
export const uniT = c => c % (UNI_RUN + UNI.rest);
export const landedU = t => Math.max(0, Math.min(UNI.n, Math.floor((t - UNI.travel) / UNI.each) + 1));
export const histU = k => { const h = Array(UNI.bins).fill(0); XS.slice(0, k).forEach(x => { const b = Math.floor(x / UNI.w); if (b < UNI.bins) h[b]++; }); return h; };
export const MEDIAN_E = Math.log(2);

// ---------- 4.3 the exponential and memorylessness: a wait with mean 10 minutes ----------
export const BUS = { mean: 10, s: 10, t: 5, period: 9 };
export const LAM = 1 / BUS.mean;
export const expPdf = (x, l = LAM) => x < 0 ? 0 : l * Math.exp(-l * x);
export const surv = (x, l = LAM) => Math.exp(-l * x);
export const P_GT15_GIVEN_10 = surv(BUS.s + BUS.t) / surv(BUS.s), P_GT5 = surv(BUS.t);   // both e^(−0.5)
export const P_GT10 = surv(BUS.s);
// the tail past s, slid back by s and stretched by e^(λs): it lands on the whole curve
export const expoU = c => smooth((Math.sin(2 * Math.PI * c / BUS.period - Math.PI / 2) + 1) / 2 * 1.4 - 0.2);

// ---------- 4.4 the normal: N(100, 15²), the IQ scale ----------
export const IQ = { mu: 100, sd: 15, cut: 130 };
export const P_IQ = 1 - normCdf(IQ.cut, IQ.mu, IQ.sd);                      // 0.0228
export const WITHIN = [1, 2, 3].map(k => normCdf(k) - normCdf(-k));          // 0.6827, 0.9545, 0.9973
export const NORM = { each: 3 };
export const bandK = c => 1 + Math.floor(c / NORM.each) % 3;
export const Z95 = 1.959964;      // Φ(1.96) = 0.975

// ---------- 4.5 a function of a random variable: Y = X² with X uniform on (0, 1) ----------
export const TR = { n: 260, each: 0.04, travel: 1.2, rest: 3, seed: 4501, bins: 10 };
const rt = rng(TR.seed);
export const TXS = Array.from({ length: TR.n }, () => rt());
export const TYS = TXS.map(x => x * x);
export const fY = y => 1 / (2 * Math.sqrt(y));
export const FY = y => Math.sqrt(y);
export const TR_RUN = TR.n * TR.each + TR.travel;
export const trT = c => c % (TR_RUN + TR.rest);
export const landedT = t => Math.max(0, Math.min(TR.n, Math.floor((t - TR.travel) / TR.each) + 1));
export const histT = k => { const h = Array(TR.bins).fill(0); TYS.slice(0, k).forEach(y => h[Math.min(TR.bins - 1, Math.floor(y * TR.bins))]++); return h; };
export const P_Y_LT_QUARTER = FY(0.25);                                         // 0.5
export const E_Y = 1 / 3;                                                       // E(X²) by LOTUS

// ---------- 4.6 the Poisson process: rate 3 per minute ----------
export const PP = { rate: 3, minutes: 60, rows: 6, run: 14, rest: 3, seed: 4601 };
const rp = rng(PP.seed);
export const ARRIVALS = (() => { const a = []; let t = 0; for (;;) { t += -Math.log(1 - rp()) / PP.rate; if (t >= PP.minutes) return a; a.push(t); } })();
export const GAPS = ARRIVALS.map((t, i) => t - (i ? ARRIVALS[i - 1] : 0));
export const ppT = c => PP.minutes * loop(c, PP.run, PP.rest);
export const countsPer = T => { const c = Array(Math.floor(T)).fill(0); ARRIVALS.forEach(t => { if (t < Math.floor(T)) c[Math.floor(t)]++; }); return c; };
export const pois = (k, l) => Math.exp(-l + k * Math.log(l) - lnGamma(k + 1));
export const KMAX = 9;
export const histPP = T => { const h = Array(KMAX + 1).fill(0); countsPer(T).forEach(k => h[Math.min(k, KMAX)]++); return h; };
export const MEAN_GAP = sum(GAPS) / GAPS.length;
export const P_NONE_MIN = Math.exp(-PP.rate);                                   // no arrival in a given minute
export const P_GAP_GT_HALF = Math.exp(-PP.rate * 0.5);
