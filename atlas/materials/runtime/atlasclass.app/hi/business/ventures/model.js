// Businesses, competition, and new ideas (AP Business with Personal Finance, Unit 1): every number the pages, plates,
// readouts and figure use, and each scene's clock. The running example, Kestrel Bottles (a leak-proof insulated water
// bottle for students), and every other business, market, survey and score here are hypothetical, made up to teach with;
// the pages say so. The course facts (the six canvas components, the Unit 1 deliverables, the department list) are the
// CED's (AP Business with Personal Finance Course and Exam Description, effective Fall 2026).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
const sum = a => a.reduce((s, x) => s + x, 0);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const CO = "Kestrel Bottles";   // the running example (hypothetical)

// ---------- the opener: the Business Canvas, its six components, and the seven Unit 1 deliverables ----------
export const CANVAS = ["संगठन", "परिचालन", "ग्राहक", "उत्पाद", "बाज़ार", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "प्रमाणित ग्राहक समस्या", topic: '1.1, 1.4' },
  { on: 3, k: "उत्पाद का विचार", topic: '1.4' },
  { on: 0, k: "दृष्टिकोण वक्तव्य", topic: '1.5' },
  { on: 0, k: "मिशन वक्तव्य", topic: '1.5' },
  { on: 1, k: "आपूर्ति शृंखला योजना", topic: '1.8' },
  { on: 4, k: "प्रतिस्पर्धात्मक लाभ योजना", topic: '1.2' },
  { on: 4, k: "PESTEL विश्लेषण", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "वे छात्र जो बैकपैक में बोतल रखते हैं", short: 'students', need: "बोतलें किताबों पर रिस जाती हैं", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "बोतलें ले जाने के लिए बहुत भारी हैं", n: 5, served: false },
  { k: "कार्यालयकर्मी", short: "कार्यालयकर्मी", need: "पेय दोपहर तक गुनगुने हो जाते हैं", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "एक अभिभावक", consumer: "अभिभावक का बच्चा" };

// ---------- 1.1 value: what a bottle is worth to a customer, its price, and what it costs to make ----------
export const VAL = { worth: 30, price: 24, cost: 9 };
export const CAPTURE = VAL.price - VAL.cost;     // $15 a bottle kept by the business
export const KEEP = VAL.worth - VAL.price;       // $6 of worth the customer gets above the price
// the column builds over a run: cost, then the captured margin, then the customer's share; then empties
export const valG = c => { const u = runU(c); return { cost: smooth(0.04, 0.2, u), cap: smooth(0.24, 0.42, u), keep: smooth(0.46, 0.64, u), out: smooth(0.9, 0.99, u) }; };

// ---------- 1.2 a market: sellers ask high, buyers offer low, and a prevailing price emerges ----------
// a pint of strawberries at a farmers' market (hypothetical): each seller's opening ask and each buyer's opening offer
export const ASKS = [6.0, 5.5, 5.0, 4.75], OFFERS = [2.0, 2.5, 3.0, 3.5];
export const PRICE = 4.0;   // where they meet
export const PRICE_AXIS = [1, 7];
// over a run every ask and offer moves to the market price, trades happen, then they return to the opening quotes
export const mktG = c => { const u = runU(c); return smooth(0.06, 0.5, u) * (1 - smooth(0.82, 0.97, u)); };
export const quote = (open, c) => open + (PRICE - open) * mktG(c);

