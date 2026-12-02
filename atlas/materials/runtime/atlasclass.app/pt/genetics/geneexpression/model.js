// Gene-to-protein model: every sequence and number the pages quote and the figure draws, and the clocks the scenes
// run on. Pure functions; each scene reads one clock (seconds).
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;

// ---------- the standard genetic code: mRNA codon → amino acid (three-letter; 'Stop') ----------
const B = 'UCAG', AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NAME = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", '*': 'Stop' };
export const CODE = {};
for (let i = 0; i < 64; i++) CODE[B[i >> 4] + B[(i >> 2) & 3] + B[i & 3]] = NAME[AA1[i]];
export const STOPS = Object.keys(CODE).filter(k => CODE[k] === 'Stop');                       // UAA, UAG, UGA
export const codonsFor = aa => Object.keys(CODE).filter(k => CODE[k] === aa);
// read from position `from`, codon by codon, to the first stop (or the end)
export function readFrame(s, from = 0) { const out = []; for (let i = from; i + 3 <= s.length; i += 3) { const a = CODE[s.slice(i, i + 3)]; out.push(a); if (a === 'Stop') break; } return out; }
export function translate(mrna) { const at = mrna.indexOf('AUG'); if (at < 0) return []; const r = readFrame(mrna, at); return r.at(-1) === 'Stop' ? r.slice(0, -1) : r; }
const PAIR_DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, PAIR_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
export const complement = s => [...s].map(b => PAIR_DNA[b]).join('');
export const transcribe = template => [...template].map(b => PAIR_RNA[b]).join('');   // template read 3′→5′ gives RNA 5′→3′

// ---------- 4.1 one gene, one enzyme: the arginine pathway in Neurospora ----------
export const PATH = { run: 12, steps: ['precursor', 'ornithine', 'citrulline', 'arginine'], media: ['minimal', "+ ornitina", "+ citrulina", "+ arginina"] };
// each mutant class is blocked at one step (0: precursor → ornithine, …); it grows if the medium supplies something after its block
export const MUTANTS = [{ name: "classe I", block: 0 }, { name: "classe II", block: 1 }, { name: "classe III", block: 2 }];
export const grows = (m, medium) => medium > MUTANTS[m].block;     // medium 0 = minimal supplies nothing past the precursor

// ---------- 4.2 transcription: the gene of this chapter ----------
export const GENE = { coding: 'ATGAAATTCGGCTGGTAA' };              // the non-template (coding) strand, 5′→3′
GENE.template = complement(GENE.coding);                          // 3′→5′ under it
GENE.mrna = transcribe(GENE.template);                            // = the coding strand with U for T
GENE.protein = translate(GENE.mrna);                              // Met Lys Phe Gly Trp
export const PROMOTER = { m35: 'TTGACA', m10: 'TATAAT', spacer: 17, tata: 'TATAAA' };   // E. coli σ⁷⁰ consensus; the eukaryotic TATA box
export const TX = { run: 11, x0: -4.2, x1: 4.2, end: 0.72 };
export const txU = c => clamp01(phase(c, TX.run) / TX.end);         // how far the polymerase has gone along the gene

// ---------- 4.3 RNA processing ----------
export const SPLICE = { run: 12, exons: [150, 120, 210], introns: [600, 450], tail: 200 };
export const PRE_NT = SPLICE.exons.reduce((a, b) => a + b, 0) + SPLICE.introns.reduce((a, b) => a + b, 0);   // 1,530
export const EXON_NT = SPLICE.exons.reduce((a, b) => a + b, 0);                                              // 480
export const spliceU = c => smooth(0.25, 0.6, phase(c, SPLICE.run));
export const capU = c => smooth(0.05, 0.15, phase(c, SPLICE.run));
export const tailU = c => smooth(0.65, 0.8, phase(c, SPLICE.run));
export const DSCAM = 38016;                                         // Drosophila Dscam: possible isoforms from 4 alternatively spliced exon clusters
export const DSCAM_CLUSTERS = [12, 48, 33, 2];                      // alternatives in exons 4, 6, 9 and 17
// a gene with k optional cassette exons, each in or out: 2ᵏ mRNAs
export const cassettes = k => 2 ** k;

// ---------- 4.4 the code and reading frames ----------
export const CODE_RUN = 15;
export const FRAME_SEQ = 'AUGGCAUUCGGAUAAGCUAG';
export const FRAMES = [0, 1, 2].map(k => readFrame(FRAME_SEQ, k));
export const frameAt = c => Math.floor(phase(c, CODE_RUN) * 3);
export const SENSE = 64 - STOPS.length;                             // 61

// ---------- 4.5 translation ----------
export const TL = { run: 14, codons: 6, rateBact: [15, 20], rateEuk: [2, 6], bondsPerAA: 4 };
// the ribosome steps one codon at a time: which codon is in the A site, how long the chain is
export const tlStep = c => { const t = phase(c, TL.run) / 0.88; return t >= 1 ? TL.codons - 1 : Math.floor(t * (TL.codons - 1)); };
export const tlSub = c => { const t = phase(c, TL.run) / 0.88; return t >= 1 ? 1 : (t * (TL.codons - 1)) % 1; };

// ---------- 4.6 coupled transcription and translation ----------
export const POLY = { run: 12, rnas: 5, ribosPer: 4 };
