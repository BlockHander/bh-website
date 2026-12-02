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
  { key: 'celtae', name: "Celtae, “dalam bahasa kita Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "Wilayah (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "Helvetii", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "Germani", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["Perancis", "Belgium", "Belanda", "Jerman", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (Garonne)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (Seine)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (Marne)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (Rhine)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (Rhone)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7: jambatan yang Caesar perintahkan dipotong" },
  { name: "orang Carnutes", at: [1.49, 48.45], why: "6.13: tempat Druid bertemu" },
  { name: "Jambatan Caesar", at: [7.5, 50.4], why: "4.17: mungkin berhampiran Koblenz" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Piso dan A. Gabinius (58 BCE)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "Seluruh Gaul dibahagikan kepada tiga bahagian", words: [
    { w: "Gallia", g: "nominatif tunggal: subjek", pal: 'red' }, { w: 'est', g: "kata kerja: ialah" }, { w: 'omnis', g: "nominatif tunggal, dengan Gallia", pal: 'red' },
    { w: 'divisa', g: "participel pasif sempurna, nominatif tunggal feminin, dengan Gallia: dibahagikan", pal: 'red' }, { w: 'in', g: "preposisi: ke dalam (dengan akusatif)" },
    { w: 'partes', g: "akusatif jamak: objek bagi in", pal: 'blue' }, { w: 'tres', g: "akusatif jamak, dengan partes", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "daripadanya orang Belgae mendiami satu bahagian, orang Aquitani satu lagi, (dan) mereka yang dipanggil Celt dalam bahasa mereka sendiri, Gaul dalam bahasa kita, bahagian ketiga", words: [
    { w: 'quarum', g: "kata ganti relatif, genitif jamak feminin: bagi (partes)", pal: 'red' }, { w: 'unam', g: "akusatif tunggal feminin: satu (bahagian)" },
    { w: 'incolunt', g: "indikatif aktif kini, orang ke-3 jamak: mendiami" }, { w: "Belgae", g: "nominatif jamak: subjek" }, { w: 'aliam', g: "akusatif tunggal feminin: satu lagi (bahagian)" },
    { w: "Aquitani", g: "nominatif jamak: subjek (incolunt difahami)" }, { w: 'tertiam', g: "akusatif tunggal feminin: bahagian ketiga" },
    { w: 'qui', g: "kata ganti relatif, nominatif jamak: (mereka) yang", pal: 'blue' }, { w: 'ipsorum', g: "genitif jamak: milik mereka sendiri", pal: 'blue' },
    { w: 'lingua', g: "ablatif tunggal: dalam bahasa (mereka)", pal: 'blue' }, { w: "Celtae", g: "nominatif jamak: predikat (dipanggil Celt)" },
    { w: 'nostra', g: "ablatif tunggal feminin: dalam bahasa kita (lingua difahami)", pal: 'blue' }, { w: "Galli", g: "nominatif jamak: predikat (dipanggil Gaul)" },
    { w: 'appellantur', g: "indikatif pasif kini, orang ke-3 jamak: dipanggil" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "klausa relatif: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "dia memujuk negeri itu keluar dari wilayah mereka dengan semua tentera mereka", words: [
    { w: 'civitati', g: "datif tunggal: persuadeo mengambil datif" }, { w: 'persuasit', g: "indikatif aktif sempurna, orang ke-3 tunggal: dia memujuk", pal: 'red' },
    { w: 'ut', g: "konjungsi: bahawa (memperkenalkan perintah tak langsung)", pal: 'blue' }, { w: 'de', g: "preposisi dengan ablatif: daripada" },
    { w: 'finibus', g: "ablatif jamak: wilayah", pal: 'blue' }, { w: 'suis', g: "ablatif jamak, dengan finibus: milik mereka sendiri", pal: 'blue' }, { w: 'cum', g: "preposisi dengan ablatif: dengan" },
    { w: 'omnibus', g: "ablatif jamak, dengan copiis", pal: 'blue' }, { w: 'copiis', g: "ablatif jamak: tentera (penyertaan)", pal: 'blue' }, { w: 'exirent', g: "subjungtif aktif tak sempurna, orang ke-3 jamak: (bahawa) mereka keluar", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "perintah tak langsung: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "Dengan segala-galanya telah disediakan untuk pemergian, mereka menetapkan satu hari", words: [
    { w: "Omnibus", g: "ablatif jamak, dengan rebus", pal: 'red' }, { w: 'rebus', g: "ablatif jamak: perkara", pal: 'red' }, { w: 'ad', g: "preposisi dengan akusatif: untuk" },
    { w: 'profectionem', g: "akusatif tunggal: pemergian" }, { w: 'comparatis', g: "participel pasif sempurna, ablatif jamak, dengan rebus: setelah disediakan", pal: 'red' },
    { w: 'diem', g: "akusatif tunggal: objek bagi dicunt", pal: 'blue' }, { w: 'dicunt', g: "indikatif aktif kini, orang ke-3 jamak: mereka menetapkan (kini sejarah)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "ablatif mutlak"]] },
  s5: { ref: '1.2.2', en: "(dia memujuk mereka) bahawa ia sangat mudah, kerana mereka mengatasi semua orang dalam keberanian, untuk menguasai seluruh Gaul", words: [
    { w: 'perfacile', g: "neuter tunggal: sangat mudah (predikat)" }, { w: 'esse', g: "infinitif kini: pernyataan tak langsung selepas persuasit", pal: 'red' },
    { w: 'cum', g: "konjungsi dengan subjungtif: kerana", pal: 'blue' }, { w: 'virtute', g: "ablatif tunggal: dalam keberanian (berkenaan)" },
    { w: 'omnibus', g: "datif jamak: praesto mengambil datif" }, { w: 'praestarent', g: "subjungtif tak sempurna, orang ke-3 jamak: mereka mengatasi", pal: 'blue' },
    { w: 'totius', g: "genitif tunggal, dengan Galliae" }, { w: "Galliae", g: "genitif tunggal: bagi Gaul" }, { w: 'imperio', g: "ablatif tunggal: potior mengambil ablatif" },
    { w: 'potiri', g: "infinitif kini bagi deponen potior: menguasai", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "klausa cum: kerana …"], [0, 9, 'red', "pernyataan tak langsung: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "Daripada perkara ini berlakulah bahawa mereka mengembara kurang jauh dan kurang mudah berperang dengan jiran mereka", words: [
    { w: "His", g: "ablatif jamak, dengan rebus", pal: 'blue' }, { w: 'rebus', g: "ablatif jamak: daripada perkara ini (sebab)", pal: 'blue' }, { w: 'fiebat', g: "tak sempurna bagi fio: ia berlaku", pal: 'red' },
    { w: 'ut', g: "konjungsi: bahawa (akibat)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "kata keterangan: kurang" }, { w: 'late', g: "kata keterangan: jauh" },
    { w: 'vagarentur', g: "subjungtif tak sempurna bagi deponen vagor: mereka mengembara", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "kata keterangan: kurang" },
    { w: 'facile', g: "kata keterangan: mudah" }, { w: 'finitimis', g: "datif jamak: terhadap jiran" }, { w: 'bellum', g: "akusatif tunggal: perang" },
    { w: 'inferre', g: "infinitif kini: melancarkan" }, { w: 'possent', g: "subjungtif tak sempurna, orang ke-3 jamak: mereka boleh", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "klausa akibat: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "Untuk melaksanakan perkara ini mereka menganggap dua tahun cukup bagi diri mereka", words: [
    { w: "Iklan", g: "preposisi dengan akusatif: untuk (tujuan)", pal: 'red' }, { w: 'eas', g: "akusatif jamak feminin, dengan res", pal: 'red' }, { w: 'res', g: "akusatif jamak: perkara", pal: 'red' },
    { w: 'conficiendas', g: "gerundif, akusatif jamak feminin, dengan res: untuk dilaksanakan", pal: 'red' }, { w: 'biennium', g: "akusatif tunggal: subjek bagi esse" },
    { w: 'sibi', g: "datif rujukan: bagi diri mereka" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "infinitif kini: pernyataan tak langsung selepas duxerunt", pal: 'blue' },
    { w: 'duxerunt', g: "indikatif aktif sempurna, orang ke-3 jamak: mereka menganggap", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + gerundif: tujuan"], [4, 7, 'blue', "pernyataan tak langsung"]] },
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
export const BUILD = ["tiang di hulu", "tiang di hilir", 'crossbeams', 'braces', 'deck', "cerucuk penopang", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
