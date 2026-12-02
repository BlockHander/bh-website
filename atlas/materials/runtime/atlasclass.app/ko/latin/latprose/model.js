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
  { key: 'celtae', name: "Celtae, “우리 말로 Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "속주 (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "헬베티족", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "게르만족", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["프랑스", "벨기에", "네덜란드", "독일", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (가론강)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (센강)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (마른강)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (라인강)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (론강)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7: 카이사르가 끊으라고 명령한 다리" },
  { name: "카르누테스족", at: [1.49, 48.45], why: "6.13: 드루이드가 모이는 곳" },
  { name: "카이사르의 다리", at: [7.5, 50.4], why: "4.17: 아마 코블렌츠 근처" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. 피소와 A. 가비니우스 (기원전 58년)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "갈리아 전체는 세 부분으로 나뉜다", words: [
    { w: "Gallia", g: "주격 단수: 주어", pal: 'red' }, { w: 'est', g: "동사: ~이다" }, { w: 'omnis', g: "단수 주격, Gallia와 함께", pal: 'red' },
    { w: 'divisa', g: "완료 수동 분사, 단수 여성 주격, Gallia와 함께: 나뉜", pal: 'red' }, { w: 'in', g: "전치사: ~ 안으로 (대격과 함께)" },
    { w: 'partes', g: "복수 대격: in의 목적어", pal: 'blue' }, { w: 'tres', g: "복수 대격, partes와 함께", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "그 가운데 벨가이족이 하나를, 아퀴타니족이 다른 하나를 차지하고, 그들 자신의 언어로 켈타이라 불리고 우리 말로는 갈리아인이라 불리는 사람들이 세 번째를 차지한다", words: [
    { w: 'quarum', g: "관계대명사, 복수 여성 속격: ~의 (partes)", pal: 'red' }, { w: 'unam', g: "단수 여성 대격: 하나(의 부분)" },
    { w: 'incolunt', g: "현재 능동 직설법, 3인칭 복수: 산다" }, { w: "Belgae", g: "복수 주격: 주어" }, { w: 'aliam', g: "단수 여성 대격: 다른 하나(의 부분)" },
    { w: "Aquitani", g: "복수 주격: 주어 (incolunt 생략)" }, { w: 'tertiam', g: "단수 여성 대격: 세 번째(의 부분)" },
    { w: 'qui', g: "관계대명사, 복수 주격: ~하는 (사람들)", pal: 'blue' }, { w: 'ipsorum', g: "복수 속격: 그들 자신의", pal: 'blue' },
    { w: 'lingua', g: "단수 탈격: (그들의) 언어로", pal: 'blue' }, { w: "Celtae", g: "복수 주격: 서술어 (켈트족이라 불림)" },
    { w: 'nostra', g: "단수 여성 탈격: 우리 (언어)로 (lingua 생략)", pal: 'blue' }, { w: "Galli", g: "복수 주격: 서술어 (갈리아인이라 불림)" },
    { w: 'appellantur', g: "현재 수동 직설법, 3인칭 복수: 불린다" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "관계절: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "그는 온 병력을 거느리고 영토에서 나가자고 국가를 설득했다", words: [
    { w: 'civitati', g: "단수 여격: persuadeo는 여격을 취한다" }, { w: 'persuasit', g: "완료 능동 직설법, 3인칭 단수: 그가 설득했다", pal: 'red' },
    { w: 'ut', g: "접속사: ~라고 (간접 명령을 이끎)", pal: 'blue' }, { w: 'de', g: "탈격을 취하는 전치사: ~에서" },
    { w: 'finibus', g: "복수 탈격: 영토", pal: 'blue' }, { w: 'suis', g: "복수 탈격, finibus와 함께: 그들 자신의", pal: 'blue' }, { w: 'cum', g: "탈격을 취하는 전치사: ~와 함께" },
    { w: 'omnibus', g: "복수 탈격, copiis와 함께", pal: 'blue' }, { w: 'copiis', g: "복수 탈격: 병력 (동반)", pal: 'blue' }, { w: 'exirent', g: "미완료 능동 접속법, 3인칭 복수: (그들이) 나가도록", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "간접 명령: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "출발을 위한 모든 것이 준비되자, 그들은 날을 정한다", words: [
    { w: "Omnibus", g: "복수 탈격, rebus와 함께", pal: 'red' }, { w: 'rebus', g: "복수 탈격: 일들", pal: 'red' }, { w: 'ad', g: "대격을 취하는 전치사: ~를 위해" },
    { w: 'profectionem', g: "단수 대격: 출발" }, { w: 'comparatis', g: "완료 수동 분사, 복수 탈격, rebus와 함께: 준비되고 난", pal: 'red' },
    { w: 'diem', g: "단수 대격: dicunt의 목적어", pal: 'blue' }, { w: 'dicunt', g: "현재 능동 직설법, 3인칭 복수: 그들이 정한다 (역사적 현재)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "탈격 절대 구문"]] },
  s5: { ref: '1.2.2', en: "(그는 그들에게 설득했다) 그들이 용맹에서 모두를 능가했으므로 갈리아 전체를 손에 넣기는 아주 쉽다고", words: [
    { w: 'perfacile', g: "중성 단수: 아주 쉬운 (서술어)" }, { w: 'esse', g: "현재 부정사: persuasit 뒤의 간접 화법", pal: 'red' },
    { w: 'cum', g: "접속법과 함께 쓰는 접속사: ~이므로", pal: 'blue' }, { w: 'virtute', g: "단수 탈격: 용맹에서 (관점)" },
    { w: 'omnibus', g: "복수 여격: praesto는 여격을 취한다" }, { w: 'praestarent', g: "미완료 접속법, 3인칭 복수: 그들이 능가했다", pal: 'blue' },
    { w: 'totius', g: "단수 속격, Galliae와 함께" }, { w: "Galliae", g: "단수 속격: 갈리아의" }, { w: 'imperio', g: "단수 탈격: potior는 탈격을 취한다" },
    { w: 'potiri', g: "형상 동사 potior의 현재 부정사: 손에 넣다", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "cum 절: ~이므로"], [0, 9, 'red', "간접 화법: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "이런 일들 때문에 그들은 멀리 돌아다니지도 못했고 이웃에게 전쟁을 걸기도 더 어려웠다", words: [
    { w: "His", g: "복수 탈격, rebus와 함께", pal: 'blue' }, { w: 'rebus', g: "복수 탈격: 이런 일들로 (원인)", pal: 'blue' }, { w: 'fiebat', g: "fio의 미완료: 일어났다", pal: 'red' },
    { w: 'ut', g: "접속사: ~라는 (결과)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "부사: 덜" }, { w: 'late', g: "부사: 널리" },
    { w: 'vagarentur', g: "형상 동사 vagor의 미완료 접속법: 그들이 떠돌았다", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "부사: 덜" },
    { w: 'facile', g: "부사: 쉽게" }, { w: 'finitimis', g: "복수 여격: 이웃들에게" }, { w: 'bellum', g: "단수 대격: 전쟁" },
    { w: 'inferre', g: "현재 부정사: 가져오다" }, { w: 'possent', g: "미완료 접속법, 3인칭 복수: 그들이 할 수 있었다", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "결과절: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "이런 일들을 이루기에 그들은 2년이면 자신들에게 충분하다고 여겼다", words: [
    { w: "광고", g: "대격을 취하는 전치사: ~를 위해 (목적)", pal: 'red' }, { w: 'eas', g: "복수 여성 대격, res와 함께", pal: 'red' }, { w: 'res', g: "복수 대격: 일들", pal: 'red' },
    { w: 'conficiendas', g: "동형사, 복수 여성 대격, res와 함께: 이루어져야 할", pal: 'red' }, { w: 'biennium', g: "단수 대격: esse의 주어" },
    { w: 'sibi', g: "관련의 여격: 자신들에게" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "현재 부정사: duxerunt 뒤의 간접 화법", pal: 'blue' },
    { w: 'duxerunt', g: "완료 능동 직설법, 3인칭 복수: 그들이 여겼다", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + 동형사: 목적"], [4, 7, 'blue', "간접 화법"]] },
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
export const BUILD = ["상류 쪽 말뚝", "하류 쪽 말뚝", 'crossbeams', 'braces', 'deck', "버팀 말뚝", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
