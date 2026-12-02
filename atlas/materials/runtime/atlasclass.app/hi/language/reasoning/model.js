// Reasoning and organization: every list, count and timing the pages quote and the figure draws. The CED codes and
// wording are the AP English Language and Composition CED (effective Fall 2024); the exam weights are its p.107–111.
// The made-up drafts the figure stands for (the flood-wall argument, the seven-sentence draft) are illustrations, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 16, twoways: 16, commentary: 16, gap: 18, levels: 18, threads: 16, bridges: 28, shelf: 24, induct: 18, arrange: 18, insert: 16 };
export const STILL = { path: 9.5, twoways: 9, commentary: 11, gap: 7.2, levels: 8, threads: 13, bridges: 9, shelf: 10, induct: 13.5, arrange: 14, insert: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns: which turn, and how far through it
export const part = (s, key, n) => { const v = U(s, key) * n, k = Math.min(Math.floor(v), n - 1); return { k, u: v - k }; };

// ---------- the exam ----------
export const EXAM = { mcq: 45, minutes: 60, read: '13–16%', write: '11–14%', rowB: 4, essays: 3, points: 6 };

// ---------- the line of reasoning: a path of stones from evidence through claims to the thesis ----------
// kinds in order: e evidence, c claim (a body paragraph's point), t the thesis
export const PATH = ['e', 'e', 'c', 'e', 'e', 'c', 'e', 'e', 'c', 't'];
export const CLAIMS = PATH.filter(k => k === 'c').length;   // 3
export const STEPS = PATH.length;
// the walker: crosses in the first 80% of the run, waits at the thesis, fades out and starts again
export const walkAt = (u, n = STEPS) => (n - 1) * smooth(0.04, 0.8, u);
// the two ways a line of reasoning can run (REO-1.B thesis first; REO-1.A thesis last)
export const TWO = { first: ['t', 'c', 'e', 'c', 'e', 'c', 'e'], last: ['e', 'c', 'e', 'c', 'e', 'c', 't'] };

// ---------- commentary: a ramp from evidence up to the claim, built plank by plank; summary circles back ----------
export const PLANKS = 7;
export const comU = u => ({ build: smooth(0.04, 0.42, u), climb: smooth(0.46, 0.78, u), out: smooth(0.9, 1, u) });
export const SUMMARY_LAPS = 2;                     // the summary walker's laps per run: it ends where it began

// ---------- a gap in the reasoning (Paine's opponents: it flourished before, so it must stay) ----------
export const GAP = { stones: 5, missing: 2 };      // the stone that is not there
export const gapU = u => ({ walk: smooth(0.03, 0.3, u), stuck: u > 0.3 && u < 0.56, fill: smooth(0.56, 0.66, u), on: smooth(0.68, 0.88, u), out: smooth(0.92, 1, u) });

// ---------- coherence at three levels (REO-1.N), and one stray sentence (unity) ----------
export const LEVELS = [
  { key: 'clause', name: "एक वाक्य में", text: "एक उपवाक्य का विचार अगले उपवाक्य से जुड़ता है" },
  { key: 'sentence', name: "एक अनुच्छेद में", text: "एक वाक्य का विचार अगले वाक्य से जुड़ता है" },
  { key: 'para', name: "एक पाठ में", text: "एक अनुच्छेद के विचार अगले अनुच्छेद से जुड़ते हैं" },
];
export const PARAS = [3, 4, 3];                   // sentences in each paragraph
export const STRAY = { para: 1, sent: 2 };         // the off-topic sentence: paragraph 2, sentence 3

// ---------- repetition and parallel structure: the four freedoms (FDR, January 6, 1941) ----------
export const FREEDOMS = [
  { ord: "The first", name: "freedom of speech and expression", end: "everywhere in the world" },
  { ord: "The second", name: "freedom of every person to worship God in his own way", end: "everywhere in the world" },
  { ord: "The third", name: "freedom from want", end: "everywhere in the world" },
  { ord: "The fourth", name: "freedom from fear", end: "anywhere in the world" },
];
export const rowIn = (u, i) => smooth(0.04 + i * 0.13, 0.16 + i * 0.13, u) * (1 - smooth(0.92, 1, u));
export const threadIn = u => smooth(0.6, 0.78, u) * (1 - smooth(0.92, 1, u));

// ---------- transitions: each a bridge whose shape shows the relationship ----------
export const TRANS = [
  { key: 'addition', name: "जोड़", words: ['also', 'furthermore', 'moreover', "in addition"], shape: "सीधा, समतल", rel: "अगला विचार इसमें उसी पक्ष में कुछ जोड़ता है" },
  { key: 'similar', name: "तुलना", words: ['similarly', 'likewise', "in the same way"], shape: "दो पटरियाँ साथ-साथ", rel: "अगला विचार इसके जैसा है" },
  { key: 'contrast', name: "विरोध", words: ['however', 'but', 'yet', "by contrast", "on the other hand"], shape: "एक मोड़", rel: "अगला विचार इसके विरुद्ध जाता है" },
  { key: 'cause', name: "कारण और प्रभाव", words: ['therefore', 'so', "as a result", 'consequently', 'because'], shape: "एक चढ़ाव", rel: "अगला विचार इससे निकलता है" },
  { key: 'example', name: "उदाहरण", words: ["उदाहरण के लिए", "for instance", 'specifically'], shape: "एक सीढ़ी नीचे", rel: "अगला विचार इसका एक मामला है" },
  { key: 'concession', name: "स्वीकृति", words: ['granted', 'admittedly', 'although', "of course", "while it is true"], shape: "दूसरे पक्ष की ओर बाहर और वापस", rel: "लेखक दूसरे पक्ष को एक बात देता है, फिर आगे बढ़ता है" },
  { key: 'conclusion', name: "निष्कर्ष", words: ["in short", 'thus', "अंत में", 'ultimately'], shape: "एक चौड़ा उतराव", rel: "अगला विचार पहले आए का सार देता है" },
];
export const transAt = s => part(s, 'bridges', TRANS.length);

// ---------- methods of development, on one shelf ----------
// core: named in REO-1.H ('some typical methods'); the others the CED's own examples use (classification) or every
// textbook does (exemplification)
export const METHODS = [
  { key: 'narr', name: "कथन", core: true, text: "वास्तविक अनुभवों के ब्योरे, उनके अर्थ पर चिंतन के साथ" },
  { key: 'desc', name: "वर्णन", core: true, text: "किसी वस्तु या विचार की विशेषताएँ या इंद्रिय-ब्योरे" },
  { key: 'defn', name: "परिभाषा", core: true, text: "वे विशेषताएँ जो किसी चीज़ को वह बनाती हैं जो वह है, और उसे अलग करती हैं" },
  { key: 'comp', name: "तुलना–विरोध", core: true, text: "समानताएँ और भिन्नताएँ, एक जैसी श्रेणियों में" },
  { key: 'cause', name: "कारण–प्रभाव", core: true, text: "एक कारण और उसके प्रभाव, या कारण और उनका एक प्रभाव" },
  { key: 'class', name: "वर्गीकरण", core: false, text: "एक सिद्धांत से चीज़ों को प्रकारों में छाँटना" },
  { key: 'exem', name: "उदाहरणीकरण", core: false, text: "एक सामान्य दावा जो उदाहरणों से दिखाया गया" },
];
export const DOMINOES = 6;
export const NARR = 4;                             // the events on the narration strip
export const COMP = ["सूर्यास्त क्या है", "लट्ठा", "तिरछा निशान", "फोड़े", "मरा हुआ पेड़"];   // Twain's like categories
export const CLASS_N = 9;                          // items sorted into three bins

// ---------- induction and deduction (Huxley's apples, 1863) ----------
export const APPLES = { tried: 2, law: "all hard and green apples are sour", verdict: "I will not have that apple" };
export const indU = u => ({ a1: smooth(0.03, 0.12, u), a2: smooth(0.14, 0.23, u), up: smooth(0.25, 0.42, u), law: smooth(0.36, 0.46, u), a3: smooth(0.5, 0.58, u), down: smooth(0.6, 0.74, u), verdict: smooth(0.74, 0.8, u), out: smooth(0.92, 1, u) });

// ---------- arranging an argument: the same four paragraphs in two orders (a made-up flood-wall argument) ----------
// year: when it happened; weight: how strongly it supports the claim (1–4)
export const FLOOD = [
  { name: "1927 की बाढ़", year: 1927, weight: 2 },
  { name: "1965 की बाढ़", year: 1965, weight: 1 },
  { name: "1993 की बाढ़", year: 1993, weight: 4 },
  { name: "2019 की बाल-बाल बची घटना", year: 2019, weight: 3 },
];
export const ORDERS = [
  { key: 'chron', name: "कालक्रमानुसार", by: f => f.year },
  { key: 'import', name: "महत्व का क्रम", by: f => f.weight },
];
export const slotOf = (k, i) => FLOOD.map((f, j) => j).sort((a, b) => ORDERS[k].by(FLOOD[a]) - ORDERS[k].by(FLOOD[b])).indexOf(i);
// hold chronological, shuffle into importance, hold, shuffle back
export const arrW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));

// ---------- the writing question: where should the new sentence go? ----------
export const DRAFT = { n: 7, wrong: 2, right: 5 };   // tried after sentence 2, fits after sentence 5
export const insU = u => ({ hover: smooth(0.03, 0.12, u), try1: smooth(0.14, 0.26, u) * (1 - smooth(0.32, 0.42, u)), move: smooth(0.42, 0.52, u), try2: smooth(0.52, 0.66, u), out: smooth(0.92, 1, u) });
