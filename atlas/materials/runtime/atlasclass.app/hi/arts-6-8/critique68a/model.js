// Art across cultures and time: every fact, date and number the pages quote and the figure draws. The standards are
// the National Core Arts Standards (2014), visual arts: VA:Re7 (perceive and analyze), VA:Re8 (interpret intent and
// meaning, sorting relevant from non-relevant context), VA:Re9 (apply criteria to evaluate) and VA:Cn11 (relate art to
// its society, culture and history). The four steps are Edmund Burke Feldman's method of art criticism (Art as Image
// and Idea, 1967). The worked example is Katsushika Hokusai, Under the Wave off Kanagawa (The Great Wave), from the
// series Thirty-six Views of Mount Fuji, about 1830–32, a woodblock print in ink and color on paper, 25.7 × 37.9 cm (the
// Metropolitan Museum of Art's impression, JP1847). Hokusai was born in 1760. Timeline dates are the usual textbook
// ones (Lascaux about 17,000 years old; the Great Pyramid finished about 2560 BCE; the Parthenon built 447–432 BCE; the
// Taj Mahal 1632–1653; The Starry Night painted in June 1889). The figure's model of the print is a simplified paper
// version of its composition, not a copy. The ratings on page 4.4 are one viewer's example, and the page says so.
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { steps: 16, wave: 20, path: 12, context: 24, judge: 16, time: 24 };
export const STILL = { steps: 9, wave: 6, path: 9, context: 23, judge: 13, time: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the four steps ----------
export const STEPS = [
  ['describe', "मुझे क्या दिखता है?", "केवल तथ्य लिखिए: विषय, वस्तुएँ, रंग, सामग्री, आकार"],
  ['analyze', "यह कैसे संयोजित है?", "काम कर रहे तत्वों और सिद्धांतों के नाम बताइए"],
  ['interpret', "इसका क्या अर्थ है?", "मनोदशा, संदेश, और वह संदर्भ जो उसे समझाता है"],
  ['judge', "क्या यह सफल है?", "मानदंडों और प्रमाणों के आधार पर एक निर्णय दीजिए"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "कात्सुशिका होकुसाई", title: "कानागावा के तट की लहर के नीचे", nick: "ग्रेट वेव", series: "माउंट फ़ूजी के छत्तीस दृश्य",
  date: "लगभग 1830–32", medium: "लकड़ी के ठप्पे की छपाई, कागज़ पर स्याही और रंग", cm: [25.7, 37.9], born: 1760, place: "एदो (अब टोक्यो), जापान" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["एक विशाल लहर", "लहराती हुई, उसकी नोक पंजे जैसे झाग में टूटती हुई"], [`${BOATS} लंबी नावें`, "उनके भीतर झुके हुए नाविक"],
  ["फ़ूजी पर्वत", "छोटा, बर्फ़ से ढका, बहुत दूर"], ["रंग", "ज़्यादातर नीले, सफ़ेद झाग और फीके आसमान के साथ"],
  ["कर्म", `एक ${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["फ़ूजी जापान का सबसे ऊँचा पर्वत है, और पवित्र भी", true],
  ["यह माउंट फ़ूजी के छत्तीस दृश्य नामक शृंखला का हिस्सा है", true],
  ["प्रशियन ब्लू, एक नया आयातित रंगद्रव्य, ने गहरे नीले रंग बनाए", true],
  ["इसकी नकलें आज फ़ोन केस पर बिकती हैं", false],
  ["जिस संग्रहालय के पास यह है, उसकी एक उपहार-दुकान है", false],
  ["मेरे चचेरे भाई को नावें पसंद नहीं हैं", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "लास्को की गुफा के चित्र", "फ़्रांस", "लगभग 17,000 साल पहले"],
  [-2560, "गीज़ा का महान पिरामिड", "मिस्र", "लगभग 2560 BCE"],
  [-440, "पार्थेनन", "यूनान", "447–432 BCE"],
  [1643, "ताजमहल", "भारत", '1632–1653'],
  [1831, "ग्रेट वेव", "जापान", "लगभग 1830–32"],
  [1889, "तारों भरी रात", "फ़्रांस में एक डच कलाकार", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
