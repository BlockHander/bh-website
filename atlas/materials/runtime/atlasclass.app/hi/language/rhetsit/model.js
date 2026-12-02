// Rhetorical situation: every number and step the pages quote and the figure draws. The situation is a paper diorama:
// a writer at a desk, an audience of pawns, the message as a sheet travelling between them, the exigence as a red
// spark, the context as the floor they stand on. Nothing here is data about real texts; the counts (pawns, blocks,
// candidates) are the figure's own. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { stage: 16, spark: 12, aim: 12, crowd: 16, context: 15, writer: 12, bridge: 12, two: 14, frame: 16, objection: 15, fit: 16 };
export const STILL = { stage: 9.6, spark: 2.9, aim: 2.6, crowd: 9.0, context: 2.5, writer: 6.4, bridge: 10.2, two: 9.5, frame: 12.6, objection: 8.4, fit: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };

// ---------- the six components (RHS-1.A), in the order the loop shows them ----------
export const COMPONENTS = [
  { key: 'exigence', name: "प्रेरक घटना (exigence)", q: "लेखक को लिखने की प्रेरणा क्या मिली?", text: "स्थिति का वह भाग जो लेखक को प्रेरित करता, उकसाता या लिखने को प्रवृत्त करता है" },
  { key: 'writer', name: "लेखक", q: "कौन लिख रहा है, और किस स्थिति से?", text: "वह व्यक्ति (या समूह) जो पाठ रचता है, एक भूमिका, एक इतिहास और एक दाँव के साथ" },
  { key: 'message', name: "संदेश", q: "पाठ क्या कह रहा है?", text: "पाठ जो मुख्य विचार संप्रेषित करता है" },
  { key: 'purpose', name: "उद्देश्य", q: "लेखक क्या हासिल करना चाहता है?", text: "लेखक पाठ से जो हासिल करना चाहता है; एक से अधिक हो सकते हैं" },
  { key: 'audience', name: "दर्शक", q: "यह किसके लिए है, और वे क्या मानते, महत्व देते और चाहते हैं?", text: "पाठक या श्रोता, साझा और व्यक्तिगत विश्वासों, मूल्यों, ज़रूरतों और पृष्ठभूमियों के साथ" },
  { key: 'context', name: "संदर्भ", q: "कब, कहाँ और किस अवसर पर?", text: "वह समय, स्थान और अवसर जिसके भीतर पाठ रचा जाता है" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "प्रेरक घटना: कुछ घटता है" : u < 0.26 ? "लेखक, प्रेरित होकर, लिखता है" : u < 0.6 ? "संदेश अपने श्रोता-वर्ग की ओर यात्रा करता है" : u < 0.88 ? "श्रोता-वर्ग इसे पाता है, अपने संदर्भ में" : "और अगली स्थिति शुरू होती है";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "सूचित करना", verb: "समझाना कि क्या हुआ और क्यों" },
  { key: 'persuade', name: "प्रेरित करना (मनाना)", verb: "श्रोता-वर्ग की मान्यता बदलना" },
  { key: 'act', name: "कार्रवाई के लिए प्रेरित करना", verb: "श्रोता-वर्ग से कुछ करवाना" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "एक समूह", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "दूसरा समूह", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "तीसरा समूह", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "4 मार्च 1933", place: "कैपिटल, वॉशिंगटन", occasion: "एक उद्घाटन", who: "Franklin Roosevelt", form: "एक औपचारिक संबोधन", w: 1.3, h: 1.9 },
  { key: 'radio', time: "12 मार्च 1933", place: "बैठक-कक्षों में, रेडियो से", occasion: "बैंक संकट पर एक वार्ता", who: "Franklin Roosevelt", form: "एक सीधी-सादी व्याख्या", w: 1.5, h: 1.1 },
  { key: 'letter', time: "22 अगस्त 1862", place: "अख़बारों में", occasion: "एक आलोचक को सार्वजनिक उत्तर", who: "Abraham Lincoln", form: "एक छोटा पत्र", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "भूमिका या पद", "श्रोता-वर्ग के साथ साझा दाँव"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "अनुभव, भूमिका और साझा दाँव से बनी साख" : u < 0.6 ? "एक भारी शब्द पक्षपात उजागर करता है" : u < 0.9 ? "इस श्रोता-वर्ग के साथ विश्वसनीयता गिरती है" : "और फिर से कमानी पड़ती है";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "ऐसी तुलना जो श्रोता-वर्ग साझा नहीं करता", holds: false },
  { key: 'shared', name: "ऐसी तुलना जिसे श्रोता-वर्ग जानता है", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "स्कूल बोर्ड", wants: "लागत, समय-सारणी, साक्ष्य", register: 'formal' },
  { key: 'students', name: 'students', wants: "उनके लिए क्या बदलता है, और क्यों", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "भूमिका: दिशा दें, जोड़ें, केंद्रित करें" : w < 0.8 ? "मुख्य भाग: तर्क-क्रम" : u < 0.92 ? "निष्कर्ष: एकीकृत अंत, शुरुआत से जुड़ा" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["लागत का उत्तर आँकड़ों से", "एक स्वीकृति, फिर एक अंतर", "स्वयं छात्रों से साक्ष्य"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
