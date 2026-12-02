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
export const UNITS = ["Gia đình và Cộng đồng", "Ngôn ngữ và Văn hóa", "Nghệ thuật và Sáng tạo", "Khoa học và Công nghệ", "Đời sống Đương đại", "Bối cảnh Toàn cầu"];
export const MODES = [
  { key: 'interpretive', name: "Diễn giải", does: "hiểu những gì bạn đọc và nghe: bài báo, biểu đồ, văn bản văn học, bản tin âm thanh, phỏng vấn" },
  { key: 'interpersonal', name: "Tương tác", does: "trao đổi với một người: trong kỳ thi, là phần hỏi đáp về dự án" },
  { key: 'presentational', name: "Trình bày", does: "nói hoặc viết cho một đối tượng: phần Trình bày dự án và Bài luận nghị luận" },
];
export const OFFICIAL = ['Italy', "San Marino", "Thành Vatican", 'Switzerland'];
export const REGIONS_IT = 20, SPECIAL = 5;
// the opener lights the Italian-speaking world an area at a time. Italy's macro-areas are drawn from polygons on
// [lon, lat] (ISTAT's grouping, traced roughly at the map's half-degree tiles); `where` picks the tiles
const CENTRO = [[9.4, 44.05], [12.75, 44.05], [13.95, 42.85], [13.3, 42.55], [13.05, 41.85], [13.85, 41.25], [12.4, 41.0], [9.4, 42.2]];
const inPoly = (poly, lon, lat) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; };
// Sicily stops at the Strait of Messina (Calabria's tip is across it, east of 15.6°E); Sardinia lies west of 10.2°E
const isola = t => (t.lat < 38.35 && t.lon > 12 && t.lon < 15.6) || (t.lon < 10.2 && t.lat < 41.35);
export const AREAS = [
  { key: 'nord', name: "Miền Bắc", it: "il Nord", note: "Từ Piemonte đến Friuli: dãy Alps, thung lũng sông Po, Milano, Torino, Venezia", where: t => t.country === 'Italy' && t.lat >= 44.05 && !isola(t) },
  { key: 'centro', name: "Miền Trung", it: "il Centro", note: "Toscana, Umbria, Marche, Lazio: Firenze và Roma", where: t => t.country === 'Italy' && inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'sud', name: "Miền Nam", it: "il Sud", note: "Từ Abruzzo đến Calabria: Napoli, Bari, Mezzogiorno", where: t => t.country === 'Italy' && t.lat < 44.05 && !inPoly(CENTRO, t.lon, t.lat) && !isola(t) },
  { key: 'isole', name: "Các đảo", it: "le Isole", note: "Sicilia và Sardegna, cả hai là các vùng có quy chế đặc biệt", where: t => t.country === 'Italy' && isola(t) },
  { key: 'ticino', name: "Vùng Thụy Sĩ nói tiếng Ý", it: "la Svizzera italiana", note: "Ticino và các thung lũng Ý của Graubünden: tiếng Ý là một trong bốn ngôn ngữ quốc gia của Thụy Sĩ", where: t => t.country === 'Switzerland' && t.lon > 8.3 && t.lon < 10.3 && t.lat < (t.lon < 9.3 ? 46.65 : 46.4) },
  { key: 'istria', name: "Istria", it: 'l’Istria', note: "ở Slovenia và Croatia, nơi tiếng Ý cùng chính thức đối với cộng đồng thiểu số người Ý lâu đời", where: t => (t.country === 'Slovenia' || t.country === 'Croatia') && t.lat < 45.62 && t.lon < 14.25 },
];
export const MICRO = [
  { key: 'sanmarino', name: "San Marino", it: "San Marino", lon: 12.45, lat: 43.94, note: "một nước cộng hòa rộng khoảng 61 km² nằm trong nước Ý, giữa Emilia-Romagna và Marche" },
  { key: 'vaticano', name: "Thành Vatican", it: "la Città del Vaticano", lon: 12.45, lat: 41.9, note: "quốc gia nhỏ nhất thế giới, nằm trong Rome" },
];
export const MAP = { width: 72, crop: [4.5, 19.5, 35.8, 47.6], centre: [12, 41.9] };
export const mapU = u => AREAS.map((_, i) => smooth(0.04 + 0.12 * i, 0.12 + 0.12 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const areaNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "Sản phẩm", it: 'prodotto', def: "một vật thể hữu hình hoặc vô hình: quần áo, công cụ, thức ăn, công trình tưởng niệm, tác phẩm nghệ thuật, câu chuyện", eg: "bữa trưa Chủ nhật và các món của nó: antipasto, primo, secondo, dolce" },
  { key: 'practice', name: "Luyện tập", it: 'pratica', def: "một khuôn mẫu hành vi xã hội: cách người ta chào hỏi, giao tiếp, ăn mừng", eg: "il pranzo della domenica: gia đình sum họp, thường ở nhà ông bà, và ngồi ở bàn hàng giờ" },
  { key: 'perspective', name: "Góc nhìn", it: 'prospettiva', def: "các giá trị, niềm tin và thái độ nằm dưới các sản phẩm và thực hành", eg: "thời gian bên nhau như một gia đình đứng trước mọi thứ khác vào một ngày nghỉ" },
];
export const COURSES = [['l’antipasto', 'starter'], ["il primo", "món thứ nhất: mì ống, risotto, súp"], ["il secondo", "món chính: thịt hoặc cá, kèm contorno (món ăn kèm)"], ["il dolce", "tráng miệng, rồi il caffè"]];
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
  { s: 'il', p: 'i', g: 'm', before: "hầu hết phụ âm", eg: ["il nonno", "i nonni"] },
  { s: 'lo', p: 'gli', g: 'm', before: "s + phụ âm, z, gn, ps, x, y", eg: ["lo zio", "gli zii"] },
  { s: 'l’', p: 'gli', g: 'm', before: "một nguyên âm", eg: ['l’amico', "gli amici"] },
  { s: 'la', p: 'le', g: 'f', before: "một phụ âm", eg: ["la zia", "le zie"] },
  { s: 'l’', p: 'le', g: 'f', before: "một nguyên âm", eg: ['l’amica', "le amiche"] },
];

