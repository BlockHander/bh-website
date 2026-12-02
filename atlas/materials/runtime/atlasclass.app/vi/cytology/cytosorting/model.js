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
  ['cytosol', 54], ['mitochondria', 22], ["lưới nội chất hạt", 9], ["lưới nội chất trơn và Golgi", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["vận chuyển có cổng", "bào tương ⇄ nhân", "qua các lỗ nhân, ở dạng đã gấp cuộn"],
  ["vận chuyển xuyên màng", "bào tương → ER, ti thể, lạp thể, peroxisome", "qua các protein chuyển vị, thường ở dạng chưa cuộn gấp"],
  ["vận chuyển bằng túi", "ER → Golgi → lysosome, màng sinh chất …", "được mang trong túi, đã cuộn gấp"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "5–10 gốc kị nước liên tiếp" },
  { to: "quay về ER", where: 'C-terminal', seq: 'KDEL', what: "kéo các protein cư trú ở ER từ Golgi trở về" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "một xoắn lưỡng tính, mang điện dương ở một mặt" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "một cụm lysine và arginine" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "ba gốc ở ngay đầu cuối" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["importin gắn với NLS trong bào tương", "cặp này đi qua lỗ", "Ran-GTP gắn vào importin: hàng được thả ra", "importin–Ran-GTP quay về", "GTP bị thủy phân trong bào tương: Ran thả importin ra"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["trình tự tín hiệu rời khỏi ribosome", "SRP gắn vào nó và làm dịch mã tạm dừng", "SRP bám vào thụ thể của nó; ribosome bám vào translocon", "SRP rời đi; chuỗi được luồn qua lỗ", "signal peptidase cắt bỏ tín hiệu", "protein hoàn chỉnh cuộn gấp trong xoang"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["một tiền chất, được chaperone giữ ở dạng chưa cuộn gấp", "nó luồn qua TOM ở màng ngoài", "TIM23 đưa nó qua màng trong, được kéo bởi hiệu điện thế", "Hsp70 trong chất nền kéo nó vào, dùng ATP", "presequence bị cắt bỏ và protein cuộn gấp"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
