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
export const UNITS = ["家族とコミュニティ", "言語と文化", "芸術と創造性", "科学と技術", "現代の暮らし", "グローバルな文脈"];
export const MODES = [
  { key: 'interpretive', name: "解釈", does: "読んだものや聞いたものを理解する: 記事、グラフ、文学作品、音声レポート、インタビュー" },
  { key: 'interpersonal', name: "対人", does: "誰かとやり取りする: 試験では、プロジェクトのQ&A" },
  { key: 'presentational', name: "発表", does: "聴衆に向けて話したり書いたりする: プロジェクトの発表と、論述エッセイ" },
];
export const OFFICIAL = ['Italy', "サンマリノ", "バチカン市国", 'Switzerland'];
export const REGIONS_IT = 20, SPECIAL = 5;
// the opener lights the Italian-speaking world an area at a time. Italy's macro-areas are drawn from polygons on
// [lon, lat] (ISTAT's grouping, traced roughly at the map's half-degree tiles); `where` picks the tiles
const CENTRO = [[9.4, 44.05], [12.75, 44.05], [13.95, 42.85], [13.3, 42.55], [13.05, 41.85], [13.85, 41.25], [12.4, 41.0], [9.4, 42.2]];
const inPoly = (poly, lon, lat) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; };
// Sicily stops at the Strait of Messina (Calabria's tip is across it, east of 15.6°E); Sardinia lies west of 10.2°E
const isola = t => (t.lat < 38.35 && t.lon > 12 && t.lon < 15.6) || (t.lon < 10.2 && t.lat < 41.35);
export const AREAS = [
  { key: 'nord', name: "北部", it: "il Nord", note: "ピエモンテからフリウリまで：アルプス、ポー川流域、ミラノ、トリノ、ヴェネツィア", where: t => t.country === 'Italy' && t.lat >= 44.05 && !isola(t) },
  { key: 'centro', name: "中部", it: "il Centro", note: "トスカーナ、ウンブリア、マルケ、ラツィオ：フィレンツェとローマ", where: t => t.country === 'Italy' && inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'sud', name: "南部", it: "il Sud", note: "アブルッツォからカラブリアまで：ナポリ、バーリ、メッツォジョルノ", where: t => t.country === 'Italy' && t.lat < 44.05 && !inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'isole', name: "島々", it: "le Isole", note: "シチリアとサルデーニャ、どちらも特別自治州", where: t => t.country === 'Italy' && isola(t) },
  { key: 'ticino', name: "スイスのイタリア語圏", it: "la Svizzera italiana", note: "ティチーノとグラウビュンデンのイタリア語の谷：イタリア語はスイスの4つの国語の一つ", where: t => t.country === 'Switzerland' && t.lon > 8.3 && t.lon < 10.3 && t.lat < (t.lon < 9.3 ? 46.65 : 46.4) },
  { key: 'istria', name: "イストリア", it: 'l’Istria', note: "スロベニアとクロアチア。歴史的なイタリア人少数派のために、イタリア語が共同公用語", where: t => (t.country === 'Slovenia' || t.country === 'Croatia') && t.lat < 45.62 && t.lon < 14.25 },
];
export const MICRO = [
  { key: 'sanmarino', name: "サンマリノ", it: "サンマリノ", lon: 12.45, lat: 43.94, note: "イタリアの中にある、エミリア＝ロマーニャとマルケの間の、面積約61 km² の共和国" },
  { key: 'vaticano', name: "バチカン市国", it: "la Città del Vaticano", lon: 12.45, lat: 41.9, note: "世界でもっとも小さな国で、ローマの中にある" },
];
export const MAP = { width: 72, crop: [4.5, 19.5, 35.8, 47.6], centre: [12, 41.9] };
export const mapU = u => AREAS.map((_, i) => smooth(0.04 + 0.12 * i, 0.12 + 0.12 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const areaNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "生成物", it: 'prodotto', def: "形のあるまたは形のない人工物：衣服、道具、食べ物、記念物、美術作品、物語", eg: "日曜の昼食とそのコース：antipasto、primo、secondo、dolce" },
  { key: 'practice', name: "演習", it: 'pratica', def: "社会的な行動のパターン: 人がどうあいさつし、交流し、祝うか", eg: "il pranzo della domenica：家族が集まり、たいていは祖父母の家で、何時間も食卓についている" },
  { key: 'perspective', name: "視点", it: 'prospettiva', def: "産物や実践の下にある、価値観、信念、態度", eg: "休みの日は、家族でいっしょに過ごす時間が何よりも先に来る" },
];
export const COURSES = [['l’antipasto', 'starter'], ["il primo", "第一の皿：パスタ、リゾット、スープ"], ["il secondo", "第二の皿：肉か魚、contorno（付け合わせ）つき"], ["il dolce", "デザート、そして il caffè"]];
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
  { s: 'il', p: 'i', g: 'm', before: "ほとんどの子音", eg: ["il nonno", "i nonni"] },
  { s: 'lo', p: 'gli', g: 'm', before: "s ＋ 子音、z、gn、ps、x、y", eg: ["lo zio", "gli zii"] },
  { s: 'l’', p: 'gli', g: 'm', before: "母音", eg: ['l’amico', "gli amici"] },
  { s: 'la', p: 'le', g: 'f', before: "子音", eg: ["la zia", "le zie"] },
  { s: 'l’', p: 'le', g: 'f', before: "母音", eg: ['l’amica', "le amiche"] },
];

