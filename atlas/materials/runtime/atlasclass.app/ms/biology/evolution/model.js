// Natural selection model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through the helpers below. Random populations come from a seeded generator,
// so the figure, the text and the readout always show the same individuals.
const TAU = 2 * Math.PI;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
// a seeded uniform generator in [0, 1) (mulberry32)
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// a fixed random order of 0…n−1 (who turns dark first, who is resistant first)
export function shuffle(n, seed) { const r = rng(seed), a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// standard normal density scaled so its peak is 1
export const bell = (x, m = 0, s = 1) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / s;

// One phenotype favoured each round: the other survives at 1 − s; survivors breed back to full size and offspring
// resemble parents. f′ = f / (f + (1 − f)(1 − s)). Used by the moths (7.1) and the bacteria (7.8).
export const nextFreq = (f, s) => f / (f + (1 - f) * (1 - s));
export const freqs = (f0, s, n) => { const out = [f0]; for (let k = 0; k < n; k++) out.push(nextFreq(out[k], s)); return out; };
// the same, played out on n individuals: each round the unfavoured die with chance s, and each gap is refilled by the
// offspring of a random survivor, who inherits its parent's phenotype. on[i]: individual i has the favoured phenotype.
export function simulate(n, k0, s, rounds, seed) {
  const r = rng(seed), rank = shuffle(n, seed + 1), out = [];
  let on = rank.map(x => x < k0);
  for (let g = 0; g < rounds; g++) {
    const dead = on.map(d => !d && r() < s), alive = on.flatMap((_, i) => dead[i] ? [] : [i]);
    const next = on.map((d, i) => dead[i] ? on[alive[Math.floor(r() * alive.length)]] : d);
    out.push({ on, dead, n: on.filter(Boolean).length, died: dead.filter(Boolean).length }); on = next;
  }
  out.push({ on, dead: on.map(() => false), n: on.filter(Boolean).length, died: 0 });
  return out;
}
// where a looping run of rounds is: round k (0…n−1), phase u in [0, 1) within it; held at the end for `rest` seconds
export function roundAt(c, n, len, rest) {
  const t = c % (n * len + rest);
  if (t >= n * len) return { k: n - 1, u: 0.999, held: true };
  return { k: Math.floor(t / len), u: (t % len) / len, held: false };
}

// ---------- opener and 7.1: peppered moths on soot-darkened bark ----------
// birds find light moths on dark bark: half the light moths are eaten each generation, no dark ones
export const MOTH = { n: 44, f0: 0.05, s: 0.5, gens: 8, len: 2.6, rest: 3 };
export const MOTH_F = freqs(MOTH.f0, MOTH.s, MOTH.gens);         // dark fraction, generation 0…8
export const mothAt = c => roundAt(c, MOTH.gens, MOTH.len, MOTH.rest);
export const MOTHS = simulate(MOTH.n, Math.round(MOTH.f0 * MOTH.n), MOTH.s, MOTH.gens, 219);   // the moths drawn (a seed that tracks the expectation)

// ---------- 7.2 three kinds of selection: a trait distribution reshaped over generations ----------
export const SEL = { run: 9, rest: 2.5, shift: 1.2, narrow: 0.55, split: 1.35, splitS: 0.6, gens: 20 };
export const selU = c => smooth((c % (SEL.run + SEL.rest)) / SEL.run);
export const selGen = c => Math.round(selU(c) * SEL.gens);
export const DIST = {
  directional: u => x => bell(x, SEL.shift * u),
  stabilizing: u => x => bell(x, 0, 1 - (1 - SEL.narrow) * u),
  disruptive: u => x => 0.5 * bell(x, -SEL.split * u, 1 - (1 - SEL.splitS) * u) + 0.5 * bell(x, SEL.split * u, 1 - (1 - SEL.splitS) * u),
};
// relative fitness of each phenotype (what the environment favours), 0…1
export const FIT = {
  directional: x => 1 / (1 + Math.exp(-1.6 * x)),
  stabilizing: x => Math.exp(-x * x / 1.2),
  disruptive: x => 1 - 0.85 * Math.exp(-x * x / 0.8),
};
// the mean and spread of the drawn distributions, at the end of the run
export const SEL_END = { mean: SEL.shift, sd: SEL.narrow };

// ---------- 7.3 artificial selection: a breeder keeps the tallest fifth as parents ----------
// height in cm; offspring regress part of the way: only half of the parents' advantage is inherited
export const ART = { m0: 50, sd: 6, keep: 0.2, pass: 0.5, gens: 5, len: 2.4, rest: 2.5, x0: 30, x1: 100, bin: 2.5 };
const Z = x => Math.exp(-x * x / 2) / Math.sqrt(TAU);
// the z above which the top `keep` of a normal lies (bisection on the upper tail)
const tailZ = p => { let lo = 0, hi = 5; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, t = 0.5 * erfc(m / Math.SQRT2); if (t > p) lo = m; else hi = m; } return (lo + hi) / 2; };
function erfc(x) { const t = 1 / (1 + 0.5 * Math.abs(x)), y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : 2 - y; }
export const ART_Z = tailZ(ART.keep);                              // 0.842
export const ART_GAIN = ART.sd * Z(ART_Z) / ART.keep;              // chosen parents' mean minus the population mean
export const ART_MEAN = Array.from({ length: ART.gens + 1 }, (_, g) => ART.m0 + g * ART.pass * ART_GAIN);
export const artCut = g => ART_MEAN[g] + ART_Z * ART.sd;            // the shortest plant kept
export const artAt = c => roundAt(c, ART.gens, ART.len, ART.rest);
export const artDensity = (x, g) => Math.exp(-((x - ART_MEAN[g]) ** 2) / (2 * ART.sd ** 2));

