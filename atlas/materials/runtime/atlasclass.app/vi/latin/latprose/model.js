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
  { key: 'celtae', name: "Celtae, “theo ngôn ngữ của chúng ta là Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "Tỉnh (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "Helvetii", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "Germani", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["Pháp", "Bỉ", "Hà Lan", "Đức", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (Garonne)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (Seine)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (Marne)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (Rhine)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (Rhone)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7: cây cầu Caesar ra lệnh phá" },
  { name: "người Carnutes", at: [1.49, 48.45], why: "6.13: nơi các Druid họp" },
  { name: "Cây cầu của Caesar", at: [7.5, 50.4], why: "4.17: có lẽ gần Koblenz" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Piso và A. Gabinius (58 TCN)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "Toàn xứ Gaul được chia làm ba phần", words: [
    { w: "Gallia", g: "chủ cách số ít: chủ ngữ", pal: 'red' }, { w: 'est', g: "động từ: là" }, { w: 'omnis', g: "danh cách số ít, đi với Gallia", pal: 'red' },
    { w: 'divisa', g: "phân từ quá khứ bị động, danh cách số ít giống cái, đi với Gallia: được chia", pal: 'red' }, { w: 'in', g: "giới từ: vào (đi với đối cách)" },
    { w: 'partes', g: "đối cách số nhiều: tân ngữ của in", pal: 'blue' }, { w: 'tres', g: "đối cách số nhiều, đi với partes", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "trong đó người Belgae cư trú một phần, người Aquitani một phần khác, (và) những người được gọi là Celtae theo ngôn ngữ riêng của họ, còn theo ngôn ngữ của chúng ta là Galli, ở phần thứ ba", words: [
    { w: 'quarum', g: "đại từ quan hệ, sở hữu cách số nhiều giống cái: của những phần ấy (partes)", pal: 'red' }, { w: 'unam', g: "đối cách số ít giống cái: một (phần)" },
    { w: 'incolunt', g: "thức trình bày hiện tại chủ động, ngôi thứ 3 số nhiều: cư trú" }, { w: "Belgae", g: "danh cách số nhiều: chủ ngữ" }, { w: 'aliam', g: "đối cách số ít giống cái: một (phần) khác" },
    { w: "Aquitani", g: "danh cách số nhiều: chủ ngữ (incolunt được hiểu ngầm)" }, { w: 'tertiam', g: "đối cách số ít giống cái: (phần) thứ ba" },
    { w: 'qui', g: "đại từ quan hệ, danh cách số nhiều: (những người) mà", pal: 'blue' }, { w: 'ipsorum', g: "sở hữu cách số nhiều: của chính họ", pal: 'blue' },
    { w: 'lingua', g: "ly cách số ít: bằng (ngôn ngữ của) họ", pal: 'blue' }, { w: "Celtae", g: "danh cách số nhiều: vị ngữ (được gọi là Celtae)" },
    { w: 'nostra', g: "ly cách số ít giống cái: trong (ngôn ngữ) của chúng ta (lingua được hiểu ngầm)", pal: 'blue' }, { w: "Galli", g: "danh cách số nhiều: vị ngữ (được gọi là Galli)" },
    { w: 'appellantur', g: "thức trình bày hiện tại bị động, ngôi thứ 3 số nhiều: được gọi là" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "mệnh đề quan hệ: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "ông thuyết phục quốc gia rời khỏi lãnh thổ của họ với toàn bộ lực lượng", words: [
    { w: 'civitati', g: "tặng cách số ít: persuadeo đi với tặng cách" }, { w: 'persuasit', g: "thức trình bày hoàn thành chủ động, ngôi thứ 3 số ít: ông ta đã thuyết phục", pal: 'red' },
    { w: 'ut', g: "liên từ: rằng (mở đầu một mệnh lệnh gián tiếp)", pal: 'blue' }, { w: 'de', g: "giới từ đi với ly cách: từ" },
    { w: 'finibus', g: "ly cách số nhiều: lãnh thổ", pal: 'blue' }, { w: 'suis', g: "ly cách số nhiều, đi với finibus: của chính họ", pal: 'blue' }, { w: 'cum', g: "giới từ đi với ly cách: cùng với" },
    { w: 'omnibus', g: "ly cách số nhiều, đi với copiis", pal: 'blue' }, { w: 'copiis', g: "ly cách số nhiều: lực lượng (đi kèm)", pal: 'blue' }, { w: 'exirent', g: "thức giả định chưa hoàn thành chủ động, ngôi thứ 3 số nhiều: (rằng) họ rời đi", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "mệnh lệnh gián tiếp: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "Mọi việc đã chuẩn bị xong cho cuộc khởi hành, họ định một ngày", words: [
    { w: "Omnibus", g: "ly cách số nhiều, đi với rebus", pal: 'red' }, { w: 'rebus', g: "ly cách số nhiều: mọi việc", pal: 'red' }, { w: 'ad', g: "giới từ đi với đối cách: cho" },
    { w: 'profectionem', g: "đối cách số ít: sự khởi hành" }, { w: 'comparatis', g: "phân từ quá khứ bị động, ly cách số nhiều, đi với rebus: đã được chuẩn bị", pal: 'red' },
    { w: 'diem', g: "đối cách số ít: tân ngữ của dicunt", pal: 'blue' }, { w: 'dicunt', g: "thức trình bày hiện tại chủ động, ngôi thứ 3 số nhiều: họ định (hiện tại lịch sử)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "ablative absolute (ly cách tuyệt đối)"]] },
  s5: { ref: '1.2.2', en: "(ông thuyết phục họ) rằng việc chiếm quyền kiểm soát toàn xứ Gaul là rất dễ, vì họ vượt trội mọi người về lòng dũng cảm", words: [
    { w: 'perfacile', g: "trung tính số ít: rất dễ (vị ngữ)" }, { w: 'esse', g: "nguyên mẫu hiện tại: lời nói gián tiếp sau persuasit", pal: 'red' },
    { w: 'cum', g: "liên từ đi với thức giả định: vì", pal: 'blue' }, { w: 'virtute', g: "ly cách số ít: về lòng dũng cảm (phương diện)" },
    { w: 'omnibus', g: "tặng cách số nhiều: praesto đi với tặng cách" }, { w: 'praestarent', g: "thức giả định chưa hoàn thành, ngôi thứ 3 số nhiều: họ vượt trội", pal: 'blue' },
    { w: 'totius', g: "sở hữu cách số ít, đi với Galliae" }, { w: "Galliae", g: "sở hữu cách số ít: của xứ Gaul" }, { w: 'imperio', g: "ly cách số ít: potior đi với ly cách" },
    { w: 'potiri', g: "nguyên mẫu hiện tại của động từ deponent potior: chiếm quyền kiểm soát", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "mệnh đề cum: vì …"], [0, 9, 'red', "lời nói gián tiếp: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "Từ những điều này mà họ vừa ít đi lang thang hơn, vừa khó gây chiến với các nước láng giềng hơn", words: [
    { w: "His", g: "ly cách số nhiều, đi với rebus", pal: 'blue' }, { w: 'rebus', g: "ly cách số nhiều: từ những điều này (nguyên nhân)", pal: 'blue' }, { w: 'fiebat', g: "chưa hoàn thành của fio: điều đó đã xảy ra", pal: 'red' },
    { w: 'ut', g: "liên từ: đến mức (kết quả)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "phó từ: ít hơn" }, { w: 'late', g: "phó từ: rộng rãi" },
    { w: 'vagarentur', g: "thức giả định chưa hoàn thành của động từ deponent vagor: họ đi lang thang", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "phó từ: ít hơn" },
    { w: 'facile', g: "phó từ: dễ dàng" }, { w: 'finitimis', g: "tặng cách số nhiều: đối với các nước láng giềng" }, { w: 'bellum', g: "đối cách số ít: chiến tranh" },
    { w: 'inferre', g: "nguyên mẫu hiện tại: gây ra" }, { w: 'possent', g: "thức giả định chưa hoàn thành, ngôi thứ 3 số nhiều: họ có thể", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "mệnh đề kết quả: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "Để hoàn thành những việc này, họ cho rằng hai năm là đủ cho họ", words: [
    { w: "Quảng cáo", g: "giới từ đi với đối cách: để (mục đích)", pal: 'red' }, { w: 'eas', g: "đối cách số nhiều giống cái, đi với res", pal: 'red' }, { w: 'res', g: "đối cách số nhiều: mọi việc", pal: 'red' },
    { w: 'conficiendas', g: "gerundive, đối cách số nhiều giống cái, đi với res: cần phải hoàn thành", pal: 'red' }, { w: 'biennium', g: "đối cách số ít: chủ ngữ của esse" },
    { w: 'sibi', g: "tặng cách chỉ đối tượng liên quan: cho chính họ" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "nguyên mẫu hiện tại: lời nói gián tiếp sau duxerunt", pal: 'blue' },
    { w: 'duxerunt', g: "thức trình bày hoàn thành chủ động, ngôi thứ 3 số nhiều: họ cho rằng", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + gerundive: mục đích"], [4, 7, 'blue', "lời nói gián tiếp"]] },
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
export const BUILD = ["cột ở thượng lưu", "cột ở hạ lưu", 'crossbeams', 'braces', 'deck', "cọc chống xiên", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
