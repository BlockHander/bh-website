// Mendelian inheritance model: every number the pages quote and the figure draws. Pure data and functions; each
// scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
// every loop ends by shrinking what was made away and growing the start back in
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;
export const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
export const frac = (p, q) => { const g = gcd(p, q); return `${p / g}/${q / g}`; };

// ---------- crosses: gametes are strings of alleles, one letter per gene; a genotype sorts each gene's pair ----------
export function gametes(g) { let out = ['']; for (let k = 0; k < g.length; k += 2) out = out.flatMap(p => [p + g[k], p + g[k + 1]]); return out; }
export const cross = (eggs, sperm) => eggs.map(e => sperm.map(s => [...e].map((a, i) => [a, s[i]].sort().join('')).join('')));
export const hasDom = (g, k) => g[2 * k] !== g[2 * k].toLowerCase() || g[2 * k + 1] !== g[2 * k + 1].toLowerCase();

// ---------- 1.1 segregation: Rr × Rr, Mendel's seed shape ----------
export const MONO = { run: 10, start: 0.06, step: 0.13, dur: 0.12 };
// Mendel's F2 counts (1866), dominant : recessive
export const MENDEL = [
  { trait: "forma de la semilla", dom: 'round', rec: 'wrinkled', D: 5474, R: 1850 },
  { trait: "color de la semilla", dom: 'yellow', rec: 'green', D: 6022, R: 2001 },
  { trait: "color de la flor", dom: 'purple', rec: 'white', D: 705, R: 224 },
  { trait: "forma de la vaina", dom: 'inflated', rec: 'constricted', D: 882, R: 299 },
  { trait: "color de la vaina", dom: 'green', rec: 'yellow', D: 428, R: 152 },
  { trait: "posición de la flor", dom: 'axial', rec: 'terminal', D: 651, R: 207 },
  { trait: "longitud del tallo", dom: 'tall', rec: 'dwarf', D: 787, R: 277 },
];
export const ratio = m => m.D / m.R;
export const MENDEL_D = MENDEL.reduce((s, m) => s + m.D, 0), MENDEL_R = MENDEL.reduce((s, m) => s + m.R, 0);   // 14,949 : 5,010
export const MONO_GRID = cross(['R', 'r'], ['R', 'r']);          // [['RR', 'Rr'], ['Rr', 'rr']]
export const filled = (u, tm, n) => { const pu = resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };

// ---------- 1.2 independent assortment: the branch diagram for Aa Bb × Aa Bb ----------
export const BRANCH = { run: 12, P: [3 / 4, 1 / 4] };
// the four leaves: [A_ or aa, B_ or bb, probability]
export const LEAVES = [[1, 1], [1, 0], [0, 1], [0, 0]].map(([a, b]) => [a, b, (a ? 3 : 1) * (b ? 3 : 1)]);   // ×1/16: 9, 3, 3, 1
// n genes, each heterozygous in both parents: kinds of gamete, genotype and phenotype among the offspring
export const kinds = n => ({ gametes: 2 ** n, genotypes: 3 ** n, phenotypes: 2 ** n, squares: 4 ** n });
export const TRI = { aAbbC: (3 / 4) * (1 / 4) * (3 / 4), aabbcc: (1 / 4) ** 3 };   // 9/64, 1/64

// ---------- 1.3 the binomial: families of n children, each affected with probability p ----------
export const BINOM = { run: 12, n: 4, p: 1 / 4, k: 2 };
export const binom = (n, k, p) => comb(n, k) * p ** k * (1 - p) ** (n - k);
export const BINOM_P = Array.from({ length: BINOM.n + 1 }, (_, k) => binom(BINOM.n, k, BINOM.p));   // 81, 108, 54, 12, 1 / 256

