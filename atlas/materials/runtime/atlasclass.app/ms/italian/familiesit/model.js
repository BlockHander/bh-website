// Families and communities (AP Italian CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws.
// The CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
// Facts used (checked 2026-11-13): Italian is official in Italy, San Marino, Vatican City and Switzerland (Swiss federal
// constitution art. 4: German, French, Italian, Romansh; Italian in Ticino and four valleys of Graubünden), and co-official
// in Slovenian Istria's coastal municipalities and Croatia's Istria County. ISTAT's macro-areas: Nord (Nord-ovest and
// Nord-est), Centro (Toscana, Umbria, Marche, Lazio), Sud (Abruzzo, Molise, Campania, Puglia, Basilicata, Calabria), Isole
// (Sicilia, Sardegna). Italy has 20 regions, 5 with a special statute.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, board: 18, tree: 20, piacere: 16, gap: 16, stress: 18, qa: 20, sets: 16 };
export const STILL = { map: 19, ppp: 11, read: 9, chart: 12, agree: 18, board: 7, tree: 9, piacere: 12, gap: 11, stress: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the course (CED pp. 6, 17–18, 89) ----------
export const UNITS = ["Keluarga dan Komuniti", "Bahasa dan Budaya", "Seni dan Kreativiti", "Sains dan Teknologi", "Kehidupan Kontemporari", "Konteks Global"];
export const MODES = [
  { key: 'interpretive', name: "Interpretatif", does: "fahami apa yang anda baca dan dengar: artikel, carta, teks sastera, laporan audio, temu bual" },
  { key: 'interpersonal', name: "Interpersonal", does: "berinteraksi dengan seseorang: dalam peperiksaan, Soal Jawab Projek" },
  { key: 'presentational', name: "Persembahan", does: "bercakap atau menulis untuk khalayak: Pembentangan Projek dan Esei Hujah" },
];
export const OFFICIAL = ['Italy', "San Marino", "Kota Vatican", 'Switzerland'];
export const REGIONS_IT = 20, SPECIAL = 5;
// the opener lights the Italian-speaking world an area at a time. Italy's macro-areas are drawn from polygons on
// [lon, lat] (ISTAT's grouping, traced roughly at the map's half-degree tiles); `where` picks the tiles
const CENTRO = [[9.4, 44.05], [12.75, 44.05], [13.95, 42.85], [13.3, 42.55], [13.05, 41.85], [13.85, 41.25], [12.4, 41.0], [9.4, 42.2]];
const inPoly = (poly, lon, lat) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; };
// Sicily stops at the Strait of Messina (Calabria's tip is across it, east of 15.6°E); Sardinia lies west of 10.2°E
const isola = t => (t.lat < 38.35 && t.lon > 12 && t.lon < 15.6) || (t.lon < 10.2 && t.lat < 41.35);
export const AREAS = [
  { key: 'nord', name: "Utara", it: "il Nord", note: "Piemonte hingga Friuli: Alps, lembah Po, Milano, Torino, Venezia", where: t => t.country === 'Italy' && t.lat >= 44.05 && !isola(t) },
  { key: 'centro', name: "Tengah", it: "il Centro", note: "Toscana, Umbria, Marche, Lazio: Firenze dan Roma", where: t => t.country === 'Italy' && inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'sud', name: "Selatan", it: "il Sud", note: "Abruzzo hingga Calabria: Napoli, Bari, Mezzogiorno", where: t => t.country === 'Italy' && t.lat < 44.05 && !inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'isole', name: "Pulau-pulau", it: "le Isole", note: "Sicilia dan Sardegna, kedua-duanya wilayah dengan statut khas", where: t => t.country === 'Italy' && isola(t) },
  { key: 'ticino', name: "Switzerland berbahasa Itali", it: "la Svizzera italiana", note: "Ticino dan lembah-lembah Itali di Graubünden: bahasa Itali ialah salah satu daripada empat bahasa kebangsaan Switzerland", where: t => t.country === 'Switzerland' && t.lon > 8.3 && t.lon < 10.3 && t.lat < (t.lon < 9.3 ? 46.65 : 46.4) },
  { key: 'istria', name: "Istria", it: 'l’Istria', note: "di Slovenia dan Croatia, di mana bahasa Itali turut rasmi untuk minoriti Itali bersejarah", where: t => (t.country === 'Slovenia' || t.country === 'Croatia') && t.lat < 45.62 && t.lon < 14.25 },
];
export const MICRO = [
  { key: 'sanmarino', name: "San Marino", it: "San Marino", lon: 12.45, lat: 43.94, note: "sebuah republik seluas kira-kira 61 km² di dalam Itali, antara Emilia-Romagna dan Marche" },
  { key: 'vaticano', name: "Kota Vatican", it: "la Città del Vaticano", lon: 12.45, lat: 41.9, note: "negara terkecil di dunia, di dalam Rome" },
];
export const MAP = { width: 72, crop: [4.5, 19.5, 35.8, 47.6], centre: [12, 41.9] };
export const mapU = u => AREAS.map((_, i) => smooth(0.04 + 0.12 * i, 0.12 + 0.12 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const areaNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "Hasil", it: 'prodotto', def: "artifak ketara atau tidak ketara: pakaian, alatan, makanan, monumen, karya seni, cerita", eg: "makan tengah hari Ahad dan hidangannya: antipasto, primo, secondo, dolce" },
  { key: 'practice', name: "Latihan", it: 'pratica', def: "corak tingkah laku sosial: cara orang memberi salam, bergaul, meraikan", eg: "il pranzo della domenica: keluarga berkumpul, selalunya di rumah datuk dan nenek, dan duduk di meja selama berjam-jam" },
  { key: 'perspective', name: "Perspektif", it: 'prospettiva', def: "nilai, kepercayaan dan sikap di sebalik produk dan amalan", eg: "masa bersama keluarga mendahului segala-galanya pada hari cuti" },
];
export const COURSES = [['l’antipasto', 'starter'], ["il primo", "hidangan pertama: pasta, risotto, sup"], ["il secondo", "hidangan utama: daging atau ikan, dengan contorno (lauk)"], ["il dolce", "pencuci mulut, kemudian il caffè"]];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical family) ----------
export const ARTICLE = {
  title: "Lontani ma vicini: una famiglia tra Napoli e Torino",
  lines: [
    "Giulia Esposito ha trentaquattro anni e da dieci vive a Torino, dove lavora come infermiera in un grande ospedale.",
    "I suoi genitori sono rimasti a Napoli, ma la distanza non ha cambiato il loro legame: la famiglia ha solo trovato nuovi modi per stare insieme.",
    "Ogni sera, dopo cena, Giulia chiama la madre in videochiamata e i suoi due figli salutano i nonni.",
    "Ogni mese il padre le spedisce un pacco con la pasta di Gragnano, il caffè e, a dicembre, gli struffoli fatti in casa.",
    "D’estate tutta la famiglia torna giù per tre settimane, nella casa al mare della zia a Sorrento.",
    "I bambini parlano italiano, ma con i nonni hanno imparato anche qualche parola di napoletano.",
    "Come Giulia, molti giovani del Sud si sono trasferiti al Nord per lavoro.",
    "«Torino adesso è la mia città», dice Giulia, «ma casa è dove c’è mia madre».",
  ],
  main: 1, details: [2, 3, 4, 5],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical street lunch) ----------
