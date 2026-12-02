// Muscles and movement: every number the pages quote and the figure draws. Structure and mechanism are the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 10–11): the three muscle tissues, the muscle-to-sarcomere hierarchy, the
// sliding filament and cross-bridge cycle, twitch, summation and tetanus, the energy systems and the three lever
// classes. The twitch and tension traces and the energy curves are illustrations of the textbook pattern, and the
// text says so; the forearm lever's lengths and load are hypothetical. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { types: 12, hierarchy: 20, sarcomere: 8, crossbridge: 10, twitch: 16, energy: 16, lever: 8 };
export const STILL = { types: 1, hierarchy: 14, sarcomere: 4, crossbridge: 4, twitch: 15, energy: 12, lever: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the three muscle tissues; each squeezes on its own period (seconds), dividing RUN.types ----------
export const TYPES = [
  { key: 'skeletal', name: "कंकाल", cells: "लंबी, बेलनाकार, कई केंद्रक, रेखित", control: 'voluntary', where: "अस्थियों से जुड़ी", p: 2 },
  { key: 'cardiac', name: "हृदय", cells: "छोटी, शाखित, एक केंद्रक, रेखित, अंतर्विष्ट बिंबों से जुड़ी", control: 'involuntary', where: "हृदय की दीवार", p: 1 },
  { key: 'smooth', name: "अरेखित", cells: "तर्कु के आकार की, एक केंद्रक, रेखित नहीं", control: 'involuntary', where: "खोखले अंगों और वाहिकाओं की दीवारें", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "पेशी", is: "पूरी पेशी, बाह्य-पेशीकला से लिपटी, कंडराओं में पतली होती हुई" },
  { key: 'fascicle', name: "पेशी बंडल", is: "तंतुओं का एक समूह, पेशी-बंडल-आवरण से लिपटा" },
  { key: 'fiber', name: "पेशी तंतु", is: "एक कोशिका, तंतु-आवरण से लिपटी: लंबी, कई केंद्रकों वाली" },
  { key: 'myofibril', name: "पेशी तंतुक", is: "सार्कोमियरों की शृंखला; हर तंतु में सैकड़ों से हज़ारों भरे होते हैं" },
  { key: 'sarcomere', name: "सार्कोमियर", is: "संकुचन की इकाई, Z बिंब से Z बिंब तक" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "Ca²⁺ ट्रोपोनिन से जुड़ता है; ट्रोपोमायोसिन एक्टिन के बंधन स्थल खोल देता है" },
  { key: 'attach', say: "ऊर्जित मायोसिन शीर्ष एक्टिन से जुड़ता है: एक क्रॉस-सेतु" },
  { key: 'stroke', say: "शक्ति स्ट्रोक: शीर्ष घूमता है, एक्टिन को केंद्र की ओर खींचता है; ADP और फॉस्फेट निकल जाते हैं" },
  { key: 'detach', say: "ATP शीर्ष से जुड़ता है और वह एक्टिन को छोड़ देता है" },
  { key: 'cock', say: "ATP टूटकर ADP और फॉस्फेट बनता है: शीर्ष अगले स्ट्रोक के लिए फिर तैयार होता है" },
];
export const STEP = 1 / STEPS.length;
export const stepAt = u => Math.min(Math.floor(u / STEP), STEPS.length - 1);

// ---------- twitch, summation, tetanus (an illustrative trace over 1 s) ----------
// one twitch: latent period, contraction, relaxation. Tension saturates as twitches overlap.
export const TW = { latent: 0.01, tau: 0.04 };
export const twitch = t => { const x = (t - TW.latent) / TW.tau; return x > 0 ? x * Math.exp(1 - x) : 0; };
export const STIM = [0.05, 0.27, 0.46, 0.52, 0.58, ...Array.from({ length: 14 }, (_, i) => 0.7 + 0.018 * i)];
const sat = S => 1.6 * S / (S + 0.6);
export const tensionAt = t => sat(STIM.reduce((a, s) => a + twitch(t - s), 0)) / sat(1);
export const phaseAt = t => t < 0.42 ? "एकल ऐंठनें: हर एक अगली से पहले शिथिल हो जाती है" : t < 0.66 ? "तरंग योग: शिथिल होने से पहले आया उद्दीपन जुड़ जाता है" : "टिटेनस: उद्दीपन इतने तेज़ कि तनाव स्थिर बना रहता है";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "संचित ATP", lasts: "कुछ सेकंड", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "क्रिएटिन फॉस्फेट", lasts: "लगभग 10 से 15 सेकंड", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "अवायवीय ग्लाइकोलिसिस", lasts: "एक-दो मिनट तक; लैक्टेट बनाता है", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "ऑक्सी श्वसन", lasts: "जब तक ऑक्सीजन और ईंधन रहे", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30 से 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "आलंब प्रयास और भार के बीच", ex: "एटलस कशेरुका पर सिर का हिलना" },
  { cls: 'Second class', order: "भार आलंब और प्रयास के बीच", ex: "पंजों के बल उठना: पंजे का अग्र भाग आलंब है" },
  { cls: 'Third class', order: "प्रयास आलंब और भार के बीच", ex: "द्विशिरस्क कोहनी मोड़ती है; शरीर में सबसे आम" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
