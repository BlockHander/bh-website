// Art and creativity (CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the surveys, the museum's visitors, the article, the festival poster and
// the presentation are written for Atlas and hypothetical, and the pages say so. Facts about real places and works are
// sourced beside them. Each scene reads one clock (seconds); with reduced motion each holds its own still (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, chart: 16, trend: 18, article: 18, poem: 16, poster: 16, rel: 16, trans: 16, comp: 18, reg: 16, research: 16, pres: 20, inton: 16 };
export const STILL = { map: 17, ppp: 11, chart: 12, trend: 14, article: 15, poem: 12, poster: 9, rel: 11, trans: 9, comp: 3, reg: 12, research: 12, pres: 17, inton: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the opener: six places of artistic heritage (lon, lat) ----------
// Colosseo: the Flavian amphitheatre, inaugurated under Titus in 80 CE. Santa Maria del Fiore: Brunelleschi's dome,
// built 1420–1436. Teatro alla Scala: opened 3 August 1778. Pompei: buried by Vesuvius in 79 CE. Cremona: Antonio
// Stradivari (c. 1644–1737) made his instruments there. Bellinzona: three castles, UNESCO World Heritage since 2000.
export const SITES = [
  { key: 'colosseo', name: "Il Colosseo", where: "Roma", at: [12.49, 41.89], what: "公元 80 年落成的圆形剧场，是罗马世界最大的" },
  { key: 'duomo', name: "Santa Maria del Fiore", where: "Firenze", at: [11.26, 43.77], what: "佛罗伦萨的大教堂，圆顶由菲利波·布鲁内莱斯基于 1420 年至 1436 年建造" },
  { key: 'scala', name: "Il Teatro alla Scala", where: "Milano", at: [9.19, 45.47], what: "1778 年开幕的歌剧院" },
  { key: 'pompei', name: "Pompei", where: "vicino a Napoli", at: [14.49, 40.75], what: "一座被维苏威火山埋没于公元 79 年的罗马城镇，它的壁画被火山灰保存下来" },
  { key: 'cremona', name: "Cremona", where: "Lombardia", at: [10.02, 45.13], what: "小提琴制作者之城，安东尼奥·斯特拉迪瓦里曾在这里工作" },
  { key: 'bellinzona', name: "I castelli di Bellinzona", where: "Ticino, Svizzera", at: [9.02, 46.19], what: "三座守卫阿尔卑斯山口的中世纪城堡，自 2000 年起列为联合国教科文组织世界遗产" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 art as a product: the violin of Cremona ----------
// UNESCO inscribed "Traditional violin craftsmanship in Cremona" on its Representative List of the Intangible Cultural
// Heritage of Humanity in 2012 (https://ich.unesco.org/en/RL/traditional-violin-craftsmanship-in-cremona-00719).
export const VIOLIN = { year: 2012 };
export const PPP = [
  { key: 'product', name: "产物", it: 'prodotto', eg: "il violino：用云杉和枫木手工雕刻，上漆，装弦" },
  { key: 'practice', name: "练习", it: 'pratica', eg: "la bottega：制琴师（liutai）手工制作每一件乐器，学徒在他们身边学习" },
  { key: 'perspective', name: "视角", it: 'prospettiva', eg: "一门手手相传的手艺是值得保存的遗产：联合国教科文组织于 2012 年将克雷莫纳的小提琴制作列入名录" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.47, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey and a radio report (both hypothetical) ----------
// UNESCO inscribed the "Practice of opera singing in Italy" on the same list in 2023
// (source: https://ich.unesco.org/en/RL/practice-of-opera-singing-in-italy-01971).
export const SURVEY = {
  title: "Che musica ascoltano i giovani?", n: 1000, place: "un sondaggio a 1.000 giovani milanesi dai 15 ai 24 anni (ipotetico)",
  rows: [['pop', 61], ["rap e trap", 57], ['rock', 30], ["opera lirica", 11], ["musica classica", 9]],
};
export const REPORT = [
  ['A', "Pop e rap: ecco che cosa ascoltano di più i giovani milanesi, secondo un sondaggio su mille ragazzi dai quindici ai ventiquattro anni."],
  ['A', "I due generi sono quasi alla pari, con una differenza di soli quattro punti."],
  ['B', "Io ascolto un po’ di tutto, sinceramente. Ma a casa dei miei nonni la domenica c’è sempre l’opera alla radio, e quella non si dimentica."],
  ['A', "L’opera lirica, invece, arriva appena all’undici per cento, anche se molti ragazzi dicono di conoscerla grazie alla famiglia."],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report sets against family memory: opera

// ---------- 1.A.2 a trend: a city museum's visitors, in thousands (hypothetical) ----------
export const TREND = { title: "Visitatori del Museo del Design (migliaia, ipotetico)", years: [2019, 2020, 2021, 2022, 2023, 2024], v: [120, 35, 64, 98, 131, 142] };
export const trendU = u => TREND.v.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lowest = () => TREND.v.indexOf(Math.min(...TREND.v));
export const passed = () => TREND.v.findIndex((v, i) => i > 0 && v > TREND.v[0]);   // the first year above 2019's level

// ---------- 1.B.4 how an article is organized (written for Atlas; Orgosolo is real) ----------
// Orgosolo (Sardinia): murals on the town's houses since the late 1960s (the first by the Dioniso group, 1969),
// telling its history and its struggles (source: https://www.italia.it/it/sardegna/orgosolo/cosa-fare/murales-di-orgosolo).
export const ARTICLE = {
  title: "Un murale per tutto il quartiere",
  lines: [
    "Un anno fa, il muro del mercato di San Salvario era soltanto questo: un muro grigio.",
    "Oggi un murale di trenta metri racconta la storia del quartiere, dai primi venditori ai bambini che giocano in piazza.",
    "L’idea non è nuova: a Orgosolo, in Sardegna, dalla fine degli anni Sessanta i murales sulle case raccontano la storia e le lotte del paese.",
    "I vicini di San Salvario hanno seguito quell’esempio: per sei mesi alcuni giovani artisti hanno intervistato i commercianti più anziani e hanno trasformato i loro ricordi in immagini.",
    "«Adesso mio padre è sul muro, mentre vende arance come nel 1970», dice Marta, che ha un banco di frutta.",
    "Il murale dimostra che l’arte non deve stare in un museo per essere di tutti.",
  ],
  // what each sentence does in the structure
  roles: [['l’attacco', "开头:一个“之前”"], ["la presentazione", "主题:“之后”"], ["i precedenti", "背景:一种传统"], ["lo sviluppo", "怎么做成的"], ["la testimonianza", "一个声音"], ["la conclusione", "要点"]],
};

// ---------- 1.B.4 a literary text: Collodi, the opening of Pinocchio ----------
// Carlo Collodi (Carlo Lorenzini, 1826–1890), Le avventure di Pinocchio (book 1883), chapter 1, verbatim from
// https://it.wikisource.org/wiki/Le_avventure_di_Pinocchio/Capitolo_1 (fetched 2026-11-14), its four dots kept as printed.
export const POEM = {
  who: "Carlo Collodi, <i>Le avventure di Pinocchio</i>, 第 1 章 (1883)",
  lines: ["— C’era una volta....", "— Un re! — diranno subito i miei piccoli lettori.", "— No, ragazzi, avete sbagliato. C’era una volta un pezzo di legno.",
    "Non era un legno di lusso, ma un semplice pezzo da catasta, di quelli che d’inverno si mettono nelle stufe e nei caminetti per accendere il fuoco e per riscaldare le stanze."],
  // the expectation climbs over two lines, then the narrator overturns it
  climb: [1, 2, 3, 3],
};
export const poemU = u => [0, 1, 2, 3].map(i => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.4 promotional material: a festival poster (written for Atlas) ----------
export const POSTER = {
  lines: [
    "III Festival della Musica di Borgo Alto",
    "Canzone d’autore, jazz, tarantella e molto altro",
    "Venerdì 14 e sabato 15 maggio · Piazza Grande · dalle 18:00 alle 23:00",
    "Ingresso libero fino a esaurimento posti",
    "Laboratori gratuiti di violino e chitarra per bambini: sabato alle 17:00",
    "Suoni uno strumento? Iscriviti al palco aperto entro il 1° maggio!",
    "Organizza: Associazione Culturale Borgo Alto",
  ],
  call: 5,   // the line that asks the reader to act
};
export const posterU = u => ({ head: smooth(0.05, 0.2, u), info: smooth(0.25, 0.45, u), call: smooth(0.5, 0.65, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.D.2 relative pronouns: two sentences become one ----------
// Artemisia Gentileschi was born in Rome in 1593 (baptismal record, 8 July 1593; source: https://www.britannica.com/biography/Artemisia-Gentileschi).
export const REL = {
  a: "Artemisia Gentileschi dipinse molti quadri famosi.", b: "Artemisia Gentileschi nacque a Roma nel 1593.",
  second: ["阿尔泰米西娅·真蒂莱斯基", "nacque a Roma nel 1593."],
  joined: ["Artemisia Gentileschi,", 'che', "nacque a Roma nel 1593,", 'dipinse', "molti quadri famosi."],
  rel: 1, clause: 2,
};
export const relU = u => ({ drop: smooth(0.15, 0.4, u), que: smooth(0.4, 0.55, u), back: smooth(0.9, 0.99, u) });
export const RELATIVES = [
  ['che', "that、which、who：主语或宾语，人或物", "Il quadro che abbiamo visto è di Caravaggio."],
  ['cui', "用在介词之后", "La pittrice di cui ti ho parlato vive a Lugano."],
  ["il quale, la quale, i quali, le quali", "较正式的 who/which，常用在介词之后", "Il museo nel quale lavoro apre alle nove."],
  ["quello che, ciò che", "what,即 the thing that", "Quello che mi piace di più è il colore."],
  ["il cui, la cui, i cui, le cui", "其……（冠词与被拥有的事物一致）", "È un artista le cui opere sono agli Uffizi."],
];

// ---------- 2.D.2 transitions, by job ----------
export const TRANS = [
  { job: 'adding', it: ['inoltre', 'anche', "per di più"] },
  { job: 'contrast', it: ['tuttavia', 'invece', "anche se"] },
  { job: "因果", it: ['poiché', 'perciò', 'quindi'] },
  { job: 'concluding', it: ["in conclusione", 'insomma', "per concludere"] },
];

// ---------- comparisons: two towers, one sentence each ----------
// heights of the hypothetical museum (left, fixed) and cathedral (right) in each turn
export const COMP = {
  left: 4, rights: [5.4, 4, 2.6],
  sentences: ["Il museo è meno alto del duomo.", "Il museo è alto come il duomo.", "Il museo è più alto del duomo."],
  en: ["博物馆没有大教堂高。", "博物馆和大教堂一样高。", "博物馆比大教堂高。"],
};
export const IRREG = [['buono', 'migliore', "il migliore"], ['cattivo', 'peggiore', "il peggiore"], ['grande', 'maggiore', "il maggiore"], ['piccolo', 'minore', "il minore"]];

// ---------- 2.A.4 register: the same invitation to a friend and to a panel ----------
export const REG = [
  { gap: 2.2, who: "一位朋友", it: "Vieni alla mia presentazione? Ti piacerà.", form: 'tu' },
  { gap: 8, who: "一个评委团", it: "Buongiorno a tutti. Vi presento il mio progetto: spero che vi interessi.", form: "voi,正式" },
];
export const regU = u => ({ far: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = {
  topic: "In che modo la musica esprime l’identità di una comunità?",
  sources: ["Fonte 1: un’intervista", "Fonte 2: un articolo", "Fonte 3: un grafico"],
  factors: ["gli strumenti", "i testi delle canzoni", "le feste"],
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.26 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 91, 123–126) ----------
export const PRES = {
  prep: 3, talk: 3, factors: 3, points: 11, weight: '20%',
  rows: [["任务完成度", 2], ["文化理解", 2], ["组织", 2], ["语言控制", 3], ["表达", 2]],
  parts: [
    ["Introduzione", "主题、你选择的社群,以及你的三个因素"],
    ["Fattore 1", "一个因素、你研究中的一个具体例子,以及它说明了什么"],
    ["Fattore 2", "第二个因素:与某件产品或实践相联系的观点"],
    ["Fattore 3", "第三个因素,并点明一个资料来源"],
    ["Conclusione", "三者合起来说明什么,以及一句结束语"],
  ],
};
export const presU = u => PRES.parts.map((_, i) => smooth(0.04 + 0.17 * i, 0.16 + 0.17 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.4 intonation: one sentence, said as a statement and as a question ----------
// the syllables' pitch, 0 low – 1 high: a statement falls at the end, a yes/no question (standard Italian) rises
// The page's regional note (yes/no questions rise then fall in Naples and Bari): source:
// https://ifl.phil-fak.uni-koeln.de/sites/linguistik/Phonetik/pdf-publications/2015/Grice_Savino_Caffo_Roettger-The_tune_drives_the_text.pdf
export const TONE = {
  syl: ["Vie", 'ni', 'al', 'con', 'cer', 'to'],
  statement: [0.5, 0.45, 0.4, 0.45, 0.55, 0.1], question: [0.45, 0.4, 0.35, 0.35, 0.45, 1],
  forms: ["Vieni al concerto.", "Vieni al concerto?"],
};
export const tonU = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u));   // 0: statement, 1: question
