// Management and strategy (AP Business with Personal Finance, Unit 4): every number the pages, plates, readouts and
// figure use, and each scene's clock. One business runs through the chapter: Juniper Coffee, a hypothetical regional
// coffee roaster with eight cafés and an office-delivery line, made up to teach with. Its pay, benefits, KPIs, decision
// and analyses are all hypothetical and computed here from named constants. Real facts (the federal minimum wage,
// Porter's 1979 article) are sourced beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);

export const usd = v => `$${Math.round(v).toLocaleString('en-US')}`;
export const usd2 = v => `$${v.toFixed(2)}`;
export const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
export const BIZ = "Juniper Coffee", CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: "लक्ष्य तय करना और उन तक पहुँचने का तरीक़ा चुनना", eg: "दो साल के भीतर नौवाँ कैफ़े खोलने का लक्ष्य" },
  { k: 'organizing', what: "योजना को अंजाम देने के लिए लोगों, पैसे और उपकरणों को व्यवस्थित करना", eg: "नई जगह के लिए एक प्रबंधक, एक बजट और एक रोस्टर शिफ़्ट तय करना" },
  { k: 'leading', what: "लोगों को लक्ष्य की ओर निर्देशित और प्रेरित करना", eg: "कर्मचारियों को योजना समझाना और नई टीम को कोचिंग देना" },
  { k: 'evaluating', what: "नतीजों को लक्ष्य के सामने मापना और दिशा सुधारना", eg: "कैफ़े की मासिक बिक्री की उसके लक्ष्य से तुलना करना" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "मुख्य कार्यकारी",
  depts: [
    { k: "परिचालन", head: "परिचालन प्रबंधक", sup: ["रोस्टरी पर्यवेक्षक", "कैफ़े शिफ़्ट पर्यवेक्षक"] },
    { k: "विपणन", head: "मार्केटिंग प्रबंधक", sup: ["सोशल मीडिया प्रमुख", "बिक्री प्रतिनिधि"] },
    { k: "वित्त", head: "वित्त प्रबंधक", sup: ["लेखा पर्यवेक्षक"] },
    { k: "मानव संसाधन", head: "HR प्रबंधक", sup: ['recruiter'] },
  ],
  mission: "बढ़िया कॉफ़ी, घर के पास भुनी हुई",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "जनता"];
