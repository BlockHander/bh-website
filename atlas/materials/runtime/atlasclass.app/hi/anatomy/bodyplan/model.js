// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: "रासायनिक", ex: "परमाणु और अणु: जल, प्रोटीन" },
  { key: 'cell', name: "कोशिकीय", ex: "एक हृदय पेशी कोशिका" },
  { key: 'tissue', name: "ऊतक", ex: "हृदय पेशी ऊतक: एक-सी कोशिकाएँ मिलकर काम करती हुई" },
  { key: 'organ', name: "ऑर्गन", ex: "हृदय: कई ऊतक, एक काम" },
  { key: 'system', name: "अंग तंत्र", ex: "परिसंचरण तंत्र: हृदय और वाहिकाएँ" },
  { key: 'organism', name: "जीव", ex: "पूरा व्यक्ति" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "ऊर्ध्व", b: "अधो", say: "सिर की ओर / पैरों की ओर", ex: "सिर गर्दन से ऊर्ध्व है" },
  { a: "अग्र (अधर)", b: "पश्च (पृष्ठ)", say: "सामने की ओर / पीछे की ओर", ex: "उरोस्थि हृदय से अग्र है" },
  { a: "अंतस्थ", b: "पार्श्व", say: "मध्य रेखा की ओर / उससे दूर", ex: "नाक आँखों से अंतस्थ है" },
  { a: "समीपस्थ", b: "दूरस्थ", say: "जहाँ अंग जुड़ता है उसके निकट / उससे दूर", ex: "कोहनी कलाई से समीपस्थ है" },
  { a: "सतही", b: "गहरा", say: "सतह की ओर / उससे दूर", ex: "त्वचा पेशियों से सतही है" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "धनु तल", cuts: "दाएँ और बाएँ भाग (मध्य धनु: बराबर आधे भाग)" },
  { key: 'frontal', name: "ललाट (कोरोनल) तल", cuts: "सामने (अग्र) और पीछे (पश्च) के भाग" },
  { key: 'transverse', name: "अनुप्रस्थ तल", cuts: "ऊपरी (ऊर्ध्व) और निचले (अधो) भाग: अनुप्रस्थ काट" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "कपाल गुहा", side: 'dorsal', holds: "मस्तिष्क" },
  { key: 'vertebral', name: "मेरु नाल", side: 'dorsal', holds: "मेरुरज्जु" },
  { key: 'thoracic', name: "वक्ष गुहा", side: 'ventral', holds: "फेफड़े (फुफ्फुस गुहाएँ) और हृदय (हृदयावरणी गुहा)" },
  { key: 'abdominal', name: "उदर गुहा", side: 'ventral', holds: "आमाशय, आँतें, यकृत, प्लीहा, वृक्क" },
  { key: 'pelvic', name: "श्रोणि गुहा", side: 'ventral', holds: "मूत्राशय, मलाशय, जनन अंग" },
];
export const QUADRANTS = ["दायाँ ऊपरी", "बायाँ ऊपरी", "दायाँ निचला", "बायाँ निचला"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "उपकला", does: "सतहों को ढकता है और गुहाओं को आस्तरित करता है; ग्रंथियाँ बनाता है", ex: "बाह्यत्वचा, आँत का आस्तर" },
  { key: 'conn', name: "संयोजी", does: "सहारा देता है और जोड़ता है; कोशिकाएँ तंतुओं और आधारभूत पदार्थ वाली आधात्री में बिखरी रहती हैं", ex: "अस्थि, उपास्थि, वसा, रक्त" },
  { key: 'mus', name: "पेशी", does: "गति के लिए संकुचित होता है", ex: "कंकालीय, हृदय और अरेखित पेशी" },
  { key: 'nerv', name: "तंत्रिका", does: "विद्युत संकेत ले जाता है", ex: "न्यूरॉन और उन्हें सहारा देने वाली ग्लिया कोशिकाएँ" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "पसीना आता है; त्वचा की वाहिकाएँ फैलती हैं" : t < SET - 0.1 ? "कँपकँपी होती है; त्वचा की वाहिकाएँ सिकुड़ती हैं" : "निर्धारित बिंदु पर"; };
export const LOOP = ["उद्दीपक", "ग्राही", "नियंत्रण केंद्र", "प्रभावक", "अनुक्रिया"];
export const LOOP_SAY = ["शरीर का तापमान बढ़ता है", "त्वचा और मस्तिष्क में ताप ग्राही", "हाइपोथैलेमस 37 °C से तुलना करता है", "स्वेद ग्रंथियाँ; त्वचा की रक्त वाहिकाएँ", "ऊष्मा निकल गई: तापमान वापस गिरता है"];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? "जन्म: खिंचाव रुकता है, चक्र समाप्त होता है" : `संकुचन ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: ऑक्सीटोसिन बढ़ा, संकुचन और तेज़`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "अध्यावरणी", organs: "त्वचा, बाल, नाखून", does: "रक्षा करता है; तापमान नियंत्रित करता है" },
  { key: 'skel', name: "कंकाल", organs: "अस्थियाँ, उपास्थि, स्नायु", does: "सहारा देता है; रक्षा करता है; कैल्शियम जमा रखता है; रक्त कोशिकाएँ बनाता है" },
  { key: 'musc', name: "पेशी", organs: "कंकालीय पेशियाँ, कंडरा", does: "शरीर को गति देता है; ऊष्मा बनाता है" },
  { key: 'nerv', name: "तंत्रिका", organs: "मस्तिष्क, मेरुरज्जु, तंत्रिकाएँ", does: "विद्युत संकेतों से तेज़ नियंत्रण" },
  { key: 'endo', name: "अंतःस्रावी", organs: "पीयूष, अवटु, अधिवृक्क, अग्न्याशय", does: "हार्मोनों से धीमा नियंत्रण" },
  { key: 'cardio', name: "परिसंचरण", organs: "हृदय, रक्त वाहिकाएँ, रक्त", does: "ऑक्सीजन, पोषक तत्त्व और अपशिष्ट ले जाता है" },
  { key: 'lymph', name: "लसीका और प्रतिरक्षा", organs: "लसीका ग्रंथियाँ और वाहिकाएँ, प्लीहा, थाइमस", does: "द्रव लौटाता है; रक्षा करता है" },
  { key: 'resp', name: "श्वसन", organs: "वायुमार्ग, फेफड़े", does: "ऑक्सीजन भीतर लाता है; कार्बन डाइऑक्साइड बाहर निकालता है" },
  { key: 'dig', name: "पाचन", organs: "मुख से गुदा तक; यकृत, अग्न्याशय", does: "भोजन को तोड़ता है और अवशोषित करता है" },
  { key: 'urin', name: "मूत्र", organs: "वृक्क, मूत्रवाहिनियाँ, मूत्राशय, मूत्रमार्ग", does: "रक्त को छानता है; जल, लवण और pH को संतुलित रखता है" },
  { key: 'repro', name: "जनन", organs: "अंडाशय या वृषण, और उनकी नलिकाएँ", does: "संतान उत्पन्न करता है" },
];
