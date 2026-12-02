// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "पहले की चोट", why: "सबसे प्रबल एकल पूर्वसूचक: घाव का ऊतक, कमज़ोरी, बदली हुई गति" },
  { key: 'age', kind: 'intrinsic', name: "आयु और विकास", why: "युवाओं में वृद्धि पट्टिकाएँ; उम्र के साथ धीमी मरम्मत और कम लचीले ऊतक" },
  { key: 'imbalance', kind: 'intrinsic', name: "पेशियों का असंतुलन", why: "जैसे कमज़ोर हैमस्ट्रिंग और मज़बूत क्वाड्रिसेप्स" },
  { key: 'flex', kind: 'intrinsic', name: "लचीलापन", why: "बहुत कम (कसी हुई पेशियाँ) या बहुत अधिक (ढीले जोड़)" },
  { key: 'fitness', kind: 'intrinsic', name: "फ़िटनेस और थकान", why: "थकी पेशियाँ जोड़ों की कम रक्षा करती हैं और तकनीक बिगड़ती है" },
  { key: 'align', kind: 'intrinsic', name: "संरेखण", why: "जैसे चपटे पैर, घुटने का अंदर की ओर झुकाव, पैरों की लंबाई में अंतर" },
  { key: 'load', kind: 'extrinsic', name: "प्रशिक्षण की त्रुटियाँ", why: "बहुत अधिक, बहुत जल्दी: भार में अचानक वृद्धि" },
  { key: 'surface', kind: 'extrinsic', name: "सतह", why: "कठोर, ऊबड़-खाबड़ या फिसलन भरी ज़मीन" },
  { key: 'equip', kind: 'extrinsic', name: "उपकरण", why: "घिसे जूते, ठीक से न बैठने वाले सुरक्षा उपकरण" },
  { key: 'weather', kind: 'extrinsic', name: "परिवेश", why: "गरमी, ठंड, बारिश, कम रोशनी" },
  { key: 'contact', kind: 'extrinsic', name: "अन्य खिलाड़ी", why: "टकराव, अनुचित खेल, असमान प्रतिद्वंद्वी" },
  { key: 'coach', kind: 'extrinsic', name: "प्रशिक्षण और नियम", why: "ग़लत तकनीक सिखाई गई, नियम लागू नहीं किए गए" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "कंडरा-विकृति", ex: "धावकों और कूदने वालों में एड़ी की (एकिलीज़) या घुटनचक्की की कंडरा" },
  { name: "तनाव अस्थिभंग", ex: "दौड़ की दूरी अचानक बढ़ाने के बाद टिबिया या मेटाटार्सल" },
  { name: "अंतःजंघास्थि तनाव सिंड्रोम", ex: "\"शिन स्प्लिंट्स\"" },
  { name: "पार्श्व अधिलोमकास्थि-पीड़ा", ex: "\"टेनिस एल्बो\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "मोच", tissue: "स्नायु (अस्थि से अस्थि)", ex: "अंदर मुड़ा टखना अग्र टैलोफ़िबुलर स्नायुबंध को खींचता है" },
  { key: 'strain', name: "खिंचाव", tissue: "पेशी या कंडरा", ex: "दौड़ते समय खिंची हुई हैमस्ट्रिंग" },
  { key: 'contusion', name: "कुचलन चोट", tissue: "पेशी, सीधे प्रहार से", ex: "एक \"डेड लेग\": जाँघ में घुटने की चोट" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "खिंचाव, सूक्ष्म दरारें; हल्का दर्द, जोड़ स्थिर" },
  { g: 'II', torn: 0.5, is: "आंशिक चीर; सूजन, नील, कार्य में कुछ कमी" },
  { g: 'III', torn: 1, is: "पूर्ण विदीर्णन; अक्सर II से कम दर्द, पर न स्थिरता, न कार्य" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "अनुप्रस्थ", is: "हड्डी के आर-पार सीधा; सीधा प्रहार" },
  { key: 'oblique', name: "तिरछा", is: "दंड पर एक कोण से" },
  { key: 'spiral', name: "सर्पिल", is: "दंड के चारों ओर लिपटा; ऐंठने वाला बल (जमा हुआ पैर, स्की बाइंडिंग)" },
  { key: 'comminuted', name: "खंडित", is: "तीन या अधिक टुकड़े; उच्च ऊर्जा की टक्कर" },
  { key: 'greenstick', name: "हरित-शाखा (ग्रीनस्टिक)", is: "एक ओर से मुड़ती और चटकती है; युवा, लचीली अस्थि" },
  { key: 'avulsion', name: "उत्पाटन", is: "कंडरा या स्नायुबंध अस्थि का एक टुकड़ा खींच लेता है" },
  { key: 'stress', name: "तनाव", is: "बार-बार भार पड़ने से बाल जैसी दरार; अतिप्रयोग चोट" },
];
export const OPEN_CLOSED = { closed: "त्वचा अखंड है", open: "अस्थि त्वचा को चीरकर बाहर आ जाती है: संक्रमण का जोखिम" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["लगभग सीधे घुटने के साथ उतरना", "घुटने का भीतर की ओर ढहना (वैल्गस)", "जमे पैर पर मुड़ना या घूमना", "अचानक मंदन"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "लक्षण-सीमित गतिविधि", is: "रोज़मर्रा की गतिविधियाँ जो लक्षण नहीं बढ़ातीं" },
  { step: 2, name: "वायवीय व्यायाम", is: "हल्का, फिर मध्यम: चलना, स्थिर साइकिल चलाना" },
  { step: 3, name: "व्यक्तिगत खेल-विशिष्ट व्यायाम", is: "टीम से अलग दौड़ या स्केटिंग के अभ्यास, सिर पर कोई चोट नहीं" },
  { step: 4, name: "बिना संपर्क वाले प्रशिक्षण अभ्यास", is: "कठिन अभ्यास, पास देना; प्रतिरोध प्रशिक्षण जोड़ा जा सकता है" },
  { step: 5, name: "पूर्ण-संपर्क अभ्यास", is: "चिकित्सकीय अनुमति के बाद" },
  { step: 6, name: "खेल में वापसी", is: "सामान्य खेल" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["सिरदर्द या \"सिर में दबाव\"", "चक्कर, संतुलन की समस्याएँ", "भ्रम, \"धुंध में\" होने का एहसास", 'nausea', "धुँधली दृष्टि, प्रकाश के प्रति संवेदनशीलता", "चेतना का जाना (अल्पसंख्यक मामलों में)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "नाड़ी बढ़ाने वाला", is: "5–10 min हल्का एरोबिक कार्य: हृदय गति, रक्त प्रवाह और पेशी का तापमान बढ़ते हैं" },
  { name: "गतिशीलता", is: "खेल में प्रयुक्त गति-सीमाओं तक गतिशील स्ट्रेचिंग" },
  { name: "खेल-विशिष्ट", is: "बढ़ती तीव्रता पर अभ्यास और छोटे त्वरण" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "खतरे का क्षेत्र: चोट का जोखिम तेज़ी से अधिक" : r > ZONE.hi ? "आदर्श बिंदु से ऊपर" : r >= ZONE.lo ? "आदर्श बिंदु" : "कम तैयार: भार बहुत कम";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "संरक्षण"], ['R', "शेष"], ['I', "बर्फ़"], ['C', "संपीडन"], ['E', "ऊँचाई पर रखना"]];
export const POLICE = [['P', "संरक्षण"], ['OL', "इष्टतम भार"], ['I', "बर्फ़"], ['C', "संपीडन"], ['E', "ऊँचाई पर रखना"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "सूजन", from: 0, peak: 1.5, to: 6, is: "रक्तस्राव रुकता है, सूजन, दर्द; श्वेत कोशिकाएँ मलबा साफ़ करती हैं" },
  { key: 'prolif', name: "मरम्मत (प्रचुरोद्भवन)", from: 2, peak: 12, to: 42, is: "नई रक्त वाहिकाएँ; फ़ाइब्रोब्लास्ट कोलैजन को घाव के निशान के रूप में जमा करते हैं" },
  { key: 'remodel', name: "पुनर्निर्माण", from: 21, peak: 120, to: 365, is: "भार लौटने पर कोलैजन तनाव की रेखाओं के अनुदिश पुनः संरेखित होता है" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "सुरक्षा", is: "दर्द और सूजन को नियंत्रित करें; उपचार हो रहे ऊतक की रक्षा करें" },
  { name: "गतिशीलता", is: "गति का परास वापस पाना" },
  { name: "शक्ति", is: "शक्ति, सहनशक्ति और प्रग्राहिता (बैलेंस बोर्ड) फिर से बनाएँ" },
  { name: "कार्य", is: "दौड़ना, मुड़ना, कूदना: खेल-विशिष्ट अभ्यास" },
  { name: "खेल में वापसी", is: "पूर्ण प्रशिक्षण, फिर प्रतियोगिता, जब मानदंड पूरे हो जाएँ" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
