// Digestion and metabolism: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 23–24): stomach contents at pH 1.5–3.5; a living small intestine about 3.05 m
// (10 ft) long, with an absorptive surface of about 200 m², its folds, villi and microvilli raising it more than
// 600-fold; aerobic respiration nets about 36 ATP per glucose, glycolysis alone 2. Food energy: 4 kcal per gram of
// carbohydrate or protein, 9 per gram of fat (the standard Atwater factors used on US food labels). Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { tract: 27, esoph: 4, enzymes: 15, villi: 6, ducts: 12, atp: 12, kcal: 9 };
export const STILL = { tract: 10, esoph: 1.6, enzymes: 3.5, villi: 3, ducts: 1.5, atp: 11, kcal: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the tract and its helpers, lit in turn ----------
export const ORGANS = [
  { key: 'mouth', name: "मुख", does: "चबाना; लार स्टार्च का पाचन शुरू करती है", tract: true },
  { key: 'esophagus', name: "ग्रासनली", does: "पेशीय नली: क्रमाकुंचन भोजन को आमाशय तक ले जाता है", tract: true },
  { key: 'stomach', name: "आमाशय", does: "अम्ल और पेप्सिन से भोजन को मथकर काइम बनाता है", tract: true },
  { key: 'liver', name: "यकृत और पित्ताशय", does: "यकृत पित्त बनाता है; पित्ताशय उसे जमा रखता है", tract: false },
  { key: 'pancreas', name: "अग्न्याशय", does: "अग्न्याशयी रस: हर पोषक तत्त्व के लिए एंज़ाइम, और बाइकार्बोनेट", tract: false },
  { key: 'small', name: "छोटी आँत", does: "अधिकांश पाचन और लगभग सारा अवशोषण", tract: true },
  { key: 'large', name: "बड़ी आँत", does: "जल अवशोषित करती है; जीवाणु विटामिन बनाते हैं; मल बनाती है", tract: true },
  { key: 'rectum', name: "मलाशय और गुदा", does: "मल जमा करते हैं और बाहर निकालते हैं", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "स्टार्च", into: 'glucose', enzyme: "लार और अग्न्याशय का एमाइलेज़; ब्रश-किनारे के एंज़ाइम पाचन पूरा करते हैं", where: "मुख, छोटी आँत" },
  { key: 'prot', name: "प्रोटीन", into: "अमीनो अम्ल", enzyme: "पेप्सिन (आमाशय); ट्रिप्सिन और अन्य (अग्न्याशय); ब्रश-किनारे के पेप्टिडेज़", where: "आमाशय, छोटी आँत" },
  { key: 'fat', name: "वसा (ट्राइग्लिसराइड)", into: "वसा अम्ल और मोनोग्लिसराइड", enzyme: "पित्त द्वारा वसा का पायसीकरण होने के बाद अग्न्याशयी लाइपेज़", where: "छोटी आँत" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "पित्त", from: "यकृत में बनता है, पित्ताशय में जमा रहता है", does: "पित्त लवण वसा का छोटी बूँदों में पायसीकरण करते हैं (कोई एंज़ाइम नहीं)" },
  { key: 'juice', name: "अग्न्याशयी रस", from: 'pancreas', does: "एमाइलेज़, ट्रिप्सिन, लाइपेज़; बाइकार्बोनेट आमाशय के अम्ल को उदासीन करता है" },
  { key: 'cck', name: "प्रेरक शब्द", from: "ग्रहणी में आता वसा-युक्त, अम्लीय काइम", does: "हार्मोन (CCK, सेक्रेटिन) पित्त और अग्न्याशयी रस छुड़वाते हैं" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "ग्लाइकोलाइसिस", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "सिट्रिक अम्ल (क्रेब्स) चक्र", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "इलेक्ट्रॉन परिवहन शृंखला", where: "माइटोकॉन्ड्रिया (भीतरी झिल्ली)", n: 32, o2: "हाँ: O₂ इलेक्ट्रॉन लेती है, जिससे जल बनता है" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
