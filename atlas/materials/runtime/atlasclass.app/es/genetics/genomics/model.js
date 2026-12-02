// Genomes and biotechnology model: every sequence, size and count the pages quote and the figure draws. Pure data
// and functions; each scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;
export const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
export const complement = s => [...s].map(b => PAIR[b]).join('');
export const revcomp = s => complement(s).split('').reverse().join('');

// ---------- 8.1 restriction enzymes: EcoRI cuts G^AATTC on both strands ----------
export const ECORI = { site: 'GAATTC', cut: 1 };                       // cuts after the G, on each strand read 5′→3′
export const CUT_DNA = 'CTGCAGAATTCGTA';                               // 14 bp in view, the site at 5–10
export const SITE_AT = CUT_DNA.indexOf(ECORI.site);                    // 4
export const PALINDROME = revcomp(ECORI.site) === ECORI.site;          // true: reads the same on both strands
export const OVERHANG = ECORI.site.slice(ECORI.cut, ECORI.site.length - ECORI.cut);   // 'AATT'
export const EXPECT_EVERY = 4 ** ECORI.site.length;                    // 4096 bp in random sequence
export const CUTRUN = { run: 12 };
export const cutOpen = c => { const u = phase(c, CUTRUN.run); return smooth(0.25, 0.45, u) * (1 - smooth(0.7, 0.88, u)); };
export const cutSealed = c => phase(c, CUTRUN.run) >= 0.7;

// ---------- 8.2 PCR: each cycle doubles the target ----------
export const PCR = { run: 18, cycles: 5, steps: [['denature', 95], ["alineamiento de cebadores", 55], ['extend', 72]] };
export const copies = n => 2 ** n;
export const COPIES_30 = copies(30);                                   // 1,073,741,824
export const pcrState = c => {
  const u = phase(c, PCR.run) * (PCR.cycles + 1), n = Math.min(Math.floor(u), PCR.cycles), f = u - Math.floor(u);
  return { n, step: Math.min(Math.floor(f * 3), 2), f };
};

// ---------- 8.3 gel electrophoresis: distance falls with log size ----------
export const LADDER = [1500, 1000, 800, 600, 500, 400, 300, 200, 100];
export const INSERT = { length: 1500, sites: [300, 1100] };            // a 1,500-bp piece with two EcoRI sites (hypothetical)
export const FRAGMENTS = [...INSERT.sites, INSERT.length].map((x, i, a) => x - (i ? a[i - 1] : 0)).sort((a, b) => b - a);   // 800, 400, 300
export const GEL = { run: 14, top: 2000, k: 3.0 };                     // distance = k · log₁₀(top / bp)
export const dist = bp => GEL.k * Math.log10(GEL.top / bp);
export const gelU = c => smooth(0.08, 0.8, phase(c, GEL.run)) * loopScale(phase(c, GEL.run));

// ---------- 8.4 Sanger sequencing: chains stopped by ddNTPs ----------
export const READ = 'ATGGCTTACGAT';                                    // the new strand, 5′→3′ (hypothetical)
export const SANGER = { run: 14 };
// one fragment per length, its last base a dideoxy base; a seeded shuffle for the unsorted mix
export const FRAG_ORDER = (() => { let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const a = READ.split('').map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const sangerSort = c => smooth(0.25, 0.55, phase(c, SANGER.run));
export const sangerRead = c => Math.floor(READ.length * smooth(0.6, 0.85, phase(c, SANGER.run)));

// ---------- 8.5 genomes: size and protein-coding genes (approximate) ----------
export const GENOMES = [
  { name: 'E. coli', bp: 4.6e6, genes: 4300 },
  { name: "levadura", bp: 1.2e7, genes: 6000 },
  { name: "mosca de la fruta", bp: 1.4e8, genes: 14000 },
  { name: "nematodo", bp: 1.0e8, genes: 20000 },
  { name: "Arabidopsis", bp: 1.35e8, genes: 27000 },
  { name: "humano", bp: 3.1e9, genes: 20000 },
];
export const GENOME = { run: 12 };
export const genomeGrow = c => smooth(0.05, 0.5, phase(c, GENOME.run)) * loopScale(phase(c, GENOME.run));
export const HUMAN = { coding: 0.015, transposon: 0.45, snpEvery: 1000 };
export const sizeLabel = bp => bp >= 1e9 ? `${(bp / 1e9).toFixed(1)} Gb` : `${+(bp / 1e6).toPrecision(3)} Mb`;

// ---------- 8.6 CRISPR–Cas9: a 20-nt guide, an NGG PAM, a blunt cut 3 bp upstream of the PAM ----------
export const CRISPR = { run: 18, guide: 20, cutFromPam: 3 };
export const TARGET = 'GTCACCTCCAATGACTAGGG';                          // the 20-nt protospacer (hypothetical)
export const PAM = 'TGG';
export const CR_DNA = 'AC' + TARGET + PAM + 'CA';                       // 27 bp in view
export const PROTO_AT = 2, PAM_AT = PROTO_AT + CRISPR.guide;           // 2, 22
export const CUT_AT = PAM_AT - CRISPR.cutFromPam;                       // the cut falls before base 19
export const pamOk = s => s.length === 3 && s.slice(1) === 'GG';
export const CR_STAGES = [[0, "Cas9 lleva un ARN guía de 20 nt"], [0.18, "se detiene en un PAM NGG; la guía se aparea"], [0.38, "corta las dos cadenas, a 3 pb del PAM"], [0.58, "la célula une los extremos (NHEJ)"], [0.74, "se añade un par de bases: el gen queda inactivado"]];
export const crStage = c => CR_STAGES.filter(s => phase(c, CRISPR.run) >= s[0]).length - 1;
export const crState = c => { const u = phase(c, CRISPR.run); return { u, bind: smooth(0.12, 0.3, u) * (1 - smooth(0.56, 0.66, u)), open: smooth(0.38, 0.48, u) * (1 - smooth(0.6, 0.72, u)), ins: smooth(0.6, 0.72, u) * loopScale(u) }; };
