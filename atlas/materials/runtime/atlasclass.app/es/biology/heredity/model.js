// Heredity model: every number the pages quote and the figure draws. Pure data and functions; each scene of the
// figure reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const phase = (c, run) => ((c % run) + run) % run / run;
// a value held at keyframes [[u, v], …] (v a number or an array of numbers), eased between them
export function keyed(frames, u, out) {
  let i = 0;
  while (i < frames.length - 1 && u > frames[i + 1][0]) i++;
  const [ua, a] = frames[i], [ub, b] = frames[Math.min(i + 1, frames.length - 1)];
  const k = ub > ua ? ease((u - ua) / (ub - ua)) : 0;
  if (typeof a === 'number') return a + (b - a) * k;
  for (let j = 0; j < a.length; j++) out[j] = a[j] + (b[j] - a[j]) * k;
  return out;
}
// every loop ends by shrinking what was made away (from `at`) and growing the start back in
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;     // the second half of the fade: the start is growing back
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };

// ---------- the opener and 5.1: meiosis in a cell with 2n = 4 ----------
// the stages a loop passes through, each [start, end of its move, name]; positions are in world.js
export const MEIOSIS = { run: 20, n: 2, human2n: 46, humanN: 23 };
export const STAGES = [
  [0.00, 0.08, "replicados: 2n = 4, cada cromosoma con dos cromátidas hermanas"],
  [0.08, 0.22, "los homólogos se aparean (profase I)"],
  [0.22, 0.36, "los pares se alinean en el centro (metafase I)"],
  [0.36, 0.52, "los homólogos se separan: dos células, n = 2 (meiosis I)"],
  [0.52, 0.66, "los cromosomas se alinean de manera individual (metafase II)"],
  [0.66, 0.96, "las hermanas se separan: cuatro células haploides (meiosis II)"],
];
export const STAGE_T = [0, 0.08, 0.16, 0.22, 0.30, 0.36, 0.46, 0.52, 0.60, 0.66, 0.76];   // move and hold times
export const stageOf = u => STAGES.reduce((s, x, i) => u >= x[0] ? i : s, 0);
// per stage: [cells, chromosomes per cell, chromatids per chromosome]
export const COUNTS = [[1, 4, 2], [1, 4, 2], [1, 4, 2], [2, 2, 2], [2, 2, 2], [4, 2, 1]];
export const DNA = [4, 4, 4, 2, 2, 1];           // DNA per cell, as multiples of a gamete's (a gamete is 1)

// ---------- 5.2 crossing over: one pair, genes A and B on either side of the chiasma ----------
export const CROSS = { run: 13 };
export const CROSS_T = [0, 0.08, 0.22, 0.30, 0.42, 0.55, 0.70, 0.76, 0.88];
export const CROSS_OUT = [["A B", 'parental'], ["A b", 'recombinant'], ["a B", 'recombinant'], ["a b", 'parental']];

// ---------- 5.2 independent assortment and random fertilization ----------
export const ASSORT = { run: 10 };
export const orient = u => u < 0.4 || u >= 0.95 ? 0 : u >= 0.5 && u < 0.9 ? 1 : u < 0.5 ? ease((u - 0.4) / 0.1) : 1 - ease((u - 0.9) / 0.05);
export const GAMETE_TYPES = ["A B", "a b", "A b", "a B"];
export const gameteKinds = n => 2 ** n;
export const HUMAN_GAMETES = gameteKinds(23);                 // 8 388 608
export const HUMAN_ZYGOTES = HUMAN_GAMETES ** 2;              // ≈ 7.0 × 10¹³, before crossing over

