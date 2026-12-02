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
  { key: 'celtae', name: "Celtae, “na nossa língua Galli”", la: "Celtae", label: [1.8, 47.0] },
];
export const PROVINCE = { name: "a Província (provincia nostra)", poly: [[1.6, 43.2], [2.5, 44.2], [4.0, 44.6], [4.9, 45.8], [6.0, 46.2], [6.9, 45.9], [7.5, 44.0], [7.3, 43.6], [3.0, 42.4]], label: [4.6, 43.9] };
export const HELVETII = { name: "Helvécios", poly: [[6.0, 46.15], [7.0, 47.45], [8.5, 47.75], [9.6, 47.65], [9.4, 46.5], [7.0, 46.2]], label: [8.0, 46.9] };
export const GERMANI = { name: "Germanos", poly: [[7.6, 47.5], [8.3, 50.0], [7.0, 51.0], [6.0, 52.1], [12.5, 52.5], [12.5, 47.4]], label: [10.2, 50.2] };
export const GAUL_COUNTRIES = ["França", "Bélgica", "Países Baixos", "Alemanha", 'Switzerland'];
// the rivers of 1.1-2 and the Rhone of 1.2 and 1.6, source to mouth
export const RIVERS = [
  { name: "Garumna (Garona)", pts: [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.57, 44.84], [-1.1, 45.6]] },
  { name: "Sequana (Sena)", pts: [[4.7, 47.5], [4.07, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]] },
  { name: "Matrona (Marne)", pts: [[5.3, 47.9], [4.36, 48.95], [3.4, 49.04], [2.45, 48.82]] },
  { name: "Rhenus (Reno)", pts: [[9.2, 47.6], [7.6, 47.56], [7.75, 48.58], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [5.86, 51.84], [4.1, 51.95]] },
  { name: "Rhodanus (Ródano)", pts: [[6.15, 46.2], [4.83, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] },
];
export const PLACES = [
  { name: "Genava (Genebra)", at: [6.14, 46.2], why: "1.6-7: a ponte que César manda cortar" },
  { name: "os carnutes", at: [1.49, 48.45], why: "6.13: onde os druidas se reúnem" },
  { name: "A ponte de César", at: [7.5, 50.4], why: "4.17: provavelmente perto de Coblença" },
];
// the opener cycles the three parts, one lit at a time
export const partAt = u => Math.min(Math.floor(3 * smooth(0.02, 0.98, u) * 0.9999), 2);
export const gaulU = u => ({ k: partAt(u), rise: smooth(0.0, 0.08, frac(3 * u)) * (1 - smooth(0.9, 1, frac(3 * u))), rivers: smooth(0.04, 0.4, u) });
// 1.2.6, 1.5.2-3, 1.3.2, 1.4.2, 1.6.3: the Helvetii's numbers as Caesar gives them
export const HELV = { long: 240, wide: 180, oppida: 12, vici: 400, months: 3, years: 2, clients: 10000, consuls: "L. Pisão e A. Gabínio (58 a.C.)" };

