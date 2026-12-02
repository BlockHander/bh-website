// Sports psychology: every number the pages quote and the figure draws. The theories are the textbook's (Eysenck's
// trait dimensions and the interactionist view, Bandura's social learning, the 4Cs of mental toughness, the
// self-fulfilling prophecy, Weiner's attributions, Atkinson's achievement motivation, task and ego orientation,
// self-determination theory, motivational climate, drive theory, the inverted-U, catastrophe theory, IZOF,
// multidimensional anxiety, coping, goal setting, PETTLEP imagery). The curves, scores and athletes are hypothetical or
// illustrative and the text says so; the arithmetic in the worked examples is exact.
export const frac = x => x - Math.floor(x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 && +Math.abs(x).toFixed(n) !== 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { traits: 15, social: 16, tough: 12, prophecy: 16, attrib: 16, achieve: 12, orient: 16, sdt: 16, mini: 12, climate: 12, anxiety: 14, arousal: 18, catastrophe: 16, izof: 14, coping: 16, match: 16, goals: 16, paradox: 12, imagery: 16 };
export const STILL = { traits: 8, social: 13, tough: 8, prophecy: 15, attrib: 1, achieve: 2.4, orient: 15, sdt: 11, mini: 11, climate: 2, anxiety: 11.5, arousal: 4, catastrophe: 6.5, izof: 4.6, coping: 7, match: 1, goals: 12, paradox: 4, imagery: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const pingpong = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 → 1 → 0 over one loop

// ---------- C.1.1 personality: Eysenck's two dimensions; behavior = trait + situation (interactionist) ----------
// x: introvert (−1) to extrovert (+1); y: stable (−1) to neurotic (+1)
export const QUADS = [
  { name: "कोलेरिक", at: [1, 1], is: "बहिर्मुखी, अस्थिर: सहज उत्तेजित, आवेगी" },
  { name: "सेंग्वाइन", at: [1, -1], is: "बहिर्मुखी, स्थिर: मिलनसार, बेफ़िक्र" },
  { name: "फ़्लेग्मैटिक", at: [-1, -1], is: "अंतर्मुखी, स्थिर: शांत, संयमित" },
  { name: "मेलैंकॉलिक", at: [-1, 1], is: "अंतर्मुखी, अस्थिर: चिंतित, संकोची" },
];
export const TRAIT = [0.45, -0.4];                                // a hypothetical rugby player’s trait position
export const SITUATIONS = [
  { name: "प्रशिक्षण", d: [0, 0] },
  { name: "एक कप का फ़ाइनल", d: [-0.25, 0.75] },
  { name: "टीम का सामाजिक पक्ष", d: [0.4, -0.2] },
];
export const behaviorAt = k => [TRAIT[0] + SITUATIONS[k].d[0], TRAIT[1] + SITUATIONS[k].d[1]];

// ---------- C.1.1 HL social learning: a model's shot, and an observer's attempts closing in ----------
export const BANDURA = [
  { key: 'att', name: "ध्यान", is: "पर्यवेक्षक आदर्श पर ध्यान देता है; उच्च स्थिति वाला, समान आदर्श ध्यान सबसे अच्छा थामता है" },
  { key: 'ret', name: "धारण", is: "क्रिया स्मृति में चित्रों या शब्दों के रूप में संचित होती है" },
  { key: 'rep', name: "गतिक पुनरुत्पादन", is: "पर्यवेक्षक में उसे करने की क्षमता है और वह उसे आज़माता है" },
  { key: 'mot', name: "अभिप्रेरणा", is: "पर्यवेक्षक या आदर्श का पुनर्बलन उसे दोहराना सार्थक बनाता है" },
];
export const MISS0 = 3.5, MISS_R = 0.45;                         // the first attempt lands 3.5 units short; each attempt keeps 45% of the error
export const miss = k => MISS0 * MISS_R ** k;

// ---------- C.1.2 mental toughness: the 4Cs, and performance as pressure rises (illustrative) ----------
export const FOURC = [
  { name: "नियंत्रण", is: "अपने जीवन और भावनाओं पर नियंत्रण महसूस करना" },
  { name: "प्रतिबद्धता", is: "असफलताओं के बावजूद लक्ष्यों पर डटे रहना" },
  { name: "चुनौती", is: "दबाव को ख़तरे की जगह आगे बढ़ने के अवसर के रूप में देखना" },
  { name: "आत्मविश्वास", is: "अपनी क्षमता में और दूसरों से निपटने में विश्वास" },
];
export const TOUGH = { hi: 0.15, lo: 0.6, top: 0.9 };            // performance = top − k × pressure²
export const toughPerf = (k, x) => TOUGH.top - k * x * x;

// ---------- C.1.2 HL the self-fulfilling prophecy: a loop, and two athletes drifting apart (illustrative) ----------
export const PROPHECY = [
  { key: 'expect', name: "अपेक्षा", is: "प्रशिक्षक खिलाड़ी के बारे में एक अपेक्षा बनाता है" },
  { key: 'treat', name: "व्यवहार", is: "प्रशिक्षक खिलाड़ी के साथ उसी के अनुसार व्यवहार करता है: अधिक समय, प्रशंसा, फ़ीडबैक, या कम" },
  { key: 'perform', name: "निष्पादन क्षमता", is: "खिलाड़ी का प्रयास, आत्मविश्वास और प्रदर्शन उस व्यवहार के अनुसार चलते हैं" },
  { key: 'confirm', name: "पुष्टि", is: "प्रदर्शन अपेक्षा की पुष्टि करता प्रतीत होता है" },
];
export const PROPH = { start: 60, up: 6, down: 4, laps: 4 };      // a score out of 100; per lap of the loop
export const prophHi = n => PROPH.start + PROPH.up * n, prophLo = n => PROPH.start - PROPH.down * n;

// ---------- C.1.2 HL attribution: Weiner's four causes ----------
export const CAUSES = [
  { key: 'ability', name: "योग्यता", locus: 'internal', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'effort', name: "आयास", locus: 'internal', stab: 'unstable', ctrl: 'controllable' },
  { key: 'task', name: "कार्य की कठिनाई", locus: 'external', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'luck', name: "भाग्य", locus: 'external', stab: 'unstable', ctrl: 'uncontrollable' },
];
export const EVENTS = [
  { said: "“मैं इसलिए जीता क्योंकि मैं इसमें अच्छा हूँ”", win: true, cause: 0 },
  { said: "“मैं हार गया: हवा मेरे विरुद्ध थी”", win: false, cause: 3 },
  { said: "“मैं हार गया: प्रतिद्वंद्वी लीग में सर्वश्रेष्ठ है”", win: false, cause: 2 },
  { said: "“मैं इसलिए जीता क्योंकि मैंने ज़्यादा मेहनत की”", win: true, cause: 1 },
];

// ---------- C.3.1 achievement motivation (Atkinson): T = (Ms − Maf) × Ps × (1 − Ps) ----------
export const NACH = { ms: 0.9, maf: 0.2 }, NAF = { ms: 0.2, maf: 0.9 };   // two hypothetical athletes
export const tend = (p, P) => (p.ms - p.maf) * P * (1 - P);
export const PS_EX = 0.3;                                         // the worked example: a 30% chance of success
export const psAt = u => 0.04 + 0.92 * smooth(0, 1, u);           // the task's chance of success swept easy ↔ hard

// ---------- C.3.1 HL task and ego orientation: a 5000 m runner's season (hypothetical) ----------
export const RACES = [
  { t: 960, place: 3 }, { t: 952, place: 5 }, { t: 945, place: 2 }, { t: 941, place: 6 },
  { t: 936, place: 4 }, { t: 933, place: 7 }, { t: 929, place: 5 }, { t: 926, place: 8 },
];
export const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
export const GAIN = RACES[0].t - RACES[RACES.length - 1].t;       // seconds improved over the season

// ---------- C.3.2 self-determination: the continuum and the three needs ----------
export const SDT = [
  { name: "अभिप्रेरणा का अभाव", is: "कार्य करने का कोई इरादा नहीं: “मुझे इसका मतलब नहीं दिखता”", type: 'none' },
  { name: "बाह्य", is: "पुरस्कार के लिए या दंड से बचने के लिए", type: 'extrinsic' },
  { name: "अंतःक्षिप्त", is: "अपराध-बोध से बचने या योग्य महसूस करने के लिए", type: 'extrinsic' },
  { name: "पहचानी हुई", is: "क्योंकि परिणाम को महत्त्व दिया जाता है", type: 'extrinsic' },
  { name: "एकीकृत", is: "क्योंकि यह मेरे व्यक्तित्व से मेल खाता है", type: 'extrinsic' },
  { name: "आंतरिक", is: "गतिविधि के आनंद के लिए ही", type: 'intrinsic' },
];
export const NEEDS = ["स्वायत्तता", "सक्षमता", "संबद्धता"];
// the three needs filling over a season, each with its own timing; the regulation follows their mean
export const needs = u => [smooth(0.05, 0.6, u), smooth(0.15, 0.75, u), smooth(0.25, 0.85, u)].map(x => 0.12 + 0.86 * x);
export const regAt = u => { const n = needs(u); return (n[0] + n[1] + n[2]) / 3; };
export const regIdx = r => Math.min(Math.floor(r * SDT.length), SDT.length - 1);

// ---------- C.3.2 HL cognitive evaluation theory: a reward, felt as controlling or informational (illustrative) ----------
export const MINI = [
  { name: "संज्ञानात्मक मूल्यांकन सिद्धांत", is: "पुरस्कार और फ़ीडबैक आंतरिक अभिप्रेरणा को कैसे बढ़ाते या घटाते हैं" },
  { name: "जैविक एकीकरण सिद्धांत", is: "निरंतरक पर बाह्य प्रेरक कैसे आंतरिक बनते हैं" },
  { name: "कारणता अभिविन्यास सिद्धांत", is: "लोगों की स्थायी प्रवृत्तियाँ: स्वायत्तता, नियंत्रण या निर्वैयक्तिक उन्मुखता" },
  { name: "मूल मनोवैज्ञानिक आवश्यकता सिद्धांत", is: "कल्याण स्वायत्तता, सक्षमता और संबद्धता की पूर्ति पर निर्भर करता है" },
  { name: "लक्ष्य-विषय सिद्धांत", is: "आंतरिक लक्ष्य (विकास, संबंध) कल्याण के लिए बाह्य लक्ष्यों (धन, छवि) से बेहतर हैं" },
  { name: "संबंध अभिप्रेरणा सिद्धांत", is: "स्वायत्तता का समर्थन करने वाले घनिष्ठ संबंध संबद्धता की आवश्यकता पूरी करते हैं" },
];
export const CET = { weeks: 12, reward: 4, start: 60, ctrl: 40, info: 78, tau: 1.6 };   // a 0–100 interest score
export const cet = (end, w) => w <= CET.reward ? CET.start : end + (CET.start - end) * Math.exp(-(w - CET.reward) / CET.tau);

// ---------- C.3.3 motivational climate: mastery (1) to performance (0); outcomes on a 0–100 scale (illustrative) ----------
export const OUTCOMES = [
  { name: "आनंद", lo: 40, hi: 85 }, { name: "आयास", lo: 45, hi: 85 },
  { name: "चिंता", lo: 75, hi: 30 }, { name: "खेल छोड़ने का इरादा", lo: 60, hi: 20 },
];
export const outcome = (o, m) => lerp(o.lo, o.hi, m);
export const climateAt = u => pingpong(u);

// ---------- C.4.1 multidimensional anxiety: the week before a match (illustrative, 0–1) ----------
export const AX = { t0: -7, t1: 1 };                              // days from the start of the match
export const cogA = t => t <= 0 ? 0.5 + 0.04 * (t - AX.t0) : 0.78 - 0.18 * Math.min(t, 1);
export const somA = t => t <= 0 ? 0.15 + 0.65 * Math.exp(t / 0.6) : 0.25 + 0.55 * Math.exp(-t / 0.12);
export const confA = t => 0.62;
export const dayAt = u => AX.t0 + (AX.t1 - AX.t0) * smooth(0.02, 0.92, u);

// ---------- C.4.1 drive theory P = H × D, and the inverted-U ----------
export const DRIVE = { expert: 0.85, novice: 0.25 };             // habit strength of the correct response (illustrative)
export const drive = (h, d) => h > 0.5 ? h * d : 0.55 - 0.45 * d;  // a novice’s dominant response is the wrong one
export const DRIVE_EX = { h: 0.8, d: 0.9 };                       // worked example
export const TASKS = [
  { name: "डार्ट फेंकना", opt: 0.3, w: 0.26, is: "सूक्ष्म और जटिल: निम्न इष्टतम" },
  { name: "बास्केटबॉल जंप शॉट", opt: 0.5, w: 0.3, is: "मिश्रित: मध्यम इष्टतम" },
  { name: "रग्बी टैकल", opt: 0.75, w: 0.34, is: "स्थूल और सरल: उच्च इष्टतम" },
];
export const invU = (t, a) => Math.exp(-(((a - t.opt) / t.w) ** 2));
export const arousalAt = u => 0.04 + 0.92 * pingpong(u);
export const ZONES = [[0, 'under-aroused'], [1, 'optimal'], [2, 'over-aroused']];

// ---------- C.4.1 catastrophe theory (Hardy and Fazey): performance against physiological arousal ----------
export const CAT = { peak: 0.68, drop: 0.12, back: 0.36, lowA: 0.5 };
export const calm = a => 0.12 + 0.68 * Math.exp(-(((a - CAT.lowA) / 0.32) ** 2));   // low cognitive anxiety: an inverted-U
export const upper = a => 0.1 + 0.9 * (a / CAT.peak) ** 1.5;      // high cognitive anxiety, arousal rising
export const lower = a => CAT.drop + 0.08 * a;                    // after the catastrophe
// one loop: arousal up the upper branch, the fall, on past it, then back down the lower branch until the recovery point
export function catPath(u) {
  const legs = [[0, 0.4], [0.4, 0.46], [0.46, 0.58], [0.58, 0.88], [0.88, 0.93], [0.93, 1]];
  const k = legs.findIndex(([a, b]) => u >= a && u < b), [a, b] = legs[Math.max(k, 0)], t = smooth(0, 1, (u - a) / (b - a));
  switch (k) {
    case 0: { const x = lerp(0.1, CAT.peak, t); return { a: x, p: upper(x), fall: false, leg: 'up' }; }
    case 1: return { a: CAT.peak, p: lerp(upper(CAT.peak), lower(CAT.peak), t * t), fall: true, leg: 'fall' };
    case 2: { const x = lerp(CAT.peak, 0.9, t); return { a: x, p: lower(x), fall: false, leg: 'past' }; }
    case 3: { const x = lerp(0.9, CAT.back, t); return { a: x, p: lower(x), fall: false, leg: 'down' }; }
    case 4: return { a: CAT.back, p: lerp(lower(CAT.back), upper(CAT.back), t), fall: false, leg: 'recover' };
    default: { const x = lerp(CAT.back, 0.1, t); return { a: x, p: upper(x), fall: false, leg: 'reset' }; }
  }
}

// ---------- C.4.1 IZOF (Hanin): each athlete's own zone on a 20–80 anxiety scale (hypothetical) ----------
export const IZ = { lo: 20, hi: 80 };
export const ATHLETES = [
  { name: "तीरंदाज़", zone: [24, 32] },
  { name: "धावक", zone: [40, 48] },
  { name: "पहलवान", zone: [56, 66] },
];
export const anxAt = u => IZ.lo + 4 + (IZ.hi - IZ.lo - 8) * pingpong(u);
export const inZone = (a, x) => x >= a.zone[0] && x <= a.zone[1];
export const IZ_EX = 45;

// ---------- C.4.2 coping: perceived demands against perceived resources ----------
export const DEMANDS = ["फ़ॉर्म में चल रहा प्रतिद्वंद्वी", "20 000 की भीड़", "चयन का एक स्थान दाँव पर"];
export const RESOURCES = ["फिटनेस", "अभ्यस्त खेल योजना", "प्रशिक्षक का सहयोग"];
export const COPE = [
  { name: "समस्या-केंद्रित", ex: "कमज़ोर कौशल पर अतिरिक्त अभ्यास, एक रणनीतिक योजना, समय प्रबंधन", acts: "तनाव के कारण पर ही" },
  { name: "भावना-केंद्रित", ex: "विश्रांति, श्वास, सकारात्मक आत्म-संवाद, पुनर्मूल्यांकन, दूसरों से सहारा", acts: "उससे उपजी भावनाओं पर" },
  { name: "परिहार", ex: "ध्यान हटाना: ध्यान भटकाव, एक विराम", acts: "कुछ देर के लिए हटकर" },
];
// the seesaw loop: three demands drop on, the beam tips to stress, a resource and coping bring it back level
export const SEESAW = { k: 0.1 };   // radians of tilt per unit of imbalance
export function balance(u) {
  const d = [0.08, 0.2, 0.32].map(t => smooth(t, t + 0.06, u)), r = [0.5, 0.62, 0.74].map(t => smooth(t, t + 0.06, u));
  const out = smooth(0.94, 1, u);
  return { d: d.map(x => x * (1 - out)), r: r.map(x => x * (1 - out)), tilt: d.reduce((a, b) => a + b, 0) - r.reduce((a, b) => a + b, 0) };
}

// ---------- C.4.2 HL matching coping to control ----------
export const STRESSORS = [
  { name: "एक कमज़ोर दूसरी सर्विस", ctrl: true },
  { name: "रेफ़री के निर्णय", ctrl: false },
  { name: "प्रतिद्वंद्वी की रणनीति न जानना", ctrl: true },
  { name: "मैच के दिन बारिश", ctrl: false },
];
export const fits = (s, problem) => s.ctrl === problem;          // the goodness-of-fit hypothesis

// ---------- C.5.1 goal setting: a 5000 m runner's goals ----------
export const RUN5K = { d: 5000, lap: 400, goal: 930 };            // goal time 15:30 (930 s)
export const LAPS = RUN5K.d / RUN5K.lap;                          // 12.5 laps
export const LAP_T = RUN5K.goal / LAPS;                           // 74.4 s a lap
export const KM_T = RUN5K.goal / (RUN5K.d / 1000);                // 186 s a kilometer
export const SPLITS = [74.0, 74.9, 74.6, 74.1, 74.8, 74.2, 74.5, 74.3, 74.9, 74.0, 74.4, 74.6];   // first 12 laps (hypothetical)
export const LEVELS = [
  { name: "परिणाम लक्ष्य", ex: "क्षेत्रीय फ़ाइनल जीतना", is: "परिणाम, दूसरों के विरुद्ध" },
  { name: "प्रदर्शन लक्ष्य", ex: `5000 m ${mmss(RUN5K.goal)} में दौड़ना`, is: "स्वयं के विरुद्ध तय किया मानक" },
  { name: "प्रक्रिया लक्ष्य", ex: "ढीले कंधे, 74–75 s के चक्कर", is: "प्रदर्शन करते समय क्या करना है" },
];
export const SMART = [['S', "विशिष्ट"], ['M', "मापने योग्य"], ['A', "प्राप्त करने योग्य"], ['R', "यथार्थवादी"], ['T', 'Time-bound']];

// ---------- C.5.1 HL the goal-setting paradox: harder goals help until commitment collapses (illustrative) ----------
export const GOAL = { knee: 0.7 };
export const commit = d => d <= GOAL.knee ? 1 : Math.max(1 - (d - GOAL.knee) / (1 - GOAL.knee) * 0.8, 0.2);
export const goalPerf = d => (0.3 + 0.6 * d) * commit(d);
export const diffAt = u => 0.05 + 0.9 * pingpong(u);

// ---------- C.5.2 HL imagery: PETTLEP, and the two perspectives ----------
export const PETTLEP = [
  ["भौतिक", "वास्तविक कौशल की मुद्रा और पोशाक में कल्पना कीजिए"], ["परिवेश", "असली स्थल की कल्पना करें, या वहाँ कल्पना करें"],
  ["कार्य", "अपने स्तर पर वास्तविक कौशल की कल्पना कीजिए"], ["समय", "असली गति जितनी ही गति से कल्पना कीजिए"],
  ["अधिगम", "कौशल सुधरने के साथ छवि को अद्यतन करें"], ["संवेग", "असली आयोजन की भावनाएँ महसूस करें"],
  ["दृष्टिकोण", "आंतरिक (अपनी आँखों से) या बाह्य (दर्शक के रूप में)"],
];
export const SHOT = { real: 4.2 };                                // a free-throw routine, seconds (hypothetical)
export const VIEWS = [{ name: "आंतरिक", is: "अपनी आँखों से: जो कोई देखता और महसूस करता" }, { name: "बाह्य", is: "स्वयं को देखते दर्शक के रूप में, जैसे किसी वीडियो में" }];