// ---------- 5.3 one gene: Mendel's round and wrinkled seeds, Rr × Rr ----------
export const MONO = { run: 10, start: 0.08, step: 0.13, dur: 0.12 };
// Mendel's own F2 counts (1866)
export const MENDEL = [
  { trait: "forma de la semilla", dom: 'round', rec: 'wrinkled', D: 5474, R: 1850 },
  { trait: "color de la semilla", dom: 'yellow', rec: 'green', D: 6022, R: 2001 },
  { trait: "color de la flor", dom: 'purple', rec: 'white', D: 705, R: 224 },
];
export const ratio = m => m.D / m.R;
// every cell of a cross: the gametes are strings of alleles, one letter per gene; a genotype sorts each gene's pair
export function cross(eggs, sperm) {
  return eggs.map(e => sperm.map(s => [...e].map((a, i) => [a, s[i]].sort().join('')).join('')));
}
export const MONO_GRID = cross(['R', 'r'], ['R', 'r']);        // [['RR', 'Rr'], ['Rr', 'rr']]
export const isRound = g => g.includes('R');
export const isYellow = g => g.includes('Y');

// ---------- 5.3 two genes, RrYy × RrYy, and the rules of probability ----------
export const DI = { run: 14, start: 0.06, step: 0.045, dur: 0.07 };
export const DI_GAMETES = ['RY', "Ry", 'rY', 'ry'];
export const DI_GRID = cross(DI_GAMETES, DI_GAMETES);
export const CLASSES = ["lisa amarilla", "lisa verde", "rugosa amarilla", "rugosa verde"];
export const classOf = g => (isRound(g) ? 0 : 2) + (isYellow(g) ? 0 : 1);
export const DI_COUNTS = CLASSES.map((_, k) => DI_GRID.flat().filter(g => classOf(g) === k).length);   // [9, 3, 3, 1]
export const diFilled = u => Math.min(16, Math.max(0, Math.floor((u - DI.start - DI.dur) / DI.step) + 1));

// ---------- 5.3 chi-square on Mendel's dihybrid count ----------
export const CHI = { run: 12, count: 0.7, df: 3 };
export const OBS = [315, 108, 101, 32];                          // Mendel's F2, in CLASSES order
export const NTOT = OBS.reduce((a, b) => a + b, 0);              // 556
export const EXP = DI_COUNTS.map(k => NTOT * k / 16);            // 312.75, 104.25, 104.25, 34.75
export const chi2 = (o, e) => o.reduce((s, x, i) => s + (x - e[i]) ** 2 / e[i], 0);
export const CHI2 = chi2(OBS, EXP);                              // 0.470
export const CRIT = { 1: 3.84, 2: 5.99, 3: 7.81, 4: 9.49, 5: 11.07 };   // p = 0.05, the AP formula sheet
export const chiU = c => ease(phase(c, CHI.run) / CHI.count);    // fraction of the seeds counted so far

// ---------- 5.4 linked genes: a testcross of an AaBb fly that got AB from one parent, ab from the other ----------
export const LINK = { run: 13.2, events: 11, A: -1.2, B: 0.6, x0: -3, x1: 3 };
// where each loop's crossovers fall along the chromosome, one per event
export const XO = [-2.3, 1.7, -0.4, 2.5, -1.8, 1.1, 0.2, 2.1, -2.7, 1.4, -0.9];
export const xoBetween = x => x > LINK.A && x < LINK.B;
export const TESTCROSS = [["A B / a b", 415, 'parental'], ["a b / a b", 405, 'parental'], ["A b / a b", 92, 'recombinant'], ["a B / a b", 88, 'recombinant']];
export const TC_N = TESTCROSS.reduce((s, r) => s + r[1], 0);
export const TC_REC = TESTCROSS.filter(r => r[2] === 'recombinant').reduce((s, r) => s + r[1], 0);
export const RF = TC_REC / TC_N;                                 // 0.18: 18 map units
// a three-gene map from pairwise recombination frequencies (%)
export const MAP3 = { AB: 18, BC: 7, AC: 25 };
export const linkEvent = c => { const t = phase(c, LINK.run) * LINK.events; return [Math.floor(t), t % 1]; };

