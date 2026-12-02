// Foundations of American democracy: every number the pages quote and the figure draws. Constitutional rules and
// historical dates are the real ones (archives.gov transcripts; ratification dates from the Senate Manual); the
// factions of the Federalist 10 figure, and its counts, are a made-up illustration and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { contract: 18, models: 12, fac: 16, articles: 15, compromise: 14, ratify: 20, checks: 25, amend: 16, levels: 18, grants: 18, implied: 14, commerce: 16, cake: 16 };
export const STILL = { contract: 7.5, models: 1.6, fac: 11, articles: 13.5, compromise: 9, ratify: 15, checks: 6.5, amend: 13, levels: 12, grants: 2.8, implied: 9, commerce: 13.5, cake: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the thirteen states, in the order they ratified (Senate Manual), with their first House seats ----------
// seats: Article I, Section 2, clause 3, the House 'until such enumeration shall be made'. vote: convention, for–against,
// given only where sources agree.
export const STATES = [
  { name: "डेलावेयर", ab: 'DE', date: [1787, 12, 7], seats: 1, vote: 'unanimous' },
  { name: "पेंसिल्वेनिया", ab: 'PA', date: [1787, 12, 12], seats: 8, vote: '46–23' },
  { name: "न्यू जर्सी", ab: 'NJ', date: [1787, 12, 18], seats: 4, vote: 'unanimous' },
  { name: "जॉर्जिया", ab: 'GA', date: [1788, 1, 2], seats: 3, vote: 'unanimous' },
  { name: "कनेक्टिकट", ab: 'CT', date: [1788, 1, 9], seats: 5, vote: '128–40' },
  { name: "मैसाचुसेट्स", ab: 'MA', date: [1788, 2, 6], seats: 8, vote: '187–168' },
  { name: "मैरीलैंड", ab: 'MD', date: [1788, 4, 28], seats: 6, vote: '63–11' },
  { name: "साउथ कैरोलाइना", ab: 'SC', date: [1788, 5, 23], seats: 5, vote: '149–73' },
  { name: "न्यू हैम्पशायर", ab: 'NH', date: [1788, 6, 21], seats: 3, vote: '57–47' },
  { name: "वर्जीनिया", ab: 'VA', date: [1788, 6, 25], seats: 10, vote: '89–79' },
  { name: "न्यूयॉर्क", ab: 'NY', date: [1788, 7, 26], seats: 6, vote: '30–27' },
  { name: "नॉर्थ कैरोलाइना", ab: 'NC', date: [1789, 11, 21], seats: 5, vote: null },
  { name: "रोड आइलैंड", ab: 'RI', date: [1790, 5, 29], seats: 1, vote: '34–32' },
];
export const MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
export const dateStr = ([y, m, d]) => `${MONTHS[m - 1]} ${d}, ${y}`;
// months since 1 December 1787, for the timeline
const T0 = Date.UTC(1787, 11, 1), MO = 30.4375 * 864e5;
export const monthsOf = ([y, m, d]) => (Date.UTC(y, m - 1, d) - T0) / MO;
export const NEED = 9;                                           // Article VII
export const NINTH = STATES[NEED - 1];
export const HOUSE0 = STATES.reduce((a, s) => a + s.seats, 0); // 65
export const SENATE0 = 2 * STATES.length;                        // 26
export const SPAN = 30;                                          // the timeline, in months
// the ratify scene: a cursor sweeps the months; each state drops in on its date
export const ratMonth = u => SPAN * smooth(0.04, 0.86, u);
export const ratCount = u => STATES.filter(s => monthsOf(s.date) <= ratMonth(u)).length;

// ---------- 1.4 the Articles: an amendment needs all thirteen legislatures (Article XIII) ----------
// The figure replays the 1781 impost: twelve states agree, Rhode Island refuses (November 1782), and it fails.
export const ART = { need: 13, laws: 9, holdout: "रोड आइलैंड" };
export const artYes = u => Math.min(artVoted(u), 12);   // Rhode Island votes last, and no
export const artVoted = u => Math.floor(smooth(0.08, 0.76, u) * 13.999);   // states that have voted, 0..13

// ---------- 1.5 the Great Compromise ----------
export const compU = u => ({ house: smooth(0.06, 0.4, u), senate: smooth(0.44, 0.62, u), out: smooth(0.9, 1, u) });

// ---------- 1.6 checks and balances, one at a time ----------
// from, to: towers (house, senate, pres, court); vote: what it takes
export const CHECKS = [
  { key: 'veto', name: "वीटो", from: 'pres', to: 'congress', vote: "केवल राष्ट्रपति", text: "राष्ट्रपति कांग्रेस द्वारा पारित विधेयक पर वीटो करता है (अनुच्छेद I, खंड 7)।" },
  { key: 'override', name: "ओवरराइड", from: 'congress', to: 'pres', vote: "प्रत्येक सदन के दो-तिहाई", text: "दोनों सदनों के दो-तिहाई सदस्य वीटो के बावजूद विधेयक पारित कर देते हैं।" },
  { key: 'confirm', name: "पुष्टि", from: 'senate', to: 'court', vote: "सीनेट का बहुमत", text: "राष्ट्रपति न्यायाधीशों को नामित करता है; सीनेट उनकी पुष्टि करती है या उन्हें अस्वीकार कर देती है (अनुच्छेद II, खंड 2)।" },
  { key: 'review', name: "न्यायिक समीक्षा", from: 'court', to: 'congress', vote: "न्यायालय का बहुमत", text: "सर्वोच्च न्यायालय किसी कानून को असंवैधानिक ठहराकर रद्द कर देता है (Marbury v. Madison, 1803)।" },
  { key: 'impeach', name: "महाभियोग", from: 'house', to: 'pres', vote: "हाउस में बहुमत; हटाने के लिए सीनेट में दो-तिहाई", text: "हाउस बहुमत से महाभियोग लगाता है; सीनेट मुकदमा चलाती है, और उपस्थित सीनेटरों के दो-तिहाई दोषी ठहराकर पद से हटा देते हैं।" },
];
export const CHECK_RUN = RUN.checks / CHECKS.length;
export const checkAt = s => { const c = clk(s, 'checks') % RUN.checks, k = Math.floor(c / CHECK_RUN); return { k, u: (c - k * CHECK_RUN) / CHECK_RUN }; };

// ---------- 1.6 Article V ----------
export const AMEND = { propose: 2 / 3, ratify: 3 / 4, states: 50, ratified: 27 };
export const NEED_STATES = Math.ceil(AMEND.ratify * AMEND.states);   // 38
export const amendU = u => ({ prop: smooth(0.05, 0.3, u), path: smooth(0.32, 0.44, u), states: u > 0.92 ? 0 : Math.floor(smooth(0.46, 0.84, u) * NEED_STATES + 1e-9) });

// ---------- 1.3 Federalist 10: extend the sphere (an illustration: invented counts) ----------
// one faction of 22 people keeps its size; the republic grows from 40 people in 3 factions to 180 in 12
export const FAC = { small: [22, 11, 7], large: [22, 18, 17, 16, 15, 15, 14, 14, 13, 12, 12, 12] };
export const FAC_N = { small: FAC.small.reduce((a, b) => a + b), large: FAC.large.reduce((a, b) => a + b) };
export const facW = u => smooth(0.18, 0.55, u) * (1 - smooth(0.86, 1, u));      // 0 small → 1 large
export const facSizes = w => FAC.large.map((n, i) => Math.round((FAC.small[i] || 0) + (n - (FAC.small[i] || 0)) * w));
export const facShare = w => { const s = facSizes(w); return s[0] / s.reduce((a, b) => a + b); };

// ---------- 1.2 three models: influence travelling to policy ----------
export const MODELS = [
  { key: 'part', name: "सहभागी", who: "नागरिकों की व्यापक भागीदारी" },
  { key: 'plur', name: "बहुलवादी", who: "प्रभाव के लिए प्रतिस्पर्धा करते समूह" },
  { key: 'elite', name: "अभिजन", who: "धन और शिक्षा वाले कुछ लोग" },
];
export const TOKEN_P = 3;                              // seconds per wave of influence; divides RUN.models

// ---------- 1.1 the social contract: consent given, government formed, abused, altered ----------
export const contractU = u => ({ give: smooth(0.02, 0.26, u), abuse: smooth(0.5, 0.6, u), withdraw: smooth(0.66, 0.82, u), reset: smooth(0.88, 1, u) });
export const contractStep = u => u < 0.28 ? "शासित सहमति देते हैं: सरकार का गठन होता है" : u < 0.5 ? "सरकार उनके अधिकारों की रक्षा करती है" : u < 0.66 ? "सरकार इन उद्देश्यों के लिए विनाशकारी बन जाती है" : u < 0.88 ? "लोग इसे बदल सकते हैं या समाप्त कर सकते हैं" : "और नई सरकार स्थापित कर सकते हैं";

// ---------- 1.7 the division of powers ----------
export const POWERS = {
  exclusive: ["मुद्रा ढालना", "युद्ध की घोषणा करना", "संधियाँ करना", "अंतरराज्यीय और विदेशी वाणिज्य का विनियमन करना"],
  concurrent: ['tax', "धन उधार लेना", "कानून बनाना और लागू करना", "न्यायालय स्थापित करना"],
  reserved: ["चुनाव कराना", "स्थानीय सरकारें स्थापित करना", "राज्य के भीतर के वाणिज्य को विनियमित करना", "पुलिस शक्तियाँ: स्वास्थ्य, सुरक्षा, विद्यालय"],
};
export const levelsU = u => smooth(0.05, 0.55, u) * (1 - smooth(0.88, 1, u));

// ---------- 1.7 fiscal federalism: three ways the national government moves states ----------
export const GRANTS = [
  { key: 'categorical', name: "श्रेणीबद्ध अनुदान", money: true, strings: 'tight', text: "शर्तों के साथ, किसी सीमित उद्देश्य के लिए धन" },
  { key: 'block', name: "ब्लॉक अनुदान", money: true, strings: 'loose', text: "व्यापक क्षेत्र के लिए धन; राज्य तय करता है कि कैसे खर्च करना है" },
  { key: 'mandate', name: "बिना धन का आदेश", money: false, strings: 'order', text: "एक ऐसी आवश्यकता जिसके साथ कोई धन नहीं दिया गया" },
];
export const GRANT_RUN = RUN.grants / GRANTS.length;
export const grantAt = s => { const c = clk(s, 'grants') % RUN.grants, k = Math.floor(c / GRANT_RUN); return { k, u: (c - k * GRANT_RUN) / GRANT_RUN }; };

// ---------- 1.8 McCulloch v. Maryland (1819) ----------
export const MCC = { year: 1819, vote: 'unanimous', pillars: ["कर लगाना और वसूलना", "धन उधार लेना", "वाणिज्य को विनियमित करना", "सेनाएँ खड़ी करना और उनका समर्थन करना"] };
export const mccU = u => ({ bank: smooth(0.04, 0.34, u), tax: smooth(0.42, 0.62, u), bounce: smooth(0.62, 0.74, u), out: smooth(0.9, 1, u) });

// ---------- 1.8 the commerce clause: Raich (2005) stands on it, Lopez (1995) falls ----------
export const COM = [
  { key: 'raich', name: "Controlled Substances Act", case: "Gonzales v. Raich", year: 2005, vote: '6–3', holds: true, why: "मारिजुआना उगाना ऐसी आर्थिक गतिविधि है जो सब मिलाकर राष्ट्रीय बाज़ार को प्रभावित करती है" },
  { key: 'lopez', name: "Gun-Free School Zones Act (1990)", case: "United States v. Lopez", year: 1995, vote: '5–4', holds: false, why: "स्कूल के पास बंदूक लेकर चलना ऐसी आर्थिक गतिविधि नहीं है जो अंतरराज्यीय वाणिज्य को पर्याप्त रूप से प्रभावित करती हो" },
];
export const comAt = s => { const c = clk(s, 'commerce') % RUN.commerce, h = RUN.commerce / 2, k = c < h ? 0 : 1; return { k, u: (c - k * h) / h }; };

// ---------- 1.9 dual to cooperative federalism ----------
export const cakeW = u => smooth(0.15, 0.45, u) * (1 - smooth(0.7, 0.95, u));   // 0 layer cake → 1 marble cake