// ---------- 2.A.1 essere and avere, present tense ----------
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
export const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
// where English says "to be" and Italian says avere, and the other way round
export const USES = [
  { verb: 'essere', use: 'origin', it: "Mia nonna è di Palermo.", en: "Bà tôi đến từ Palermo." },
  { verb: 'avere', use: 'age', it: "Mio fratello ha sedici anni.", en: "Em trai tôi mười sáu tuổi." },
  { verb: 'essere', use: "một đặc điểm", it: "Mio cugino è simpatico.", en: "Anh họ tôi dễ mến." },
  { verb: 'avere', use: "một cảm giác", it: "I bambini hanno fame.", en: "Bọn trẻ đang đói." },
  { verb: 'essere', use: "có (tồn tại)", it: "C’è una festa e ci sono trenta invitati.", en: "Có một bữa tiệc và có ba mươi khách." },
  { verb: 'avere', use: "có lý", it: "La zia ha ragione.", en: "Dì tôi nói đúng." },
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
export const ARTICLE_BACK = [["i miei genitori", "số nhiều: bố mẹ tôi"], ["la mia mamma, il mio papà", "các dạng thân mật"], ["la mia sorellina", "một hậu tố (em gái nhỏ của tôi)"], ["la mia sorella maggiore", "một tính từ (chị gái của tôi)"], ["il loro padre", "loro luôn giữ mạo từ"]];
export const MORE = [["il nipote, la nipote", "cháu, và cũng là cháu trai hoặc cháu gái (con của anh chị em)"], ["i parenti", "họ hàng (không phải bố mẹ: đó là i genitori)"], ["il suocero, la suocera", "bố chồng/bố vợ, mẹ chồng/mẹ vợ"],
  ["il cognato, la cognata", "anh rể/em rể, chị dâu/em dâu"], ["il genero, la nuora", "con rể, con dâu"], ["il padrino, la madrina", "cha đỡ đầu, mẹ đỡ đầu"]];

// ---------- 2.C.1 opinions with piacere: the verb agrees with what is liked ----------
export const PIACERE = [
  { words: ["Mi", 'piace', 'la', 'festa', "del paese"], n: 's', en: "Tôi thích lễ hội của thị trấn." },
  { words: ["Mi", 'piacciono', 'le', 'feste', "del paese"], n: 'p', en: "Tôi thích các lễ hội của thị trấn." },
];
export const LIKED = 3, PVERB = 1;
export const piacereU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const PRONOUNS = [['mi', "với tôi"], ['ti', "với bạn"], ['gli', "với anh ấy (và, trong lời nói, với họ)"], ['le', "với cô ấy"], ["Le", "với ngài (trang trọng)"], ['ci', "với chúng ta"], ['vi', "với các bạn"]];
export const OPINION = ["Mi piace…", 'Adoro…', 'Preferisco…', "Secondo me,…", "Per me,…", "A mio parere,…", "Mi dà fastidio…", "Non sopporto…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Mia sorella spinge", "nel parco."], missing: 'stroller', fill: ["una specie di", 'sedia', "con le ruote", "per bambini"] };
export const FRAMES = [
  ["È una cosa che serve per…", "Đó là một thứ bạn dùng để…"], ["È una persona che…", "Đó là một người…"], ["È un posto dove…", "Đó là một nơi mà…"],
  ["È una specie di…", "Đó là một loại…"], ["È come…, ma…", "Nó giống như…, nhưng…"], ["È il contrario di…", "Nó trái ngược với…"], ['Cioè,…', "Ý tôi là,…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: stress and double consonants ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'famiglia', syl: ['fa', 'mi', 'glia'], at: 1, why: "hầu hết từ tiếng Ý: trọng âm ở âm tiết áp chót, không có dấu viết" },
  { word: 'città', syl: ['cit', 'tà'], at: 1, why: "trọng âm ở nguyên âm cuối: phải viết dấu" },
  { word: 'tavolo', syl: ['ta', 'vo', 'lo'], at: 0, why: "trọng âm cách cuối ba âm tiết, nhưng không viết dấu: hãy học nó cùng với từ" },
  { word: 'nonno', syl: ['non', 'no'], at: 0, why: "chữ n đôi, giữ lâu hơn: nonno (ông), không phải nono (thứ chín)" },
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
  listenTypes: ["Âm thanh và biểu đồ", "Bản tin âm thanh", "Hướng dẫn", "Phỏng vấn", "Trình bày"], readTypes: ["Bài báo", "Bài báo và biểu đồ", "Văn bản văn học", "Tài liệu quảng bá"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