// ---------- 7.4 genetic drift: allele frequency in small and large populations (Wright–Fisher) ----------
export const DRIFT = { small: 10, large: 500, lines: 6, gens: 60, p0: 0.5, run: 12, rest: 2.5 };
function wf(N, seed) {
  const r = rng(seed), out = [DRIFT.p0];
  for (let g = 0; g < DRIFT.gens; g++) { const p = out[g]; let k = 0; for (let a = 0; a < 2 * N; a++) if (r() < p) k++; out.push(k / (2 * N)); }
  return out;
}
export const DRIFT_SMALL = Array.from({ length: DRIFT.lines }, (_, i) => wf(DRIFT.small, 11 + 7919 * i));
export const DRIFT_LARGE = Array.from({ length: DRIFT.lines }, (_, i) => wf(DRIFT.large, 41 + 7919 * i));
export const driftGen = c => Math.min((c % (DRIFT.run + DRIFT.rest)) / DRIFT.run, 1) * DRIFT.gens;
export const pAt = (line, g) => { const i = Math.min(Math.floor(g), DRIFT.gens - 1), u = g - i; return line[i] + (line[i + 1] - line[i]) * u; };
// the first generation at which a line hit 0 or 1 (fixed or lost), or null
export const fixedAt = line => { const g = line.findIndex(p => p === 0 || p === 1); return g < 0 ? null : g; };
export const nFixed = (set, g) => set.filter(l => { const f = fixedAt(l); return f !== null && f <= g; }).length;
export const spread = (set, g) => Math.max(...set.map(l => l[g])) - Math.min(...set.map(l => l[g]));

// ---------- 7.5 Hardy–Weinberg: p sweeps; the genotype square p² + 2pq + q² ----------
export const HW = { a: 0.2, b: 0.8, run: 12 };
export const hwP = c => HW.a + (HW.b - HW.a) * (1 - Math.cos(TAU * c / HW.run)) / 2;
export const hw = p => { const q = 1 - p; return { p, q, AA: p * p, Aa: 2 * p * q, aa: q * q }; };
// the worked example: 16 of 100 flowers show the recessive (white) phenotype
export const HWX = { n: 100, white: 16 };
export const HWX_Q = Math.sqrt(HWX.white / HWX.n), HWX_P = 1 - HWX_Q;
// a population out of equilibrium: counted genotypes
export const HWC = { AA: 45, Aa: 30, aa: 25 };
export const HWC_N = HWC.AA + HWC.Aa + HWC.aa, HWC_P = (2 * HWC.AA + HWC.Aa) / (2 * HWC_N);

// ---------- 7.6 homologous forelimbs: one skeleton morphing human → cat → whale → bat ----------
// lengths in world metres; a0 upper arm and a1 forearm angles (degrees from +x); spread between digits (degrees);
// thumb: the first digit's size relative to the others
export const LIMBS = [
  { key: 'human', name: "Manusia", use: 'grasping', L0: 2.6, L1: 2.2, Lm: 0.7, Lp: 0.42, a0: -78, a1: -95, spread: 13, bend: 4, thumb: 0.75, w: 0.24 },
  { key: 'cat', name: "Kucing", use: 'walking', L0: 2.1, L1: 2.2, Lm: 0.55, Lp: 0.28, a0: -125, a1: -82, spread: 8, bend: 30, thumb: 0.45, w: 0.2 },
  { key: 'whale', name: "Ikan paus", use: 'swimming', L0: 1.0, L1: 0.95, Lm: 0.9, Lp: 0.62, a0: -25, a1: -32, spread: 7, bend: -2, thumb: 0.5, w: 0.34 },
  { key: 'bat', name: "Kelawar", use: 'flying', L0: 1.5, L1: 2.1, Lm: 1.4, Lp: 0.8, a0: 20, a1: -5, spread: 20, bend: -4, thumb: 0.22, w: 0.11 },
];
export const LIMB = { hold: 2.6, morph: 1.6 };
export function limbAt(c) {
  const per = LIMB.hold + LIMB.morph, n = LIMBS.length, t = c % (per * n), k = Math.floor(t / per), r = t - k * per;
  const u = r < LIMB.hold ? 0 : smooth((r - LIMB.hold) / LIMB.morph), A = LIMBS[k], B = LIMBS[(k + 1) % n];
  const mix = {}; for (const key of Object.keys(A)) if (typeof A[key] === 'number') mix[key] = A[key] + (B[key] - A[key]) * u;
  return { ...mix, from: A, to: B, u, name: u < 0.5 ? A.name : B.name };
}
// radiometric dating: potassium-40 (half-life 1.25 billion years)
export const K40 = { half: 1.25, left: 0.25 };
export const K40_AGE = K40.half * Math.log2(1 / K40.left);

