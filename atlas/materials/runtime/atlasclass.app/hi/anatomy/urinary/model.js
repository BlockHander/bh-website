// Kidneys and fluid balance: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 25–26): GFR about 125 mL/min in men (105 in women), about 180 L of filtrate
// a day in men, 99% of it reabsorbed; urine 1–2 L a day (at least about 500 mL to clear wastes); glucose almost 100%
// reabsorbed in the proximal convoluted tubule; urine pH 4.5–8.0; bicarbonate and carbonic acid 20 to 1 in blood at
// normal pH. The normal arterial pH, 7.35–7.45, and carbonic acid's pKa of 6.1 are the standard clinical values. Each
// scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { organs: 16, nephron: 18, filter: 6, reabs: 8, adh: 12, raas: 24, ph: 12 };
export const STILL = { organs: 2, nephron: 1, filter: 3, reabs: 4.5, adh: 3, raas: 13, ph: 1 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the urinary organs ----------
export const ORGANS = [
  { key: 'kidneys', name: "वृक्क", does: "रक्त को छानते हैं और मूत्र बनाते हैं" }, { key: 'ureters', name: "मूत्रवाहिनियाँ", does: "क्रमाकुंचन से मूत्र को मूत्राशय तक ले जाती हैं" },
  { key: 'bladder', name: "मूत्राशय", does: "मूत्र जमा करता है" }, { key: 'urethra', name: "मूत्रमार्ग", does: "मूत्र को शरीर से बाहर ले जाता है" },
];
export const JOBS = ["यूरिया, क्रिएटिनिन और यूरिक अम्ल जैसे अपशिष्ट हटाते हैं", "रक्त की मात्रा और लवण-सामग्री तय करते हैं, और इस तरह रक्तचाप", "रक्त का pH सही सीमा में रखने में मदद करते हैं", "हॉर्मोन बनाते हैं: एरिथ्रोपोइटिन (लाल रक्त कोशिकाएँ), रेनिन (रक्तचाप), और विटामिन D को सक्रिय करते हैं"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "केशिकागुच्छ (ग्लोमेरुलस)", does: "केशिकाओं का गुच्छा: रक्त यहीं छनता है" },
  { key: 'capsule', name: "केशिकागुच्छ (बोमन) संपुट", does: "निस्यंद को पकड़ता है" },
  { key: 'pct', name: "समीपस्थ कुंडलित नलिका", does: "अधिकांश जल और लवण, और लगभग सारा ग्लूकोज़ और ऐमीनो अम्ल पुनःअवशोषित करती है" },
  { key: 'loop', name: "नेफ़्रॉन पाश (हेनले का पाश)", does: "मेडुला में उतरता है: मेडुला को नमकीन बनाता है ताकि जल बाहर खिंच सके" },
  { key: 'dct', name: "दूरस्थ कुंडलित नलिका", does: "हॉर्मोनों के अधीन Na⁺, K⁺, Ca²⁺ और pH को बारीकी से समायोजित करती है" },
  { key: 'duct', name: "संग्रह नलिका", does: "जल का अंतिम पुनःअवशोषण, जो ADH से तय होता है" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["जल, आयन, ग्लूकोज़, ऐमीनो अम्ल, यूरिया", "हाँ: पर्याप्त छोटे"], ["प्लाज़्मा प्रोटीन (ऐल्बुमिन)", "लगभग नहीं: बहुत बड़े"], ["रक्त कोशिकाएँ", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["समीपस्थ नलिका के बाद", 0.35], ["पाश के बाद", 0.2], ["दूरस्थ नलिका के बाद", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "रक्तचाप या मात्रा घटती है", say: "वृक्क की जक्स्टाग्लोमेरुलर कोशिकाएँ इसे भाँपती हैं" },
  { key: 'renin', name: "रेनिन (वृक्क से)", say: "एंजियोटेंसिनोजन (यकृत से) को एंजियोटेंसिन I में बदलता है" },
  { key: 'ace', name: "ACE (अधिकतर फेफड़ों में)", say: "एंजियोटेंसिन I को एंजियोटेंसिन II में बदलता है" },
  { key: 'ang2', name: "एंजियोटेंसिन II", say: "रक्त वाहिकाओं को संकुचित करता है; एल्डोस्टेरोन, ADH और प्यास को प्रेरित करता है" },
  { key: 'aldo', name: "एल्डोस्टेरोन (अधिवृक्क वल्कुट)", say: "वृक्क Na⁺ रोक लेते हैं, और जल उसके पीछे आता है" },
  { key: 'upbp', name: "रक्तचाप और मात्रा बढ़ती है", say: "ऋणात्मक पुनर्निवेशन: रेनिन का निकलना घटता है" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "सामान्य: हर कार्बोनिक अम्ल पर 20 बाइकार्बोनेट" : u < 0.45 ? "अम्ल जुड़ने पर (जैसे कठिन व्यायाम में): बाइकार्बोनेट H⁺ सोख लेता है, अनुपात घटता है" : u < 0.85 ? "फेफड़े मिनटों में CO₂ बाहर निकाल देते हैं; वृक्क घंटों से दिनों में H⁺ उत्सर्जित करते और बाइकार्बोनेट बनाते हैं" : "वापस सीमा में";
