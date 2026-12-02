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
  { key: 'celtae', name: "Celtae，「用我們的語言稱為 Galli」", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "行省（provincia nostra）", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "赫爾維提人", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "日耳曼人", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["法國", "比利時", "荷蘭", "德國", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna（加龍河）", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana（塞納河）", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona（馬恩河）", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus（萊茵河）", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus（羅訥河）", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava（日內瓦）", at: [6.14, 46.2], why: "1.6-7：凱撒下令拆毀的橋" },
  { name: "卡爾努特人", at: [1.49, 48.45], why: "6.13：德魯伊聚會之處" },
  { name: "凱撒的橋", at: [7.5, 50.4], why: "4.17：可能在科布倫茨附近" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Piso 和 A. Gabinius（西元前 58 年）" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "整個高盧被分成三個部分", words: [
    { w: "Gallia", g: "單數主格：主語", pal: 'red' }, { w: 'est', g: "動詞：是" }, { w: 'omnis', g: "主格單數，與 Gallia 搭配", pal: 'red' },
    { w: 'divisa', g: "完成被動分詞，主格單數陰性，與 Gallia 搭配：被分成", pal: 'red' }, { w: 'in', g: "介系詞：進入（接受格）" },
    { w: 'partes', g: "受格複數：in 的受詞", pal: 'blue' }, { w: 'tres', g: "受格複數，與 partes 搭配", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "其中一部分由比利其人居住，另一部分由阿奎丹人居住，第三部分由那些用自己的語言被稱為凱爾特人、用我們的語言被稱為高盧人的人居住", words: [
    { w: 'quarum', g: "關係代名詞，屬格複數陰性：其中的（partes）", pal: 'red' }, { w: 'unam', g: "受格單數陰性：一個（部分）" },
    { w: 'incolunt', g: "現在主動直陳式，第3人稱複數：居住於" }, { w: "Belgae", g: "主格複數：主詞" }, { w: 'aliam', g: "受格單數陰性：另一個（部分）" },
    { w: "Aquitani", g: "主格複數：主詞（省略了 incolunt）" }, { w: 'tertiam', g: "受格單數陰性：第三個（部分）" },
    { w: 'qui', g: "關係代名詞，主格複數：（那些）……的人", pal: 'blue' }, { w: 'ipsorum', g: "屬格複數：他們自己的", pal: 'blue' },
    { w: 'lingua', g: "奪格單數：用（他們的）語言", pal: 'blue' }, { w: "Celtae", g: "主格複數：述語（被稱為凱爾特人）" },
    { w: 'nostra', g: "奪格單數陰性：用我們的（省略了 lingua）", pal: 'blue' }, { w: "Galli", g: "主格複數：述語（被稱為高盧人）" },
    { w: 'appellantur', g: "現在被動直陳式，第3人稱複數：被稱為" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "關係子句：qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "他說服全邦帶著全部人馬離開自己的領土", words: [
    { w: 'civitati', g: "與格單數：persuadeo 接與格" }, { w: 'persuasit', g: "完成主動直陳式，第3人稱單數：他說服了", pal: 'red' },
    { w: 'ut', g: "連接詞：使……（引出間接命令）", pal: 'blue' }, { w: 'de', g: "接奪格的介系詞：從" },
    { w: 'finibus', g: "奪格複數：領土", pal: 'blue' }, { w: 'suis', g: "奪格複數，與 finibus 搭配：他們自己的", pal: 'blue' }, { w: 'cum', g: "接奪格的介系詞：帶著" },
    { w: 'omnibus', g: "奪格複數，與 copiis 搭配", pal: 'blue' }, { w: 'copiis', g: "奪格複數：人馬（伴隨）", pal: 'blue' }, { w: 'exirent', g: "未完成主動虛擬式，第3人稱複數：（使）他們離開", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "間接命令：ut … exirent"]] },
  s4: { ref: '1.6.3', en: "一切都為出發準備好了，他們定下一天", words: [
    { w: "Omnibus", g: "奪格複數，與 rebus 搭配", pal: 'red' }, { w: 'rebus', g: "奪格複數：事物", pal: 'red' }, { w: 'ad', g: "接受格的介系詞：為了" },
    { w: 'profectionem', g: "受格單數：出發" }, { w: 'comparatis', g: "完成被動分詞，奪格複數，與 rebus 搭配：已被準備好", pal: 'red' },
    { w: 'diem', g: "受格單數：dicunt 的受詞", pal: 'blue' }, { w: 'dicunt', g: "現在主動直陳式，第3人稱複數：他們定下（歷史現在時）", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "獨立奪格"]] },
  s5: { ref: '1.2.2', en: "（他說服他們）說，既然他們在勇氣上勝過所有人，要取得整個高盧的控制權是非常容易的", words: [
    { w: 'perfacile', g: "中性單數：非常容易（述語）" }, { w: 'esse', g: "現在不定式：persuasit 之後的間接陳述", pal: 'red' },
    { w: 'cum', g: "接虛擬式的連接詞：因為", pal: 'blue' }, { w: 'virtute', g: "奪格單數：在勇氣上（方面）" },
    { w: 'omnibus', g: "與格複數：praesto 接與格" }, { w: 'praestarent', g: "未完成虛擬式，第3人稱複數：他們勝過", pal: 'blue' },
    { w: 'totius', g: "屬格單數，與 Galliae 搭配" }, { w: "Galliae", g: "屬格單數：高盧的" }, { w: 'imperio', g: "奪格單數：potior 接奪格" },
    { w: 'potiri', g: "異態動詞 potior 的現在不定式：取得控制權", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "cum 子句：既然……"], [0, 9, 'red', "間接陳述：perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "由於這些緣故，他們活動範圍不大，也比較難以向鄰人發動戰爭", words: [
    { w: "His", g: "奪格複數，與 rebus 搭配", pal: 'blue' }, { w: 'rebus', g: "奪格複數：由於這些事（原因）", pal: 'blue' }, { w: 'fiebat', g: "fio 的未完成式：發生了", pal: 'red' },
    { w: 'ut', g: "連接詞：以致（結果）", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "副詞：較少" }, { w: 'late', g: "副詞：廣泛地" },
    { w: 'vagarentur', g: "異態動詞 vagor 的未完成虛擬式：他們四處遊蕩", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "副詞：較少" },
    { w: 'facile', g: "副詞：容易地" }, { w: 'finitimis', g: "與格複數：對鄰人" }, { w: 'bellum', g: "受格單數：戰爭" },
    { w: 'inferre', g: "現在不定式：帶來" }, { w: 'possent', g: "未完成虛擬式，第3人稱複數：他們能夠", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "結果子句：ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "為了完成這些事，他們認為兩年對他們自己來說就足夠了", words: [
    { w: "廣告", g: "接受格的介系詞：為了（目的）", pal: 'red' }, { w: 'eas', g: "受格複數陰性，與 res 搭配", pal: 'red' }, { w: 'res', g: "受格複數：事物", pal: 'red' },
    { w: 'conficiendas', g: "動形詞，受格複數陰性，與 res 搭配：要被完成的", pal: 'red' }, { w: 'biennium', g: "受格單數：esse 的主詞" },
    { w: 'sibi', g: "關涉與格：對他們自己而言" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "現在不定式：duxerunt 之後的間接陳述", pal: 'blue' },
    { w: 'duxerunt', g: "完成主動直陳式，第3人稱複數：他們認為", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + 動形詞：目的"], [4, 7, 'blue', "間接陳述"]] },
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
export const BUILD = ["上游的木樁", "下游的木樁", 'crossbeams', 'braces', 'deck', "支撐樁", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
