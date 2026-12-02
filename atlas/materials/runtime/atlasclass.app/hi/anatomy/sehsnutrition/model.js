// Nutrition and energy systems: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 24 and 26: body water, daily water balance, energy per gram, ATP yields);
// fuelling guidance is the joint sports-nutrition position stand (Thomas, Erdman and Burke, ACSM/AND/DC, 2016);
// the energy-system shares are the approximate values reviewed by Gastin (Sports Medicine, 2001). The athlete's
// weigh-in, meal, step test and oxygen trace are hypothetical, and the text says so; the glycogen and gut scenes are
// illustrations of the textbook pattern. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { body: 16, balance: 16, sweat: 12, cell: 16, macros: 15, gut: 12, glycogen: 14, atp: 12, glyco: 15, aerobic: 12, share: 16, lactate: 14, epoc: 16 };
export const STILL = { body: 15, balance: 13, sweat: 10, cell: 6, macros: 13, gut: 5, glycogen: 12.5, atp: 3.6, glyco: 11, aerobic: 5, share: 7.5, lactate: 11, epoc: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
// a number for the text: fixed places, a real minus
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- body water: a hypothetical 70 kg adult, about 60% water; two thirds inside cells ----------
export const BM = 70, TBW_FRAC = 0.6;
export const TBW = BM * TBW_FRAC, ICF = TBW * 2 / 3, ECF = TBW / 3, PLASMA = ECF * 0.2, ISF = ECF - PLASMA;
export const COMPART = [
  { key: 'icf', name: "कोशिकाद्रव्यी द्रव", L: ICF, is: "कोशिकाओं के भीतर: शरीर के जल का दो-तिहाई" },
  { key: 'isf', name: "अंतरालीय द्रव", L: ISF, is: "कोशिकाओं को नहलाता हुआ: अधिकांश बाह्यकोशिकीय द्रव" },
  { key: 'plasma', name: "रक्त प्लाज़्मा", L: PLASMA, is: "रक्त का द्रव भाग: पसीना सबसे पहले इसी से खिंचता है" },
  { key: 'solids', name: "बाकी सब कुछ", L: BM - TBW, is: "प्रोटीन, वसा, अस्थि खनिज (kg में, लीटर में नहीं)" },
];

// ---------- daily water balance at rest (OpenStax A&P 2e, fig. 26.9), mL per day ----------
export const IN = [
  { key: 'drink', name: "पेय", mL: 1500 }, { key: 'food', name: "भोजन में जल", mL: 750 }, { key: 'metab', name: "चयापचयी जल", mL: 250 },
];
export const OUT = [
  { key: 'urine', name: "मूत्र", mL: 1500 }, { key: 'insens', name: "त्वचा और फेफड़े (अदृश्य)", mL: 700 }, { key: 'sweatd', name: "पसीना", mL: 200 }, { key: 'feces', name: "मल", mL: 100 },
];
export const IN_TOT = IN.reduce((a, x) => a + x.mL, 0), OUT_TOT = OUT.reduce((a, x) => a + x.mL, 0);
export const pct = (x, tot) => Math.round(100 * x / tot);

// ---------- sweat rate from a weigh-in (hypothetical run) ----------
// sweat lost = mass lost + fluid drunk − urine passed (1 kg of body mass ≈ 1 L of water)
export const RUNW = { pre: 70.0, post: 68.8, drink: 0.75, urine: 0.15, hours: 1.5, naSweat: 40 };
export const MASS_LOSS = RUNW.pre - RUNW.post;
export const SWEAT_L = MASS_LOSS + RUNW.drink - RUNW.urine;
export const SWEAT_RATE = SWEAT_L / RUNW.hours;
export const LOSS_PCT = 100 * MASS_LOSS / RUNW.pre;
export const NA_MMOL = RUNW.naSweat * SWEAT_L, NA_MG = NA_MMOL * 23;   // sodium: 23 mg per mmol
export const REPLACE = [1.25, 1.5];                                    // L to drink per kg lost, after exercise
export const DEHYD_PCT = 2;                                            // % of body mass lost: endurance performance falls
export const sweatAt = u => smooth(0.06, 0.7, u) * (1 - smooth(0.86, 0.98, u));   // share of the run done, for the figure

// ---------- plasma sodium and a cell's volume (an ideal osmometer: volume ∝ 1 / outside concentration) ----------
export const NA = { normal: 140, lo: 135, hi: 145, severe: 125, dehyd: 150 };
export const naAt = u => NA.normal + (NA.dehyd - NA.normal) * Math.sin(Math.PI * smooth(0.06, 0.44, u)) - (NA.normal - NA.severe) * Math.sin(Math.PI * smooth(0.56, 0.94, u));
export const cellVol = na => NA.normal / na;

// ---------- macronutrients: energy per gram; a hypothetical meal ----------
export const KJ_PER_KCAL = 4.184;
export const MACROS = [
  { key: 'carb', name: "कार्बोहाइड्रेट", kcal: 4, kJ: 17, store: "पेशी और यकृत में ग्लाइकोजन; रक्त ग्लूकोज़", use: "कठिन व्यायाम का मुख्य ईंधन" },
  { key: 'fat', name: "वसा", kcal: 9, kJ: 37, store: "वसा ऊतक और पेशी में ट्राइग्लिसराइड", use: "विश्राम में और लंबे, हल्के व्यायाम में मुख्य ईंधन" },
  { key: 'protein', name: "प्रोटीन", kcal: 4, kJ: 17, store: "ईंधन के रूप में कोई भंडार नहीं: पेशियाँ और एंज़ाइम", use: "वृद्धि और मरम्मत; ऊर्जा का छोटा हिस्सा" },
];
export const MEAL = { carb: 80, fat: 20, protein: 30 };                // grams (hypothetical pasta meal)
export const mealKcal = k => MEAL[k] * MACROS.find(m => m.key === k).kcal;
export const MEAL_KCAL = MACROS.reduce((a, m) => a + mealKcal(m.key), 0);
export const MEAL_KJ = MEAL_KCAL * KJ_PER_KCAL;
export const GRAM_CUBE = 10;                                           // one cube in the figure = 10 g

// ---------- micronutrients (HL) ----------
export const MICRO = [
  { key: 'iron', name: "लोहा", role: "हीमोग्लोबिन और मायोग्लोबिन में: ऑक्सीजन ले जाता है", low: "रक्ताल्पता: थकान, कम सहनशक्ति" },
  { key: 'calcium', name: "कैल्शियम", role: "अस्थि का खनिज; पेशी संकुचन", low: "कमज़ोर हड्डियाँ; तनाव अस्थिभंग" },
  { key: 'vitd', name: "विटामिन D", role: "कैल्शियम का अवशोषण; अस्थि और पेशी का स्वास्थ्य", low: "कमज़ोर हड्डियाँ; धूप में त्वचा में बनता है" },
  { key: 'vitb', name: "B विटामिन", role: "ऊर्जा मुक्त करने में सहएंज़ाइम (नायसिन से NAD, राइबोफ़्लेविन से FAD)", low: "बिगड़ा हुआ ऊर्जा चयापचय" },
  { key: 'antiox', name: "विटामिन C और E", role: 'antioxidants', low: "अधिक मात्रा के सप्लीमेंट प्रशिक्षण के लाभ घटा सकते हैं" },
];

// ---------- fuelling guidelines (Thomas, Erdman and Burke 2016), per kg of body mass ----------
export const ATH = 70;                                                 // kg, the hypothetical athlete
export const CARB_DAY = [
  { load: "हल्का (कम तीव्रता या कौशल)", g: [3, 5] }, { load: "मध्यम (दिन में लगभग 1 घंटा)", g: [5, 7] },
  { load: "उच्च (दिन में 1 से 3 घंटे, मध्यम से उच्च)", g: [6, 10] }, { load: "बहुत उच्च (दिन में 4 से 5 घंटे से अधिक)", g: [8, 12] },
];
export const LOADING = { g: [10, 12], hours: [36, 48], event: 90 };   // g/kg/day for 36–48 h before events over 90 min
export const LOAD_G = LOADING.g[0] * ATH, LOAD_KCAL = LOAD_G * 4;
export const PRE = { g: [1, 4], h: [1, 4] };                           // pre-event meal, g/kg, 1–4 h before
export const DURING = { g: [30, 60], long: 90, longH: 2.5 };           // g per hour; up to 90 g/h past 2.5 h
export const RECOVER = { g: [1.0, 1.2], h: 4 };                        // g/kg/h for the first 4 h
export const PROTEIN = { day: [1.2, 2.0], dose: 0.3 };                 // g/kg/day; g/kg per dose after exercise
export const PROT_DOSE = PROTEIN.dose * ATH;
// muscle glycogen relative to a normal diet over the week before a race (illustrative)
// days into the race week (race on day 7): taper training on a normal diet, then 36 h of loading
export const DAYS = 7, LOAD_FROM = DAYS - LOADING.hours[0] / 24, PEAK_X = 1.8;
export const glyAt = d => d < LOAD_FROM ? 1 - 0.12 * Math.sin(Math.PI * d / LOAD_FROM) ** 2 : 1 + (PEAK_X - 1) * smooth(LOAD_FROM, DAYS, d);
export const carbAt = d => d < LOAD_FROM ? "प्रतिदिन 5–7 g/kg" : `प्रतिदिन ${LOADING.g[0]}–${LOADING.g[1]} g/kg`;

// ---------- ATP and the ATP–CP system ----------
export const ATP_STORE_S = 2;                                          // seconds of all-out work from stored ATP
export const PCR_S = [8, 10];                                          // seconds of all-out work from PCr
export const PCR_HALF = 30, PCR_FULL = 3;                              // s to restore half; min to restore nearly all
export const ATP_STEPS = [
  { key: 'split', say: "ATP → ADP + Pi: सिरे का फ़ॉस्फ़ेट टूटता है और ऊर्जा मायोसिन शीर्ष को चलाती है" },
  { key: 'pcr', say: "PCr + ADP → ATP + Cr: फ़ॉस्फ़ोक्रिएटिन अपना फ़ॉस्फ़ेट ADP को देता है (क्रिएटिन काइनेज़)" },
  { key: 'again', say: "ATP फिर से, टूटने के लिए तैयार" },
];
export const atpStep = u => u < 0.4 ? 0 : u < 0.8 ? 1 : 2;

// ---------- anaerobic glycolysis ----------
export const GLY = { net: 2, fromGlycogen: 3, made: 4, used: 2 };
export const GLY_STEPS = [
  { key: 'glucose', short: "ग्लूकोज़: 6 कार्बन", say: "ग्लूकोज़ (6 कार्बन) सार्कोप्लाज़्म में ग्लाइकोलिसिस में प्रवेश करता है" },
  { key: 'split', short: "2 ATP खर्च; शर्करा टूटती है", say: "2 ATP खर्च होते हैं; शर्करा 3-कार्बन के दो आधे भागों में टूटती है" },
  { key: 'pyruvate', short: "4 ATP बने: 2 पायरूवेट", say: "4 ATP बनते हैं: 2 पाइरूवेट, शुद्ध लाभ 2 ATP" },
  { key: 'lactate', short: "पायरूवेट → लैक्टेट (O₂ के बिना)", say: "पर्याप्त ऑक्सीजन के बिना पाइरूवेट लैक्टेट बन जाता है, जिससे NAD⁺ मुक्त होकर ग्लाइकोलिसिस चलता रहता है" },
];
export const glyStep = u => Math.min(Math.floor(u * GLY_STEPS.length), GLY_STEPS.length - 1);

// ---------- the aerobic system ----------
export const AERO = { glucose: "30 से 32", palmitate: 106 };
export const AERO_STAGES = [
  { key: 'link', name: "संयोजक अभिक्रिया", where: "माइटोकॉन्ड्रियल आधात्री", does: "पायरूवेट → ऐसीटिल CoA, CO₂ छोड़ते हुए" },
  { key: 'krebs', name: "क्रेब्स चक्र", where: "माइटोकॉन्ड्रियल आधात्री", does: "ऐसीटिल समूह → CO₂; NADH और FADH₂ हाइड्रोजन आगे ले जाते हैं" },
  { key: 'etc', name: "इलेक्ट्रॉन परिवहन शृंखला", where: "भीतरी झिल्ली (क्रिस्टी)", does: "अधिकांश ATP यहीं बनता है; ऑक्सीजन इलेक्ट्रॉन लेती है और जल बनाती है" },
  { key: 'beta', name: "बीटा-ऑक्सीकरण", where: "माइटोकॉन्ड्रियल आधात्री", does: "वसा अम्ल कटकर क्रेब्स चक्र के लिए ऐसीटिल CoA बनते हैं" },
];

// ---------- the share of energy from aerobic and anaerobic systems in all-out efforts (Gastin 2001, approx.) ----------
export const GASTIN = [[10, 6], [15, 12], [20, 18], [30, 27], [45, 37], [60, 45], [75, 51], [90, 56], [120, 63], [180, 73], [240, 79]];
export const aerobicPct = t => {
  const G = GASTIN; if (t <= G[0][0]) return G[0][1] * t / G[0][0];
  for (let i = 1; i < G.length; i++) if (t <= G[i][0]) return G[i - 1][1] + (G[i][1] - G[i - 1][1]) * (t - G[i - 1][0]) / (G[i][0] - G[i - 1][0]);
  return G[G.length - 1][1];
};
export const CROSS = (() => { const G = GASTIN, i = G.findIndex(g => g[1] >= 50); return G[i - 1][0] + (50 - G[i - 1][1]) * (G[i][0] - G[i - 1][0]) / (G[i][1] - G[i - 1][1]); })();
export const SPAN = 240;
export const WORKED_T = 50;                                            // a hypothetical 50 s all-out effort
export const SYSTEMS = [
  { key: 'atpcp', name: "ATP–CP", fuel: 'phosphocreatine', rate: 'fastest', lasts: "लगभग 10 s", by: "कोई नहीं: लैक्टेट नहीं", ex: "100 m की दौड़, एक कूद, एक फेंक" },
  { key: 'lactic', name: "अवायवीय ग्लाइकोलिसिस", fuel: "ग्लाइकोजन और ग्लूकोज़", rate: 'fast', lasts: "लगभग 10 s से 2 मिनट", by: "लैक्टेट और H⁺", ex: "400 m, 100 m की तैराकी" },
  { key: 'aerobic', name: "वायवीय", fuel: "ग्लाइकोजन, ग्लूकोज़, वसा (कुछ प्रोटीन)", rate: 'slowest', lasts: "मिनटों से घंटों तक", by: "CO₂ और जल", ex: "मैराथन, एक लंबी साइकिल सवारी" },
];

// ---------- HL: lactate inflection point from a step test (hypothetical runner) ----------
export const STAGES = [8, 9, 10, 11, 12, 13, 14, 15, 16];             // km/h, one stage each
export const lacAt = v => 0.9 + 0.08 * Math.exp(0.55 * (v - 8));       // blood lactate, mmol/L
export const LAC = STAGES.map(v => +lacAt(v).toFixed(1));
export const LIP_RISE = 1;                                             // one rule: first stage ≥ 1 mmol/L above baseline
export const LIP_I = LAC.findIndex(l => l >= LAC[0] + LIP_RISE), LIP_V = STAGES[LIP_I];
export const OBLA = 4, OBLA_V = 8 + Math.log((OBLA - 0.9) / 0.08) / 0.55;

// ---------- HL: oxygen deficit and EPOC (hypothetical 6 min of steady running) ----------
export const OX = { rest: 0.3, steady: 2.5, t0: 1, t1: 7, tauOn: 0.5, fast: 0.85, tauF: 0.5, tauS: 5, end: 24 };
export const vo2At = t => {
  const { rest, steady, t0, t1, tauOn, fast, tauF, tauS } = OX;
  if (t < t0) return rest;
  const on = tm => rest + (steady - rest) * (1 - Math.exp(-(tm - t0) / tauOn));
  if (t < t1) return on(t);
  const d = on(t1) - rest, x = t - t1;
  return rest + d * (fast * Math.exp(-x / tauF) + (1 - fast) * Math.exp(-x / tauS));
};
export const needAt = t => t >= OX.t0 && t < OX.t1 ? OX.steady : OX.rest;
const integ = (g, a, b, n = 4000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h) * h; return s; };
export const DEFICIT = integ(t => OX.steady - vo2At(t), OX.t0, OX.t1);
export const EPOC = integ(t => vo2At(t) - OX.rest, OX.t1, OX.end);
export const EPOC_FAST = integ(t => (vo2At(OX.t1) - OX.rest) * OX.fast * Math.exp(-(t - OX.t1) / OX.tauF), OX.t1, OX.end);
export const EPOC_SLOW = EPOC - EPOC_FAST;
export const epocPhase = t => t < OX.t0 ? 'rest' : t < OX.t0 + 2 * OX.tauOn ? "ऑक्सीजन की कमी: ग्रहण ज़रूरत से पीछे" : t < OX.t1 ? "स्थिर अवस्था: ग्रहण ज़रूरत के बराबर" : t < OX.t1 + 3 * OX.tauF ? "EPOC, तेज़ घटक: PCr और मायोग्लोबिन का O₂ बहाल" : "EPOC, धीमा घटक: लैक्टेट साफ़ होता है, ऊष्मा और हृदय गति घटती है";