export const FLYER = {
  lines: [
    "Quartiere San Salvario in festa",
    "La tavolata di via Saluzzo",
    "Porta un piatto della tua famiglia e siediti a tavola con i tuoi vicini!",
    "Una lunga tavola al centro della strada: 300 posti per tutto il quartiere.",
    "Domenica 14 settembre, dalle 12:30 alle 17:00",
    "Partecipazione gratuita. Prenotazione obbligatoria entro il 10 settembre presso la sede dell’associazione.",
    "In caso di pioggia, la festa si sposta nella palestra della scuola del quartiere.",
  ],
  purpose: 2, seats: 300,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Bari with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "Chi si occupa dei bambini quando i genitori lavorano?", n: 1000, place: "un sondaggio a 1000 famiglie di Bari con figli sotto i tre anni (ipotetico)",
  rows: [["i nonni", 61], ["l’asilo nido", 27], ["una baby-sitter", 12], ["altri parenti", 9]],
};
export const REPORT = [
  ['A', "Buongiorno. Secondo un sondaggio su mille famiglie di Bari con figli piccoli, quando mamma e papà lavorano sono soprattutto i nonni a occuparsi dei bambini."],
  ['A', "Sei famiglie su dieci contano sui nonni, almeno qualche giorno alla settimana."],
  ['B', "Mia madre prende la piccola tutte le mattine. Senza di lei non so come faremmo: io esco di casa alle sette."],
  ['A', "Meno di una famiglia su tre, invece, usa l’asilo nido."],
  ['B', "Il nido più vicino ha pochi posti e costa troppo. E poi, sinceramente, con la nonna la bambina sta benissimo."],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 1;   // the row the report singles out: the nido, under a third

// ---------- 2.A.1 agreement: article, noun, adjective and verb, in four forms ----------
// g: gender (m/f), n: number (s/p). The noun changes first; the others follow it.
export const FORMS = [
  { words: ["Il", 'nonno', 'simpatico', 'prepara', "il ragù"], g: 'm', n: 's' },
  { words: ["La", 'nonna', 'simpatica', 'prepara', "il ragù"], g: 'f', n: 's' },
  { words: ['I', 'nonni', 'simpatici', 'preparano', "il ragù"], g: 'm', n: 'p' },
  { words: ["Le", 'nonne', 'simpatiche', 'preparano', "il ragù"], g: 'f', n: 'p' },
];
export const NOUN = 1, VERB = 3;
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });
// the definite article: which form, before which sound
export const ARTICLES = [
  { s: 'il', p: 'i', g: 'm', before: "kebanyakan konsonan", eg: ["il nonno", "i nonni"] },
  { s: 'lo', p: 'gli', g: 'm', before: "s + konsonan, z, gn, ps, x, y", eg: ["lo zio", "gli zii"] },
  { s: 'l’', p: 'gli', g: 'm', before: "vokal", eg: ['l’amico', "gli amici"] },
  { s: 'la', p: 'le', g: 'f', before: "konsonan", eg: ["la zia", "le zie"] },
  { s: 'l’', p: 'le', g: 'f', before: "vokal", eg: ['l’amica', "le amiche"] },
];