// ---------- 1.2 competitiveness: four markets from most to least competitive, and a would-be entrant ----------
export const MARKETS = [
  { k: "एक कमोडिटी", eg: "गेहूँ के खेत", rivals: 9, how: "एक जैसे उत्पाद: सबसे कम लागत पर उत्पादन करके जीतें", entry: "आसानी से घुस जाता है" },
  { k: "विभेदित प्रतिद्वंद्वी", eg: "कॉफ़ी की दुकानें", rivals: 6, how: "यह दिखाकर जीतें कि उत्पाद बेहतर है: गुणवत्ता, विशेषताएँ, सेवा, कीमत, मार्केटिंग", entry: "किसी अलग उत्पाद के साथ घुसता है" },
  { k: "प्रवेश बाधाएँ", eg: "पेटेंट वाली दवाइयाँ", rivals: 3, how: "पेटेंट, नियम, दुर्लभ आपूर्तिकर्ता, ऊँची शुरुआती लागतें, पैमाना", entry: "बाधाओं से रोक दिया जाता है" },
  { k: "एक एकाधिकार", eg: "किसी कस्बे की जल उपयोगिता", rivals: 1, how: "एक अनूठे उत्पाद का एक ही विक्रेता, जो अपनी बाधाओं की रक्षा करता है", entry: "घुस नहीं पाता" },
];
export const BARRIERS = ["बौद्धिक संपदा (पेटेंट)", "प्रतिद्वंद्वियों को सीमित करने वाले नियम", "आपूर्तिकर्ताओं तक सीमित पहुँच", "ऊँची शुरुआती लागतें", "बड़े पैमाने से नीची कीमतें"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "राजनीतिक", ex: "शहर स्कूलों में एक बार इस्तेमाल होने वाली प्लास्टिक की बोतलों पर प्रतिबंध लगाता है", s: 1 },
  { f: "आर्थिक", ex: "मुद्रास्फीति स्टेनलेस स्टील की कीमत बढ़ाती है", s: -1 },
  { f: "सामाजिक", ex: "जीवनशैली के रुझान के रूप में छात्र दिन भर बोतलें साथ रखते हैं", s: 1 },
  { f: "तकनीकी", ex: "ऑनलाइन स्टोर छात्रों तक कहीं भी पहुँचते हैं", s: 1 },
  { f: "पर्यावरणीय", ex: "ग्राहक दोबारा इस्तेमाल और रीसायकल होने वाले उत्पाद चाहते हैं", s: 1 },
  { f: "क़ानूनी", ex: "भोजन के संपर्क की सुरक्षा के नियम हर नए ढक्कन की जाँच माँगते हैं", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "राजनीतिक", a: 1, b: 0, why: ["स्थानीय फ़ार्मों से ख़रीदने के लिए राज्य का अनुदान", "किसी तरफ़ कोई कार्यक्रम नहीं"] },
  { f: "आर्थिक", a: -1, b: 2, why: ["परिवारों की कम आय", "ऊँची आय, कम बेरोज़गारी"] },
  { f: "सामाजिक", a: 2, b: -1, why: ["ऐसे भोजन करने वाले जो स्थानीय रूप से उगाए भोजन को महत्व देते हैं", "फ़ास्ट-फ़ूड संस्कृति"] },
  { f: "तकनीकी", a: 0, b: 1, why: ["औसत इंटरनेट और डिलीवरी ऐप", "तेज़ इंटरनेट, हर डिलीवरी ऐप"] },
  { f: "पर्यावरणीय", a: 2, b: -1, why: ["दस मील के भीतर फ़ार्म, लंबा उगाने का मौसम", "दो घंटे दूर खेत"] },
  { f: "क़ानूनी", a: -1, b: 0, why: ["रेस्तराँ के धीमे परमिट", "सामान्य परमिट"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "साँचे और औज़ार", v: 6000 },
  { k: 'human', what: "डिज़ाइन का काम और भर्ती", v: 3000 },
  { k: 'financial', what: "स्टार्टअप ऋण पर ब्याज और शुल्क", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "एक अच्छा पहला साल", units: 900 }, { k: "एक धीमा पहला साल", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["भविष्य के लाभ", "किसी समस्या को सुलझाने का संतोष", "किसी जुनून को पूरा करने का मौक़ा"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["देखें, इंटरव्यू लें, सर्वेक्षण करें", "समस्या को परिभाषित करें", "मंथन, स्केच, प्रोटोटाइप", "MVP दिखाएँ", "प्रतिक्रिया जुटाएँ"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "ढक्कन का एक स्केच और 3D-प्रिंट किया मॉडल" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "ग्राहक सेवा", 'communication', "नैतिक आचरण", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "एक लीक-रोधी ढक्कन जो दूसरे ब्रांडों की बोतलों पर फ़िट होता है", uses: 0 },
  { k: "कैफ़े खोलना", uses: -1 },
  { k: "स्कूलों के लिए टीम बोतलों के थोक ऑर्डर", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "ऐसी दुनिया जहाँ हर छात्र बिना दूसरी बार सोचे कहीं भी पानी ले जा सके।";
export const MISSION = "Kestrel छात्रों के लिए लीक-रोधी, इंसुलेटेड बोतलें डिज़ाइन करता है, उन्हें ऑनलाइन और कैंपस स्टोरों में बेचता है, और हर बोतल को सालों चलने लायक़ बनाता है।";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "इसके मालिक" },
  { k: "सामाजिक उद्यम", who: "एक कैफ़े जो फ़ॉस्टर केयर छोड़ रहे युवाओं को प्रशिक्षित करता और नौकरी देता है", rev: 300000, cost: 270000, to: "इसके मालिक, जिसका सामाजिक लक्ष्य उसकी भर्ती के ज़रिए पूरा होता है" },
  { k: 'nonprofit', who: "एक फ़ूड बैंक", rev: 250000, cost: 235000, to: "क़ानून के अनुसार फ़ूड बैंक में ही फिर से निवेश" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["कार्यक्रम फ़ीस", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "सरकारी एजेंसियाँ", in: false }, { k: "समुदाय के सदस्य", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "ढक्कन वापस मँगाकर बदलें, और कारण बताएँ", v: [-2, -1, 0, 3, 1, 1] },
  { k: "बैच बेच दें और शिकायतें आने पर निपटाएँ", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "एकल स्वामित्व", short: "एकल स्वामित्व", owners: 1, shield: false, control: "मालिक", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "साझेदार", funding: 1.5 },
  { k: "सीमित देयता कंपनी (LLC)", short: 'LLC', owners: 3, shield: true, control: "मालिक (सदस्य)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "शेयरधारक, एक निर्वाचित बोर्ड के ज़रिए", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "उत्पाद विकासकर्ता", "वित्त प्रबंधक", "परिचालन प्रबंधक"];
export const DEPTS = [
  { k: "बिक्री और मार्केटिंग", does: "बाज़ार शोध, बिक्री रणनीति, ब्रांड, ग्राहक संबंध" },
  { k: "अनुसंधान और विकास", does: "नई और बेहतर वस्तुएँ, सेवाएँ और प्रक्रियाएँ" },
  { k: 'operations', does: "वस्तुएँ बनाना या सेवाएँ देना" },
  { k: 'accounting', does: "ख़र्च और कमाई का हिसाब रखना; वित्तीय विवरण" },
  { k: 'finance', does: "धन जुटाना और उसका प्रबंधन करना; वित्तीय डेटा से रणनीतियाँ" },
  { k: "मानव संसाधन", does: "कर्मचारियों की भर्ती, प्रशिक्षण और मूल्यांकन" },
];
export const OUTSOURCE = "शिपिंग और भंडारण, एक फ़ुलफ़िलमेंट कंपनी को";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "हाथ से पॉलिश की गई, हाथ से नक़्क़ाशी की गई", per: 15, cost: 26, workers: 1 },
  { k: "बड़े पैमाने का उत्पादन", how: "एक स्वचालित लाइन", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["कच्चा माल", 'components', 'factory', 'warehouse', "वितरण केंद्र", "खुदरा दुकान", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "एक टाइफ़ून स्टील आपूर्तिकर्ता का बंदरगाह बंद कर देता है" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "आपूर्तिकर्ता A (विदेश में)", cost: 3.1, defect: 0.5, lead: 21, risk: "तूफ़ान और बंदरगाह में देरी" },
  { k: "आपूर्तिकर्ता B (राज्य के भीतर)", cost: 3.8, defect: 0.2, lead: 5, risk: "एक ही संयंत्र, कम अतिरिक्त क्षमता" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
