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
  { key: 'belgae', name: 'Belgae', la: 'Belgae', poly: [[0.0, 49.5], [1.1, 49.45], [2.35, 48.85], [3.4, 49.04], [4.4, 48.95], [5.3, 47.9], [6.5, 48.2], [7.7, 48.6], [8.2, 50.0], [7.0, 50.9], [5.9, 51.8], [4.0, 52.2], [1.5, 51.2], [0.0, 50.2]], label: [3.6, 50.3] },
  { key: 'aquitani', name: 'Aquitani', la: 'Aquitani', poly: [[-1.9, 46.0], [-1.0, 45.6], [-0.6, 44.9], [0.6, 44.2], [1.4, 43.6], [1.0, 42.6], [-1.8, 43.2]], label: [-0.6, 43.9] },
  { key: 'celtae', name: 'Celtae, “in our language Galli”', la: 'Celtae', label: [1.8, 47.0] },
];
export const PROVINCE = { name: 'the Province (provincia nostra)', poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: 'Helvetii', poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: 'Germani', poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ['France', 'Belgium', 'Netherlands', 'Germany', 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: 'Garumna (Garonne)', pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: 'Sequana (Seine)', pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: 'Matrona (Marne)', pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: 'Rhenus (Rhine)', pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: 'Rhodanus (Rhone)', pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: 'Genava', at: [6.14, 46.2], why: '1.6-7: the bridge Caesar orders cut' },
  { name: 'the Carnutes', at: [1.49, 48.45], why: '6.13: where the Druids meet' },
  { name: 'Caesar’s bridge', at: [7.5, 50.4], why: '4.17: probably near Koblenz' },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: 'L. Piso and A. Gabinius (58 BCE)' };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: 'All Gaul is divided into three parts', words: [
    { w: 'Gallia', g: 'nominative singular: the subject', pal: 'red' }, { w: 'est', g: 'verb: is' }, { w: 'omnis', g: 'nominative singular, with Gallia', pal: 'red' },
    { w: 'divisa', g: 'perfect passive participle, nominative singular feminine, with Gallia: divided', pal: 'red' }, { w: 'in', g: 'preposition: into (with the accusative)' },
    { w: 'partes', g: 'accusative plural: object of in', pal: 'blue' }, { w: 'tres', g: 'accusative plural, with partes', pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: 'of which the Belgae inhabit one, the Aquitani another, (and) those who are called Celts in their own language, in ours Gauls, the third', words: [
    { w: 'quarum', g: 'relative pronoun, genitive plural feminine: of which (partes)', pal: 'red' }, { w: 'unam', g: 'accusative singular feminine: one (part)' },
    { w: 'incolunt', g: 'present active indicative, 3rd plural: inhabit' }, { w: 'Belgae', g: 'nominative plural: subject' }, { w: 'aliam', g: 'accusative singular feminine: another (part)' },
    { w: 'Aquitani', g: 'nominative plural: subject (incolunt understood)' }, { w: 'tertiam', g: 'accusative singular feminine: the third (part)' },
    { w: 'qui', g: 'relative pronoun, nominative plural: (those) who', pal: 'blue' }, { w: 'ipsorum', g: 'genitive plural: their own', pal: 'blue' },
    { w: 'lingua', g: 'ablative singular: in (their) language', pal: 'blue' }, { w: 'Celtae', g: 'nominative plural: predicate (called Celts)' },
    { w: 'nostra', g: 'ablative singular feminine: in ours (lingua understood)', pal: 'blue' }, { w: 'Galli', g: 'nominative plural: predicate (called Gauls)' },
    { w: 'appellantur', g: 'present passive indicative, 3rd plural: are called' }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', 'relative clause: qui … appellantur']], antecedent: 'partes (1.1.1)' },
  s3: { ref: '1.2.1', en: 'he persuaded the state to go out from their territory with all their forces', words: [
    { w: 'civitati', g: 'dative singular: persuadeo takes the dative' }, { w: 'persuasit', g: 'perfect active indicative, 3rd singular: he persuaded', pal: 'red' },
    { w: 'ut', g: 'conjunction: that (introducing an indirect command)', pal: 'blue' }, { w: 'de', g: 'preposition with the ablative: from' },
    { w: 'finibus', g: 'ablative plural: territory', pal: 'blue' }, { w: 'suis', g: 'ablative plural, with finibus: their own', pal: 'blue' }, { w: 'cum', g: 'preposition with the ablative: with' },
    { w: 'omnibus', g: 'ablative plural, with copiis', pal: 'blue' }, { w: 'copiis', g: 'ablative plural: forces (accompaniment)', pal: 'blue' }, { w: 'exirent', g: 'imperfect active subjunctive, 3rd plural: (that) they go out', pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', 'indirect command: ut … exirent']] },
  s4: { ref: '1.6.3', en: 'With everything prepared for the departure, they name a day', words: [
    { w: 'Omnibus', g: 'ablative plural, with rebus', pal: 'red' }, { w: 'rebus', g: 'ablative plural: things', pal: 'red' }, { w: 'ad', g: 'preposition with the accusative: for' },
    { w: 'profectionem', g: 'accusative singular: departure' }, { w: 'comparatis', g: 'perfect passive participle, ablative plural, with rebus: having been prepared', pal: 'red' },
    { w: 'diem', g: 'accusative singular: object of dicunt', pal: 'blue' }, { w: 'dicunt', g: 'present active indicative, 3rd plural: they name (historical present)', pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', 'ablative absolute']] },
  s5: { ref: '1.2.2', en: '(he persuaded them) that it was very easy, since they surpassed all in courage, to gain control of all Gaul', words: [
    { w: 'perfacile', g: 'neuter singular: very easy (predicate)' }, { w: 'esse', g: 'present infinitive: indirect statement after persuasit', pal: 'red' },
    { w: 'cum', g: 'conjunction with the subjunctive: since', pal: 'blue' }, { w: 'virtute', g: 'ablative singular: in courage (respect)' },
    { w: 'omnibus', g: 'dative plural: praesto takes the dative' }, { w: 'praestarent', g: 'imperfect subjunctive, 3rd plural: they surpassed', pal: 'blue' },
    { w: 'totius', g: 'genitive singular, with Galliae' }, { w: 'Galliae', g: 'genitive singular: of Gaul' }, { w: 'imperio', g: 'ablative singular: potior takes the ablative' },
    { w: 'potiri', g: 'present infinitive of the deponent potior: to gain control of', pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', 'cum clause: since …'], [0, 9, 'red', 'indirect statement: perfacile esse … potiri']] },
  s6: { ref: '1.2.4', wrap: 8, en: 'From these things it happened that they both wandered less widely and could less easily make war on their neighbors', words: [
    { w: 'His', g: 'ablative plural, with rebus', pal: 'blue' }, { w: 'rebus', g: 'ablative plural: from these things (cause)', pal: 'blue' }, { w: 'fiebat', g: 'imperfect of fio: it happened', pal: 'red' },
    { w: 'ut', g: 'conjunction: that (result)', pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: 'adverb: less' }, { w: 'late', g: 'adverb: widely' },
    { w: 'vagarentur', g: 'imperfect subjunctive of the deponent vagor: they wandered', pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: 'adverb: less' },
    { w: 'facile', g: 'adverb: easily' }, { w: 'finitimis', g: 'dative plural: on the neighbors' }, { w: 'bellum', g: 'accusative singular: war' },
    { w: 'inferre', g: 'present infinitive: to bring' }, { w: 'possent', g: 'imperfect subjunctive, 3rd plural: they could', pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', 'result clause: ut … vagarentur … possent']] },
  s7: { ref: '1.3.2', en: 'For accomplishing these things they considered two years enough for themselves', words: [
    { w: 'Ad', g: 'preposition with the accusative: for (purpose)', pal: 'red' }, { w: 'eas', g: 'accusative plural feminine, with res', pal: 'red' }, { w: 'res', g: 'accusative plural: things', pal: 'red' },
    { w: 'conficiendas', g: 'gerundive, accusative plural feminine, with res: to be accomplished', pal: 'red' }, { w: 'biennium', g: 'accusative singular: subject of esse' },
    { w: 'sibi', g: 'dative of reference: for themselves' }, { w: 'satis', g: 'enough' }, { w: 'esse', g: 'present infinitive: indirect statement after duxerunt', pal: 'blue' },
    { w: 'duxerunt', g: 'perfect active indicative, 3rd plural: they considered', pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', 'ad + gerundive: purpose'], [4, 7, 'blue', 'indirect statement']] },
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
export const BRIDGE_418 = 'Diebus X, quibus materia coepta erat comportari, omni opere effecto exercitus traducitur.';
// the build, in Caesar's order, then the river rising against it
export const BUILD = ['posts upstream', 'posts downstream', 'crossbeams', 'braces', 'deck', 'buttress piles', 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: 'plebes paene servorum habetur loco' };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
