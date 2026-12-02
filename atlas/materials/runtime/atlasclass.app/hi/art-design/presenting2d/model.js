// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "जाँच", skills: "2.A और 3.A", w: 20 },
  { key: 'B', name: "अभ्यास, प्रयोग और संशोधन", skills: "2.B और 3.B", w: 30 },
  { key: 'C', name: "सामग्री, प्रक्रियाएँ और विचार", skills: '2.C', w: 30 },
  { key: 'D', name: "2-D कौशल", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "7 मई 2027, रात 11:59 बजे ET";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "विचार दृश्य रूप से स्पष्ट", max: 250 },
  { key: 'materials', name: "प्रयुक्त सामग्री", max: 150 },
  { key: 'processes', name: "प्रयुक्त प्रक्रियाएँ", max: 250 },
  { key: 'digital', name: "डिजिटल औज़ार", max: 200 },
  { key: 'citation', name: "छवि का संदर्भ", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "प्रयुक्त सामग्री", max: 150 },
  { key: 'processes', name: "प्रयुक्त प्रक्रियाएँ", max: 350 },
  { key: 'digital', name: "डिजिटल औज़ार", max: 200 },
  { key: 'size', name: "आकार (ऊँचाई × चौड़ाई × गहराई, इंच में)", max: null },
  { key: 'citation', name: "छवि का संदर्भ", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "रात के बस-स्टॉप पर इंतज़ार करते अजनबियों का कटे काग़ज़ का कोलाज";
export const WEAK = {
  ideas: "एक बस-स्टॉप।",
  materials: "काग़ज़ और रंग।",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "इंतज़ार एक शांत रस्म की तरह, अजनबियों में साझा: हर आकृति अपनी रोशनी के घेरे में खड़ी है, और हर देह को चीरते बस-मार्ग उन्हें एक शहर में जोड़ते हैं।",
  materials: "कटे काग़ज़ के परिवहन-मानचित्र, पुराने बस-पास, पतला किया गौआश और काले मैट बोर्ड पर ग्रेफ़ाइट।",
  processes: "हर आकृति को मार्ग-मानचित्र से काटा ताकि मार्ग उसकी देह में से गुज़रें; आश्रय के लिए पासों की परतें लगाईं; पतले गौआश से रोशनी के घेरे ब्रश किए; ग्रेफ़ाइट से आश्रय की जाली खींची।",
  digital: "तैयार कृति की तस्वीर फ़ोन कैमरे से ली; मूल से मिलाने के लिए लेवल समायोजित किए। कोई जनरेटिव औज़ार नहीं।",
  citation: "मार्ग-मानचित्र: छपे सार्वजनिक परिवहन के नक़्शे, काटे और दोबारा जोड़े गए। सभी आकृतियाँ कलाकार ने खींचीं और काटीं।",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "सामग्री", def: "कला और डिज़ाइन की कृतियाँ बनाने में इस्तेमाल हुए भौतिक पदार्थ" },
  { key: 'processes', name: "प्रक्रियाएँ", def: "भौतिक और वैचारिक गतिविधियाँ, जिनमें कला और डिज़ाइन की कृतियाँ बनाने से जुड़े अनुप्रयोग भी शामिल हैं" },
  { key: 'ideas', name: "विचार", def: "कला और डिज़ाइन की कृतियाँ बनाने में इस्तेमाल हुई अवधारणाएँ (दृश्य रूप से या लेखन में स्पष्ट)" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "पहचान सकता है", "पहचान सकता है", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "बहुत कम या नहीं", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "मौजूद नहीं या अस्पष्ट", "उभरता हुआ और अविकसित", 'adequate', 'proficient', "अत्यधिक विकसित"];
export const RUB_C = ['', "प्रमाण बहुत कम या नहीं", "प्रमाण बहुत कम या नहीं", "स्पष्ट, पर अस्पष्ट या असंगत रूप से प्रदर्शित हो सकता है", 'evident', "स्पष्ट और संश्लेषण दर्शाता है"];
export const RUB_C_SHORT = ['', "बहुत कम या कुछ नहीं", "बहुत कम या कुछ नहीं", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "बहुत कम या कुछ नहीं", "बहुत कम या कुछ नहीं", "स्पष्ट, पर अस्पष्ट या असंगत रूप से प्रदर्शित", 'evident', "स्पष्ट और संश्लेषण दर्शाता है"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "लेखन तीनों को पहचानता है; अच्छे कौशल; संबंध स्पष्ट" },
  { written: 'missing', level: 4, text: "विचार वाले फ़ील्ड में केवल शीर्षक; अच्छे कौशल; संबंध स्पष्ट" },
  { written: 'identifies', level: 5, text: "लेखन तीनों को पहचानता है; उन्नत कौशल; संश्लेषण" },
  { written: 'unrelated', level: 3, text: "लेखन दूसरी कृतियों का वर्णन करता है; मध्यम कौशल" },
  { written: 'identifies', level: 3, text: "लेखन तीनों को पहचानता है; मध्यम कौशल; संबंध अस्पष्ट" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "तीनों को पहचानता है", missing: "विचार अनुपस्थित", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "सामग्री, प्रक्रियाओं और विचारों को पहचानता है", missing: "तीनों को नहीं पहचानता", unrelated: "कृतियों से पूरी तरह असंबंधित" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "वर्णन", text: "जो है उसे नाम दें: घटक, इंगित किए और सूचीबद्ध" },
  { key: 'analyze', name: "विश्लेषण", text: "घटक एक-दूसरे से कैसे क्रिया करते हैं: क्या किससे जुड़ता है" },
  { key: 'interpret', name: "व्याख्या", text: "व्यक्तिगत अनुभवों और दृष्टिकोणों पर आधारित समझ" },
  { key: 'evaluate', name: "मूल्यांकन", text: "प्रमाणों से कृति की तुलना विशिष्ट मानदंडों से करना" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "किसके द्वारा"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "एक लैंप: दूर का हिस्सा अँधेरा पड़ता है" : u < 0.4 ? "45° पर दो लैंप: समान रोशनी" : u < 0.64 ? `${PHOTO.tilt}° झुका: दूर का किनारा सिकुड़ता है (कीस्टोन)` : u < 0.74 ? "फिर लेंस के सामने सीधा" : "कृति के किनारों तक काटा गया";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "फ़ोकस से बाहर", "कंट्रास्ट और ब्योरे की कमी", 'distorted', "बहुत हल्का या गहरा", 'incomplete', 'ambiguous', "ध्यान भटकाने वाली पृष्ठभूमियाँ"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
