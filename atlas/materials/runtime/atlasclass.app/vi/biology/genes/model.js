// Gene expression model: every sequence the pages quote and the figure draws, and every clock the scenes run on.
// Pure functions; each scene reads one clock (seconds).
const TAU = 2 * Math.PI;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const mod = (a, n) => ((a % n) + n) % n;

// ---------- the genetic code: mRNA codon → amino acid (three-letter; 'Stop') ----------
const B = 'UCAG', AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NAME = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", '*': 'Stop' };
export const CODE = {};
for (let i = 0; i < 64; i++) CODE[B[i >> 4] + B[(i >> 2) & 3] + B[i & 3]] = NAME[AA1[i]];
// read an mRNA from its first AUG, codon by codon, to the first stop (or the end): the amino acids
export function translate(mrna) {
  const s = mrna.replace(/\s/g, ''), at = s.indexOf('AUG'), out = [];
  if (at < 0) return out;
  for (let i = at; i + 3 <= s.length; i += 3) { const a = CODE[s.slice(i, i + 3)]; if (a === 'Stop') break; out.push(a); }
  return out;
}
export const codons = s => s.replace(/\s/g, '').match(/.{1,3}/g);
const PAIR_DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, PAIR_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
export const complement = s => [...s].map(b => PAIR_DNA[b] ?? b).join('');
export const transcribeTemplate = s => [...s].map(b => PAIR_RNA[b] ?? b).join('');   // template read 3′→5′, RNA 5′→3′

// ---------- 6.1 the double helix ----------
export const HELIX = { seq: 'ATGGCATTCGGAAAGTGGTA', turn: 10.5, rise: 0.34, run: 24 };   // one strand 5′→3′; 10.5 bp per turn, 0.34 nm per bp
export const count = (s, b) => [...s].filter(x => x === b).length;
export const pct = (s, b) => 100 * count(s, b) / s.length;
// Chargaff: in double-stranded DNA A = T and G = C. If A is 30%, T is 30%, G and C are 20% each.
export const CHARGAFF = { A: 30 };
CHARGAFF.T = CHARGAFF.A; CHARGAFF.G = CHARGAFF.C = (100 - 2 * CHARGAFF.A) / 2;
export const helixTurn = c => TAU * c / HELIX.run;   // the helix turns once every run seconds

// ---------- 6.2 the replication fork (drawn in the fork's frame: the DNA flows left through it) ----------
export const FORK = { v: 0.6, vpol: 1.5, frag: 3, armY: 1.5, inY: 1, duY: 0.25, left: -9, knee: -0.9, right: 6, nt: 0.25 };
FORK.T = FORK.frag / FORK.v;                       // a new Okazaki fragment is primed every T seconds
export const forkFed = c => FORK.v * c;              // template fed through the fork so far (scene units)
// fragment k is primed at the knee at time kT; its 3′ end (left) grows away from the fork until it is frag long
export function okazaki(k, c) {
  const age = c - k * FORK.T;
  if (age < 0) return null;
  const right = FORK.knee - FORK.v * age, len = Math.min(FORK.vpol * age, FORK.frag);
  return { right, left: right - len, done: len >= FORK.frag, age };
}
export const OKA_BP = 1500;                         // eukaryotic Okazaki fragments run ~100–200 nt; bacterial 1000–2000

// ---------- 6.3 transcription and RNA processing ----------
// the gene of 6.3 and 6.4: coding (non-template) strand 5′→3′, template 3′→5′, mRNA 5′→3′
export const GENE = { coding: 'ATGTTCGGAAAATGGTAA' };
GENE.template = complement(GENE.coding);            // written 3′→5′ under the coding strand
GENE.mrna = transcribeTemplate(GENE.template);      // = the coding strand with U for T
GENE.protein = translate(GENE.mrna);                // Met Phe Gly Lys Trp
export const TX = { run: 10, x0: -4.2, x1: 4.2, txEnd: 7.5 };
export function txState(c) {
  const t = mod(c, TX.run), u = clamp01(t / TX.txEnd);
  return { t, u, x: TX.x0 + (TX.x1 - TX.x0) * u, len: (TX.x1 - TX.x0) * u, release: smooth(TX.txEnd, TX.run - 0.4, t), grow: smooth(0, 0.5, t) };
}
// a pre-mRNA: exons and introns in nucleotides; the mature mRNA keeps the exons, plus a cap and a poly-A tail
export const SPLICE = { exons: [150, 120, 210], introns: [600, 450], tail: 200, run: 9 };
export const PRE_NT = SPLICE.exons.reduce((a, b) => a + b, 0) + SPLICE.introns.reduce((a, b) => a + b, 0);
export const EXON_NT = SPLICE.exons.reduce((a, b) => a + b, 0);
export const spliceU = c => { const t = mod(c, SPLICE.run); return smooth(1.5, 4.5, t) * (1 - smooth(7.6, 8.8, t)); };   // 0 pre-mRNA, 1 spliced

