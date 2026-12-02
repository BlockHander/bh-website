// Reading Latin prose (CED Unit 1, Teacher's Choice prose): every sentence the pages parse and the figure lays out as
// tiles, the places of Caesar's Gaul, the measurements of his Rhine bridge, and the clocks. The Latin is ../texts.js
// (CAESAR, from The Latin Library); 4.18.1 is copied from https://www.thelatinlibrary.com/caesar/gall4.shtml. Every
// English translation is written for Atlas. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
import { CAESAR } from '../texts.js';

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { gaul: 24, s1: 16, s2: 18, s3: 16, s4: 16, s5: 16, s6: 18, s7: 16, bridge: 30, druids: 20 };
export const STILL = { gaul: 7, s1: 14, s2: 15, s3: 14, s4: 14, s5: 14, s6: 15, s7: 14, bridge: 25, druids: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const C = CAESAR;

// ---------- Gaul: Caesar's three parts (1.1), the Province, the Helvetii and the Germans across the Rhine ----------
// [lon, lat] outlines drawn after Caesar's description and the rivers he names, not surveyed borders
export const PARTS = [
  { key: 'belgae', name: "Belgae", la: "Belgae", poly: [[0.0, 49.5], [1.1, 49.45], [2.35, 48.85], [3.4, 49.04], [4.4, 48.95], [5.3, 47.9], [6.5, 48.2], [7.7, 48.6], [8.2, 50.0], [7.0, 50.9], [5.9, 51.8], [4.0, 52.2], [1.5, 51.2], [0.0, 50.2]], label: [3.6, 50.3] },
  { key: 'aquitani', name: "Aquitani", la: "Aquitani", poly: [[-1.9, 46.0], [-1.0, 45.6], [-0.6, 44.9], [0.6, 44.2], [1.4, 43.6], [1.0, 42.6], [-1.8, 43.2]], label: [-0.6, 43.9] },
  { key: 'celtae', name: "Celtae, “हमारी भाषा में Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "प्रांत (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "हेल्वेती", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "जर्मन", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["फ़्रांस", "बेल्जियम", "नीदरलैंड", "जर्मनी", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (गारोन)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (सीन)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (मार्न)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (राइन)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (रोन)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7: वह पुल जिसे सीज़र कटवाता है" },
  { name: "कारनूती", at: [1.49, 48.45], why: "6.13: जहाँ द्रुइद मिलते हैं" },
  { name: "सीज़र का पुल", at: [7.5, 50.4], why: "4.17: संभवतः कोब्लेंज़ के पास" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Piso और A. Gabinius (58 ई.पू.)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "पूरा गॉल तीन भागों में बँटा है", words: [
    { w: "Gallia", g: "कर्ता कारक एकवचन: कर्ता", pal: 'red' }, { w: 'est', g: "क्रिया: है" }, { w: 'omnis', g: "कर्ता कारक, एकवचन, Gallia के साथ", pal: 'red' },
    { w: 'divisa', g: "कर्मवाच्य भूतकालिक कृदंत, कर्ता कारक, एकवचन, स्त्रीलिंग, Gallia के साथ: बँटा हुआ", pal: 'red' }, { w: 'in', g: "पूर्वसर्ग: में (कर्म कारक के साथ)" },
    { w: 'partes', g: "कर्म कारक, बहुवचन: in का कर्म", pal: 'blue' }, { w: 'tres', g: "कर्म कारक, बहुवचन, partes के साथ", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "जिनमें से बेल्गाई एक में बसते हैं, अक्वितानी दूसरे में, (और) वे जो अपनी भाषा में केल्ट कहलाते हैं, हमारी में गॉल, तीसरे में", words: [
    { w: 'quarum', g: "संबंधवाचक सर्वनाम, संबंध कारक, बहुवचन, स्त्रीलिंग: जिनमें से (partes)", pal: 'red' }, { w: 'unam', g: "कर्म कारक, एकवचन, स्त्रीलिंग: एक (भाग)" },
    { w: 'incolunt', g: "वर्तमान कर्तृवाच्य निर्देशक, 3rd पुरुष बहुवचन: बसते हैं" }, { w: "Belgae", g: "कर्ता कारक, बहुवचन: कर्ता" }, { w: 'aliam', g: "कर्म कारक, एकवचन, स्त्रीलिंग: दूसरा (भाग)" },
    { w: "Aquitani", g: "कर्ता कारक, बहुवचन: कर्ता (incolunt लुप्त है)" }, { w: 'tertiam', g: "कर्म कारक, एकवचन, स्त्रीलिंग: तीसरा (भाग)" },
    { w: 'qui', g: "संबंधवाचक सर्वनाम, कर्ता कारक, बहुवचन: (वे) जो", pal: 'blue' }, { w: 'ipsorum', g: "संबंध कारक, बहुवचन: उनकी अपनी", pal: 'blue' },
    { w: 'lingua', g: "अपादान कारक, एकवचन: (उनकी) भाषा में", pal: 'blue' }, { w: "Celtae", g: "कर्ता कारक, बहुवचन: विधेय (Celts कहलाते हैं)" },
    { w: 'nostra', g: "अपादान कारक, एकवचन, स्त्रीलिंग: हमारी में (lingua लुप्त है)", pal: 'blue' }, { w: "Galli", g: "कर्ता कारक, बहुवचन: विधेय (Gauls कहलाते हैं)" },
    { w: 'appellantur', g: "वर्तमान कर्मवाच्य निर्देशक, 3rd पुरुष बहुवचन: कहलाते हैं" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "संबंधवाचक उपवाक्य: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "उसने राज्य को मनाया कि वह अपनी सारी सेना के साथ अपने क्षेत्र से निकल जाए", words: [
    { w: 'civitati', g: "संप्रदान कारक, एकवचन: persuadeo संप्रदान लेता है" }, { w: 'persuasit', g: "भूतकालिक कर्तृवाच्य निर्देशक, 3rd पुरुष एकवचन: उसने मनाया", pal: 'red' },
    { w: 'ut', g: "समुच्चयबोधक: कि (अप्रत्यक्ष आज्ञा लाता है)", pal: 'blue' }, { w: 'de', g: "अपादान के साथ पूर्वसर्ग: से" },
    { w: 'finibus', g: "अपादान कारक, बहुवचन: क्षेत्र", pal: 'blue' }, { w: 'suis', g: "अपादान कारक, बहुवचन, finibus के साथ: उनके अपने", pal: 'blue' }, { w: 'cum', g: "अपादान के साथ पूर्वसर्ग: के साथ" },
    { w: 'omnibus', g: "अपादान कारक, बहुवचन, copiis के साथ", pal: 'blue' }, { w: 'copiis', g: "अपादान कारक, बहुवचन: सेना (साथ का भाव)", pal: 'blue' }, { w: 'exirent', g: "अपूर्ण कर्तृवाच्य संभावनार्थ, 3rd पुरुष बहुवचन: (कि) वे निकल जाएँ", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "अप्रत्यक्ष आज्ञा: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "प्रस्थान के लिए सब कुछ तैयार होने पर, वे एक दिन तय करते हैं", words: [
    { w: "Omnibus", g: "अपादान कारक, बहुवचन, rebus के साथ", pal: 'red' }, { w: 'rebus', g: "अपादान कारक, बहुवचन: बातें", pal: 'red' }, { w: 'ad', g: "कर्म के साथ पूर्वसर्ग: के लिए" },
    { w: 'profectionem', g: "कर्म कारक, एकवचन: प्रस्थान" }, { w: 'comparatis', g: "कर्मवाच्य भूतकालिक कृदंत, अपादान कारक, बहुवचन, rebus के साथ: तैयार किए जाने पर", pal: 'red' },
    { w: 'diem', g: "कर्म कारक, एकवचन: dicunt का कर्म", pal: 'blue' }, { w: 'dicunt', g: "वर्तमान कर्तृवाच्य निर्देशक, 3rd पुरुष बहुवचन: वे तय करते हैं (ऐतिहासिक वर्तमान)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "अपादान निरपेक्ष (ablative absolute)"]] },
  s5: { ref: '1.2.2', en: "(उसने उन्हें मनाया) कि चूँकि वे साहस में सबसे आगे थे, इसलिए पूरे गॉल पर अधिकार पा लेना बहुत आसान था", words: [
    { w: 'perfacile', g: "नपुंसक लिंग, एकवचन: बहुत आसान (विधेय)" }, { w: 'esse', g: "वर्तमान infinitive: persuasit के बाद अप्रत्यक्ष कथन", pal: 'red' },
    { w: 'cum', g: "संभावनार्थ के साथ समुच्चयबोधक: चूँकि", pal: 'blue' }, { w: 'virtute', g: "अपादान कारक, एकवचन: साहस में (संदर्भ)" },
    { w: 'omnibus', g: "संप्रदान कारक, बहुवचन: praesto संप्रदान लेता है" }, { w: 'praestarent', g: "अपूर्ण संभावनार्थ, 3rd पुरुष बहुवचन: वे आगे थे", pal: 'blue' },
    { w: 'totius', g: "संबंध कारक, एकवचन, Galliae के साथ" }, { w: "Galliae", g: "संबंध कारक, एकवचन: गॉल का" }, { w: 'imperio', g: "अपादान कारक, एकवचन: potior अपादान लेता है" },
    { w: 'potiri', g: "deponent क्रिया potior का वर्तमान infinitive: अधिकार पाना", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "cum उपवाक्य: चूँकि …"], [0, 9, 'red', "अप्रत्यक्ष कथन: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "इन बातों से यह हुआ कि वे कम दूर तक भटक पाते थे और पड़ोसियों पर कम आसानी से युद्ध छेड़ पाते थे", words: [
    { w: "His", g: "अपादान कारक, बहुवचन, rebus के साथ", pal: 'blue' }, { w: 'rebus', g: "अपादान कारक, बहुवचन: इन बातों से (कारण)", pal: 'blue' }, { w: 'fiebat', g: "fio का अपूर्ण: ऐसा हुआ", pal: 'red' },
    { w: 'ut', g: "समुच्चयबोधक: कि (परिणाम)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "क्रियाविशेषण: कम" }, { w: 'late', g: "क्रियाविशेषण: दूर तक" },
    { w: 'vagarentur', g: "deponent क्रिया vagor का अपूर्ण संभावनार्थ: वे भटकते थे", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "क्रियाविशेषण: कम" },
    { w: 'facile', g: "क्रियाविशेषण: आसानी से" }, { w: 'finitimis', g: "संप्रदान कारक, बहुवचन: पड़ोसियों पर" }, { w: 'bellum', g: "कर्म कारक, एकवचन: युद्ध" },
    { w: 'inferre', g: "वर्तमान infinitive: लाना" }, { w: 'possent', g: "अपूर्ण संभावनार्थ, 3rd पुरुष बहुवचन: वे सकते थे", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "परिणाम उपवाक्य: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "इन्हें पूरा करने के लिए उन्होंने दो वर्ष अपने लिए पर्याप्त माने", words: [
    { w: "विज्ञापन", g: "कर्म के साथ पूर्वसर्ग: के लिए (उद्देश्य)", pal: 'red' }, { w: 'eas', g: "कर्म कारक, बहुवचन, स्त्रीलिंग, res के साथ", pal: 'red' }, { w: 'res', g: "कर्म कारक, बहुवचन: बातें", pal: 'red' },
    { w: 'conficiendas', g: "gerundive, कर्म कारक, बहुवचन, स्त्रीलिंग, res के साथ: पूरी की जाने योग्य", pal: 'red' }, { w: 'biennium', g: "कर्म कारक, एकवचन: esse का कर्ता" },
    { w: 'sibi', g: "संबंध-बोधक संप्रदान: अपने लिए" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "वर्तमान infinitive: duxerunt के बाद अप्रत्यक्ष कथन", pal: 'blue' },
    { w: 'duxerunt', g: "भूतकालिक कर्तृवाच्य निर्देशक, 3rd पुरुष बहुवचन: उन्होंने माना", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + gerundive: उद्देश्य"], [4, 7, 'blue', "अप्रत्यक्ष कथन"]] },
};
export const tileU = u => ({ tiles: smooth(0.03, 0.25, u), arches: smooth(0.3, 0.55, u), clauses: smooth(0.58, 0.78, u), out: 1 - smooth(0.93, 1, u) });

// ---------- the Rhine bridge, 4.17: Caesar's measurements in Roman feet (1 foot ≈ 0.296 m) ----------
export const FT = 0.25;                       // world units per Roman foot
export const BRIDGE = {
  beam: 1.5,        // tigna sesquipedalia: each post a foot and a half thick
  pairGap: 2,       // intervallo pedum duorum: the two posts of a pair two feet apart
  between: 40,      // intervallo pedum quadragenum: the opposing pair forty feet downstream
  trabs: 2,         // bipedales trabes: the crossbeams two feet thick, filling the gap in each pair
  days: 10,         // 4.18.1: diebus X, from when the timber began to be brought
  slope: 0.28,      // the posts' lean, radians: drawn, not given ("prone ac fastigate")
  bay: 22,          // feet between trestles: drawn, not given
  trestles: 3,      // a stretch of the bridge: Caesar gives no count
  depth: 18,        // feet of water drawn: "dimensa ad altitudinem fluminis", the posts cut to the river's depth
};
export const BRIDGE_418 = "Diebus X, quibus materia coepta erat comportari, omni opere effecto exercitus traducitur.";
// the build, in Caesar's order, then the river rising against it
export const BUILD = ["धारा के विरुद्ध की ओर खंभे", "धारा की दिशा में खंभे", 'crossbeams', 'braces', 'deck', "टेक खंभे", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
