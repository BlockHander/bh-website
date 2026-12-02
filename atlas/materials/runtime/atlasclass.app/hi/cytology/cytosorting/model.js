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
  ['cytosol', 54], ['mitochondria', 22], ["खुरदरा ER", 9], ["चिकना ER और गॉल्जी", 6], ['nucleus', 6], ['peroxisomes', 1], ['lysosomes', 1], ['endosomes', 1],
];
export const VOL_TOTAL = VOLUME.reduce((s, [, p]) => s + p, 0);        // 100
export const COUNTS = [['mitochondria', 1700], ['peroxisomes', 400], ['lysosomes', 300], ['endosomes', 200]];
export const CELL_VOL = 5000;                                         // a hepatocyte, µm³
export const MITO_VOL = CELL_VOL * 0.22 / 1700;                       // ≈ 0.65 µm³ each
export const ROUTES = [
  ["द्वारित परिवहन", "कोशिकाद्रव्य ⇄ केंद्रक", "केंद्रकीय छिद्रों से, वलित रूप में"],
  ["पारझिल्ली परिवहन", "कोशिकाद्रव्य → ER, माइटोकॉन्ड्रिया, लवक, परऑक्सीसोम", "स्थानांतरकों के माध्यम से, आमतौर पर अवलित रूप में"],
  ["पुटिका परिवहन", "ER → गॉल्जी → लाइसोसोम, प्लाज़्मा झिल्ली …", "पुटिकाओं में ढोए जाते हैं, वलित रूप में"],
];

// ---------- 3.2 signal sequences ----------
export const SIG = { run: 15 };
export const SIGNALS = [
  { to: 'ER', where: 'N-terminal', seq: 'MMSFVSLLLVGILFWATEAEQLTKCEVFQ', what: "लगातार 5–10 जलविरोधी अवशेष" },
  { to: "वापस ER में", where: 'C-terminal', seq: 'KDEL', what: "ER में रहने वाले प्रोटीनों को गॉल्जी से वापस लाता है" },
  { to: 'mitochondria', where: 'N-terminal', seq: 'MLSLRQSIRFFKPATRTLCSSRYLL', what: "एक उभयधर्मी हेलिक्स, जिसकी एक सतह धनात्मक होती है" },
  { to: 'nucleus', where: 'internal', seq: 'PKKKRKV', what: "लाइसीन और आर्जिनीन का एक गुच्छा" },
  { to: 'peroxisomes', where: 'C-terminal', seq: 'SKL', what: "बिलकुल अंत के तीन अवशेष" },
];
export const POS = s => [...s].filter(a => a === 'K' || a === 'R').length;   // positive residues (K, R)
export const NEG = s => [...s].filter(a => a === 'D' || a === 'E').length;   // negative residues (D, E)
export const sigAt = c => Math.min(SIGNALS.length - 1, Math.floor(phase(c, SIG.run) * SIGNALS.length));

// ---------- 3.3 the nuclear pore and the Ran cycle ----------
export const NPC = { run: 12, pores: '3,000–4,000', mass: "≈ 110 MDa", nups: 30, fold: 8, rate: 1000, free: 40 };   // free: kDa, above which diffusion is very slow
const STAGE = ["इम्पोर्टिन कोशिकाद्रव्य में NLS से जुड़ता है", "जोड़ी छिद्र से गुज़रती है", "Ran-GTP इम्पोर्टिन से जुड़ता है: भार छूट जाता है", "इम्पोर्टिन–Ran-GTP लौट आता है", "कोशिकाद्रव्य में GTP का जल-अपघटन होता है: Ran छोड़ देता है"];
export const poreStage = c => Math.min(4, Math.floor(phase(c, NPC.run) * 5));
export const poreStep = c => STAGE[poreStage(c)];
// a histone-building example: H2A, H2B, H3, H4 × 2 per nucleosome; one nucleosome per ~200 bp
export const HIST = { genome: 6.4e9, bp: 200, perNuc: 8, sHours: 8 };
export const NUCLEOSOMES = HIST.genome / HIST.bp;                     // 3.2 × 10⁷ in a diploid human cell
export const HISTONES = NUCLEOSOMES * HIST.perNuc;                    // made again in S phase
export const histPerPoreMin = pores => HISTONES / (HIST.sHours * 60) / pores;

// ---------- 3.4 into the ER: SRP, the translocon, signal peptidase ----------
export const SRP = { run: 16 };
const ER_STAGE = ["संकेत अनुक्रम राइबोसोम से बाहर निकलता है", "SRP उससे जुड़ता है और अनुवादन रोक देता है", "SRP अपने ग्राही पर टिकता है; राइबोसोम ट्रांसलोकॉन पर", "SRP चला जाता है; शृंखला छिद्र से होकर गुज़रती है", "संकेत पेप्टाइडेज़ संकेत को काट देता है", "तैयार प्रोटीन ल्यूमेन में वलित होता है"];
export const erStage = c => Math.min(5, Math.floor(phase(c, SRP.run) * 6));
export const erStep = c => ER_STAGE[erStage(c)];
export const SEC61 = { pore: 0.6, helices: 10 };                      // nm across when closed; helices in Sec61α

// ---------- 3.5 mitochondria and peroxisomes ----------
export const MITO = { run: 14, mtDNA: 16569, genes: 37, mtProteins: 13, proteome: 1100 };
export const IMPORTED = 1 - MITO.mtProteins / MITO.proteome;          // ≈ 0.99
const M_STAGE = ["एक पूर्वगामी, जिसे चैपरोन अवलित रखते हैं", "वह बाहरी झिल्ली में TOM से होकर गुज़रता है", "TIM23 उसे आंतरिक झिल्ली के पार ले जाता है, वोल्टता से खिंचकर", "मैट्रिक्स का Hsp70 ATP से उसे भीतर खींचता है", "पूर्वअनुक्रम कट जाता है और प्रोटीन वलित हो जाता है"];
export const mitoStage = c => Math.min(4, Math.floor(phase(c, MITO.run) * 5));
export const mitoStep = c => M_STAGE[mitoStage(c)];
export const DPSI = 180;                                              // mV across the inner membrane, matrix negative (typical)
