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
  { key: 'celtae', name: "Celtae,“用我们的语言是 Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "行省(provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "Helvetii", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "Germani", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["法国", "比利时", "荷兰", "德国", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna(加龙河)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana(塞纳河)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona(马恩河)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus(莱茵河)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus(罗讷河)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7:凯撒下令拆毁的桥" },
  { name: "卡尔努特人(Carnutes)", at: [1.49, 48.45], why: "6.13:德鲁伊集会的地方" },
  { name: "凯撒的桥", at: [7.5, 50.4], why: "4.17:可能在科布伦茨附近" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. 皮索和 A. 伽比尼乌斯(公元前 58 年)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "整个高卢分为三部分", words: [
    { w: "Gallia", g: "主格单数:主语", pal: 'red' }, { w: 'est', g: "动词:是" }, { w: 'omnis', g: "单数主格,与 Gallia 搭配", pal: 'red' },
    { w: 'divisa', g: "完成时被动分词,单数阴性主格,与 Gallia 搭配:被分成", pal: 'red' }, { w: 'in', g: "介词:进入(接宾格)" },
    { w: 'partes', g: "复数宾格:in 的宾语", pal: 'blue' }, { w: 'tres', g: "复数宾格,与 partes 搭配", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "其中比利时人居住一部分,阿奎丹人居住另一部分,第三部分则由用他们自己的语言称为凯尔特人、用我们的语言称为高卢人的那些人居住", words: [
    { w: 'quarum', g: "关系代词,复数阴性属格:其中(partes)的", pal: 'red' }, { w: 'unam', g: "单数阴性宾格:一个(部分)" },
    { w: 'incolunt', g: "现在时主动直陈式,第3人称复数:居住" }, { w: "Belgae", g: "复数主格:主语" }, { w: 'aliam', g: "单数阴性宾格:另一个(部分)" },
    { w: "Aquitani", g: "复数主格:主语(省略了 incolunt)" }, { w: 'tertiam', g: "单数阴性宾格:第三个(部分)" },
    { w: 'qui', g: "关系代词,复数主格:(那些)……的人", pal: 'blue' }, { w: 'ipsorum', g: "复数属格:他们自己的", pal: 'blue' },
    { w: 'lingua', g: "单数夺格:用(他们的)语言", pal: 'blue' }, { w: "Celtae", g: "复数主格:表语(被称为凯尔特人)" },
    { w: 'nostra', g: "单数阴性夺格:用我们的(省略了 lingua)", pal: 'blue' }, { w: "Galli", g: "复数主格:表语(被称为高卢人)" },
    { w: 'appellantur', g: "现在时被动直陈式,第3人称复数:被称为" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "关系从句:qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "他说服本邦人带着全部力量离开自己的领土", words: [
    { w: 'civitati', g: "单数与格:persuadeo 接与格" }, { w: 'persuasit', g: "完成时主动直陈式,第3人称单数:他说服了", pal: 'red' },
    { w: 'ut', g: "连词:……(引导间接命令)", pal: 'blue' }, { w: 'de', g: "介词,接夺格:从" },
    { w: 'finibus', g: "复数夺格:领土", pal: 'blue' }, { w: 'suis', g: "复数夺格,与 finibus 搭配:他们自己的", pal: 'blue' }, { w: 'cum', g: "介词,接夺格:带着" },
    { w: 'omnibus', g: "复数夺格,与 copiis 搭配", pal: 'blue' }, { w: 'copiis', g: "复数夺格:力量(伴随)", pal: 'blue' }, { w: 'exirent', g: "未完成时主动虚拟式,第3人称复数:(让)他们出去", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "间接命令:ut … exirent"]] },
  s4: { ref: '1.6.3', en: "一切为出发准备好之后,他们指定了一天", words: [
    { w: "Omnibus", g: "复数夺格,与 rebus 搭配", pal: 'red' }, { w: 'rebus', g: "复数夺格:事情", pal: 'red' }, { w: 'ad', g: "介词,接宾格:为了" },
    { w: 'profectionem', g: "单数宾格:出发" }, { w: 'comparatis', g: "完成时被动分词,复数夺格,与 rebus 搭配:已经准备好", pal: 'red' },
    { w: 'diem', g: "单数宾格:dicunt 的宾语", pal: 'blue' }, { w: 'dicunt', g: "现在时主动直陈式,第3人称复数:他们指定(历史现在时)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "夺格独立结构"]] },
  s5: { ref: '1.2.2', en: "(他说服他们)既然他们在勇气上胜过所有人,夺取整个高卢的统治权是非常容易的", words: [
    { w: 'perfacile', g: "单数中性:非常容易(表语)" }, { w: 'esse', g: "现在时不定式:persuasit 之后的间接引语", pal: 'red' },
    { w: 'cum', g: "连词,接虚拟式:既然", pal: 'blue' }, { w: 'virtute', g: "单数夺格:在勇气方面(限定)" },
    { w: 'omnibus', g: "复数与格:praesto 接与格" }, { w: 'praestarent', g: "未完成时虚拟式,第3人称复数:他们胜过", pal: 'blue' },
    { w: 'totius', g: "单数属格,与 Galliae 搭配" }, { w: "Galliae", g: "单数属格:高卢的" }, { w: 'imperio', g: "单数夺格:potior 接夺格" },
    { w: 'potiri', g: "异态动词 potior 的现在时不定式:夺取……的统治权", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "cum 从句:既然……"], [0, 9, 'red', "间接引语:perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "由于这些原因,他们既不能走得很远,也不容易向邻人发动战争", words: [
    { w: "His", g: "复数夺格,与 rebus 搭配", pal: 'blue' }, { w: 'rebus', g: "复数夺格:由于这些事(原因)", pal: 'blue' }, { w: 'fiebat', g: "fio 的未完成时:发生了", pal: 'red' },
    { w: 'ut', g: "连词:以致(结果)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "副词:较少" }, { w: 'late', g: "副词:广泛地" },
    { w: 'vagarentur', g: "异态动词 vagor 的未完成时虚拟式:他们漫游", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "副词:较少" },
    { w: 'facile', g: "副词:容易地" }, { w: 'finitimis', g: "复数与格:对邻人" }, { w: 'bellum', g: "单数宾格:战争" },
    { w: 'inferre', g: "现在时不定式:带来" }, { w: 'possent', g: "未完成时虚拟式,第3人称复数:他们能够", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "结果从句:ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "为了完成这些事,他们认为两年对他们自己来说就足够了", words: [
    { w: "广告", g: "介词,接宾格:为了(目的)", pal: 'red' }, { w: 'eas', g: "复数阴性宾格,与 res 搭配", pal: 'red' }, { w: 'res', g: "复数宾格:事情", pal: 'red' },
    { w: 'conficiendas', g: "动形词,复数阴性宾格,与 res 搭配:要完成的", pal: 'red' }, { w: 'biennium', g: "单数宾格:esse 的主语" },
    { w: 'sibi', g: "关涉与格:对他们自己来说" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "现在时不定式:duxerunt 之后的间接引语", pal: 'blue' },
    { w: 'duxerunt', g: "完成时主动直陈式,第3人称复数:他们认为", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + 动形词:目的"], [4, 7, 'blue', "间接引语"]] },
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
export const BUILD = ["上游的木桩", "下游的木桩", 'crossbeams', 'braces', 'deck', "支撑桩", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
