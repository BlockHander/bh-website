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
  ['cytosol', 54], ['mitochondria', 22], ["粗面内质网", 9], ["光面内质网和高尔基体", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["门控运输", "细胞质基质 ⇄ 细胞核", "经过核孔,保持折叠状态"],
  ["跨膜运输", "细胞质基质 → 内质网、线粒体、质体、过氧化物酶体", "经转位子,通常处于未折叠状态"],
  ["囊泡运输", "内质网 → 高尔基体 → 溶酶体、质膜 …", "由囊泡运载,已折叠"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "连续 5–10 个疏水残基" },
  { to: "回到内质网", where: 'C-terminal', seq: 'KDEL', what: "把驻留内质网的蛋白从高尔基体取回" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "一段两亲性螺旋,一侧带正电" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "一簇赖氨酸和精氨酸" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "最末端的三个残基" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["输入蛋白(importin)在细胞质基质中结合 NLS", "这一对分子通过核孔", "Ran-GTP 与输入蛋白结合:货物被释放", "输入蛋白–Ran-GTP 返回", "GTP 在细胞质基质中水解:Ran 松开"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["信号序列离开核糖体", "SRP 与它结合,翻译暂停", "SRP 停靠在它的受体上;核糖体停靠在转位子上", "SRP 离开;肽链穿过孔道", "信号肽酶切去信号肽", "完成的蛋白在内腔中折叠"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["前体蛋白,被分子伴侣保持在未折叠状态", "它穿过外膜上的 TOM", "TIM23 在膜电位的牵引下把它送过内膜", "基质 Hsp70 利用 ATP 把它拉进去", "前导序列被切去,蛋白折叠"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