// ---------- 7.7 common ancestry: three cells, the shared machinery ----------
export const CELLS = { ribo: [16, 22, 22], pulse: 3.2 };

// ---------- 7.8 antibiotic resistance: rounds of treatment ----------
// the antibiotic kills 90% of susceptible cells each round and no resistant ones; the survivors regrow
export const DRUG = { n: 110, r0: 0.02, kill: 0.9, rounds: 4, len: 3.4, rest: 2.5 };
export const DRUG_F = freqs(DRUG.r0, DRUG.kill, DRUG.rounds);
export const drugAt = c => roundAt(c, DRUG.rounds, DRUG.len, DRUG.rest);
export const BUGS = simulate(DRUG.n, Math.round(DRUG.r0 * DRUG.n), DRUG.kill, DRUG.rounds, 3);   // the cells drawn

// ---------- 7.9 phylogeny: a cladogram growing upward in time ----------
// taxa, outgroup first; each trait is gained on the stem just before the taxa that share it
export const TAXA = ['lancelet', 'lamprey', 'tuna', 'salamander', 'turtle', 'leopard'];
export const TRAITS = ["tulang belakang", "rahang berengsel", "empat anggota", "telur beramnion", 'hair'];
// has[t][i]: does taxon i have trait t (each trait from trait index + 1 onward)
export const HAS = TRAITS.map((_, t) => TAXA.map((__, i) => i > t));
export const TREE = { top: 6, step: 1.2, run: 9, rest: 3.5 };
export const treeS = c => Math.min((c % (TREE.run + TREE.rest)) / TREE.run, 1) * TREE.top;   // the height time has reached
export const nodeH = j => j * TREE.step;                         // where taxon j branches off the stem (j = 0…4)

// ---------- 7.10 speciation: a barrier splits one population ----------
export const SPEC = { n: 56, loop: 20, rise: [3, 5], diverge: [5, 11], fall: [11.5, 13.5], reset: [18.5, 20] };
export function specAt(c) {
  const t = c % SPEC.loop, [r0, r1] = SPEC.rise, [d0, d1] = SPEC.diverge, [f0, f1] = SPEC.fall, [z0, z1] = SPEC.reset;
  const wall = t < r0 ? 0 : t < r1 ? smooth((t - r0) / (r1 - r0)) : t < f0 ? 1 : t < f1 ? 1 - smooth((t - f0) / (f1 - f0)) : 0;
  const div = t < d0 ? 0 : t < d1 ? smooth((t - d0) / (d1 - d0)) : t < z0 ? 1 : 1 - smooth((t - z0) / (z1 - z0));
  const phase = t < r0 ? "satu populasi" : t < d0 ? "satu halangan membahagikannya" : t < f0 ? "berpisah: mencapah" : "bersama semula: tiada pembiakan silang";
  return { t, wall, div, phase };
}

// ---------- 7.11 variation: a blight crosses a clone field and a varied field ----------
export const BLIGHT = { rows: 5, cols: 6, resist: 0.4, loop: 13, sweep: [2, 7], regrow: [10.5, 12.5] };
export const PLOT_N = BLIGHT.rows * BLIGHT.cols;
export const RESIST = shuffle(PLOT_N, 21).map(r => r < Math.round(BLIGHT.resist * PLOT_N));   // which plants of the varied plot carry resistance
export const RESIST_N = RESIST.filter(Boolean).length;
export function blightAt(c) {
  const t = c % BLIGHT.loop, [s0, s1] = BLIGHT.sweep, [g0, g1] = BLIGHT.regrow;
  const front = t < s0 ? -0.1 : t < s1 ? (t - s0) / (s1 - s0) : 1.1;        // how far across the plots (0…1)
  const back = t < g0 ? 0 : t < g1 ? smooth((t - g0) / (g1 - g0)) : 1;       // replanting
  return { t, front, back };
}
// relative fitness: offspring per genotype, divided by the best
export const FITX = { AA: 50, Aa: 40, aa: 20 };
export const FITX_W = Object.fromEntries(Object.entries(FITX).map(([g, n]) => [g, n / Math.max(...Object.values(FITX))]));

// ---------- 7.12 origin of life: the Miller–Urey apparatus, circulating ----------
export const ORIGIN = { n: 34, loop: 8, spark: 0.2, earth: 4.6, hostile: 3.9, fossil: 3.5, year: 1953 };
export const originU = (c, i) => ((c / ORIGIN.loop + i / ORIGIN.n) % 1 + 1) % 1;    // particle i's place along the loop
