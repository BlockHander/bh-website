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
  { key: 'celtae', name: "Celtae, “en nuestra lengua Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "la Provincia (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "Helvecios", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "Germanos", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["Francia", "Bélgica", "Países Bajos", "Alemania", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (Garona)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (Sena)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (Marne)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (Rin)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (Ródano)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava", at: [6.14, 46.2], why: "1.6-7: el puente que César manda cortar" },
  { name: "los carnutos", at: [1.49, 48.45], why: "6.13: donde se reúnen los druidas" },
  { name: "El puente de César", at: [7.5, 50.4], why: "4.17: probablemente cerca de Coblenza" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Pisón y A. Gabinio (58 a. C.)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "Toda la Galia está dividida en tres partes", words: [
    { w: "Gallia", g: "nominativo singular: el sujeto", pal: 'red' }, { w: 'est', g: "verbo: es" }, { w: 'omnis', g: "nominativo singular, con Gallia", pal: 'red' },
    { w: 'divisa', g: "participio pasivo perfecto, nominativo singular femenino, con Gallia: dividida", pal: 'red' }, { w: 'in', g: "preposición: en (con el acusativo)" },
    { w: 'partes', g: "acusativo plural: complemento directo de in", pal: 'blue' }, { w: 'tres', g: "acusativo plural, con partes", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "de las cuales los belgas habitan una, los aquitanos otra, (y) los que se llaman celtas en su propia lengua, en la nuestra galos, la tercera", words: [
    { w: 'quarum', g: "pronombre relativo, genitivo plural femenino: de las cuales (partes)", pal: 'red' }, { w: 'unam', g: "acusativo singular femenino: una (parte)" },
    { w: 'incolunt', g: "presente activo de indicativo, 3.ª persona del plural: habitan" }, { w: "Belgae", g: "nominativo plural: sujeto" }, { w: 'aliam', g: "acusativo singular femenino: otra (parte)" },
    { w: "Aquitani", g: "nominativo plural: sujeto (incolunt sobrentendido)" }, { w: 'tertiam', g: "acusativo singular femenino: la tercera (parte)" },
    { w: 'qui', g: "pronombre relativo, nominativo plural: (los) que", pal: 'blue' }, { w: 'ipsorum', g: "genitivo plural: su propia", pal: 'blue' },
    { w: 'lingua', g: "ablativo singular: en (su) lengua", pal: 'blue' }, { w: "Celtae", g: "nominativo plural: predicativo (llamados celtas)" },
    { w: 'nostra', g: "ablativo singular femenino: en la nuestra (lingua sobrentendido)", pal: 'blue' }, { w: "Galli", g: "nominativo plural: predicativo (llamados galos)" },
    { w: 'appellantur', g: "presente pasivo de indicativo, 3.ª persona del plural: son llamados" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "oración de relativo: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "persuadió a la ciudad de que saliera de su territorio con todas sus fuerzas", words: [
    { w: 'civitati', g: "dativo singular: persuadeo rige dativo" }, { w: 'persuasit', g: "perfecto activo de indicativo, 3.ª persona del singular: persuadió", pal: 'red' },
    { w: 'ut', g: "conjunción: que (introduce un mandato indirecto)", pal: 'blue' }, { w: 'de', g: "preposición con ablativo: de, desde" },
    { w: 'finibus', g: "ablativo plural: territorio", pal: 'blue' }, { w: 'suis', g: "ablativo plural, con finibus: sus propios", pal: 'blue' }, { w: 'cum', g: "preposición con ablativo: con" },
    { w: 'omnibus', g: "ablativo plural, con copiis", pal: 'blue' }, { w: 'copiis', g: "ablativo plural: fuerzas (compañía)", pal: 'blue' }, { w: 'exirent', g: "imperfecto activo de subjuntivo, 3.ª persona del plural: (que) salieran", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "mandato indirecto: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "Preparado todo para la partida, fijan un día", words: [
    { w: "Omnibus", g: "ablativo plural, con rebus", pal: 'red' }, { w: 'rebus', g: "ablativo plural: cosas", pal: 'red' }, { w: 'ad', g: "preposición con acusativo: para" },
    { w: 'profectionem', g: "acusativo singular: partida" }, { w: 'comparatis', g: "participio pasivo perfecto, ablativo plural, con rebus: habiendo sido preparadas", pal: 'red' },
    { w: 'diem', g: "acusativo singular: complemento directo de dicunt", pal: 'blue' }, { w: 'dicunt', g: "presente activo de indicativo, 3.ª persona del plural: fijan (presente histórico)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "ablativo absoluto"]] },
  s5: { ref: '1.2.2', en: "(les persuadió) de que era muy fácil, puesto que superaban a todos en valor, adueñarse de toda la Galia", words: [
    { w: 'perfacile', g: "neutro singular: muy fácil (predicativo)" }, { w: 'esse', g: "infinitivo presente: estilo indirecto después de persuasit", pal: 'red' },
    { w: 'cum', g: "conjunción con subjuntivo: puesto que", pal: 'blue' }, { w: 'virtute', g: "ablativo singular: en valor (respecto)" },
    { w: 'omnibus', g: "dativo plural: praesto rige dativo" }, { w: 'praestarent', g: "imperfecto de subjuntivo, 3.ª persona del plural: superaban", pal: 'blue' },
    { w: 'totius', g: "genitivo singular, con Galliae" }, { w: "Galliae", g: "genitivo singular: de la Galia" }, { w: 'imperio', g: "ablativo singular: potior rige ablativo" },
    { w: 'potiri', g: "infinitivo presente del deponente potior: adueñarse de", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "oración con cum: puesto que …"], [0, 9, 'red', "estilo indirecto: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "De estas circunstancias resultaba que vagaban menos lejos y podían hacer la guerra con menos facilidad a sus vecinos", words: [
    { w: "His", g: "ablativo plural, con rebus", pal: 'blue' }, { w: 'rebus', g: "ablativo plural: de estas circunstancias (causa)", pal: 'blue' }, { w: 'fiebat', g: "imperfecto de fio: sucedía", pal: 'red' },
    { w: 'ut', g: "conjunción: que (consecuencia)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "adverbio: menos" }, { w: 'late', g: "adverbio: ampliamente" },
    { w: 'vagarentur', g: "imperfecto de subjuntivo del deponente vagor: vagaban", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "adverbio: menos" },
    { w: 'facile', g: "adverbio: fácilmente" }, { w: 'finitimis', g: "dativo plural: a los vecinos" }, { w: 'bellum', g: "acusativo singular: guerra" },
    { w: 'inferre', g: "infinitivo presente: llevar" }, { w: 'possent', g: "imperfecto de subjuntivo, 3.ª persona del plural: podían", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "oración de consecuencia: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "Para cumplir estas cosas consideraron suficientes para sí dos años", words: [
    { w: "Anuncio", g: "preposición con acusativo: para (finalidad)", pal: 'red' }, { w: 'eas', g: "acusativo plural femenino, con res", pal: 'red' }, { w: 'res', g: "acusativo plural: cosas", pal: 'red' },
    { w: 'conficiendas', g: "gerundivo, acusativo plural femenino, con res: que han de cumplirse", pal: 'red' }, { w: 'biennium', g: "acusativo singular: sujeto de esse" },
    { w: 'sibi', g: "dativo de referencia: para sí mismos" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "infinitivo presente: estilo indirecto después de duxerunt", pal: 'blue' },
    { w: 'duxerunt', g: "perfecto activo de indicativo, 3.ª persona del plural: consideraron", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + gerundivo: finalidad"], [4, 7, 'blue', "estilo indirecto"]] },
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
export const BUILD = ["postes río arriba", "postes río abajo", 'crossbeams', 'braces', 'deck', "pilotes de contrafuerte", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
