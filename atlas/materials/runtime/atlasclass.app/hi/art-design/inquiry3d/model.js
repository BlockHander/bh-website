// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "उस जाँच को पहचानें जिसने आपकी Sustained Investigation को दिशा दी। समझाएँ कि इस जाँच को विकसित और परिष्कृत करने के लिए आपने औज़ारों, शोध और प्रयोग का उपयोग कैसे किया (डिजिटल या AI-सहायता प्राप्त विचार-मंथन सहित, यदि लागू हो)। यदि AI औज़ारों का उपयोग हुआ, तो बताएँ कि उन्होंने आपके प्रश्न पूछने, चिंतन या वैचारिक समझ को कैसे बढ़ाया, न कि उन्होंने परिणाम कैसे बनाए।";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "प्रश्न पूछने की सोद्देश्य प्रक्रिया, जो समय के साथ खोज और अन्वेषण को दिशा देती है",
  theme: "कृतियों के समूह का विषय",
  guides: "जाँच कला और डिज़ाइन की कृतियाँ बनाने की प्रक्रिया को दिशा देती है, निर्देशित प्रयोग, संयोजन के चुनावों, सामग्री के निर्णयों या वैचारिक गहराई के ज़रिए, जिससे दिखने वाला परिवर्तन होता है",
  exploration: "जाँच द्वारा निर्देशित प्रयोग और खोज की यात्रा",
};
export const NOT_INQUIRY = "कोई प्रश्न या कथन जो केवल थीम या टॉपिक को पहचानता है, वह जाँच नहीं है।";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "क्या हो अगर एक ठोस ब्लॉक को खोल दिया जाए?" },
  { v: 0.3, q: "ब्लॉक के ढाँचे जैसा दिखने से पहले छिद्र कितना चौड़ा हो सकता है?" },
  { v: 0.45, q: "क्या हो अगर छिद्र पूरी तरह आर-पार चला जाए?" },
  { v: 0.6, q: "खाली केंद्र अपने चारों ओर की दीवारों से ज़्यादा भारी क्यों लगता है?" },
  { v: 0.72, q: "क्या हो अगर रिक्त स्थान ही विषय हो और ब्लॉक केवल उसका ढाँचा?" },
  { v: 0.84, q: "ढाँचा कितना पतला हो सकता है और फिर भी रिक्त स्थान को थामे रहे?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "पानी से घिसा एक पत्थर, जो सैर पर मिला (एक काल्पनिक अनुभव)";
export const FORMATS = ['drawing', 'photo', "सामग्री का नमूना", 'model', "लिखित वर्णन", "ध्वनि रिकॉर्डिंग"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "संतुलन", works: ["एक गोला", "एक शंकु", "एक छल्ला", "एक ब्लॉक"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "कोई रूप अपने आधार के कितने कम हिस्से पर खड़ा रह सकता है?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "क्या हो अगर", q: "क्या हो अगर कोई आश्रय चपटा तह हो जाए और फिर भी खड़ा रहे?", short: "चपटा तह हो और फिर भी खड़ा रहे?", r: [4, 5, 4] },
  { stem: "क्या हो अगर", q: "क्या हो अगर छत बनाई न जाए, बुनी जाए?", short: "बुनी हुई छत?", r: [3, 3, 3] },
  { stem: 'how', q: "कितनी कम सामग्री से इतना स्थान घेरा जा सकता है कि एक व्यक्ति उसमें बैठ सके?", short: "कितनी कम सामग्री?", r: [5, 5, 4] },
  { stem: 'how', q: "मैं गत्ते को पत्थर जैसा कैसे दिखाऊँ?", short: "गत्ता पत्थर की तरह?", r: [2, 2, 2] },
  { stem: 'why', q: "घिरे हुए स्थान सुरक्षित क्यों लगते हैं?", short: "घिरा होना सुरक्षित क्यों लगता है", r: [4, 3, 4] },
  { stem: 'why', q: "ज़्यादातर घर आयताकार क्यों होते हैं?", short: "आयत क्यों?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["क्या हो अगर", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "छह प्रश्न, जैसे वे आए" : u < 0.42 ? "इस आधार पर समूहित कि वे कैसे शुरू होते हैं" : u < 0.7 ? "खोज की संभावना के आधार पर क्रमबद्ध" : u < 0.9 ? "शीर्ष वाला अन्वेषण को दिशा देता है" : "और सूची सँभालकर रखी जाती है";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "स्कूल की गैलरी में चबूतरे पर", scale: 1, reads: ["एक वक्र का अध्ययन", "एक हत्था"] },
  { key: 'park', where: "बाहर एक पार्क में, दरवाज़े की ऊँचाई पर", scale: 3, reads: ["एक प्रवेश-द्वार", "कुछ जिसमें से गुज़रा जा सके"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "किसके द्वारा"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "ढेर किए पत्थर", how: "परत-दर-परत ऊपर उठाया गया", rel: 'aligns', why: "यह भी ऊपर उठाया गया है, एक बार में एक परत" },
  { key: 'coil', name: "कुंडली से बना बर्तन", how: "मिट्टी की रस्सियाँ जो छल्ले पर छल्ला जोड़ी गई हैं", rel: 'aligns', why: "इसके छल्ले कुंडलियाँ हैं, उसी तरह जुड़ी हुई" },
  { key: 'carve', name: "तराशना", how: "ब्लॉक से सामग्री हटाई जाती है", rel: 'challenges', why: "कुछ हटाया नहीं जाता: हर हिस्सा जोड़ा जाता है" },
  { key: 'open', name: "खुला निर्माण", how: "छड़ें और चादरें जो स्थान के चारों ओर जोड़ी गई हैं", rel: 'aligns', why: "इसके खाली अंतरालों से भीतर का स्थान भी गिना जाता है" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "पतला; मुड़ता है; रेखा थामे रखता है", interpreted: "बाड़ें, नसें, हवा में चित्रण" },
  { m: 1, p: 1, i: 1, inherent: "हल्का; तह होता है; फटता है", interpreted: "पत्र, रिकॉर्ड, नाज़ुकता" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["हर घटक पहचानें", "उनके जुड़ाव देखें", "समूह से प्रतिक्रिया", "कमज़ोर जुड़ाव में संशोधन करें", "फिर से देखें"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
