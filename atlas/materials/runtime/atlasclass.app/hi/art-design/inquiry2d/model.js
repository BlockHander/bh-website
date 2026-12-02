// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "7 मई 2027, रात 11:59 बजे ET";
export const OPENS = "अगस्त";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["अभ्यास, प्रयोग और संशोधन के माध्यम से निरंतर जाँच", "सामग्री, प्रक्रियाओं और विचारों की निरंतर जाँच", "सामग्री, प्रक्रियाओं और विचारों का संश्लेषण", "2-D कौशल"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "आकृति-पृष्ठभूमि संबंध", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "उस जाँच को पहचानें जिसने आपकी Sustained Investigation को दिशा दी। समझाएँ कि इस जाँच को विकसित और परिष्कृत करने के लिए आपने औज़ारों, शोध और प्रयोग का उपयोग कैसे किया (डिजिटल या AI-सहायता प्राप्त विचार-मंथन सहित, यदि लागू हो)। यदि AI औज़ारों का उपयोग हुआ, तो बताएँ कि उन्होंने आपके प्रश्न पूछने, चिंतन या वैचारिक समझ को कैसे बढ़ाया, न कि उन्होंने परिणाम कैसे बनाए।",
  "बताएँ कि आपकी Sustained Investigation अभ्यास, प्रयोग और संशोधन से कैसे विकसित हुई। इसमें यह भी लिखें कि आपने अपनी रचना-प्रक्रिया में सहायता के लिए विचार-मंथन, शोध, प्रयोग या संशोधन में डिजिटल औज़ारों या AI का उपयोग कैसे किया होगा। बताएँ कि आपके चिंतन और निर्णयों ने इन औज़ारों को कैसे दिशा दी, और रचनाकार होने तथा नैतिक उपयोग पर ज़ोर दें।",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "प्रयुक्त सामग्री", max: 150 },
  { key: 'proc', name: "प्रयुक्त प्रक्रियाएँ", max: 350 },
  { key: 'dig', name: "डिजिटल औज़ार", max: 200 },
  { key: 'size', name: "आकार (ऊँचाई × चौड़ाई × गहराई, इंच में)", max: null },
  { key: 'cite', name: "छवि का संदर्भ", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "मैंने पूछा कि एक गली के नुक्कड़ के अलग-अलग घंटों में बने पारभासी प्रिंटों की परतें लगाने से कोई जगह कैसे बदलती हुई भी वही रहती दिखाई जा सकती है। ट्रेसिंग पेपर पर शुरुआती परीक्षण तीन परतों के बाद धुँधले हो गए, इसलिए मैंने पूछा कि कम से कम कितनी परतें हर घंटे को पढ़ने योग्य रखती हैं। मैंने ओवरप्रिंट करने वाले प्रिंटमेकरों पर शोध किया और प्रकाश का अध्ययन करने वाले एक मित्र से बात की; उनके प्रश्नों से मैंने पारदर्शिता, टोन और परतों के क्रम का परीक्षण किया। मैंने AI चैट का उपयोग केवल स्मृति और स्थान के बारे में प्रश्नों की सूची बनाने के लिए किया, फिर अपने प्रश्न खुद चुने और परखे।";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "मेरी Sustained Investigation मेरी दादी के बारे में है।", inquiry: false, why: "एक विषय का नाम बताता है: एक थीम" },
  { text: "अलग-अलग घंटों में बने एक गली के पारभासी प्रिंटों की परतें लगाने से कोई जगह बदलती हुई भी वही कैसे दिखाई जा सकती है?", inquiry: true, why: "एक प्रक्रिया (परतें लगाना) जो एक विचार (परिवर्तन) पर परखी गई, खोज के लिए खुली" },
  { text: "पहचान क्या है?", inquiry: false, why: "प्रश्न तो है, पर केवल एक थीम का नाम बताता है" },
  { text: "मैं परखता हूँ कि दोहराए गए पैटर्न को कितना बड़ा किया, ओवरप्रिंट किया और काटा जा सकता है कि दर्शक उसे पैटर्न पढ़ना बंद कर दें।", inquiry: true, why: "ऐसा कथन जो बताता है कि क्या परखा और खोजा जाएगा" },
  { text: "जलवायु परिवर्तन और दुनिया पर उसके प्रभाव।", inquiry: false, why: "एक टॉपिक" },
  { text: "जब मैं भीड़ भरे शहर के नक्शे को रेखा, आकृति और परत में घटाता हूँ, एक-एक परिवहन मार्ग के साथ, तो उसका क्या होता है?", inquiry: true, why: "सामग्री, प्रक्रियाओं और विचारों का एक \"क्या होगा अगर\"" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "पारदर्शी छवियों की परतें स्मृति को कैसे दिखा सकती हैं?", when: "सितंबर", found: "ट्रेसिंग पेपर तीन परतों के बाद धुँधला हो गया" },
  { q: "कितनी पारभासी परतें एक गली के हर घंटे को पढ़ने योग्य रखती हैं?", when: "दिसंबर", found: "दर्शक ऊपरी परत पहले पढ़ते हैं, नीचे की परत को पृष्ठभूमि की तरह" },
  { q: "परतों का क्रम कैसे तय कर सकता है कि दर्शक कौन-सा घंटा पहले याद रखे?", when: "मार्च", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "सामग्री के नमूने", 'models', "शाब्दिक वर्णन", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "ट्रेसिंग पेपर", inherent: ['translucent', 'thin', "गीला होने पर सिकुड़ जाता है"], interpreted: ['fragile', 'ghostly', "किसी चीज़ की प्रति"] };
