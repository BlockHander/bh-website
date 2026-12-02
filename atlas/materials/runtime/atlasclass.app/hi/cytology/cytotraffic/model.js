// Vesicle traffic model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 4.1 coated vesicles ----------
export const BUD = { run: 12, d: 80, lipidArea: 0.65 };               // a vesicle 80 nm across; nm² per lipid head
export const COATS = [
  ['COPII', "ER → गॉल्जी", "Sar1 (एक GTPase)"],
  ['COPI', "गॉल्जी → ER, और गॉल्जी से होकर वापस", 'Arf1'],
  ['clathrin', "प्लाज़्मा झिल्ली → एंडोसोम; trans गॉल्जी → एंडोसोम", "Arf1, एडैप्टर प्रोटीन"],
];
export const vesArea = d => 4 * Math.PI * (d / 2) ** 2;              // nm², the membrane's mid-surface
export const AREA80 = vesArea(BUD.d);                                // ≈ 20,100 nm²
export const LIPIDS80 = 2 * AREA80 / BUD.lipidArea;                  // two leaflets: ≈ 62,000 lipids
const STAGES = ["एडैप्टर भार ग्राहियों को इकट्ठा करते हैं", "क्लैथ्रिन जुड़ता है: गड्ढा मुड़ता है", "पतली गर्दन पर एक गहरी कली", "डायनामिन गर्दन को दबाता है (GTP)", "आवरण उतर जाता है"];
export const budStage = c => Math.min(4, Math.floor(phase(c, BUD.run) * 5));
export const budStep = c => STAGES[budStage(c)];

// ---------- 4.2 docking and fusion: Rabs and SNAREs ----------
export const SNARE = { run: 12, helices: 4, v: 1, t: 3 };             // the trans-SNARE complex: 1 helix from the vesicle, 3 from the target
const F_STAGES = ["पुटिका पहुँचती है", "एक Rab और उसका बाँधने वाला प्रोटीन उसे पकड़ लेते हैं", "SNARE चार-हेलिक्स गुच्छे में ज़िप हो जाते हैं", "द्विस्तर जुड़ जाते हैं; भार बाहर बह जाता है", "NSF SNAREs को अलग खींचता है (ATP)"];
export const fuseStage = c => Math.min(4, Math.floor(phase(c, SNARE.run) * 5));
export const fuseStep = c => F_STAGES[fuseStage(c)];
export const TOXINS = [["बोटुलिनम विष", "प्रेरक-तंत्रिका सिनैप्सों पर SNAREs को काट देते हैं: एसिटाइलकोलीन नहीं, शिथिल पक्षाघात"], ["टिटनेस विष", "निरोधक तंत्रिकाओं में सिनैप्टोब्रेविन को काटता है: निरोध नहीं, ऐंठनयुक्त पक्षाघात"]];

// ---------- 4.3 the Golgi: a stack that matures ----------
export const GOLGI = { run: 18, n: 5 };
export const CISTERNAE = ['cis', 'cis', 'medial', 'trans', "trans गॉल्जी जालिका"];
// a Golgi stack: what happens to an N-linked oligosaccharide on the way through
export const GLYCAN = [
  ['ER', "Glc₃Man₉GlcNAc₂ जुड़ता है (14 शर्कराएँ); 3 ग्लूकोज़ कट जाते हैं"],
  ["cis गॉल्जी", "मैनोज़ कट जाते हैं; लाइसोसोमी एंज़ाइमों को मैनोज़ 6-फ़ॉस्फ़ेट मिलता है"],
  ["मध्य गॉल्जी", "GlcNAc जुड़ता है; और मैनोज़ हटते हैं"],
  ["trans गॉल्जी", "गैलैक्टोज़ और सायलिक अम्ल जुड़ते हैं"],
];
export const SUGARS0 = 14;

// ---------- 4.4 secretion ----------
export const SEC = { run: 16, granules: 10000, ca: [0.1, 1] };       // β-cell granules; Ca²⁺ µM at rest and when triggered
export const caAt = c => { const u = phase(c, SEC.run); return u > 0.5 && u < 0.62 ? SEC.ca[1] : SEC.ca[0]; };

// ---------- 4.5 endocytosis and lysosomes ----------
export const LDL = { run: 16, d: 22, esters: 1500, recycleMin: 10 };   // particle nm; cholesteryl esters per particle; one receptor trip, min
export const PH = { cytosol: 7.2, earlyEndo: 6.2, lyso: 4.7 };
export const H_RATIO = 10 ** (PH.cytosol - PH.lyso);                  // ≈ 316 × the cytosol's [H⁺]
export const HYDROLASES = 40;                                         // kinds of acid hydrolase
// a macrophage takes in its whole plasma membrane area by endocytosis about every half hour (Alberts)
export const MACRO = { perMin: 3 };                                   // % of surface per minute
export const WHOLE_MIN = 100 / MACRO.perMin;                          // ≈ 33 min
const L_STAGES = ["LDL एक आवरणयुक्त गड्ढे में अपने ग्राही से जुड़ता है", "गड्ढा भीतर की ओर कली बनाता है और अपना आवरण खो देता है", "वह एक प्रारंभिक एंडोसोम से जुड़ता है (pH 6)", "अम्ल LDL को छुड़ाता है; ग्राही कली बनकर वापस सतह पर चले जाते हैं", "LDL आगे लाइसोसोम में जाता है, कोलेस्ट्रॉल मुक्त होता है"];
export const ldlStage = c => Math.min(4, Math.floor(phase(c, LDL.run) * 5));
export const ldlStep = c => L_STAGES[ldlStage(c)];