export const LEAD_SKILLS = ["दृष्टि और ध्येय को स्पष्ट रूप से व्यक्त करना", "उत्पादक टीमें बनाना", "संघर्षों पर बातचीत करना", "लोगों को प्रेरित करना"];
export const TALK_SKILLS = ["विचारों को स्पष्टता से व्यक्त करना", "प्रभावशाली ढंग से संवाद करना", "सहानुभूति से सुनना", "प्रतिक्रिया को समझना और उसका जवाब देना"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "कॉफ़ी भूनना", who: 'roasters', comp: "भूनने की कारीगरी और गुणवत्ता नियंत्रण", out: false },
  { k: "ग्राहकों को सेवा देना", who: 'baristas', comp: "पेय बनाना और ग्राहक सेवा", out: false },
  { k: 'marketing', who: "मार्केटिंग टीम", comp: "प्रचार और सोशल मीडिया", out: false },
  { k: "दफ़्तरों को बेचना", who: "बिक्री प्रतिनिधि", comp: "मोलभाव और खाता प्रबंधन", out: false },
  { k: "वित्त का प्रबंधन", who: "वित्त टीम", comp: "बहीखाता और बजट बनाना", out: false },
  { k: 'payroll', who: "एक बाहरी पेरोल कंपनी", comp: "मूल क्षमता नहीं: आउटसोर्स किया गया", out: true },
  { k: "डिलीवरी ड्राइविंग", who: "एक कूरियर कंपनी", comp: "मूल क्षमता नहीं: आउटसोर्स किया गया", out: true },
];
export const TRAINING = ["माध्यमिकोत्तर शिक्षा", 'apprenticeships', "काम के दौरान प्रशिक्षण", "ऑनलाइन प्रशिक्षण", "सतत शिक्षा"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["पूर्णकालिक", "अंशकालिक", 'temporary', 'contract'];
// $20 an hour for 40 hours; a salary of $46,800 a year ($900 a week); $10 a unit (piece rate); $320 base + $6 a unit
// (commission); with these, hourly, piece rate and commission all pay $800 at 80 units a week
export const PAY = { wage: 20, hours: 40, salary: 46800, weeks: 52, piece: 10, base: 320, comm: 6, qmax: 120 };
export const payHourly = () => PAY.wage * PAY.hours;                                   // 800
export const paySalary = () => PAY.salary / PAY.weeks;                                 // 900
export const payPiece = q => PAY.piece * q;
export const payComm = q => PAY.base + PAY.comm * q;
export const CROSS = payHourly() / PAY.piece;                                          // 80 units: piece rate = hourly
export const COMM_CROSS = (payHourly() - PAY.base) / PAY.comm;                         // 80 units: commission = hourly
// profit sharing: a pool of 5% of operating profit split over the staff (FIN below), shown on the page
export const SHARE = { pct: 0.05, staff: 60 };
// the federal minimum wage, $7.25 an hour since 24 July 2009 (Fair Labor Standards Act; U.S. Department of Labor)
export const MIN_WAGE = 7.25;
// the output the figure sweeps through, out and back once a run
export const payQ = c => sweep(c, 20, 110, RUN);

// ---------- 4.1 benefits and retention: one store manager's total compensation, and the cost of replacing one ----------
export const COMP = [
  { k: 'salary', v: 50000 },
  { k: "स्वास्थ्य बीमा", v: 7000 },
  { k: "सेवानिवृत्ति मिलान", v: 2000 },
  { k: "स्वास्थ्य बचत खाता", v: 1000 },
  { k: "विकलांगता बीमा", v: 500 },
  { k: "ट्यूशन प्रतिपूर्ति", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "खोई हुई उत्पादकता", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "वेतन वृद्धि (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "लचीले घंटे या स्थान", "मान्यता और पुरस्कार", "लचीला समय-सारणी", "सकारात्मक कार्यस्थल संस्कृति"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "संतुष्टि रेटिंग", v: 4.4, target: 4.5, max: 5, fmt: v => `5 में से ${v.toFixed(1)}` },
  { k: 'market', kpi: "बाज़ार हिस्सेदारी", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "समय पर डिलीवरियाँ", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "सकल लाभ मार्जिन", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "पिछला वर्ष", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "इस वर्ष", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
].map(y => ({ ...y, gp: y.rev - y.cogs, op: y.rev - y.cogs - y.opex, gpm: (y.rev - y.cogs) / y.rev, opm: (y.rev - y.cogs - y.opex) / y.rev }));
export const ROASTER = 380000;                                                         // the roaster, paid in cash
export const finNow = c => turn(c, FIN.length);

// ---------- 4.2 customer, market and operations KPIs, this year ----------
export const CUST = { spend: 48000, newCust: 4000, order: 6, visits: 30, years: 3, start: 1000, kept: 720, sat: 4.4 };
export const CAC = CUST.spend / CUST.newCust;                                           // $12
export const CLV = CUST.order * CUST.visits * CUST.years;                               // $540
export const RETAIN = CUST.kept / CUST.start;                                           // 72%
export const MKT = { size: 20000000 };                                                  // local coffee-shop sales, a year
export const SHARE_MKT = FIN[1].rev / MKT.size;                                         // 12%
export const OPS = { cups: 400000, orders: 5000, right: 4850, deliveries: 2000, onTime: 1880, delivCost: 7000 };
export const UNIT_COST = FIN[1].cogs / OPS.cups;                                        // $2.10 a cup
export const ACCURACY = OPS.right / OPS.orders;                                         // 97%
export const ON_TIME = OPS.onTime / OPS.deliveries;                                     // 94%
export const DELIV_EACH = OPS.delivCost / OPS.deliveries;                               // $3.50 a delivery
// the figure's grid of 50 deliveries, as many late as the rate says
export const GRID = 50, LATE = Math.round(GRID * (1 - ON_TIME));                        // 3

// ---------- 4.2 benchmarks: this year against last year (internal) and the industry (external) ----------
// up: true if higher is better
export const BENCH = [
  { k: "सकल लाभ मार्जिन", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "समय पर डिलीवरियाँ", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "ग्राहक प्रतिधारण", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "ग्राहक अधिग्रहण लागत", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "साबुत बीन्स वाली कॉफ़ी की दफ़्तर बिक्री बढ़ाना, जिस पर कैफ़े के पेयों से ज़्यादा मार्जिन मिलता है";
export const TACTICS = ["दूसरा बिक्री प्रतिनिधि रखना", "कार्यालयों को मासिक सब्सक्रिप्शन देना", "कार्यालय खुले दिनों पर कॉफ़ी चखाना", "एक तय रास्ते पर हफ्ते में दो बार डिलीवरी"];
export const DATA = ["वित्तीय प्रदर्शन", 'customers', 'competitors', "बाज़ार के रुझान"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "समस्या", what: "कैफ़े में सुबह की कतारें इतनी लंबी हैं कि ग्राहक बिना ख़रीदे लौट जाते हैं।" },
  { k: "विकल्प", what: "A: पास में नौवाँ कैफ़े खोलें। B: पहले से ऑर्डर देने वाला ऐप और डिलीवरी शुरू करें।" },
  { k: "मानदंड", what: "निवेश पर प्रतिफल, ब्रांड और मिशन, परिचालन जोखिम, कर्मचारियों पर असर" },
  { k: "मूल्यांकन", what: "हर विकल्प को हर मानदंड पर, प्रमाण के साथ, अंक दें।" },
  { k: "निर्णय", what: "एक चुनें और बताएँ क्यों; फिर KPI से उसे ट्रैक करें।" },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "नौवाँ कैफ़े", cost: 400000, profit: 80000 },
  { k: 'B', name: "ऐप से ऑर्डर और डिलीवरी", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "निवेश पर प्रतिफल, लागत, लाभ, कुल बिक्री"],
  ['market', "प्रतिस्पर्धात्मकता: क्या यह प्रतिद्वंद्वियों से ग्राहक खींचता है?"],
  ['operational', "आपूर्ति शृंखला का जोखिम, क्षमता, डिलीवरी"],
  ['organizational', "कर्मचारियों पर असर"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["निवेश पर प्रतिफल", "ब्रांड और मिशन", "कम परिचालन जोखिम", "कर्मचारियों पर असर"];
export const SCORE = { A: [3, 5, 2, 4], B: [4, 3, 4, 3] };
export const W0 = [0.4, 0.2, 0.2, 0.2], W1 = [0.2, 0.4, 0.2, 0.2];
export const wAt = t => W0.map((w, i) => w + (W1[i] - w) * t);
export const total = (k, w) => SCORE[k].reduce((s, v, i) => s + v * w[i], 0);
export const TOT0 = { A: total('A', W0), B: total('B', W0) };                           // 3.4, 3.6
export const TOT1 = { A: total('A', W1), B: total('B', W1) };                           // 3.8, 3.4
export const FLIP = (TOT0.B - TOT0.A) / ((TOT0.B - TOT0.A) - (TOT1.B - TOT1.A));        // 1/3 of the way across
export const weighT = c => smooth(0.08, 0.42, runU(c)) * (1 - smooth(0.58, 0.92, runU(c)));

// ---------- 4.4 Porter's five forces on Juniper's local coffee market, each rated 1 (weak) to 5 (strong) ----------
// Michael E. Porter, “How Competitive Forces Shape Strategy,” Harvard Business Review, March–April 1979
export const FORCES = [
  { k: "प्रतिस्पर्धी होड़", short: 'rivalry', v: 5, why: "दर्जनों कैफ़े लगभग एक जैसे पेय बेचते हैं; मूल्य-निर्धारण शक्ति कम",
    strong: "कई सीधे प्रतिस्पर्धी, एक जैसे उत्पाद, कम मूल्य-निर्धारण शक्ति", weak: "कम प्रतिस्पर्धी, भिन्न उत्पाद, मूल्य-निर्धारण शक्ति" },
  { k: "नए प्रवेशकों का ख़तरा", short: "नए प्रवेशक", v: 4, why: "कैफ़े के लिए सिर्फ़ एक पट्टा और एक एस्प्रेसो मशीन चाहिए: प्रवेश बाधाएँ कम",
    strong: "कम प्रवेश बाधाएँ: नए खिलाड़ी आसानी से आते हैं और हिस्सा ले लेते हैं", weak: "ऊँची बाधाएँ: बड़ी शुरुआती लागतें, लाइसेंस, वफ़ादार ब्रांड" },
  { k: "विकल्पों का ख़तरा", short: 'substitutes', v: 4, why: "घर पर कॉफ़ी बनाना, एनर्जी ड्रिंक और पेट्रोल पंप की कॉफ़ी वही ज़रूरत पूरी करते हैं",
    strong: "कई विकल्प, सस्ते, आसानी से मिलने वाले या बेहतर", weak: "कुछ ही विकल्प ज़रूरत को उतनी अच्छी तरह पूरा करते हैं" },
  { k: "ग्राहकों की शक्ति", short: 'customers', v: 2, why: "हज़ारों छोटे ख़रीदार, कोई भी बिक्री का बड़ा हिस्सा नहीं, हालाँकि बदलना आसान है",
    strong: "कम ग्राहक, हर एक बिक्री का बड़ा हिस्सा; ऊँची अधिग्रहण लागत; कम स्विचिंग लागतें", weak: "कई छोटे ग्राहक; कम अधिग्रहण लागत; ऊँची स्विचिंग लागतें" },
  { k: "आपूर्तिकर्ता की शक्ति", short: 'suppliers', v: 3, why: "कच्ची कॉफ़ी के कई आयातक हैं, पर विशेष लॉट और रोस्टर के पुर्ज़े कुछ ही से आते हैं",
    strong: "संसाधन देने वाले कम; बदलना महँगा", weak: "संसाधन देने वाले कई; बदलना सस्ता" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "अपनी रोस्टरी: ताज़ी बीन्स, एक मूल क्षमता" },
  { q: 1, k: "एक ही रोस्टर: ख़राबी आने पर आपूर्ति रुक जाती है" },
  { q: 2, k: "दफ़्तरों का फिर खुलना और कॉफ़ी सेवा ख़रीदना" },
  { q: 3, k: "ख़राब फ़सल के बाद कच्ची कॉफ़ी की कीमतों का बढ़ना" },
  { q: 0, k: "एक वफ़ादार, जाना-पहचाना स्थानीय ब्रांड" },
  { q: 1, k: "दूसरा रोस्टर ख़रीदने के बाद सीमित धन" },
  { q: 2, k: "एक प्रतिद्वंद्वी कैफ़े शृंखला की दो दुकानों का बंद होना" },
  { q: 3, k: "एक राष्ट्रीय शृंखला का शहर में आने की योजना बनाना" },
];
export const QUAD = [
  { k: "शक्तियाँ", side: 'internal', help: true, act: "निर्माण करें" },
  { k: "कमज़ोरियाँ", side: 'internal', help: false, act: 'address' },
  { k: "अवसर", side: 'external', help: true, act: "लाभ उठाएँ" },
  { k: "ख़तरे", side: 'external', help: false, act: "जवाब दें" },
];
export const ACTIONS = [
  "दफ़्तरों में रोस्टरी की ताज़गी का प्रचार करें",
  "अनुबंध पर एक बैकअप रोस्टर की सर्विसिंग कराएँ",
  "बंद हुई दुकानों के पास दफ़्तरों को सब्सक्रिप्शन का प्रस्ताव दें",
  "एक साल के आपूर्ति अनुबंध से बीन्स की कीमतें पक्की कर लें",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
