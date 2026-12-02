// Movement and levers: every number the pages quote and the figure draws. Anatomical terms are the standard ones
// (OpenStax Anatomy and Physiology 2e, ch. 1 and 9); levers are moments about a fulcrum. The stature distribution, the
// limb lengths and loads of the neck, calf-raise and biceps-curl levers are hypothetical, and the text says so; the
// saddle-height rule (0.883 × inseam) is a coaching rule of thumb. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { position: 16, planes: 15, flex: 16, abduct: 16, other: 15, squat: 8, anthro: 12, classes: 15, ma: 12, neck: 8, calf: 8, curl: 8 };
export const STILL = { position: 2, planes: 2, flex: 2, abduct: 2, other: 2.5, squat: 4, anthro: 3, classes: 1, ma: 3, neck: 2, calf: 2, curl: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const swing = u => Math.sin(Math.PI * u) ** 2;                     // 0 → 1 → 0 over one stretch: out and back
export const G = 9.8;
export const rad = d => d * Math.PI / 180;
const wave = (u, [lo, hi]) => { const v = Math.sin(2 * Math.PI * u); return v > 0 ? hi * v : -lo * v; };   // 0 → hi → 0 → lo → 0

// ---------- anatomical position and directional terms ----------
export const DIRS = [
  { key: 'supinf', pair: ["ऊर्ध्व", "अधो"], is: "सिर की ओर / पैरों की ओर", ex: "सिर छाती से ऊर्ध्व है" },
  { key: 'antpost', pair: ["अग्र", "पश्च"], is: "सामने की ओर / पीछे की ओर", ex: "उरोस्थि मेरुदंड से अग्र है" },
  { key: 'medlat', pair: ["अंतस्थ", "पार्श्व"], is: "मध्य रेखा की ओर / मध्य रेखा से दूर", ex: "पैर का अँगूठा छोटी उँगली से मध्यवर्ती है" },
  { key: 'proxdist', pair: ["समीपस्थ", "दूरस्थ"], is: "अंग के धड़ से जुड़ाव के अधिक पास / अधिक दूर", ex: "कोहनी कलाई से समीपस्थ है" },
];
export const MORE_DIRS = [["सतही / गहरा", "शरीर की सतह के अधिक पास / अधिक दूर"], ["पृष्ठीय / अधर", "पीठ / सामने (हाथ का: पृष्ठ भाग; पैर का: ऊपरी भाग)"], ["तल / हथेली की ओर", "पैर का तलवा / हाथ की हथेली"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "धनु तल", divides: "बाएँ और दाएँ", axis: "मध्य-पार्श्व (ललाट) अक्ष", moves: "फ़्लेक्शन और एक्सटेंशन, डॉर्सिफ़्लेक्शन और प्लांटर फ़्लेक्शन", ex: "दौड़ना, आगे की लुढ़की, बाइसेप्स कर्ल" },
  { key: 'frontal', name: "ललाट (कोरोनल) तल", divides: "आगे और पीछे", axis: "अग्र-पश्च (अनुदैर्ध्य) अक्ष", moves: "अब्डक्शन और एडक्शन, पार्श्व फ़्लेक्शन, इन्वर्शन और एवर्शन", ex: "कार्टव्हील, जंपिंग जैक" },
  { key: 'transverse', name: "अनुप्रस्थ (क्षैतिज) तल", divides: "ऊपरी और निचला", axis: "लंबवत (ऊर्ध्वाधर) अक्ष", moves: "घूर्णन, प्रोनेशन और सुपिनेशन, क्षैतिज अब्डक्शन और एडक्शन", ex: "चक्का फेंकने का घुमाव, गोल्फ़ स्विंग, पिरुएट" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "कंधे का वलन और प्रसरण", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "कोहनी का वलन और प्रसरण", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "घुटने का वलन और प्रसरण", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "पृष्ठीय वलन और तल वलन", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "वलन", is: "सैजिटल तल में जोड़ पर कोण घटाना (मोड़ना)" },
  { name: "एक्सटेंशन", is: "जोड़ पर कोण बढ़ाना (सीधा करना); हाइपरएक्सटेंशन शारीरिक स्थिति से आगे चला जाता है" },
  { name: "अपसारण", is: "ललाट तल में अंग को मध्य रेखा से दूर ले जाना" },
  { name: "अभिसारण", is: "किसी अंग को मध्य रेखा की ओर ले जाना" },
  { name: "घूर्णन", is: "किसी खंड की दीर्घ धुरी पर घूमना: अंतः (भीतर की ओर) या बाह्य (बाहर की ओर)" },
  { name: "परिभ्रमण", is: "फ़्लेक्शन, अब्डक्शन, एक्सटेंशन और एडक्शन को मिलाकर अंग के सिरे को वृत्त में घुमाना; अंग एक शंकु बनाता है" },
  { name: "पृष्ठीय वलन", is: "पैर के ऊपरी भाग को पिंडली की ओर लाना" },
  { name: "तल वलन", is: "पैर को पिंडली से दूर करना, जैसे पंजों के बल उठना" },
];
export const FRONTAL = [
  { key: 'armab', name: "कंधे का अपसारण और अभिसारण", range: [0, 160] },
  { key: 'legab', name: "कूल्हे का अपसारण और अभिसारण", range: [0, 45] },
  { key: 'neckrot', name: "सिर का घूर्णन (गर्दन पर)", range: [-70, 70] },
  { key: 'circum', name: "कंधे का परिभ्रमण", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "प्रोनेशन और सुपिनेशन", is: "अग्रबाहु को घुमाना ताकि हथेली नीचे (प्रोनेशन) या ऊपर (सुपिनेशन) की ओर हो; रेडियस अल्ना के ऊपर से गुज़रता है", range: [0, 180] },
  { key: 'inv', name: "अंतर्वर्तन और बहिर्वर्तन", is: "पैर के तलवे को अंदर (इन्वर्शन) या बाहर (एवर्शन) की ओर मोड़ना", range: [-25, 15] },
  { key: 'elev', name: "उत्थान और अवनमन", is: "कंधे की मेखला को ऊपर उठाना (कंधे उचकाना) और नीचे करना", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "तल वलन" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "बाएँ की ओर घूर्णन" : "दाएँ की ओर घूर्णन" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["पार्श्व वलन", "धड़ या गर्दन को बगल की ओर झुकाना"], ["क्षैतिज अपसारण / अभिसारण", "उठी हुई बाँह को अनुप्रस्थ तल में पीछे / आगे ले जाना"], ["प्रक्षेपण / अपाकर्षण", "कंधे की मेखला को आगे / पीछे ले जाना"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "कूल्हा", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "ग्लूटियस मैक्सिमस, हैमस्ट्रिंग (नीचे जाते समय उत्केंद्री, ऊपर आते समय संकेंद्री)" },
  { joint: "घुटना", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "क्वाड्रिसेप्स (नीचे जाते समय उत्केंद्री, ऊपर आते समय संकेंद्री)" },
  { joint: "टखना", down: 'dorsiflexion', up: "तल वलन", plane: 'sagittal', agonist: "गैस्ट्रोक्नेमियस और सोलियस (नीचे जाते समय उत्केंद्री, ऊपर आते समय संकेंद्री)" },
];

// ---------- HL: anthropometry (a hypothetical stature distribution) ----------
export const STAT = { mean: 170, sd: 9 };                                 // cm
export const Z = { 5: -1.645, 25: -0.674, 50: 0, 75: 0.674, 95: 1.645 };
export const PCTS = [5, 25, 50, 75, 95];
export const statureAt = p => STAT.mean + Z[p] * STAT.sd;
export const SEAT = { inseam: 80, k: 0.883 };
export const SEAT_CM = SEAT.inseam * SEAT.k;

// ---------- levers ----------
export const CLASSES = [
  { key: 'first', name: "प्रथम श्रेणी", order: "आलंब प्रयास और भार के बीच", body: "एटलांटो-ऑक्सिपिटल जोड़ पर सिर हिलाना; ट्राइसेप्स कोहनी को सीधा करता है", other: "एक सी-सॉ, कैंची" },
  { key: 'second', name: "द्वितीय श्रेणी", order: "भार आलंब और प्रयास के बीच", body: "पंजों के बल उठना (तल वलन)", other: "एक पहिया-गाड़ी, एक सरौता" },
  { key: 'third', name: "तृतीय श्रेणी", order: "प्रयास आलंब और भार के बीच", body: "बाइसेप्स कोहनी को मोड़ता है; शरीर के अधिकांश जोड़", other: "मछली पकड़ने की छड़, एक हॉकी स्टिक" },
];
export const MNEMONIC = "FLE 123: बीच में आलंब (Fulcrum), भार (Load) या प्रयास (Effort) होने से प्रथम, द्वितीय या तृतीय वर्ग का उत्तोलक बनता है";
// the sliding-fulcrum beam: load at one end, effort at the other
export const BEAM = { len: 12, load: 100, cm: 10 };                       // figure units; N; cm per unit
export const maAt = fx => (BEAM.len - fx) / fx;                           // effort arm / load arm
export const effortAt = fx => BEAM.load / maAt(fx);
export const fulcrumAt = u => 2 + 8 * swing(u);
// first class: the head on the neck (hypothetical)
export const NECK = { kg: 5, load: 2, effort: 4 };                         // kg; cm from the joint
export const NECK_W = NECK.kg * G, NECK_E = NECK_W * NECK.load / NECK.effort, NECK_MA = NECK.effort / NECK.load;
// second class: a calf raise on one foot (hypothetical)
export const CALF = { kg: 70, load: 12, effort: 17 };                      // cm from the ball of the foot
export const CALF_W = CALF.kg * G, CALF_E = CALF_W * CALF.load / CALF.effort, CALF_MA = CALF.effort / CALF.load;
// third class: a biceps curl (hypothetical)
export const CURL = { kg: 8, load: 35, effort: 4 };                        // cm from the elbow
export const CURL_W = CURL.kg * G, CURL_E = CURL_W * CURL.load / CURL.effort, CURL_MA = CURL.effort / CURL.load, CURL_SPEED = CURL.load / CURL.effort;
export const CURL_ANG = [10, 120];
export const curlAt = u => CURL_ANG[0] + (CURL_ANG[1] - CURL_ANG[0]) * swing(u);
