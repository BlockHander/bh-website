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
  ['cytosol', 54], ['mitochondria', 22], ["粗糙內質網", 9], ["平滑內質網與高基氏體", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["閘控運輸", "細胞質基質 ⇄ 細胞核", "穿過核孔，保持摺疊狀態"],
  ["穿膜運輸", "細胞質基質 → 內質網、粒線體、質體、過氧化體", "經由轉位器，通常為未摺疊狀態"],
  ["囊泡運輸", "內質網 → 高基氏體 → 溶酶體、細胞膜 …", "以囊泡運送，已摺疊"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "連續 5–10 個疏水性殘基" },
  { to: "回到內質網", where: 'C-terminal', seq: 'KDEL', what: "從高基氏體取回內質網駐留蛋白" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "兩親性螺旋，一面帶正電" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "一群離胺酸和精胺酸" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "最末端的三個殘基" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["輸入蛋白在細胞質基質中與 NLS 結合", "這一對通過核孔", "Ran-GTP 與輸入蛋白結合：貨物被釋放", "輸入蛋白–Ran-GTP 返回", "GTP 在細胞質基質中水解：Ran 放開"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["訊號序列離開核糖體", "SRP 與它結合並使轉譯暫停", "SRP 停靠在其受體上；核糖體停靠在轉位子上", "SRP 離開；多肽鏈穿過孔道", "訊號肽酶切下訊號", "完成的蛋白質在內腔中摺疊"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["前驅物，由伴護蛋白維持未摺疊", "穿過外膜上的 TOM", "TIM23 在膜電位的牽引下帶它穿過內膜", "基質中的 Hsp70 利用 ATP 將它拉入", "前導序列被切除，蛋白質摺疊"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