// ---------- 5.4 X-linked: white eyes in fruit flies, Xᴿ Xʳ × Xᴿ Y ----------
export const SEX = { run: 10, start: 0.08, step: 0.13, dur: 0.12 };
export const SEX_EGGS = ['R', 'r'], SEX_SPERM = ['R', 'Y'];
export const sexKid = (e, s) => s === 'Y' ? { g: `X<sup>${e}</sup>Y`, sex: 'son', red: e === 'R' } : { g: `X<sup>${[e, s].sort().join('</sup>X<sup>')}</sup>`, sex: 'daughter', red: true };
export const SEX_GRID = SEX_EGGS.map(e => SEX_SPERM.map(s => sexKid(e, s)));

// ---------- 5.4 polygenic: three additive genes, AaBbCc × AaBbCc ----------
export const POLY = { run: 14, genes: 3, start: 0.04, step: 0.0125, dur: 0.06 };
export const POLY_N = 4 ** POLY.genes;                           // 64 equally likely combinations of gametes
export const POLY_COUNTS = Array.from({ length: 2 * POLY.genes + 1 }, (_, k) => comb(2 * POLY.genes, k));   // 1 6 15 20 15 6 1
// the 64 offspring in the order they fall: each is 6 allele draws; its class is how many are capital letters
export const POLY_ORDER = (() => {
  const out = []; let s = 7;
  for (let i = 0; i < POLY_N; i++) out.push(i);
  for (let i = POLY_N - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out.map(b => { let k = 0; for (let x = b; x; x >>= 1) k += x & 1; return k; });
})();
export const polyFallen = u => Math.min(POLY_N, Math.max(0, Math.floor((u - POLY.start - POLY.dur) / POLY.step) + 1));

// ---------- 5.4 inheritance outside the nucleus: mitochondria come with the egg ----------
export const MITO = { run: 12, egg: 36, sperm: 6, swim: 0.42, enter: 0.52, gone: 0.8 };
export const spermMitoLeft = u => u < MITO.enter ? 1 : 1 - ease((u - MITO.enter) / (MITO.gone - MITO.enter));

// ---------- 5.5 environment: temperature sets sex in a turtle with a pivotal temperature of 29 °C ----------
export const TSD = { run: 12, lo: 25, hi: 33, pivot: 29, width: 0.55, clutch: 12 };
export const female = T => 1 / (1 + Math.exp(-(T - TSD.pivot) / TSD.width));
export const tsdT = c => TSD.lo + (TSD.hi - TSD.lo) * (1 - Math.cos(2 * Math.PI * phase(c, TSD.run))) / 2;

// ---------- 5.6 nondisjunction: one pair fails to separate in meiosis I ----------
export const ND = { run: 18, human: { trisomy21: 47, turner: 45, klinefelter: 47 } };

// ---------- 5.6 a pedigree of an autosomal recessive trait ----------
export const PED = { run: 12 };
// who, [x, y] in the chart, sex, affected, the genotype deduced, and when in the loop it is worked out (null: unknown)
export const PEOPLE = [
  { id: 'I-1', at: [-2.6, 2], sex: 'm', aff: false, g: "Aa", when: 0.3 },
  { id: 'I-2', at: [-0.6, 2], sex: 'f', aff: false, g: "Aa", when: 0.3 },
  { id: 'II-1', at: [-2.4, 0], sex: 'f', aff: false, g: 'A–', when: 0.45 },
  { id: 'II-2', at: [-0.8, 0], sex: 'm', aff: true, g: 'aa', when: 0.12 },
  { id: 'II-3', at: [0.8, 0], sex: 'f', aff: false, g: 'A–', when: 0.45 },
  { id: 'III-1', at: [-0.8, -2], sex: 'f', aff: false, g: "Aa", when: 0.62 },
  { id: 'III-2', at: [0.8, -2], sex: 'm', aff: false, g: "Aa", when: 0.62 },
];
// II-1, unaffected child of two carriers: P(carrier) = (1/2)/(3/4) = 2/3
export const P_CARRIER_SIB = (2 / 4) / (3 / 4);
