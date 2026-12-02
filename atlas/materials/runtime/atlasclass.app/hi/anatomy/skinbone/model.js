// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "दंडिका (डायफ़िसिस)", does: "दंडिका: मज्जा गुहा के चारों ओर संहत अस्थि की नली" },
  { key: 'epiphysis', name: "शीर्ष (एपिफ़िसिस)", does: "दोनों सिरे: संहत अस्थि के पतले खोल के भीतर स्पंजी अस्थि" },
  { key: 'plate', name: "अधिशीर्ष पट्टिकाएँ", does: "काचाभ उपास्थि, जहाँ अस्थि लंबाई में बढ़ती है; वृद्धि रुकने पर एक रेखा" },
  { key: 'cavity', name: "मज्जा गुहा", does: "दंडिका का खोखला भाग, जो वयस्कों में पीली (वसायुक्त) मज्जा से भरा होता है" },
  { key: 'cartilage', name: "संधि उपास्थि", does: "काचाभ उपास्थि जो सिरों को ढकती है, जहाँ वे अन्य अस्थियों से मिलते हैं" },
  { key: 'periosteum', name: "अस्थिकला (पेरियोस्टियम)", does: "बाहर की मज़बूत झिल्ली, जिसमें वाहिकाएँ और तंत्रिकाएँ हैं" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "स्तर कॉर्नियम (शृंगी स्तर)", is: "केराटिन से भरी मृत, चपटी कोशिकाएँ, जो सतह से झड़ती हैं" },
  { key: 'lucidum', name: "स्तर ल्यूसिडम (स्वच्छ स्तर)", is: "एक पारदर्शी परत, केवल हथेलियों और तलवों की मोटी त्वचा में" },
  { key: 'granulosum', name: "स्तर ग्रैनुलोसम (कणिकामय स्तर)", is: "कोशिकाएँ चपटी होती हैं और केराटिन से भरती हैं; यहीं मर जाती हैं" },
  { key: 'spinosum', name: "स्तर स्पाइनोसम (कंटकी स्तर)", is: "डेस्मोसोमों से जुड़ी कोशिकाएँ (“काँटेदार”); प्रतिरक्षा के लिए द्रुमाकृतिक कोशिकाएँ" },
  { key: 'basale', name: "स्तर बेसेल (आधार स्तर)", is: "विभाजित होती मूल कोशिकाओं की एक पंक्ति, साथ में मेलानोसाइट और मर्केल कोशिकाएँ" },
];
export const LAYERS = [
  { key: 'epidermis', name: "बाह्यचर्म (एपिडर्मिस)", is: "केराटिनयुक्त स्तरित शल्की उपकला, कोई रक्त वाहिका नहीं" },
  { key: 'dermis', name: "अंतर्चर्म (डर्मिस)", is: "संयोजी ऊतक: कोलैजन और प्रत्यास्थ तंतु, वाहिकाएँ, तंत्रिकाएँ, ग्रंथियाँ, रोम-कूप" },
  { key: 'hypodermis', name: "अधस्त्वचा (हाइपोडर्मिस)", is: "मूल त्वचा के नीचे: वसा और शिथिल संयोजी ऊतक, जो उसे थामते हैं" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "सिर और गर्दन", pc: 9 },
  { key: 'armR', name: "दायाँ हाथ", pc: 9 },
  { key: 'armL', name: "बायाँ हाथ", pc: 9 },
  { key: 'front', name: "धड़ का अगला भाग", pc: 18 },
  { key: 'back', name: "धड़ का पिछला भाग", pc: 18 },
  { key: 'legR', name: "दायाँ पैर", pc: 18 },
  { key: 'legL', name: "बायाँ पैर", pc: 18 },
  { key: 'perineum', name: "मध्यमूलाधार (पेरिनियम)", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "प्रथम श्रेणी (सतही)", reaches: "केवल बाह्यचर्म: लाल, दर्दनाक, छाले नहीं (धूप से जलना)" },
  { name: "द्वितीय श्रेणी (आंशिक मोटाई)", reaches: "बाह्यचर्म और अंतर्चर्म का कुछ भाग: छाले, बहुत दर्दनाक" },
  { name: "तृतीय श्रेणी (पूरी मोटाई)", reaches: "अंतर्चर्म के आर-पार: सफ़ेद या जला हुआ, कम दर्द (तंत्रिका सिरे नष्ट)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "ऑस्टियोब्लास्ट", does: "अस्थि बनाते हैं: आधात्री जमाते हैं, जो फिर कैल्सीकृत हो जाती है" },
  { key: 'osteocyte', name: "ऑस्टियोसाइट", does: "रिक्तिकाओं में परिपक्व अस्थि कोशिकाएँ; आधात्री बनाए रखती हैं और खिंचाव महसूस करती हैं" },
  { key: 'osteoclast', name: "ऑस्टियोक्लास्ट", does: "बड़ी, बहुकेंद्रकी; अस्थि घोलती हैं (अवशोषण)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "विश्राम में अस्थि की सतह" : u < 0.45 ? "ऑस्टियोक्लास्ट अस्थि को घोलता है: कैल्शियम रक्त में छूटता है" : u < 0.5 ? "ऑस्टियोक्लास्ट चला जाता है" : u < 0.95 ? "ऑस्टियोब्लास्ट नई आधात्री जमाते हैं" : "गड्ढा फिर भर जाता है";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["श्रवण अस्थिकाएँ", 6], ['hyoid', 1], ["कशेरुक दंड", 26], ["वक्षीय पिंजर (पसलियाँ और उरोस्थि)", 25]];
export const APPEND = [["अंस मेखलाएँ", 4], ["ऊपरी अंग", 60], ["श्रोणि मेखला", 2], ["निचले अंग", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "तंतुमय", bound: "सघन संयोजी ऊतक, कोई गुहा नहीं", moves: "अधिकतर अचल (सिनार्थ्रोसिस)", ex: "खोपड़ी की सीवनें" },
  { name: "उपास्थिमय", bound: "उपास्थि, कोई गुहा नहीं", moves: "थोड़ा चल (एम्फ़िआर्थ्रोसिस)", ex: "अंतराकशेरुकी चक्रिकाएँ, जघन संधान" },
  { name: "सायनोवियल", bound: "संपुट के भीतर द्रव से भरी जोड़ गुहा", moves: "स्वतंत्र रूप से चल (डायआर्थ्रोसिस)", ex: "घुटना, कंधा, कोहनी" },
];
export const SYNOVIAL = [['hinge', "एक अक्ष", "कोहनी, घुटना"], ['pivot', "एक अक्ष के परितः घूर्णन", "ऐटलस अक्ष पर (सिर हिलाकर “नहीं” कहना)"], ['ball-and-socket', "सभी अक्ष", "कंधा, कूल्हा"],
  ['condyloid', "दो अक्ष", "कलाई (रेडियोकार्पल)"], ['saddle', "दो अक्ष", "अँगूठे का आधार"], ['plane', 'gliding', "कार्पल अस्थियों के बीच"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