// ---------- 1.4 chi-square on Mendel's dihybrid F2 ----------
export const CHI = { run: 12, count: 0.7 };
export const CLASSES = ["lisa amarilla", "lisa verde", "rugosa amarilla", "rugosa verde"];
export const OBS = [315, 108, 101, 32];                          // Mendel (1866)
export const NTOT = OBS.reduce((a, b) => a + b, 0);              // 556
export const EXP = [9, 3, 3, 1].map(k => NTOT * k / 16);         // 312.75, 104.25, 104.25, 34.75
export const chi2 = (o, e) => o.reduce((s, x, i) => s + (x - e[i]) ** 2 / e[i], 0);
export const CHI2 = chi2(OBS, EXP);                              // 0.470
export const DF = OBS.length - 1;
export const CRIT = { 1: 3.841, 2: 5.991, 3: 7.815, 4: 9.488 };  // p = 0.05
// the chance of a χ² at least this large with 3 df (the closed form for odd df: erfc and one term)
const erfc = x => { const t = 1 / (1 + 0.5 * x), y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return y; };
export const pChi3 = x => erfc(Math.sqrt(x / 2)) + Math.sqrt(2 * x / Math.PI) * Math.exp(-x / 2);
export const P_VALUE = pChi3(CHI2);                              // ≈ 0.93
export const chiU = c => ease(phase(c, CHI.run) / CHI.count);

// ---------- 1.5 dominance: incomplete (snapdragon flower color), lethal (yellow mice) ----------
export const DOM = { run: 12, start: 0.1, step: 0.09, dur: 0.1, die: [0.62, 0.78] };
export const INC = cross(['R', 'W'], ['R', 'W']).flat();        // RR, RW, RW, WW: red, pink, pink, white
export const LETHAL = cross(['Y', 'y'], ['Y', 'y']).flat();     // YY dies before birth: 2 yellow : 1 not
export const ABO = { alleles: ['Iᴬ', 'Iᴮ', 'i'], genotypes: 6, phenotypes: 4 };
export const genotypeCount = n => n * (n + 1) / 2;              // n alleles: n homozygotes + n(n−1)/2 heterozygotes

// ---------- 1.6 epistasis: the 16 squares of a dihybrid cross, sorted by four rules ----------
export const EPI = { run: 24 };
export const DI_GAMETES = ['AB', "Ab", 'aB', 'ab'];
export const DI_GRID = cross(DI_GAMETES, DI_GAMETES);           // 4 × 4 genotypes like 'AaBb'
// each rule: its name, an example, and the class of a genotype (A_ = gene 1 dominant, B_ = gene 2)
export const MODES = [
  { name: "sin interacción", ex: "semillas de chícharo: forma y color", classes: ['A_B_', 'A_bb', 'aaB_', 'aabb'], of: (a, b) => a ? (b ? 0 : 1) : (b ? 2 : 3) },
  { name: "epistasia recesiva", ex: "pelaje del labrador: negro, chocolate, amarillo", classes: ["negro (B_E_)", "chocolate (bbE_)", "amarillo (_ _ee)"], of: (a, b) => !b ? 2 : a ? 0 : 1 },
  { name: "epistasia recesiva duplicada", ex: "flores de chícharo de olor: moradas, blancas", classes: ["morada (C_P_)", 'white'], of: (a, b) => a && b ? 0 : 1 },
  { name: "epistasia dominante", ex: "calabacita: blanca, amarilla, verde", classes: ["blanca (W_ _ _)", "amarilla (wwY_)", "verde (wwyy)"], of: (a, b) => a ? 0 : b ? 1 : 2 },
];
export const classOf = (mode, g) => MODES[mode].of(hasDom(g, 0), hasDom(g, 1));
export const counts = mode => MODES[mode].classes.map((_, k) => DI_GRID.flat().filter(g => classOf(mode, g) === k).length);   // 9:3:3:1, 9:3:4, 9:7, 12:3:1
export const modeAt = c => Math.floor(phase(c, EPI.run) * MODES.length);
export const flipAt = c => { const t = (phase(c, EPI.run) * MODES.length) % 1; return t < 0.12 ? ease(t / 0.12) : 1; };   // how far the tiles have turned to this mode

// ---------- 1.7 a pedigree: an autosomal recessive trait ----------
export const PED = { run: 14, steps: [0.15, 0.35, 0.55, 0.75] };
// II-2's sister is unaffected, her parents carriers: P(carrier | unaffected) = (1/2)/(3/4); her partner is a known carrier
export const P_SIB = (2 / 4) / (3 / 4);                         // 2/3
export const P_KID = P_SIB * 1 * (1 / 4);                       // 2/3 × 1 × 1/4 = 1/6
export const pedStep = c => PED.steps.filter(s => phase(c, PED.run) >= s).length;
