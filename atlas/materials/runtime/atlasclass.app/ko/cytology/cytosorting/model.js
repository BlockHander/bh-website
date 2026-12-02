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
  ['cytosol', 54], ['mitochondria', 22], ["거친면 소포체", 9], ["활면 소포체와 골지체", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["관문을 통한 수송", "세포질 ⇄ 핵", "핵공을 통해, 접힌 채로"],
  ["막 관통 수송", "세포질 → 소포체, 미토콘드리아, 색소체, 퍼옥시좀", "수송체를 통해, 대개 펼쳐진 상태로"],
  ["소낭 수송", "소포체 → 골지체 → 리소좀, 원형질막 …", "소낭에 실려, 접힌 상태로"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "소수성 잔기가 5–10개 연속" },
  { to: "소포체로 되돌아감", where: 'C-terminal', seq: 'KDEL', what: "골지체에서 소포체 상주 단백질을 회수함" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "한쪽 면이 양전하를 띤 양친매성 나선" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "라이신과 아르지닌이 모인 부분" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "맨 끝의 잔기 세 개" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["임포틴이 세포질에서 NLS에 결합함", "둘이 함께 핵공을 통과함", "Ran-GTP가 임포틴에 결합함: 화물이 풀려남", "임포틴–Ran-GTP가 되돌아감", "세포질에서 GTP가 가수분해됨: Ran이 풀려남"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["신호 서열이 리보솜에서 빠져나옴", "SRP가 여기에 결합해 번역을 멈춤", "SRP가 수용체에, 리보솜이 트랜슬로콘에 도킹함", "SRP가 떠나고, 사슬이 구멍을 통해 들어감", "신호 펩티다아제가 신호를 잘라 냄", "완성된 단백질이 내강에서 접힘"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["샤페론이 펼친 채로 붙들고 있는 전구체", "외막의 TOM을 통과함", "TIM23이 전압에 이끌려 내막을 가로질러 들여보냄", "기질의 Hsp70이 ATP를 써서 끌어당김", "전서열이 잘려 나가고 단백질이 접힘"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
