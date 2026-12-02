// Marketing (AP Business with Personal Finance, Unit 2): every number, list and name the pages, plates, readouts and figure
// use, and each scene's clock. The businesses and their data are hypothetical, made up to teach with, and the pages say so;
// the one real case (New Coke, 1985) is stated only as far as it is well documented. The lists (sources of customer data,
// influences, Cialdini's principles, research methods, the six stages, the promotional mix) follow the CED's own wording.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}`;
export const pct = (v, n = 1) => `${(100 * v).toFixed(n)}%`;

// ---------- the opener: the marketing mix around one target customer ----------
export const MIX = [
  { k: 'product', topic: '2.4', what: "जो बिकता है: उसकी विशेषताएँ, गुणवत्ता और ब्रांड" },
  { k: 'price', topic: '2.5', what: "ग्राहक क्या चुकाते हैं, और उसके पीछे की रणनीति" },
  { k: 'place', topic: '2.6', what: "ग्राहक उसे कहाँ और कैसे पा सकते हैं" },
  { k: 'promotion', topic: '2.7', what: "व्यवसाय ग्राहकों को उसके बारे में कैसे बताता है" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "सब्सक्राइबर सूचियाँ", kind: 'digital' }, { k: "ऑनलाइन खाते", kind: 'digital' }, { k: "क्लिक-ट्रैकिंग सॉफ़्टवेयर", kind: 'digital' },
  { k: "ट्रैकिंग ऐप", kind: 'digital' }, { k: "सोशल मीडिया निगरानी", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "अन्य व्यवसायों से खरीदा गया डेटा", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["ऑनलाइन खोजें", 'purchases', "क्रेडिट कार्ड नंबर", "सोशल मीडिया पोस्ट", "भौगोलिक स्थान"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["30 से कम", "30 और उससे अधिक"], SEG_RIDE = ["आने-जाने के लिए चलाते हैं", "खेल के लिए चलाते हैं"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "माया", age: 24, lines: ["शहर के बीच एक फ़्लैट किराए पर लेती है; कार नहीं", "पूरे साल 4 मील साइकिल से काम पर जाती है", "चोरी और पंक्चर की चिंता करती है", "फ़ोन पर कीमतों की तुलना करती है"] };
export const segNow = c => { const u = runU(c); return { u, sort: smooth(0.08, 0.38, u) * (1 - smooth(0.9, 0.99, u)), pick: smooth(0.45, 0.6, u) * (1 - smooth(0.86, 0.95, u)) }; };

// ---------- 2.1 relationships: a hypothetical coffee roaster's customer acquisition cost and lifetime value ----------
export const ACQ = { ads: 6000, marketing: 2500, sales: 1500, customers: 400, referred: 100 };
export const ACQ_COST = ACQ.ads + ACQ.marketing + ACQ.sales;               // $10,000
export const CAC = ACQ_COST / ACQ.customers;                               // $25
export const CAC_REF = ACQ_COST / (ACQ.customers + ACQ.referred);          // $20: referred customers cost nothing extra
// a bag a month at $8: $96 a year; a loyal customer stays 4 years, a one-time customer 1
export const LTV = { bag: 8, perYear: 12, loyal: 4, once: 1 };
export const YEAR_SPEND = LTV.bag * LTV.perYear;                           // $96
export const LTV_LOYAL = YEAR_SPEND * LTV.loyal, LTV_ONCE = YEAR_SPEND * LTV.once;   // $384, $96
export const spendAt = (t, years) => YEAR_SPEND * Math.min(Math.max(t, 0), years);   // cumulative, spent evenly through the year
export const ltvT = c => 5 * smooth(0.04, 0.78, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));   // years 0 → 5 and back

// ---------- 2.2 buying decisions: the rational process, the habit, and four kinds of influence ----------
export const RATIONAL = ["ज़रूरत पहचानना", "जानकारी जुटाना", "विकल्पों का मूल्यांकन करना", "निर्णय लेना और खरीदना"];
export const RIVAL_BY = ['price', "भिन्न विशेषताएँ", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "आयु, लिंग, शिक्षा, आय, बजट, पेशा, जीवनशैली", how: "खरीदार को क्या चाहिए, क्या पसंद है और वह क्या वहन कर सकता है" },
  { k: 'psychological', eg: "मूल्य और विश्वास, धारणाएँ, सीखना, प्रेरणाएँ", how: "किसी उत्पाद के प्रति रुख और खरीदने की इच्छा" },
  { k: "सामाजिक और सांस्कृतिक", eg: "साथी, परिवार, सामाजिक स्थिति, सांस्कृतिक मानदंड, मीडिया", how: "क्या खरीदना स्वीकार्य, वांछनीय या उचित है" },
  { k: 'situational', eg: "दुकान की बनावट (शोर, रोशनी, व्यवस्था), समय, उपलब्धता", how: "अस्थायी स्थितियाँ जो खरीदने को प्रोत्साहित या हतोत्साहित करती हैं" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["उत्पाद, दुकान में", "उत्पाद, ऑनलाइन", "एक प्रतिस्थापन"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "एक डिलीवरी ऐप ऑनलाइन ऑर्डर आसान बना देता है", 'technology', "एक डिलीवरी ऐप"], [8.5, "एक नया कानून रोक लगाता है कि उत्पाद कहाँ बिक सकता है", 'legal', "एक नया कानून"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "कोई वस्तु जितनी दुर्लभ लगे, लोग उसे उतना ज़्यादा चाहते हैं", tactic: "“सीमित समय का प्रस्ताव” या “इस कीमत पर केवल एक बचा है”" },
  { k: 'authority', rule: "लोग अधिकार-संपन्न लोगों का अनुसरण करते हैं", tactic: "कोई डॉक्टर उत्पाद का समर्थन करता है; प्रदाता की योग्यताएँ दिखाई जाती हैं" },
  { k: 'consensus', rule: "लोग सामाजिक-समूह के मानदंडों का अनुसरण करते हैं", tactic: "स्टार रेटिंग और समीक्षाएँ दिखाती हैं कि अधिकतर खरीदारों को यह पसंद है" },
  { k: 'liking', rule: "लोग उन लोगों से प्रभावित होते हैं जिन्हें वे पसंद करते हैं या जिनसे जुड़ाव महसूस करते हैं", tactic: "विज्ञापनों में ऐसे लोग होते हैं जो लक्षित ग्राहक जैसे दिखते और व्यवहार करते हैं" },
  { k: 'reciprocity', rule: "लोग किसी एहसान को लौटाने का दायित्व महसूस करते हैं", tactic: "एक मुफ़्त नमूना, एक मुफ़्त परीक्षण या एक उपहार" },
  { k: 'consistency', rule: "लोग उस व्यवहार को दोहराते हैं जो उनकी स्वयं की छवि से मेल खाता है", tactic: "“स्वास्थ्य-जागरूक खरीदार क्या खरीदते हैं”" },
  { k: 'unity', rule: "लोग उस समूह से प्रभावित होते हैं जिसके वे सदस्य हैं", tactic: "एक विशिष्ट ऑनलाइन समुदाय; ग्राहक उत्पादों का सह-निर्माण करते हैं" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "ग्राहकों के लिए मूल्य बनाता है: समस्या-समाधान का मेल" },
  { k: 'feasible', test: "व्यवसाय उसे अपने संसाधनों, तकनीक, विशेषज्ञता और समय से बना और उपलब्ध करा सकता है" },
  { k: 'viable', test: "वह बाज़ार में लाभकारी हो सकता है" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "यह मेरे बैग में इधर-उधर फिसलती है और रिसती है।" };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "कई लोगों की मात्रात्मक राय" },
  { k: "फ़ोकस समूह", x: 0, z: 0, data: "गुणात्मक, कुछ लोगों की गहन राय, अनुवर्ती के साथ" },
  { k: 'interviews', x: 0.35, z: 0, data: "गुणात्मक, आमने-सामने, अनुवर्ती प्रश्नों के साथ" },
  { k: 'experiments', x: 1, z: 0.5, data: "नियंत्रित परिवेश में व्यवहार" },
  { k: 'observations', x: 0.7, z: 0, data: "प्राकृतिक परिवेश में व्यवहार" },
  { k: "A/B परीक्षण", x: 1, z: 1, data: "दो व्यवहार्य विकल्पों पर असली प्रतिक्रियाएँ" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "“10% छूट” से शुरू होता है", b: "“मुफ़्त शिपिंग” से शुरू होता है" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "कामकाजी वयस्क", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "क्या आप सहमत नहीं कि हमारा नया स्वाद स्वादिष्ट है?", good: "हमारे नए स्वाद के स्वाद को 1 से 5 में कैसे आँकेंगे?" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed (हमारा)", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "बार चार्ट", shows: "अलग-अलग डेटा बिंदुओं के बीच तुलना", what: "चारों जूस व्यवसायों का पिछले साल का राजस्व" },
  { k: "ढेर बार चार्ट", shows: "डेटा और उसकी उपश्रेणियों के बीच तुलना", what: "हमारी हर साल की बिक्री, उत्पाद श्रेणी के अनुसार बँटी" },
  { k: "रेखा ग्राफ़", shows: "समय के साथ रुझान", what: "हर साल हमारे ग्राहक" },
  { k: "पाई चार्ट", shows: "हिस्से-से-संपूर्ण के संबंध", what: "हर व्यवसाय की बाज़ार हिस्सेदारी, राजस्व के अनुसार" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "विचार उत्पन्न करना: बाज़ार शोध, R&D, विचार-मंथन" },
  { k: 'validation', focus: "विचार को ग्राहकों के साथ परखना: उत्पाद-बाज़ार मेल के लिए एक MVP" },
  { k: 'design', focus: "सामग्री जुटाना, प्रोटोटाइप बनाना, लागत का अनुमान; विशेषताओं पर प्रतिक्रिया" },
  { k: 'messaging', focus: "मूल्य प्रस्ताव और उत्पाद की स्थिति-निर्धारण" },
  { k: 'production', focus: "इसे बनाना; प्रक्रिया और आपूर्ति शृंखला तय करना; माँग से मिलाना" },
  { k: 'launch', focus: "ऑर्डर लेना, वितरित करना, लक्षित खंड तक विपणन करना" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "पहली माँग बनाने के लिए ब्रांड जागरूकता बढ़ाना" },
  { k: 'growth', from: 2, to: 4.4, sales: "तेज़ी से बढ़ती", focus: "नए प्रतिद्वंद्वियों से अलग दिखना, गुणवत्ता सुधारना, प्रचार और विज्ञापन करना" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "बाज़ार हिस्सेदारी बनाए रखना: ब्रांड वफ़ादारी, विभेदन, कम कीमतें, नवाचार" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "लागत घटाना या दोबारा डिज़ाइन करना; शायद बंद कर देना" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `प्रति इकाई लागत जमा वांछित मुनाफ़ा (यहाँ ${MARKUP * 100}%)` },
  { k: 'competitive', price: RIVAL, why: "प्रतिद्वंद्वियों की कीमत से मेल बैठाना" },
  { k: 'value-based', price: VALUE, why: "ग्राहक इसे कितने का मानते हैं" },
  { k: 'penetration', price: PEN.now, why: `हिस्सेदारी तेज़ी से जीतने के लिए कम; बाद में बढ़ाकर ${usd(PEN.later)}` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "प्रतिस्पर्धियों के साथ किसी कीमत पर सहमत होना", when: "अमेरिका सहित कई देशों में अवैध" },
  { k: "कीमतों में अनुचित वृद्धि", what: "संकट के कारण ऊँची माँग वाले उत्पाद की कीमत बढ़ाना", when: "कई अमेरिकी राज्यों और देशों में अवैध" },
  { k: "मूल्य भेदभाव", what: "अलग-अलग खंडों से उसी उत्पाद के लिए अलग कीमतें वसूलना", when: "नस्ल, राष्ट्रीयता, लिंग या किसी अन्य संरक्षित स्थिति के आधार पर अवैध" },
];

// ---------- 2.6 channels: a hypothetical maker of a $30 backpack, direct or through a wholesaler and retailers ----------
export const MAKE = 8;                                                          // cost to make one
export const CHAIN = [['maker', 14], ['wholesaler', 18], ['retailer', 30]];     // the price each sells at
export const DIRECT = { price: 30, cost: 9, units: 2000 };                      // own website: shipping, payments, service
export const INDIRECT = { units: 9000 };
export const DIRECT_KEEP = DIRECT.price - DIRECT.cost;                          // $21 a unit
export const DIRECT_PROFIT = (DIRECT_KEEP - MAKE) * DIRECT.units;               // $26,000
export const INDIRECT_PROFIT = (CHAIN[0][1] - MAKE) * INDIRECT.units;           // $54,000
export const placeNow = c => runU(c);

// ---------- 2.7 the promotional mix, and digital marketing ----------
export const TOOLS = [
  { k: "मीडिया विज्ञापन", eg: "टीवी, रेडियो, अख़बार, होर्डिंग", when: "एक साथ कई लोगों तक एक संदेश" },
  { k: "व्यक्तिगत बिक्री", eg: "एक बिक्री प्रस्तुति, एक प्रदर्शन", when: "एक ग्राहक के लिए विवरण और प्रदर्शन" },
  { k: "बिक्री संवर्धन", eg: "छूट और कूपन", when: "तेज़ निर्णय; बिना बिका माल निकालना" },
  { k: "प्रत्यक्ष विपणन", eg: "पर्चे और ब्रोशर", when: "कई संभावित ग्राहकों तक एक लक्षित संदेश" },
  { k: "जन संपर्क", eg: "प्रेस विज्ञप्तियाँ, मीडिया साक्षात्कार", when: "एक अनुकूल सार्वजनिक छवि, कोई खास बिक्री नहीं" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "सोशल मीडिया", "मोबाइल ऐप"];