// ---------- 6.4 translation: the ribosome walks GENE.mrna one codon at a time ----------
export const TL = { start: 2, step: 1.7, init: 1.6, term: 2.6, bond: 0.42 };   // codons of leader before the AUG; seconds per codon
TL.n = codons(GENE.mrna).length;                     // 6 codons, the last a stop
TL.run = TL.init + (TL.n - 2) * TL.step + TL.term;
// where the ribosome is: P-site codon p (0 = AUG), phase f within a step, and how many amino acids the chain holds.
// Elongation steps k = 0 … n − 3 bring codon k + 1 into the A site; then the stop codon (n − 1) reaches A: termination.
export function tlState(c) {
  const t = mod(c, TL.run);
  if (t < TL.init) return { stage: 'init', t, p: 0, f: 0, chain: 1, u: t / TL.init };
  const e = t - TL.init, k = Math.floor(e / TL.step);
  if (k < TL.n - 2) { const f = (e - k * TL.step) / TL.step; return { stage: 'elong', t, p: k, f, chain: k + 1 + (f >= TL.bond ? 1 : 0), u: 0 }; }
  return { stage: 'term', t, p: TL.n - 2, f: 1, chain: TL.n - 1, u: (e - (TL.n - 2) * TL.step) / TL.term };
}

// ---------- 6.5 the lac operon: repressor on, lactose arrives, repressor off, transcription, back ----------
export const LAC = { run: 16, bind: [3, 5.2], off: [5.2, 6.2], tx: [6.4, 11.6], gone: [11.6, 13], back: [13, 14.6] };
export function lacState(c) {
  const t = mod(c, LAC.run);
  const lact = smooth(2, 3.5, t) * (1 - smooth(...LAC.gone, t));          // lactose present
  const off = smooth(...LAC.off, t) * (1 - smooth(...LAC.back, t));       // the repressor lifted off the operator
  const tx = clamp01((t - LAC.tx[0]) / (LAC.tx[1] - LAC.tx[0]));          // RNA polymerase's run through lacZYA
  return { t, lact, off, tx: t > LAC.tx[1] ? 1 : tx, txOn: t > LAC.tx[0] && t < LAC.tx[1] + 0.6, bound: t > LAC.bind[0] + 1.4 && t < LAC.gone[1] };
}
// what the operon does in each condition (glucose is low throughout; lactose present or absent)
export const LAC_CASES = [["không có lactose", "protein ức chế bám trên vùng vận hành", 'off'], ["có lactose", "allolactose giữ chất ức chế ở trạng thái không hoạt động", 'on']];

// ---------- 6.6 a eukaryotic gene opened: acetylation, an activator at an enhancer, a DNA loop ----------
export const SPEC = { run: 16 };
export function specState(c) {
  const t = mod(c, SPEC.run), open = smooth(1.5, 3.5, t) * (1 - smooth(13.5, 15.5, t));
  const loop = smooth(4, 6, t) * (1 - smooth(12, 13.5, t));
  return { t, open, loop, tx: t > 6.5 && t < 12 };
}
// three cells, one genome: which of four genes each expresses (1 = on). Every cell keeps every gene.
export const TISSUES = { genes: ['actin', 'albumin', 'insulin', 'crystallin'], cells: { liver: [1, 1, 0, 0], pancreas: [1, 0, 1, 0], lens: [1, 0, 0, 1] } };

// ---------- 6.7 mutations of one short mRNA ----------
export const MUT = { wt: 'AUGGAGUUCAAAUGGGCUUAA', run: 18 };
const sub = (s, i, b) => s.slice(0, i) + b + s.slice(i + 1);
export const MUTANTS = [
  { key: 'silent', name: 'silent', at: 5, seq: sub(MUT.wt, 5, 'A') },                 // GAG → GAA: Glu → Glu
  { key: 'missense', name: 'missense', at: 4, seq: sub(MUT.wt, 4, 'U') },             // GAG → GUG: Glu → Val
  { key: 'nonsense', name: 'nonsense', at: 9, seq: sub(MUT.wt, 9, 'U') },             // AAA → UAA: Lys → stop
  { key: 'frameshift', name: 'frameshift', at: 6, seq: MUT.wt.slice(0, 6) + 'C' + MUT.wt.slice(6) },   // +C after GAG
];
for (const m of MUTANTS) m.protein = translate(m.seq);
export const WT_PROTEIN = translate(MUT.wt);
export function mutState(c) {
  const t = mod(c, MUT.run), k = Math.floor(t / (MUT.run / 4)), f = (t - k * MUT.run / 4) / (MUT.run / 4);
  return { k, m: MUTANTS[k], on: smooth(0.2, 0.32, f) * (1 - smooth(0.88, 0.98, f)), f };
}

// ---------- 6.8 gel electrophoresis and PCR ----------
// migration: distance from the well falls with log10(size); at the end of the run (mm)
export const GEL = { a: 106, b: 30, run: 10, hold: 3 };
export const migrate = bp => GEL.a - GEL.b * Math.log10(bp);
export const sizeAt = d => 10 ** ((GEL.a - d) / GEL.b);
export const LADDER = [1500, 1000, 700, 500, 300, 200, 100];
// three samples cut with the same enzyme: a suspect's, the crime scene's, another
export const LANES = [{ name: "thang", bands: LADDER }, { name: "cảnh", bands: [900, 400, 250] }, { name: "nghi vấn 1", bands: [900, 600, 250] }, { name: "nghi vấn 2", bands: [900, 400, 250] }];
export const UNKNOWN = { d: +migrate(400).toFixed(1) };      // the 400 bp band's distance, read back against the ladder in the text
export const gelU = c => { const t = mod(c, GEL.run + GEL.hold); return smooth(0, GEL.run, t) ; };
// PCR: every cycle doubles the target, so n cycles turn N0 copies into N0·2ⁿ
export const PCR = { n0: 1, cycles: 5, steps: [['denature', 95], ['anneal', 55], ['extend', 72]], run: 2.2 };
export const copies = (n, n0 = PCR.n0) => n0 * 2 ** n;
export const pcrCycle = c => mod(c / PCR.run, PCR.cycles + 1.5);
