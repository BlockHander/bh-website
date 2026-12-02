// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["समन्वय (coordination)", "तराजू", "प्रतिक्रिया समय", "शक्ति", "चाल", "लचीलापन", "हाथ की कुशलता", "शक्ति"];
export const SKILLS = [
  { name: "टेनिस सर्विस", uses: [0, 1, 3, 5] },
  { name: "हैंडस्टैंड", uses: [1, 5, 7] },
  { name: "दौड़ की शुरुआत", uses: [2, 3, 4] },
  { name: "तीरंदाज़ी का निशाना", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "परिवेश", ends: ['open', 'closed'], is: "कौशल करते समय परिवेश कितना बदलता है" },
  { key: 'org', name: "सांतत्य", ends: ['discrete', 'continuous'], mid: 'serial', is: "स्पष्ट आरंभ और अंत, एक श्रृंखला, या कोई स्पष्ट आरंभ और अंत नहीं" },
  { key: 'mus', name: "पेशियाँ", ends: ['gross', 'fine'], is: "बड़ी पेशी समूह, या छोटी सटीक गतियाँ" },
  { key: 'pace', name: "गति-नियंत्रण", ends: ["बाहर से नियंत्रित गति", 'self-paced'], is: "समय पर नियंत्रण किसका है: परिवेश का या खिलाड़ी का" },
];
export const CSKILLS = [
  { name: "टेनिस रैली का प्रहार", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "गोल्फ़ पट", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "त्रिकूद", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "फ़्रंट-क्रॉल तैराकी", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "रक्षक को चकमा देते हुए ड्रिबल करना", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "डार्ट फेंकना", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "इनपुट", is: "इंद्रियाँ प्रदर्शन को ग्रहण करती हैं: दृष्टि, श्रवण, स्पर्श, प्रग्राहिता" },
  { key: 'perception', name: "प्रत्यक्षण", is: "चयनात्मक ध्यान काम की बातें छानता है; स्मृति से मिलाकर पहचान होती है" },
  { key: 'decision', name: "निर्णय लेना", is: "एक प्रतिक्रिया चुनी जाती है और उसका मोटर प्रोग्राम निकाला जाता है" },
  { key: 'output', name: "आउटपुट", is: "प्रोग्राम पेशियों को भेजा जाता है: गति" },
  { key: 'feedback', name: "फ़ीडबैक", is: "गति के बारे में सूचना निवेश तक लौटती है" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "संवेदी भंडार", holds: "जो कुछ इंद्रियाँ ग्रहण करती हैं", lasts: "एक सेकंड से कम" },
  { key: 'stm', name: "अल्पकालिक स्मृति", holds: "लगभग 7 ± 2 वस्तुएँ", lasts: "लगभग 20–30 सेकंड, जब तक दोहराया न जाए" },
  { key: 'ltm', name: "दीर्घकालिक स्मृति", holds: "व्यावहारिक रूप से असीमित", lasts: "जीवन भर: भली-भाँति सीखे गतिक प्रोग्राम" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "संज्ञानात्मक", sd: 6.0, is: "क्या करना है यह समझना: कई त्रुटियाँ, झटकेदार, प्रदर्शन और बहुत फ़ीडबैक की ज़रूरत" },
  { key: 'associative', name: "साहचर्य", sd: 3.0, is: "अभ्यास करना: कम और छोटी त्रुटियाँ; आंतरिक फ़ीडबैक का उपयोग शुरू होता है" },
  { key: 'autonomous', name: "स्वायत्त", sd: 1.2, is: "स्वचालित: एकसमान, प्रवाहमय, ध्यान रणनीति के लिए मुक्त" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "एक साथ (संहत)", is: "बहुत कम या बिना विश्राम के लंबा अभ्यास", when: "विविक्त, सरल कौशल; फ़िट, प्रेरित, अनुभवी खिलाड़ी" },
  { name: "वितरित", is: "अभ्यास जो आराम या अन्य गतिविधि से टूटता है", when: "सतत, जटिल या थकाने वाले कौशल; नए सीखने वाले" },
  { name: "नियत (ड्रिल)", is: "एक ही गति स्थिर परिवेश में दोहराई जाती है", when: "बंद कौशल: फ़्री थ्रो, गोल्फ़ स्विंग" },
  { name: "परिवर्ती", is: "कौशल का अभ्यास बदलती परिस्थितियों में", when: "खुले कौशल: खेल की स्थिति में पास देना; स्कीमा बनाता है" },
  { name: "पूरा", is: "कौशल का एक ही बार में अभ्यास", when: "सतत, तेज़ कौशल जिन्हें तोड़ा नहीं जा सकता: कार्टव्हील" },
  { name: "अंश (और पूर्ण–अंश–पूर्ण)", is: "उप-क्रियाओं का अलग-अलग अभ्यास, फिर उन्हें जोड़ना", when: "अलग हो सकने वाले भागों वाले जटिल क्रमिक कौशल: टेनिस सर्विस, ट्रिपल जंप" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "धनात्मक", shift: 0.22, is: "एक कौशल सीखना दूसरे में मदद करता है: बैडमिंटन का फ़ुटवर्क स्क्वैश में" },
  { key: 'zero', name: "शून्य", shift: 0, is: "कोई प्रभाव नहीं: तैराकी और तीरंदाज़ी" },
  { key: 'neg', name: "ऋणात्मक", shift: -0.15, is: "एक कौशल सीखना दूसरे में बाधा बनता है: टेनिस फ़ोरहैंड में स्क्वैश की कलाई की झटक" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "आंतरिक", is: "खिलाड़ी की अपनी इंद्रियों से, जैसे पटर का स्पर्श-बोध (गतिसंवेदन)" },
  { name: "बाह्य (संवर्धित)", is: "बाहर से: प्रशिक्षक, वीडियो, स्कोरबोर्ड" },
  { name: "परिणाम का ज्ञान", is: "नतीजे के बारे में: \"18 cm कम\"" },
  { name: "प्रदर्शन का ज्ञान", is: "गति के बारे में: \"प्रहार के समय फलक खुला था\"" },
  { name: "साथ-साथ / अंतिम", is: "गति के दौरान / उसके बाद" },
  { name: "सकारात्मक / नकारात्मक", is: "क्या अच्छा किया / क्या सुधारना है" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "रैखिक", fn: t => t, is: "लगातार सुधार: व्यवहार में दुर्लभ" },
  { key: 'neg', name: "ऋणात्मक त्वरित", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "आरंभ में तेज़ लाभ जो फिर स्थिर हो जाते हैं: सरल कौशल, तेज़ सीखने वाले" },
  { key: 'pos', name: "धनात्मक त्वरित", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "पहले धीमा, फिर तेज़: जटिल कौशल" },
  { key: 's', name: "S-आकार का", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "धीमा, तेज़, फिर समतल" },
  { key: 'plateau', name: "पठार", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "सुधार रहित एक समतल खंड, फिर प्रगति दोबारा शुरू" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "गेंद", on: true }, { name: "सर्वर का रैकेट", on: true }, { name: "सर्वर की उछाल", on: true },
  { name: "भीड़ का शोर", on: false }, { name: "कैमरे की फ़्लैश", on: false }, { name: "स्कोरबोर्ड", on: false }, { name: "ऊपर उड़ता पक्षी", on: false }, { name: "अंपायर", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "व्यापक बाह्य", width: 'broad', dir: 'external', ex: "ट्रांज़िशन में पूरे कोर्ट को पढ़ता पॉइंट गार्ड" },
  { key: 'bi', name: "व्यापक आंतरिक", width: 'broad', dir: 'internal', ex: "हाफ़-टाइम में रणनीति बनाता प्रशिक्षक या कप्तान" },
  { key: 'ni', name: "संकीर्ण आंतरिक", width: 'narrow', dir: 'internal', ex: "दौड़कर आने का अभ्यास करता और घबराहट शांत करता ऊँची कूद का खिलाड़ी" },
  { key: 'ne', name: "संकीर्ण बाह्य", width: 'narrow', dir: 'external', ex: "एक बल्लेबाज़ जो गेंद को बल्ले तक आते देखता है" },
];
