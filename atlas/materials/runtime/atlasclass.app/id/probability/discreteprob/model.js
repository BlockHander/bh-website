// Discrete random variables: every number the pages quote and the figure draws. Pure functions of the clock; every
// "random" outcome is drawn from a seeded rng (dist.js), so each visit and each check sees the same ones.
import { rng, sum, choose, binomPdf, binomCdf, lnGamma } from '../dist.js';

export const loop = (c, run, rest = 0) => Math.min((c % (run + rest)) / run, 1);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
// a smooth back-and-forth between a and b over a period p: closes on itself
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const STILL = { dice: 14, binom: 3.5, hyper: 9, nbin: 14, poisson: 9, hats: 40, spread: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export { choose, binomPdf };
export const muOf = (xs, ps) => sum(xs.map((x, i) => x * ps[i]));
export const varOf = (xs, ps) => { const m = muOf(xs, ps); return sum(xs.map((x, i) => (x - m) ** 2 * ps[i])); };
export const fact = n => n <= 1 ? 1 : n * fact(n - 1);

// ---------- 3.1 X = the sum of two dice: its PMF and CDF ----------
export const SUMS = Array.from({ length: 11 }, (_, i) => i + 2);
export const PSUM = SUMS.map(s => (6 - Math.abs(s - 7)) / 36);
export const CSUM = PSUM.map((_, i) => sum(PSUM.slice(0, i + 1)));
export const ROLL = { n: 400, run: 12, rest: 3, seed: 3101 };
const r1 = rng(ROLL.seed);
export const ROLLS = Array.from({ length: ROLL.n }, () => 2 + Math.floor(r1() * 6) + Math.floor(r1() * 6));
export const rollN = c => Math.max(1, Math.ceil(ROLL.n * loop(c, ROLL.run, ROLL.rest) ** 2));
export const freqAt = n => SUMS.map(s => ROLLS.slice(0, n).filter(v => v === s).length / n);
export const P_SUM_LE4 = CSUM[2], P_SUM_7 = PSUM[5];

// ---------- 3.2 the binomial: n = 20, p sweeping ----------
export const BIN = { n: 20, pLo: 0.1, pHi: 0.9, period: 14 };
export const binP = c => sweep(c, BIN.pLo, BIN.pHi, BIN.period);
// guessing on a 20-question test with 4 choices each
export const GUESS = { n: 20, p: 0.25, pass: 10 };
export const GUESS_PASS = 1 - binomCdf(GUESS.pass - 1, GUESS.n, GUESS.p);
export const GUESS_MU = GUESS.n * GUESS.p, GUESS_5 = binomPdf(5, GUESS.n, GUESS.p);

// ---------- 3.3 the hypergeometric: an urn of 8 red and 12 black, draw 6 without replacement ----------
export const URN = { w: 8, b: 12, n: 6, each: 0.7, draws: 30, seed: 3301 };
export const hgeom = (k, w, b, n) => choose(w, k) * choose(b, n - k) / choose(w + b, n);
export const HKS = Array.from({ length: URN.n + 1 }, (_, k) => k);
export const HPMF = HKS.map(k => hgeom(k, URN.w, URN.b, URN.n));
export const BPMF = HKS.map(k => binomPdf(k, URN.n, URN.w / (URN.w + URN.b)));
export const H_MU = URN.n * URN.w / (URN.w + URN.b);
export const H_VAR = H_MU * (1 - URN.w / (URN.w + URN.b)) * (URN.w + URN.b - URN.n) / (URN.w + URN.b - 1);
export const B_VAR = URN.n * 0.4 * 0.6;
// a seeded run of draws: each an order of the 20 balls, its first 6 drawn
const r3 = rng(URN.seed);
export const ORDERS = Array.from({ length: URN.draws }, () => { const a = Array.from({ length: URN.w + URN.b }, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r3() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, URN.n); });
export const drawIdx = c => Math.floor(c / (URN.each * (URN.n + 2))) % URN.draws;
export const drawStep = c => Math.floor((c % (URN.each * (URN.n + 2))) / URN.each);   // 0 … n + 1
export const redOf = order => order.filter(i => i < URN.w).length;
// aces in a five-card hand
export const ACES = [0, 1, 2, 3, 4].map(k => hgeom(k, 4, 48, 5));

// ---------- 3.4 the negative binomial: failures before the 3rd success, p = 0.4 ----------
export const NB = { r: 3, p: 0.4, show: 16, each: 0.28, gap: 1.0, runs: 24, seed: 3401 };
export const nbinom = (k, r, p) => choose(k + r - 1, r - 1) * p ** r * (1 - p) ** k;
export const NKS = Array.from({ length: NB.show }, (_, k) => k);
export const NPMF = NKS.map(k => nbinom(k, NB.r, NB.p));
export const NB_MU = NB.r * (1 - NB.p) / NB.p, NB_VAR = NB.r * (1 - NB.p) / NB.p ** 2;
export const GEO_MU = (1 - NB.p) / NB.p;         // failures before the first success
const r4 = rng(NB.seed);
// each run: its trials (1 success, 0 failure) up to the r-th success, kept only if it fits the row
export const RUNS = []; while (RUNS.length < NB.runs) { const t = []; let s = 0; while (s < NB.r) { const w = r4() < NB.p ? 1 : 0; t.push(w); s += w; } if (t.length - NB.r < NB.show) RUNS.push(t); }
export const RSTART = RUNS.map((_, i) => sum(RUNS.slice(0, i).map(t => t.length * NB.each + NB.gap)));
export const NB_RUN = RSTART.at(-1) + RUNS.at(-1).length * NB.each + NB.gap;
export function nbAt(c) {
  const t = c % NB_RUN; let i = 0; while (i < RUNS.length - 1 && RSTART[i + 1] <= t) i++;
  return { i, open: Math.min(RUNS[i].length, Math.floor((t - RSTART[i]) / NB.each) + 1), done: t - RSTART[i] >= RUNS[i].length * NB.each };
}

// ---------- 3.5 the Poisson: Bortkiewicz's horse kicks ----------
// Deaths from horse kicks in 10 Prussian army corps over 20 years (1875–1894): 200 corps-years, by deaths in the year.
// Ladislaus von Bortkiewicz, Das Gesetz der kleinen Zahlen (1898), as tabulated in most texts.
export const KICKS = { deaths: [0, 1, 2, 3, 4], years: [109, 65, 22, 3, 1] };
export const CY = sum(KICKS.years), TOTAL = sum(KICKS.deaths.map((d, i) => d * KICKS.years[i]));
export const LAMBDA = TOTAL / CY;                                                  // 0.61
export const pois = (k, l) => Math.exp(-l + k * Math.log(l) - lnGamma(k + 1));
export const EXPECT = KICKS.deaths.map(k => CY * pois(k, LAMBDA));
export const K_VAR = sum(KICKS.deaths.map((d, i) => (d - LAMBDA) ** 2 * KICKS.years[i])) / CY;   // the data's own variance
export const KICK = { run: 12, rest: 3 };
export const kickN = c => Math.round(CY * loop(c, KICK.run, KICK.rest));
// corps-years, revealed one by one, in a seeded order
const r5 = rng(3501);
export const YEARS = (() => { const a = KICKS.years.flatMap((n, d) => Array(n).fill(d)); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r5() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const countsAt = n => KICKS.deaths.map(d => YEARS.slice(0, n).filter(v => v === d).length);
// the Poisson approximation to the binomial, and to the birthday problem
export const APPROX = { n: 1000, p: 0.002, k: 3 };
export const APPROX_BIN = binomPdf(APPROX.k, APPROX.n, APPROX.p), APPROX_POIS = pois(APPROX.k, APPROX.n * APPROX.p);
export const BDAY_L = choose(23, 2) / 365, BDAY_APPROX = 1 - Math.exp(-BDAY_L);
export const BDAY_EXACT = (() => { let p = 1; for (let i = 0; i < 23; i++) p *= (365 - i) / 365; return 1 - p; })();

// ---------- 3.6 linearity and indicators: hats returned at random ----------
export const HATS = { n: 10, each: 0.9, rounds: 120, seed: 3601 };
const r6 = rng(HATS.seed);
export const SHUF = Array.from({ length: HATS.rounds }, () => { const a = Array.from({ length: HATS.n }, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r6() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; });
export const matches = a => a.filter((v, i) => v === i).length;
export const roundIdx = c => Math.floor(c / HATS.each) % HATS.rounds;
export const meanSoFar = k => sum(SHUF.slice(0, k + 1).map(matches)) / (k + 1);
// distinct birthdays among 23 people, expected (indicators, one per day)
export const DISTINCT = 365 * (1 - (364 / 365) ** 23);

// ---------- 3.7 variance and LOTUS: one fair die ----------
export const DIE = [1, 2, 3, 4, 5, 6], PD = DIE.map(() => 1 / 6);
export const D_MU = muOf(DIE, PD), D_EX2 = sum(DIE.map(x => x * x / 6)), D_VAR = D_EX2 - D_MU ** 2, D_SD = Math.sqrt(D_VAR);
export const SUM_VAR = varOf(SUMS, PSUM);                 // 35/6
export const SPREAD = { each: 1.6 };
export const faceAt = c => Math.floor(c / SPREAD.each) % 6;
