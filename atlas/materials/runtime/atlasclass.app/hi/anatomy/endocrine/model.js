// Hormones and reproduction: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 17, 27 and 28): the glands and their hormones; a 28-day ovarian and uterine
// cycle with ovulation about day 14; 23 chromosomes in each gamete, 46 in the zygote. The glucose and cycle curves are
// illustrations of the textbook shapes (relative levels, not measurements), and the text says so. Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { glands: 27, receptors: 8, pituitary: 8, thyroid: 8, glucose: 12, adrenal: 12, cycle: 14, fert: 12 };
export const STILL = { glands: 22, receptors: 2.4, pituitary: 2.4, thyroid: 2.2, glucose: 4, adrenal: 4.5, cycle: 6.6, fert: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the glands, lit in turn (at: where on the see-through body, as [x, y, z]) ----------
export const GLANDS = [
  { key: 'hypothalamusE', name: "हाइपोथैलेमस", makes: "मोचक और निरोधी हार्मोन; ADH और ऑक्सीटोसिन", does: "तंत्रिका तंत्र को अंतःस्रावी तंत्र से जोड़ता है", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "पीयूष ग्रंथि", makes: "वृद्धि हार्मोन, TSH, ACTH, FSH, LH, प्रोलैक्टिन; ADH और ऑक्सीटोसिन जमा करता और छोड़ता है", does: "कई अन्य ग्रंथियों को नियंत्रित करता है", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "पीनियल ग्रंथि", makes: 'melatonin', does: "नींद-जागने की लय", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "अवटु ग्रंथि", makes: "T₃ और T₄ (अवटु हार्मोन); कैल्सिटोनिन", does: "उपापचय दर तय करता है", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "परावटु ग्रंथियाँ", makes: "परावटु हार्मोन (PTH)", does: "रक्त कैल्शियम बढ़ाता है", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "थाइमस", makes: 'thymosins', does: "T कोशिकाएँ यहाँ परिपक्व होती हैं (बचपन में सबसे सक्रिय)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "अधिवृक्क ग्रंथियाँ", makes: "कॉर्टिसोल, ऐल्डोस्टेरोन; एपिनेफ़्रिन और नॉरएपिनेफ़्रिन", does: "तनाव, लवण संतुलन, लड़ो या भागो", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "अग्न्याशय (आइलेट)", makes: "इंसुलिन और ग्लूकागॉन", does: "रक्त ग्लूकोज़ को सीमा में रखता है", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "जनन ग्रंथियाँ", makes: "अंडाशय: ईस्ट्रोजन और प्रोजेस्टेरोन; वृषण: टेस्टोस्टेरोन", does: "लैंगिक लक्षण; अंडे और शुक्राणु", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "जल में घुलनशील हार्मोन (एक पेप्टाइड) कोशिका की सतह पर ग्राही से जुड़ता है" : "भीतर, एक द्वितीयक संदेशवाहक (cAMP) संकेत को आगे ले जाता है")
  : (u < 0.75 ? "वसा में घुलनशील हार्मोन (एक स्टेरॉइड) झिल्ली के आर-पार सरक जाता है" : "वह कोशिका के भीतर के ग्राही से जुड़ता है और बदल देता है कि कौन-से जीन पढ़े जाएँ");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["वृद्धि हार्मोन (GH)", "अधिकांश शरीर कोशिकाएँ", "वृद्धि; प्रोटीन निर्माण, वसा का उपयोग"], ["अवटु-उद्दीपक हार्मोन (TSH)", 'thyroid', "T₃ और T₄ का स्राव"],
  ["अधिवृक्क-प्रांतस्थ-उद्दीपक हार्मोन (ACTH)", "अधिवृक्क बाह्यक", "कॉर्टिसोल का स्राव"], ["FSH और LH", "अंडाशय और वृषण", "युग्मक निर्माण; लैंगिक हार्मोन"],
  ["प्रोलैक्टिन", "स्तन ग्रंथियाँ", "दूध का निर्माण"],
];
export const POSTERIOR = [["एंटीडाययूरेटिक हार्मोन (ADH)", 'kidneys', "जल का पुनः अवशोषण"], ["ऑक्सीटोसिन", "गर्भाशय; स्तन ग्रंथियाँ", "प्रसव संकुचन; दूध का निष्कासन"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["हाइपोथैलेमस", "पीयूष", "अवटु", "शरीर कोशिकाएँ"];
export const AXIS_H = ['TRH', 'TSH', "T₃ और T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "उपवास: ग्लूकोज़ स्थिर" : insulinAt(t) > 0.05 ? "भोजन के बाद: ग्लूकोज़ बढ़ता है; बीटा कोशिकाएँ इंसुलिन छोड़ती हैं; कोशिकाएँ ग्लूकोज़ लेती हैं, यकृत ग्लाइकोजन जमा करता है"
  : glucagonAt(t) > 0.05 ? "घंटों बाद: ग्लूकोज़ घटता है; ऐल्फ़ा कोशिकाएँ ग्लूकागॉन छोड़ती हैं; यकृत ग्लाइकोजन तोड़ता है" : "वापस सीमा में";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "ज़ोना ग्लोमेरुलोसा (बाह्यक)", makes: "ऐल्डोस्टेरोन (एक मिनरलोकॉर्टिकॉइड)", does: "वृक्क Na⁺ और जल रोकते हैं, K⁺ निकालते हैं" },
  { key: 'fasc', name: "ज़ोना फैसिकुलेटा (बाह्यक)", makes: "कॉर्टिसोल (एक ग्लूकोकॉर्टिकॉइड)", does: "दीर्घकालिक तनाव: रक्त ग्लूकोज़ बढ़ाता है, शोथ घटाता है" },
  { key: 'retic', name: "ज़ोना रेटिकुलैरिस (बाह्यक)", makes: 'androgens', does: "लैंगिक हार्मोनों की थोड़ी मात्रा" },
  { key: 'medulla', name: "अधिवृक्क मध्यांश", makes: "एपिनेफ़्रिन और नॉरएपिनेफ़्रिन", does: "अल्पकालिक तनाव: लड़ो या भागो, अनुकंपी संकेत के कुछ सेकंड बाद" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "दिन 1–5: रजोधर्म; आस्तर झड़ता है" : d < OVULATE - 0.6 ? "पुटकीय अवस्था: एक पुटक बढ़ता है, ईस्ट्रोजन बढ़ता है, आस्तर फिर बनता है"
  : d < OVULATE + 0.8 ? "LH में उछाल: अंडोत्सर्ग, लगभग दिन 14" : "ल्यूटियल अवस्था: पीत पिंड प्रोजेस्टेरोन बनाता है; आस्तर तैयार है";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["शुक्राणु अंडवाहिनी में अंडे तक पहुँचते हैं", "एक शुक्राणु अंडे से संलयित होता है: एक युग्मनज", "विदलन: 2 कोशिकाएँ", "विदलन: 4 कोशिकाएँ", "विदलन: 8 कोशिकाएँ, फिर कोशिकाओं की गेंद (मोरुला)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