// ---------- 2.A.1 essere and avere, present tense ----------
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
export const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
// where English says "to be" and Italian says avere, and the other way round
export const USES = [
  { verb: 'essere', use: 'origin', it: "Mia nonna è di Palermo.", en: "Nenek saya berasal dari Palermo." },
  { verb: 'avere', use: 'age', it: "Mio fratello ha sedici anni.", en: "Abang saya berumur enam belas tahun." },
  { verb: 'essere', use: "satu sifat", it: "Mio cugino è simpatico.", en: "Sepupu saya disenangi." },
  { verb: 'avere', use: "satu perasaan", it: "I bambini hanno fame.", en: "Kanak-kanak itu lapar." },
  { verb: 'essere', use: "ada", it: "C’è una festa e ci sono trenta invitati.", en: "Ada sebuah pesta dan ada tiga puluh tetamu." },
  { verb: 'avere', use: "berada di pihak yang betul", it: "La zia ha ragione.", en: "Mak cik saya betul." },
];

// ---------- 2.A.2 family vocabulary: three generations, named from "io" with the possessive ----------
// key, the noun with its article, the possessive form the speaker uses, gloss, x, gen (0 grandparents, 1 parents, 2 children)
export const TREE = [
  { key: 'nonno', it: "il nonno", mine: "mio nonno", en: 'grandfather', x: -1.4, gen: 0 }, { key: 'nonna', it: "la nonna", mine: "mia nonna", en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'madre', it: "la madre", mine: "mia madre", en: 'mother', x: -3.6, gen: 1 }, { key: 'padre', it: "il padre", mine: "mio padre", en: 'father', x: -1.2, gen: 1 }, { key: 'zia', it: "la zia", mine: "mia zia", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'io', it: 'io', mine: 'io', en: 'me', x: -4.2, gen: 2 }, { key: 'sorella', it: "la sorella", mine: "mia sorella", en: 'sister', x: -1.8, gen: 2 }, { key: 'cugino', it: "il cugino", mine: "mio cugino", en: 'cousin', x: 3.6, gen: 2 },
];
export const WALK = ['sorella', 'madre', 'nonna', 'zia', 'cugino'];
// when the article comes back: plural, a modified or affectionate noun, and loro
export const ARTICLE_BACK = [["i miei genitori", "jamak: ibu bapa saya"], ["la mia mamma, il mio papà", "bentuk manja"], ["la mia sorellina", "akhiran (adik perempuan saya)"], ["la mia sorella maggiore", "kata sifat (kakak saya)"], ["il loro padre", "loro sentiasa mengekalkan kata sandang"]];
export const MORE = [["il nipote, la nipote", "cucu, dan juga anak saudara"], ["i parenti", "saudara-mara (bukan ibu bapa: itu i genitori)"], ["il suocero, la suocera", "bapa mentua, ibu mentua"],
  ["il cognato, la cognata", "abang ipar atau adik ipar (lelaki), kakak ipar atau adik ipar (perempuan)"], ["il genero, la nuora", "menantu lelaki, menantu perempuan"], ["il padrino, la madrina", "bapa angkat, ibu angkat (ibu bapa baptis)"]];