// ---------- 2.A.1 essere and avere, present tense ----------
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
export const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
// where English says "to be" and Italian says avere, and the other way round
export const USES = [
  { verb: 'essere', use: 'origin', it: "Mia nonna è di Palermo.", en: "私の祖母はパレルモの出身です。" },
  { verb: 'avere', use: 'age', it: "Mio fratello ha sedici anni.", en: "私の弟は16歳です。" },
  { verb: 'essere', use: "特徴", it: "Mio cugino è simpatico.", en: "私のいとこは感じのよい人です。" },
  { verb: 'avere', use: "感情", it: "I bambini hanno fame.", en: "子どもたちはおなかがすいています。" },
  { verb: 'essere', use: "〜がある、〜がいる", it: "C’è una festa e ci sono trenta invitati.", en: "パーティーがあり、客が大勢います。" },
  { verb: 'avere', use: "正しいこと", it: "La zia ha ragione.", en: "私のおばは正しい。" },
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
export const ARTICLE_BACK = [["i miei genitori", "複数：私の両親"], ["la mia mamma, il mio papà", "愛称の形"], ["la mia sorellina", "接尾辞（私の妹）"], ["la mia sorella maggiore", "形容詞（私の姉）"], ["il loro padre", "loro はいつも冠詞を保つ"]];
export const MORE = [["il nipote, la nipote", "孫、そして甥や姪も"], ["i parenti", "親戚（両親ではない。両親は i genitori）"], ["il suocero, la suocera", "義理の父、義理の母"],
  ["il cognato, la cognata", "義理の兄弟、義理の姉妹"], ["il genero, la nuora", "娘の夫、息子の妻"], ["il padrino, la madrina", "名づけ親(男性、女性)"]];

// ---------- 2.C.1 opinions with piacere: the verb agrees with what is liked ----------
export const PIACERE = [
  { words: ["Mi", 'piace', 'la', 'festa', "del paese"], n: 's', en: "私は町の祭りが好きだ。" },
  { words: ["Mi", 'piacciono', 'le', 'feste', "del paese"], n: 'p', en: "私は町の祭りがいくつも好きだ。" },
];
export const LIKED = 3, PVERB = 1;
export const piacereU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const PRONOUNS = [['mi', "私に"], ['ti', "あなたに"], ['gli', "彼に（話し言葉では、彼らにも）"], ['le', "彼女に"], ["Le", "あなたに（改まった形）"], ['ci', "私たちに"], ['vi', "あなたたちに"]];
export const OPINION = ["Mi piace…", 'Adoro…', 'Preferisco…', "Secondo me,…", "Per me,…", "A mio parere,…", "Mi dà fastidio…", "Non sopporto…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Mia sorella spinge", "nel parco."], missing: 'stroller', fill: ["una specie di", 'sedia', "con le ruote", "per bambini"] };
export const FRAMES = [
  ["È una cosa che serve per…", "〜に使うものです…"], ["È una persona che…", "それは…する人です"], ["È un posto dove…", "それは…する場所です"],
  ["È una specie di…", "一種の…です"], ["È come…, ma…", "それは…のようですが、…です"], ["È il contrario di…", "それは…の反対です"], ['Cioè,…', "つまり、…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: stress and double consonants ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'famiglia', syl: ['fa', 'mi', 'glia'], at: 1, why: "ほとんどのイタリア語：強勢は後ろから2番目の音節で、アクセント記号は書かない" },
  { word: 'città', syl: ['cit', 'tà'], at: 1, why: "最後の母音に強勢：アクセント記号を書かなければならない" },
  { word: 'tavolo', syl: ['ta', 'vo', 'lo'], at: 0, why: "後ろから3番目の音節に強勢があるのに、アクセント記号は書かない：語とともに覚える" },
  { word: 'nonno', syl: ['non', 'no'], at: 0, why: "二重の n、長く保つ：nonno（祖父）。nono（9番目）ではない" },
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
  listenTypes: ["音声と図表", "音声レポート", "指示の案内", "インタビュー", "プレゼンテーション"], readTypes: ["記事", "記事と図表", "文学テキスト", "宣伝資料"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
