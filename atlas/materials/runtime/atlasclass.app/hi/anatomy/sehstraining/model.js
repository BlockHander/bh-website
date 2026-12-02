// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "हृदय-श्वसन सहनशक्ति", kind: 'health', is: "लंबे समय तक कार्यरत पेशियों को ऑक्सीजन पहुँचाना", test: "बहु-चरण फ़िटनेस परीक्षण", score: 9 },
  { key: 'strength', name: "पेशीय शक्ति", kind: 'health', is: "वह सबसे अधिक बल जो पेशी एक बार लगा सकती है", test: "एक-पुनरावृत्ति अधिकतम (1RM)", score: 6 },
  { key: 'mendure', name: "पेशीय सहनशक्ति", kind: 'health', is: "बिना थके संकुचन दोहराना", test: "60 s में पुश-अप या सिट-अप", score: 8 },
  { key: 'flex', name: "लचीलापन", kind: 'health', is: "किसी जोड़ पर गति का परास", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "शारीरिक संघटन", kind: 'health', is: "वसा और दुबले द्रव्यमान का हिस्सा", test: "त्वचा-वलन या जैव-विद्युत प्रतिबाधा", score: 7 },
  { key: 'agility', name: "चपलता", kind: 'skill', is: "नियंत्रण में रहते हुए तेज़ी से दिशा बदलना", test: "इलिनॉय चपलता दौड़", score: 8 },
  { key: 'balance', name: "तराजू", kind: 'skill', is: "द्रव्यमान केंद्र को आधार के ऊपर बनाए रखना", test: "स्टॉर्क स्टैंड", score: 6 },
  { key: 'coord', name: "समन्वय (coordination)", kind: 'skill', is: "शरीर के अंगों को सहजता से साथ-साथ चलाना", test: "बारी-बारी से हाथ से दीवार पर फेंकना", score: 7 },
  { key: 'power', name: "शक्ति", kind: 'skill', is: "तेज़ी से लगाई गई शक्ति (बल × चाल)", test: "ऊर्ध्वाधर कूद", score: 6 },
  { key: 'reaction', name: "प्रतिक्रिया समय", kind: 'skill', is: "उद्दीपन से प्रतिक्रिया के आरंभ तक का समय", test: "रूलर गिराना", score: 7 },
  { key: 'speed', name: "चाल", kind: 'skill', is: "शरीर या किसी अंग को तेज़ी से चलाना", test: "30 m की दौड़", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "विशिष्टता", is: "अनुकूलन प्रशिक्षण से मेल खाते हैं: ऊर्जा तंत्र, पेशियाँ और प्रयुक्त गतियाँ" },
  { key: 'prog', name: "प्रोग्रेशन", is: "शरीर के अनुकूलित होने पर भार धीरे-धीरे बढ़ाइए" },
  { key: 'over', name: "अतिभार", is: "शरीर की आदत से अधिक कठिन काम कीजिए, बारंबारता, तीव्रता या समय से" },
  { key: 'rev', name: "उत्क्रमणीयता", is: "प्रशिक्षण रोक दीजिए तो अनुकूलन खो जाते हैं (अप्रशिक्षण)" },
  { key: 'var', name: "विविधता", is: "सत्र बदलिए ताकि अभिप्रेरणा बनी रहे और अतिप्रयोग से बचा जाए" },
  { key: 'rec', name: "पुनरुद्धार", is: "अनुकूलन सत्रों के बीच के विश्राम में होता है" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "शुरुआत में", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "आठ सप्ताह बाद", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "बहुत हल्का: स्वास्थ्य-लाभ" }, { p: [0.6, 0.7], name: "हल्का: वायवीय आधार" }, { p: [0.7, 0.8], name: "मध्यम: वायवीय फ़िटनेस" },
  { p: [0.8, 0.9], name: "कठिन: लैक्टेट सीमा के आसपास" }, { p: [0.9, 1.0], name: "अधिकतम: अवायवीय, छोटे प्रयास" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "सतत", is: "20 मिनट या अधिक का स्थिर, मध्यम कार्य", f: () => 65 },
  { key: 'interval', name: "अंतराल", is: "नियोजित विश्राम के साथ कठिन कार्य-दौर: यहाँ 3 min कार्य, 2 min विश्राम", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "फ़ार्टलेक", is: "“गति-खेल”: विविध भूमि पर गति के अनियोजित परिवर्तन", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "शक्ति", reps: "6 या कम", load: "1RM का 85% या अधिक", sets: '2–6', rest: "2–5 मिनट" },
  { goal: "पेशीय वृद्धि", reps: '6–12', load: "1RM का 67–85%", sets: '3–6', rest: "30–90 s" },
  { goal: "पेशीय सहनशक्ति", reps: "12 या अधिक", load: "1RM का 67% या कम", sets: '2–3', rest: "30 s या कम" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["स्क्वैट", 'Push-ups', 'Step-ups', "तख़्ता", "बर्पी", "लंज", 'Sit-ups', "रस्सी कूद"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "सामान्य तैयारी", from: 0, to: 14, does: "अधिक आयतन, कम तीव्रता: वायवीय आधार और सामान्य शक्ति बनाइए" },
  { key: 'specp', name: "विशिष्ट तैयारी", from: 14, to: 26, does: "अधिक खेल-विशिष्ट कार्य; आयतन घटने लगने पर तीव्रता बढ़ती है" },
  { key: 'comp', name: "प्रतिस्पर्धा", from: 26, to: 46, does: "उच्च तीव्रता, कम आयतन; मुख्य आयोजन से पहले टेपर" },
  { key: 'trans', name: "संक्रमण", from: 46, to: 52, does: "सक्रिय विश्राम: शारीरिक और मानसिक रूप से रिकवर कीजिए" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "वार्म-अप", from: 0, to: 12 }, { key: 'main', name: "मुख्य सत्र", from: 12, to: 48 }, { key: 'cd', name: "कूल-डाउन", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "अप्रशिक्षित", hr: 70, sv: 72 },
  { key: 'trained', name: "सहनशक्ति-प्रशिक्षित", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "बच्चे और किशोर (5–17)", scale: 0.72, rx: `प्रतिदिन औसतन ${WHO.youth.daily} min मध्यम-से-तीव्र गतिविधि; सप्ताह में कम से कम ${WHO.youth.vigorousDays} दिन तीव्र तथा पेशी और अस्थि सुदृढ़ करने वाली गतिविधि` },
  { key: 'older', name: "वृद्ध वयस्क (65+)", scale: 0.96, rx: `वयस्कों की तरह, साथ में गिरने से बचाव के लिए सप्ताह में कम से कम ${WHO.older.balanceDays} दिन संतुलन और शक्ति का कार्य` },
  { key: 'chronic', name: "दीर्घकालिक रोग वाले वयस्क", scale: 1, rx: "पहले जाँच; कम से शुरू कीजिए और धीरे-धीरे आगे बढ़िए; यदि दवा हृदय गति बदलती हो तो तीव्रता RPE या बातचीत परीक्षण से" },
];
export const BORG = [6, 20];