export const SOURCES = [
  { name: "अप्रत्यक्ष शोध", text: "प्रिंटमेकर परतों को कैसे ओवरप्रिंट करते हैं" },
  { name: "प्रत्यक्ष शोध", text: "प्रकाश का अध्ययन करने वाले किसी व्यक्ति के लिए प्रश्न" },
  { name: "एक परंपरा", text: "परतदार काग़ज़ की परंपराओं से तुलना" },
];
export const ASKS = [{ to: "प्रक्रिया", q: "सामग्री का उपयोग कैसे किया जा सकता है?" }, { to: "विचार", q: "इसके साथ कौन-सी अवधारणाएँ और निहितार्थ जुड़े हैं?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "सामग्री, प्रक्रियाओं और/या विचारों का बार-बार उपयोग",
  experimentation: "सामग्री, प्रक्रियाओं और/या विचारों का परीक्षण",
  revision: "कृतियों और विचारों को बदलना, स्पष्ट करना या नए सिरे से सोचना",
  inquiry: "प्रश्न पूछने की सोद्देश्य प्रक्रिया, जो समय के साथ खोज और अन्वेषण को दिशा देती है",
  theme: "कृतियों के समूह का विषय",
  synthesis: "सामग्री, प्रक्रियाओं और विचारों का एकीकरण, जैसा विद्यार्थी के सोचे-समझे निर्णयों और हेरफेर से एक एकीकृत परिणाम में दिखता है",
  development: "Sustained Investigation में किसी जाँच को आगे बढ़ाना (सामग्री, प्रक्रियाओं और विचारों के गहन अन्वेषण द्वारा)",
  guides: "जाँच कला और डिज़ाइन की कृतियाँ बनाने की प्रक्रिया को दिशा देती है, निर्देशित प्रयोग, संयोजन के चुनावों, सामग्री के निर्णयों या वैचारिक गहराई के ज़रिए, जिससे दिखने वाला परिवर्तन होता है",
  processDoc: "विकास का प्रमाण, जो रचनाकार होना दर्शाने के लिए इस्तेमाल होता है। इसमें संदर्भ या विचार-विकास के उद्धृत सहायक प्रमाण हो सकते हैं, पर यह अंतिम कृति का प्रतिनिधित्व नहीं करता।",
  automated: "ऐसी दृश्य सामग्री जो मुख्यतः सॉफ़्टवेयर या औज़ार-आधारित सुविधाओं से बनी हो और जिसमें उपयोगकर्ता का निर्देशित हेरफेर बहुत कम हो, जैसे फ़िल्टर, जनरेटिव AI या एक-चरणीय प्रभाव।",
  preponderance: "आधे से अधिक",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "जैसा बनाया गया" }, { v: "अपारदर्शिता आधी" }, { v: "माप दोगुना" }, { v: "टोन गहरा किया" }, { v: "परतों का क्रम बदला" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["थंबनेल स्केच", "टोन अध्ययन", "परीक्षण प्रिंट", "तैयार कृति"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "सामग्री", def: "भौतिक या डिजिटल पदार्थ, औज़ार या माध्यम जिन्हें विद्यार्थी सीधे इस्तेमाल करता है" },
  { key: 'processes', name: "प्रक्रियाएँ", def: "कृतियों को विकसित करने और बनाने में इस्तेमाल हुई क्रियाएँ और निर्णय" },
  { key: 'ideas', name: "विचार", def: "कृतियाँ बनाने में इस्तेमाल हुई अवधारणाएँ (दृश्य रूप से या लेखन में स्पष्ट)" },
];
export const MPI_STATES = ["दृश्य संबंध बहुत कम या नहीं", "दृश्य संबंध स्पष्ट", "स्पष्ट, और वे संश्लेषण दिखाते हैं"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "जाँच", weight: 20, steps: [
    { q: "क्या लिखित प्रमाण खोज और अन्वेषण का वर्णन करके किसी जाँच को पहचानता है?", short: "लिखित प्रमाण जाँच को पहचानता है?", no: 1 },
    { q: "क्या दृश्य प्रमाण जाँच के अन्वेषण को दर्शाता है?", short: "दृश्य प्रमाण उसका अन्वेषण दिखाता है?", no: 1 },
    { q: "क्या जाँच Sustained Investigation के विकास को दिशा देती है?", short: "जाँच विकास को दिशा देती है?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "क्या अभ्यास, प्रयोग और संशोधन का दृश्य प्रमाण है? और क्या अभ्यास, प्रयोग और संशोधन का दृश्य प्रमाण किसी Sustained Investigation से संबंधित है?", short: "दृश्य प्रमाण मौजूद और संबंधित?", no: 1 },
    { q: "क्या अभ्यास, प्रयोग और संशोधन का लिखित प्रमाण किसी Sustained Investigation से संबंधित है?", short: "लिखित प्रमाण संबंधित?", no: 1 },
    { q: "क्या अभ्यास, प्रयोग और संशोधन का दृश्य प्रमाण Sustained Investigation का विकास दर्शाता है? और क्या लिखित प्रमाण बताता है कि Sustained Investigation अभ्यास, प्रयोग और संशोधन से कैसे विकसित हुई?", short: "दृश्य विकास दिखाता है और लिखित उसका वर्णन करता है?", no: 2 }], yes: 3 },
  C: { name: "सामग्री, प्रक्रियाएँ और विचार", weight: 30, steps: [
    { q: "क्या सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंधों का प्रमाण है?", short: "दृश्य संबंध?", no: 1 },
    { q: "क्या सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंध संश्लेषण दिखाते हैं?", short: "वे संश्लेषण दिखाते हैं?", no: 2 }], yes: 3 },
  D: { name: "2-D कौशल", weight: 20, steps: [
    { q: "क्या दृश्य प्रमाण में कुछ ऐसी कृतियाँ हैं जिनमें अच्छे (कुशल) कौशल हैं?", short: "कुछ कृतियाँ अच्छी?", no: 1 },
    { q: "क्या दृश्य प्रमाण में कुछ ऐसी कृतियाँ हैं जिनमें उन्नत (अत्यंत विकसित) कौशल हैं?", short: "कुछ कृतियाँ उन्नत?", no: 2 },
    { q: "क्या सभी कृतियों में दृश्य प्रमाण अच्छे से उन्नत कौशलों का दायरा दिखाता है?", short: "सभी कृतियों में अच्छे से उन्नत?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["लिखित प्रमाण किसी जाँच को नहीं पहचानता।", "लिखित प्रमाण किसी जाँच को पहचानता है और दृश्य प्रमाण जाँच का अन्वेषण दर्शाता है।", "लिखित प्रमाण किसी जाँच को पहचानता है, और दृश्य प्रमाण जाँच को दर्शाता है, और जाँच Sustained Investigation के विकास को दिशा देती है।"],
  B: ["अभ्यास, प्रयोग और संशोधन का दृश्य प्रमाण किसी Sustained Investigation से संबंधित नहीं है।", "अभ्यास, प्रयोग और संशोधन का दृश्य और लिखित प्रमाण किसी Sustained Investigation से संबंधित है।", "अभ्यास, प्रयोग और संशोधन का दृश्य प्रमाण Sustained Investigation का विकास दर्शाता है। और लिखित प्रमाण बताता है कि Sustained Investigation अभ्यास, प्रयोग और संशोधन से कैसे विकसित हुई।"],
  C: ["सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंधों का प्रमाण बहुत कम या नहीं।", "सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंध स्पष्ट हैं।", "सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंध स्पष्ट हैं और संश्लेषण दिखाते हैं।"],
  D: ["प्रारंभिक और मध्यम 2-D कौशलों का दृश्य प्रमाण।", "मध्यम और अच्छे 2-D कौशलों का दृश्य प्रमाण।", "अच्छे और उन्नत 2-D कौशलों का दृश्य प्रमाण।"],
};
export const LEVELS = { rudimentary: "उभरता हुआ या अविकसित", moderate: 'adequate', good: 'proficient', advanced: "अत्यधिक विकसित" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "लिखता है \"मेरी जाँच समुद्र के बारे में है\"", ans: [false, false, false] }, { who: "एक जाँच बताता है; कृतियाँ उसका अन्वेषण करती हैं पर छवि 5 के बाद बदलना बंद कर देती हैं", ans: [true, true, false] }, { who: "एक जाँच बताता है; कृति का हर बदलाव उसका उत्तर देता है", ans: [true, true, true] }],
  B: [{ who: "कृतियाँ असंबंधित विषयों के बीच कूदती हैं; कुछ भी उन्हें एक जाँच से नहीं जोड़ता", ans: [false, false, false] }, { who: "परीक्षण जाँच से जुड़े हैं; लेखन चरण गिनाता है, परिवर्तन नहीं", ans: [true, true, false] }, { who: "परीक्षण कृति को साफ़ दिखाई देने वाले ढंग से आगे बढ़ाते हैं; लेखन बताता है कैसे", ans: [true, true, true] }],
  C: [{ who: "सामग्री मनमाने ढंग से चुनी गई; कुछ भी उसे विचार से नहीं जोड़ता", ans: [false, false] }, { who: "परतें विचार के अनुकूल हैं, पर कुछ कृतियाँ जोड़-तोड़ वाली लगती हैं", ans: [true, false] }, { who: "परत लगाना ही विचार है: हर प्रिंट एक घंटा है", ans: [true, true] }],
  D: [{ who: "आकृतियाँ झिझकती हुई, टोन पूरे में सपाट", ans: [false, false, false] }, { who: "अधिकतर कृतियाँ अच्छी, एक उन्नत, कई कमज़ोर", ans: [true, true, false] }, { who: "पंद्रहों में अच्छे से उन्नत", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "पोर्टफ़ोलियो 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "पोर्टफ़ोलियो 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "पोर्टफ़ोलियो 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "मैं एतद्द्वारा पुष्टि करता/करती हूँ कि इस पोर्टफ़ोलियो की सभी कृतियाँ मैंने बनाई हैं और ये छवियाँ मेरे वास्तविक काम को सही रूप में दर्शाती हैं।";
export const PREEXISTING = ["किसी भी पहले से मौजूद कृति को पूरा श्रेय दें।", "केवल नकल से आगे बढ़ें और अभ्यास, प्रयोग और संशोधन के ज़रिए सामग्री, प्रक्रियाओं और विचारों के अपने दिखाई देने वाले रूपांतरण को दर्शाएँ। अंतिम कृति को पहले से मौजूद कृति का नया, प्रदर्शित किया जा सकने वाला दृष्टिकोण और व्याख्या नए या अप्रत्याशित ढंग से देनी चाहिए।"];
export const AI_ALLOWED = ["जनरेटिव AI का उपयोग कलात्मक प्रक्रिया के शुरुआती चरणों में किया जा सकता है (जैसे शोध, विचार-मंथन, अभ्यास, प्रयोग और संशोधन)।", "गैर-जनरेटिव AI का उपयोग कलात्मक प्रक्रिया के सभी चरणों में विद्यार्थी द्वारा बनाई गई छवियों को संपादित करने के लिए किया जा सकता है।"];
export const AI_NOT = ["जमा की जाने वाली अंतिम कलाकृति बनाने के लिए जनरेटिव AI औज़ारों का उपयोग निषिद्ध है।", "जमा की गई अंतिम कलाकृति में डिजिटल संपादन औज़ारों में बनी जनरेटिव AI सुविधाओं का उपयोग निषिद्ध है। कोई भी AI सुविधा जो नई सामग्री बनाती या डालती है, भले ही वह अन्यथा अनुमत सॉफ़्टवेयर से चलाई गई हो, जनरेटिव मानी जाती है।"];
export const AI_SCORING = "यदि जमा की गई अंतिम कलाकृति में जनरेटिव AI की छवि है (यानी प्रक्रिया-दस्तावेज़ीकरण में नहीं), तो उसे प्रमाण के रूप में श्रेय न दें और छवियों के केवल विद्यार्थी द्वारा बनाए गए हिस्सों को ही अंक दें।";
export const AI_NOT_MATERIAL = "AI औज़ार विचार-मंथन या शोध में सहायक हो सकते हैं, पर अंक देने के लिए उन्हें सामग्री या प्रक्रिया नहीं माना जाता।";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "जमा की गई अंतिम कलाकृति"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["अग.", "सित.", "अक्तू.", "नव.", "दिस.", "जन.", "फ़र.", "मार्च", "अप्रैल", "मई"];
export const PLAN = [
  { m: "अग.", add: 0, task: "संभावनाएँ उत्पन्न करें; अनुभव दर्ज करें" },
  { m: "सित.", add: 1, task: "जाँच का मसौदा बनाएँ; पहले परीक्षण" },
  { m: "अक्तू.", add: 2, task: "अभ्यास और प्रयोग" },
  { m: "नव.", add: 2, task: "प्रयोग; पहली समीक्षा" },
  { m: "दिस.", add: 2, task: "जो मिला उसके आधार पर जाँच को संशोधित करें" },
  { m: "जन.", add: 2, task: "बनाएँ, दर्ज करें, मूल्यांकन करें" },
  { m: "फ़र.", add: 2, task: "कृतियों को संशोधित करें; दूसरी समीक्षा" },
  { m: "मार्च", add: 2, task: "बनाएँ; हर चरण की तस्वीर लें" },
  { m: "अप्रैल", add: 2, task: "15 छवियाँ चुनें और क्रम में लगाएँ; लेखन का मसौदा बनाएँ" },
  { m: "मई", add: 0, task: `${DEADLINE} तक जमा करें` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
