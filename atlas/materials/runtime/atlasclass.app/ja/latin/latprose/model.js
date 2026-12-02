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
  { key: 'celtae', name: "Celtae、「私たちの言語で Galli」", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "属州(provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "ヘルウェティイ族", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "ゲルマン人", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["フランス", "ベルギー", "オランダ", "ドイツ", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna(ガロンヌ川)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana(セーヌ川)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona(マルヌ川)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus(ライン川)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus(ローヌ川)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava(ジュネーヴ)", at: [6.14, 46.2], why: "1.6-7:カエサルが切断を命じた橋" },
  { name: "カルヌテス族", at: [1.49, 48.45], why: "6.13:ドルイドが集まる場所" },
  { name: "カエサルの橋", at: [7.5, 50.4], why: "4.17:おそらくコブレンツ付近" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. ピソとA. ガビニウス(紀元前58年)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "ガリア全体は三つの部分に分けられている", words: [
    { w: "Gallia", g: "単数主格:主語", pal: 'red' }, { w: 'est', g: "動詞:である" }, { w: 'omnis', g: "主格・単数、Gallia にかかる", pal: 'red' },
    { w: 'divisa', g: "完了受動分詞、主格・単数・女性、Gallia にかかる:分けられた", pal: 'red' }, { w: 'in', g: "前置詞:~の中へ(対格をとる)" },
    { w: 'partes', g: "対格・複数:in の目的語", pal: 'blue' }, { w: 'tres', g: "対格・複数、partes にかかる", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "そのうち一つにはベルガエ人が住み、もう一つにはアクィタニ人が住み、彼ら自身の言語でケルタエ人、私たちの言語でガリア人と呼ばれる人々が三つ目に(住む)", words: [
    { w: 'quarum', g: "関係代名詞、属格・複数・女性:その(partes の)", pal: 'red' }, { w: 'unam', g: "対格・単数・女性:一つ(の部分)" },
    { w: 'incolunt', g: "現在能動直説法、3人称複数:住んでいる" }, { w: "Belgae", g: "主格・複数:主語" }, { w: 'aliam', g: "対格・単数・女性:もう一つ(の部分)" },
    { w: "Aquitani", g: "主格・複数:主語(incolunt が省略されている)" }, { w: 'tertiam', g: "対格・単数・女性:三つ目(の部分)" },
    { w: 'qui', g: "関係代名詞、主格・複数:(~する)人々", pal: 'blue' }, { w: 'ipsorum', g: "属格・複数:彼ら自身の", pal: 'blue' },
    { w: 'lingua', g: "奪格・単数:(彼ら自身の)言語で", pal: 'blue' }, { w: "Celtae", g: "主格・複数:述語(ケルトと呼ばれる)" },
    { w: 'nostra', g: "奪格・単数・女性:私たちの(言語)で(lingua が省略されている)", pal: 'blue' }, { w: "Galli", g: "主格・複数:述語(ガリアと呼ばれる)" },
    { w: 'appellantur', g: "現在受動直説法、3人称複数:呼ばれている" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "関係節:qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "彼は部族に全軍をあげて領土から出ていくよう説得した", words: [
    { w: 'civitati', g: "与格・単数:persuadeo は与格をとる" }, { w: 'persuasit', g: "完了能動直説法、3人称単数:彼は説得した", pal: 'red' },
    { w: 'ut', g: "接続詞:~ということ(間接命令を導く)", pal: 'blue' }, { w: 'de', g: "奪格をとる前置詞:~から" },
    { w: 'finibus', g: "奪格・複数:領土", pal: 'blue' }, { w: 'suis', g: "奪格・複数、finibus にかかる:彼ら自身の", pal: 'blue' }, { w: 'cum', g: "奪格をとる前置詞:~とともに" },
    { w: 'omnibus', g: "奪格・複数、copiis にかかる", pal: 'blue' }, { w: 'copiis', g: "奪格・複数:軍勢(随伴)", pal: 'blue' }, { w: 'exirent', g: "未完了能動接続法、3人称複数:(彼らが)出ていくように", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "間接命令:ut … exirent"]] },
  s4: { ref: '1.6.3', en: "出発のためにすべてが準備されたので、彼らは日を定める", words: [
    { w: "Omnibus", g: "奪格・複数、rebus にかかる", pal: 'red' }, { w: 'rebus', g: "奪格・複数:もの", pal: 'red' }, { w: 'ad', g: "対格をとる前置詞:~のために" },
    { w: 'profectionem', g: "対格・単数:出発" }, { w: 'comparatis', g: "完了受動分詞、奪格・複数、rebus にかかる:準備された", pal: 'red' },
    { w: 'diem', g: "対格・単数:dicunt の目的語", pal: 'blue' }, { w: 'dicunt', g: "現在能動直説法、3人称複数:彼らは定める(歴史的現在)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "絶対奪格"]] },
  s5: { ref: '1.2.2', en: "(彼は彼らに説得した)勇気ですべての民にまさっているのだから、ガリア全体の支配権を握ることはきわめて容易だと", words: [
    { w: 'perfacile', g: "中性・単数:きわめて容易(述語)" }, { w: 'esse', g: "現在不定法:persuasit に続く間接話法", pal: 'red' },
    { w: 'cum', g: "接続法をとる接続詞:~なので", pal: 'blue' }, { w: 'virtute', g: "奪格・単数:勇気において(限定)" },
    { w: 'omnibus', g: "与格・複数:praesto は与格をとる" }, { w: 'praestarent', g: "未完了接続法、3人称複数:彼らはまさっていた", pal: 'blue' },
    { w: 'totius', g: "属格・単数、Galliae にかかる" }, { w: "Galliae", g: "属格・単数:ガリアの" }, { w: 'imperio', g: "奪格・単数:potior は奪格をとる" },
    { w: 'potiri', g: "形式受動態動詞 potior の現在不定法:支配権を握ること", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "cum 節:~なので …"], [0, 9, 'red', "間接話法:perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "これらのことから、彼らは遠くへさまようことが少なく、隣人に戦争をしかけることも容易でなかった", words: [
    { w: "His", g: "奪格・複数、rebus にかかる", pal: 'blue' }, { w: 'rebus', g: "奪格・複数:これらのことから(原因)", pal: 'blue' }, { w: 'fiebat', g: "fio の未完了形:起こった", pal: 'red' },
    { w: 'ut', g: "接続詞:~ということ(結果)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "副詞:より少なく" }, { w: 'late', g: "副詞:広く" },
    { w: 'vagarentur', g: "形式受動態動詞 vagor の未完了接続法:彼らはさまよった", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "副詞:より少なく" },
    { w: 'facile', g: "副詞:容易に" }, { w: 'finitimis', g: "与格・複数:隣人に対して" }, { w: 'bellum', g: "対格・単数:戦争" },
    { w: 'inferre', g: "現在不定法:もたらすこと" }, { w: 'possent', g: "未完了接続法、3人称複数:彼らはできた", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "結果節:ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "これらのことをなしとげるのに、二年で自分たちには十分だと彼らは考えた", words: [
    { w: "広告", g: "対格をとる前置詞:~のために(目的)", pal: 'red' }, { w: 'eas', g: "対格・複数・女性、res にかかる", pal: 'red' }, { w: 'res', g: "対格・複数:もの", pal: 'red' },
    { w: 'conficiendas', g: "動形容詞、対格・複数・女性、res にかかる:なしとげられるべき", pal: 'red' }, { w: 'biennium', g: "対格・単数:esse の主語" },
    { w: 'sibi', g: "関係の与格:自分たちにとって" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "現在不定法:duxerunt に続く間接話法", pal: 'blue' },
    { w: 'duxerunt', g: "完了能動直説法、3人称複数:彼らは考えた", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + 動形容詞:目的"], [4, 7, 'blue', "間接話法"]] },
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
export const BUILD = ["上流の杭", "下流の杭", 'crossbeams', 'braces', 'deck', "支え杭", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
