// DNA and replication model: every number the pages quote and the figure draws. Pure data and functions; each
// scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;
const TAU = 2 * Math.PI;

// ---------- 3.1 the genetic material: Hershey and Chase's phages ----------
export const PHAGE = { run: 12, inject: [0.15, 0.5], blend: [0.6, 0.75] };
export const HISTORY = [
  ['1928', "Frederick Griffith", "pneumokokus virulen yang dimatikan dengan panas mentransformasi pneumokokus hidup yang tidak berbahaya"],
  ['1944', "Avery, MacLeod, dan McCarty", "prinsip transformasi tahan terhadap protease dan RNase, tetapi tidak terhadap DNase: prinsip itu adalah DNA"],
  ['1952', "Hershey dan Chase", "DNA fag (³²P) masuk ke dalam bakteri; protein fag (³⁵S) tetap di luar"],
];

// ---------- 3.2 the double helix ----------
export const HELIX = { seq: 'ATGCGTACCTTAGCAGTCAA', turn: 10.5, rise: 0.34, diameter: 2, run: 24 };   // bp per turn, nm per bp, nm
export const PITCH = HELIX.turn * HELIX.rise;                    // 3.57 nm per turn
export const helixTurn = c => TAU * c / HELIX.run;
export const HBONDS = { AT: 2, GC: 3 };
export const hbonds = s => [...s].reduce((n, b) => n + (b === 'G' || b === 'C' ? HBONDS.GC : HBONDS.AT), 0);
export const gc = s => [...s].filter(b => b === 'G' || b === 'C').length / s.length;
// Chargaff's rules: in double-stranded DNA, A = T and G = C
export const chargaff = A => ({ A, T: A, G: (100 - 2 * A) / 2, C: (100 - 2 * A) / 2 });
// a human cell's DNA laid end to end: haploid genome (bp) × rise
export const HUMAN_BP = 3.1e9;
export const HUMAN_M = HUMAN_BP * HELIX.rise * 1e-9;               // ≈ 1.05 m per haploid set

// ---------- 3.3 Meselson and Stahl: ¹⁵N to ¹⁴N ----------
export const MS = { run: 15, gens: 4, rho: { heavy: 1.724, hybrid: 1.717, light: 1.710 } };   // g/cm³ in CsCl
// fractions of DNA molecules at generation n after the switch to ¹⁴N, by model
export const semi = n => n === 0 ? { heavy: 1, hybrid: 0, light: 0 } : { heavy: 0, hybrid: 2 / 2 ** n, light: 1 - 2 / 2 ** n };
export const conservative = n => ({ heavy: 1 / 2 ** n, hybrid: 0, light: 1 - 1 / 2 ** n });
export const dispersiveDensity = n => MS.rho.light + (MS.rho.heavy - MS.rho.light) / 2 ** n;   // one band, halfway closer each time
export const genAt = c => Math.min(MS.gens, Math.floor(phase(c, MS.run) * (MS.gens + 1)));

// ---------- 3.4 the replication fork ----------
export const FORK = { run: 14, left: -6.4, knee: -0.9, right: 3.6, armY: 1.0, newY: 0.68, duY: 0.16, frags: 3 };
// the leading strand grows toward the fork over the loop; lagging fragment j is primed at fragTimes[j] and grows away from it
export const leadTip = u => FORK.left + (FORK.knee - 0.2 - FORK.left) * smooth(0.05, 0.85, u);
export const FRAGS = [[-6.4, -4.4, 0.05], [-4.4, -2.4, 0.3], [-2.4, -0.9, 0.55]];   // [left, right (primer end), start]
export const fragLeft = (j, u) => { const [a, b, t0] = FRAGS[j]; return b - (b - a) * smooth(t0 + 0.05, t0 + 0.25, u); };
export const sealed = (j, u) => u > FRAGS[j][2] + 0.32;
export const OKAZAKI = { bacteria: [1000, 2000], eukaryotes: [100, 200] };   // nucleotides

// ---------- 3.5 how long it takes: origins and forks ----------
export const ECOLI = { bp: 4641652, fork: 1000, origins: 1 };      // E. coli K-12 MG1655; ~1,000 nt/s per fork
export const ECOLI_S = ECOLI.bp / 2 / ECOLI.fork;                   // two forks: 2,321 s
export const HUMAN = { bp: 2 * HUMAN_BP, fork: 50, S: 8 * 3600 };   // diploid; ~50 nt/s per fork at most; an S phase of about 8 h
export const HUMAN_ONE = HUMAN.bp / 2 / HUMAN.fork;                 // one origin: 6.2 × 10⁷ s
export const HUMAN_MIN_ORIGINS = HUMAN.bp / (2 * HUMAN.fork * HUMAN.S);   // ≈ 2,150 even firing all at once
export const ORI = { run: 12, bubbles: [-3.2, -1.1, 0.6, 2.7], fire: [0.05, 0.2, 0.1, 0.28], len: 4.4 };
export const bubble = (j, u) => 1.1 * smooth(ORI.fire[j], ORI.fire[j] + 0.5, u);   // half-width of bubble j
export const circleDone = u => smooth(0.05, 0.85, u);              // fraction of the circular chromosome copied

// ---------- 3.6 telomeres ----------
export const TELO = { run: 15, repeat: 'TTAGGG', template: 'CAAUCCCAAUC', adds: 3, kb: [5, 15], hayflick: [40, 60] };
export const teloAdded = u => Math.min(TELO.adds, Math.floor(smooth(0.05, 0.8, u) * TELO.adds * 6) / 6);   // repeats added, by sixths