// ---------- 2.C.1 opinions with piacere: the verb agrees with what is liked ----------
export const PIACERE = [
  { words: ["Mi", 'piace', 'la', 'festa', "del paese"], n: 's', en: "Saya suka pesta bandar." },
  { words: ["Mi", 'piacciono', 'le', 'feste', "del paese"], n: 'p', en: "Saya suka pesta-pesta bandar." },
];
export const LIKED = 3, PVERB = 1;
export const piacereU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const PRONOUNS = [['mi', "kepada saya"], ['ti', "kepada awak"], ['gli', "kepada dia lelaki (dan, dalam pertuturan, kepada mereka)"], ['le', "kepada dia perempuan"], ["Le", "kepada anda (rasmi)"], ['ci', "kepada kami"], ['vi', "kepada kamu semua"]];
export const OPINION = ["Mi piace…", 'Adoro…', 'Preferisco…', "Secondo me,…", "Per me,…", "A mio parere,…", "Mi dà fastidio…", "Non sopporto…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Mia sorella spinge", "nel parco."], missing: 'stroller', fill: ["una specie di", 'sedia', "con le ruote", "per bambini"] };
export const FRAMES = [
  ["È una cosa che serve per…", "Ia sesuatu yang anda gunakan untuk…"], ["È una persona che…", "Ia orang yang…"], ["È un posto dove…", "Ia tempat di mana…"],
  ["È una specie di…", "Ia sejenis…"], ["È come…, ma…", "Ia seperti…, tetapi…"], ["È il contrario di…", "Ia bertentangan dengan…"], ['Cioè,…', "Maksud saya,…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: stress and double consonants ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'famiglia', syl: ['fa', 'mi', 'glia'], at: 1, why: "kebanyakan perkataan Itali: tekanan pada suku kata kedua dari akhir, tiada loghat bertulis" },
  { word: 'città', syl: ['cit', 'tà'], at: 1, why: "bertekanan pada vokal akhir: loghat mesti ditulis" },
  { word: 'tavolo', syl: ['ta', 'vo', 'lo'], at: 0, why: "bertekanan tiga suku kata dari akhir, namun tiada loghat ditulis: pelajari bersama perkataan itu" },
  { word: 'nonno', syl: ['non', 'no'], at: 0, why: "n berganda, ditahan lebih lama: nonno (datuk), bukan nono (kesembilan)" },
];
export const DOUBLES = [['nono', 'nonno', 'ninth', 'grandfather'], ['pala', 'palla', 'shovel', 'ball'], ['caro', 'carro', 'dear', 'cart'], ['sete', 'sette', 'thirst', 'seven']];
export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Ciao. Grazie per la tua presentazione sulle feste di famiglia. Adesso ti faccio alcune domande."]],
  qs: [
    [['A', "Perché hai scelto questa comunità per la tua ricerca?"]],
    [['A', "Quale fonte ti è stata più utile per capire l’argomento, e perché?"]],
    [['A', "Come si confronta questa festa con una tradizione della tua comunità?"]],
    [['A', "Se potessi parlare con una persona di quella comunità, che cosa le chiederesti?"]],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 89) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Audio dan Carta", "Laporan Audio", "Panduan Arahan", "Temu bual", "Persembahan"], readTypes: ["Artikel", "Artikel dan Carta", "Teks Sastera", "Bahan Promosi"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
