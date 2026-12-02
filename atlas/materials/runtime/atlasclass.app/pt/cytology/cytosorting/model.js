// Protein sorting model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 3.1 compartments: a liver cell's volume by compartment, and counts per cell (Alberts, MBoC, tables 12-1, 12-2) ----------
export const COMP = { run: 12 };
export const VOLUME = [
  ['cytosol', 54], ['mitochondria', 22], ["RE rugoso", 9], ["RE liso e Golgi", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["transporte controlado", "citosol ⇄ núcleo", "pelos poros nucleares, dobradas"],
  ["transporte transmembrana", "citosol → RE, mitocôndrias, plastídios, peroxissomos", "por translocadores, em geral desdobradas"],
  ["transporte vesicular", "RE → Golgi → lisossomos, membrana plasmática …", "levadas em vesículas, dobradas"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "5–10 resíduos hidrofóbicos seguidos" },
  { to: "de volta ao RE", where: 'C-terminal', seq: 'KDEL', what: "recupera do Golgi as proteínas residentes do RE" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "uma hélice anfipática, positiva em uma face" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "um grupo de lisinas e argininas" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "três resíduos na extremidade final" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["a importina liga o NLS no citosol", "o par atravessa o poro", "a Ran-GTP liga a importina: a carga é solta", "a importina–Ran-GTP volta", "o GTP é hidrolisado no citosol: a Ran solta a importina"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["a sequência-sinal sai do ribossomo", "a SRP se liga a ela e pausa a tradução", "a SRP se acopla ao seu receptor; o ribossomo, ao translocon", "a SRP sai; a cadeia passa pelo poro", "a peptidase de sinal corta o sinal", "a proteína pronta se dobra no lúmen"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["um precursor, mantido desdobrado por chaperonas", "ele passa pelo TOM, na membrana externa", "o TIM23 o leva através da membrana interna, puxado pela voltagem", "a Hsp70 da matriz o puxa para dentro, usando ATP", "a presequência é cortada e a proteína se dobra"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