// ---------- sentences as tiles: each word, its grammar, the pairs that agree and the clauses ----------
// pal: red is what the page is about, blue the second thing; arches [i, j, pal]; clauses [i0, i1, pal, label]
export const S = {
  s1: { ref: '1.1.1', en: "Toda a Gália está dividida em três partes", words: [
    { w: "Gallia", g: "nominativo singular: o sujeito", pal: 'red' }, { w: 'est', g: "verbo: é" }, { w: 'omnis', g: "nominativo singular, com Gallia", pal: 'red' },
    { w: 'divisa', g: "particípio passado passivo, nominativo singular feminino, com Gallia: dividida", pal: 'red' }, { w: 'in', g: "preposição: em (com o acusativo)" },
    { w: 'partes', g: "acusativo plural: objeto de in", pal: 'blue' }, { w: 'tres', g: "acusativo plural, com partes", pal: 'blue' }],
    arches: [[0, 2, 'red'], [0, 3, 'red'], [5, 6, 'blue']], clauses: [] },
  s2: { ref: '1.1.1', wrap: 7, en: "das quais os belgas habitam uma, os aquitanos outra, (e) aqueles que na língua deles são chamados celtas, na nossa gauleses, a terceira", words: [
    { w: 'quarum', g: "pronome relativo, genitivo plural feminino: das quais (partes)", pal: 'red' }, { w: 'unam', g: "acusativo singular feminino: uma (parte)" },
    { w: 'incolunt', g: "presente do indicativo ativo, 3ª pessoa do plural: habitam" }, { w: "Belgae", g: "nominativo plural: sujeito" }, { w: 'aliam', g: "acusativo singular feminino: outra (parte)" },
    { w: "Aquitani", g: "nominativo plural: sujeito (incolunt subentendido)" }, { w: 'tertiam', g: "acusativo singular feminino: a terceira (parte)" },
    { w: 'qui', g: "pronome relativo, nominativo plural: (aqueles) que", pal: 'blue' }, { w: 'ipsorum', g: "genitivo plural: deles próprios", pal: 'blue' },
    { w: 'lingua', g: "ablativo singular: na (sua) língua", pal: 'blue' }, { w: "Celtae", g: "nominativo plural: predicativo (chamados celtas)" },
    { w: 'nostra', g: "ablativo singular feminino: na nossa (lingua subentendido)", pal: 'blue' }, { w: "Galli", g: "nominativo plural: predicativo (chamados gauleses)" },
    { w: 'appellantur', g: "presente do indicativo passivo, 3ª pessoa do plural: são chamados" }],
    arches: [[8, 9, 'blue']], clauses: [[7, 13, 'blue', "oração relativa: qui … appellantur"]], antecedent: "partes (1.1.1)" },
  s3: { ref: '1.2.1', en: "persuadiu a cidade a sair de seu território com todas as suas forças", words: [
    { w: 'civitati', g: "dativo singular: persuadeo pede o dativo" }, { w: 'persuasit', g: "pretérito perfeito do indicativo ativo, 3ª pessoa do singular: ele persuadiu", pal: 'red' },
    { w: 'ut', g: "conjunção: que (introduzindo uma ordem indireta)", pal: 'blue' }, { w: 'de', g: "preposição com o ablativo: de" },
    { w: 'finibus', g: "ablativo plural: território", pal: 'blue' }, { w: 'suis', g: "ablativo plural, com finibus: seus próprios", pal: 'blue' }, { w: 'cum', g: "preposição com o ablativo: com" },
    { w: 'omnibus', g: "ablativo plural, com copiis", pal: 'blue' }, { w: 'copiis', g: "ablativo plural: forças (companhia)", pal: 'blue' }, { w: 'exirent', g: "pretérito imperfeito do subjuntivo ativo, 3ª pessoa do plural: (que) eles saíssem", pal: 'red' }],
    arches: [[4, 5, 'blue'], [7, 8, 'blue']], clauses: [[2, 9, 'red', "ordem indireta: ut … exirent"]] },
  s4: { ref: '1.6.3', en: "Estando tudo preparado para a partida, marcam um dia", words: [
    { w: "Omnibus", g: "ablativo plural, com rebus", pal: 'red' }, { w: 'rebus', g: "ablativo plural: coisas", pal: 'red' }, { w: 'ad', g: "preposição com o acusativo: para" },
    { w: 'profectionem', g: "acusativo singular: partida" }, { w: 'comparatis', g: "particípio passado passivo, ablativo plural, com rebus: tendo sido preparadas", pal: 'red' },
    { w: 'diem', g: "acusativo singular: objeto de dicunt", pal: 'blue' }, { w: 'dicunt', g: "presente do indicativo ativo, 3ª pessoa do plural: marcam (presente histórico)", pal: 'blue' }],
    arches: [[0, 1, 'red'], [1, 4, 'red']], clauses: [[0, 4, 'red', "ablativo absoluto"]] },
  s5: { ref: '1.2.2', en: "(persuadiu-os) de que era muito fácil, já que superavam todos em coragem, tomar o domínio de toda a Gália", words: [
    { w: 'perfacile', g: "neutro singular: muito fácil (predicativo)" }, { w: 'esse', g: "infinitivo presente: discurso indireto depois de persuasit", pal: 'red' },
    { w: 'cum', g: "conjunção com o subjuntivo: já que", pal: 'blue' }, { w: 'virtute', g: "ablativo singular: em coragem (relação)" },
    { w: 'omnibus', g: "dativo plural: praesto pede o dativo" }, { w: 'praestarent', g: "pretérito imperfeito do subjuntivo, 3ª pessoa do plural: superavam", pal: 'blue' },
    { w: 'totius', g: "genitivo singular, com Galliae" }, { w: "Galliae", g: "genitivo singular: da Gália" }, { w: 'imperio', g: "ablativo singular: potior pede o ablativo" },
    { w: 'potiri', g: "infinitivo presente do depoente potior: tomar o domínio de", pal: 'red' }],
    arches: [[6, 7, 'blue'], [8, 9, 'red']], clauses: [[2, 5, 'blue', "oração com cum: já que …"], [0, 9, 'red', "discurso indireto: perfacile esse … potiri"]] },
  s6: { ref: '1.2.4', wrap: 8, en: "Por essas coisas acontecia que erravam menos amplamente e podiam com menos facilidade fazer guerra aos vizinhos", words: [
    { w: "His", g: "ablativo plural, com rebus", pal: 'blue' }, { w: 'rebus', g: "ablativo plural: por essas coisas (causa)", pal: 'blue' }, { w: 'fiebat', g: "pretérito imperfeito de fio: acontecia", pal: 'red' },
    { w: 'ut', g: "conjunção: que (consequência)", pal: 'red' }, { w: 'et', g: 'both' }, { w: 'minus', g: "advérbio: menos" }, { w: 'late', g: "advérbio: amplamente" },
    { w: 'vagarentur', g: "pretérito imperfeito do subjuntivo do depoente vagor: erravam", pal: 'red' }, { w: 'et', g: 'and' }, { w: 'minus', g: "advérbio: menos" },
    { w: 'facile', g: "advérbio: facilmente" }, { w: 'finitimis', g: "dativo plural: contra os vizinhos" }, { w: 'bellum', g: "acusativo singular: guerra" },
    { w: 'inferre', g: "infinitivo presente: levar" }, { w: 'possent', g: "pretérito imperfeito do subjuntivo, 3ª pessoa do plural: podiam", pal: 'red' }],
    arches: [[0, 1, 'blue']], clauses: [[3, 14, 'red', "oração consecutiva: ut … vagarentur … possent"]] },
  s7: { ref: '1.3.2', en: "Para realizar essas coisas, consideraram dois anos suficientes para si", words: [
    { w: "Anúncio", g: "preposição com o acusativo: para (finalidade)", pal: 'red' }, { w: 'eas', g: "acusativo plural feminino, com res", pal: 'red' }, { w: 'res', g: "acusativo plural: coisas", pal: 'red' },
    { w: 'conficiendas', g: "gerundivo, acusativo plural feminino, com res: a serem realizadas", pal: 'red' }, { w: 'biennium', g: "acusativo singular: sujeito de esse" },
    { w: 'sibi', g: "dativo de referência: para si" }, { w: 'satis', g: 'enough' }, { w: 'esse', g: "infinitivo presente: discurso indireto depois de duxerunt", pal: 'blue' },
    { w: 'duxerunt', g: "pretérito perfeito do indicativo ativo, 3ª pessoa do plural: consideraram", pal: 'blue' }],
    arches: [[1, 2, 'red'], [2, 3, 'red']], clauses: [[0, 3, 'red', "ad + gerundivo: finalidade"], [4, 7, 'blue', "discurso indireto"]] },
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
export const BUILD = ["estacas rio acima", "estacas rio abaixo", 'crossbeams', 'braces', 'deck', "estacas de contraforte", 'fenders'];
export const bridgeU = u => ({ stage: BUILD.map((_, i) => smooth(0.03 + 0.09 * i, 0.1 + 0.09 * i, u)), flood: smooth(0.7, 0.8, u) * (1 - smooth(0.88, 0.95, u)), out: 1 - smooth(0.95, 1, u) });
export const FLOW = 3;     // seconds per ripple of the current; divides RUN.bridge

// ---------- the Druids, 6.13-14 ----------
export const DRUIDS = { years: 20, classes: ['druides', 'equites'], plebs: "plebes paene servorum habetur loco" };
export const druidU = u => ({ gather: smooth(0.06, 0.5, u), hold: smooth(0.5, 0.6, u), out: 1 - smooth(0.92, 1, u) });
export const CROWD = 16;
