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
  { key: 'colosseo', name: 'Il Colosseo', where: 'Roma', at: [12.49, 41.89], what: 'the amphitheatre inaugurated in 80 CE, the largest of the Roman world' },
  { key: 'duomo', name: 'Santa Maria del Fiore', where: 'Firenze', at: [11.26, 43.77], what: 'Florence’s cathedral, its dome built by Filippo Brunelleschi from 1420 to 1436' },
  { key: 'scala', name: 'Il Teatro alla Scala', where: 'Milano', at: [9.19, 45.47], what: 'the opera house opened in 1778' },
  { key: 'pompei', name: 'Pompei', where: 'vicino a Napoli', at: [14.49, 40.75], what: 'a Roman town buried by Vesuvius in 79 CE, its frescoes kept by the ash' },
  { key: 'cremona', name: 'Cremona', where: 'Lombardia', at: [10.02, 45.13], what: 'the city of violin makers, where Antonio Stradivari worked' },
  { key: 'bellinzona', name: 'I castelli di Bellinzona', where: 'Ticino, Svizzera', at: [9.02, 46.19], what: 'three medieval castles guarding the Alpine passes, UNESCO World Heritage since 2000' },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 art as a product: the violin of Cremona ----------
// UNESCO inscribed "Traditional violin craftsmanship in Cremona" on its Representative List of the Intangible Cultural
// Heritage of Humanity in 2012 (https://ich.unesco.org/en/RL/traditional-violin-craftsmanship-in-cremona-00719).
export const VIOLIN = { year: 2012 };
export const PPP = [
  { key: 'product', name: 'Product', it: 'prodotto', eg: 'il violino: carved by hand from spruce and maple, varnished, strung' },
  { key: 'practice', name: 'Practice', it: 'pratica', eg: 'la bottega: makers (liutai) build each instrument by hand, and apprentices learn at their side' },
  { key: 'perspective', name: 'Perspective', it: 'prospettiva', eg: 'a craft passed from hand to hand is heritage worth keeping: UNESCO listed Cremona’s violin making in 2012' },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.47, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey and a radio report (both hypothetical) ----------
// UNESCO inscribed the "Practice of opera singing in Italy" on the same list in 2023
// (source: https://ich.unesco.org/en/RL/practice-of-opera-singing-in-italy-01971).
export const SURVEY = {
  title: 'Che musica ascoltano i giovani?', n: 1000, place: 'un sondaggio a 1.000 giovani milanesi dai 15 ai 24 anni (ipotetico)',
  rows: [['pop', 61], ['rap e trap', 57], ['rock', 30], ['opera lirica', 11], ['musica classica', 9]],
};
export const REPORT = [
  ['A', 'Pop e rap: ecco che cosa ascoltano di più i giovani milanesi, secondo un sondaggio su mille ragazzi dai quindici ai ventiquattro anni.'],
  ['A', 'I due generi sono quasi alla pari, con una differenza di soli quattro punti.'],
  ['B', 'Io ascolto un po’ di tutto, sinceramente. Ma a casa dei miei nonni la domenica c’è sempre l’opera alla radio, e quella non si dimentica.'],
  ['A', 'L’opera lirica, invece, arriva appena all’undici per cento, anche se molti ragazzi dicono di conoscerla grazie alla famiglia.'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report sets against family memory: opera

// ---------- 1.A.2 a trend: a city museum's visitors, in thousands (hypothetical) ----------
export const TREND = { title: 'Visitatori del Museo del Design (migliaia, ipotetico)', years: [2019, 2020, 2021, 2022, 2023, 2024], v: [120, 35, 64, 98, 131, 142] };
export const trendU = u => TREND.v.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lowest = () => TREND.v.indexOf(Math.min(...TREND.v));
export const passed = () => TREND.v.findIndex((v, i) => i > 0 && v > TREND.v[0]);   // the first year above 2019's level

// ---------- 1.B.4 how an article is organized (written for Atlas; Orgosolo is real) ----------
// Orgosolo (Sardinia): murals on the town's houses since the late 1960s (the first by the Dioniso group, 1969),
// telling its history and its struggles (source: https://www.italia.it/it/sardegna/orgosolo/cosa-fare/murales-di-orgosolo).
export const ARTICLE = {
  title: 'Un murale per tutto il quartiere',
  lines: [
    'Un anno fa, il muro del mercato di San Salvario era soltanto questo: un muro grigio.',
    'Oggi un murale di trenta metri racconta la storia del quartiere, dai primi venditori ai bambini che giocano in piazza.',
    'L’idea non è nuova: a Orgosolo, in Sardegna, dalla fine degli anni Sessanta i murales sulle case raccontano la storia e le lotte del paese.',
    'I vicini di San Salvario hanno seguito quell’esempio: per sei mesi alcuni giovani artisti hanno intervistato i commercianti più anziani e hanno trasformato i loro ricordi in immagini.',
    '«Adesso mio padre è sul muro, mentre vende arance come nel 1970», dice Marta, che ha un banco di frutta.',
    'Il murale dimostra che l’arte non deve stare in un museo per essere di tutti.',
  ],
  // what each sentence does in the structure
  roles: [['l’attacco', 'the hook: a before'], ['la presentazione', 'the subject: the after'], ['i precedenti', 'background: a tradition'], ['lo sviluppo', 'how it was done'], ['la testimonianza', 'a voice'], ['la conclusione', 'the point']],
};

// ---------- 1.B.4 a literary text: Collodi, the opening of Pinocchio ----------
// Carlo Collodi (Carlo Lorenzini, 1826–1890), Le avventure di Pinocchio (book 1883), chapter 1, verbatim from
// https://it.wikisource.org/wiki/Le_avventure_di_Pinocchio/Capitolo_1 (fetched 2026-11-14), its four dots kept as printed.
export const POEM = {
  who: 'Carlo Collodi, <i>Le avventure di Pinocchio</i>, chapter 1 (1883)',
  lines: ['— C’era una volta....', '— Un re! — diranno subito i miei piccoli lettori.', '— No, ragazzi, avete sbagliato. C’era una volta un pezzo di legno.',
    'Non era un legno di lusso, ma un semplice pezzo da catasta, di quelli che d’inverno si mettono nelle stufe e nei caminetti per accendere il fuoco e per riscaldare le stanze.'],
  // the expectation climbs over two lines, then the narrator overturns it
  climb: [1, 2, 3, 3],
};
export const poemU = u => [0, 1, 2, 3].map(i => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.4 promotional material: a festival poster (written for Atlas) ----------
export const POSTER = {
  lines: [
    'III Festival della Musica di Borgo Alto',
    'Canzone d’autore, jazz, tarantella e molto altro',
    'Venerdì 14 e sabato 15 maggio · Piazza Grande · dalle 18:00 alle 23:00',
    'Ingresso libero fino a esaurimento posti',
    'Laboratori gratuiti di violino e chitarra per bambini: sabato alle 17:00',
    'Suoni uno strumento? Iscriviti al palco aperto entro il 1° maggio!',
    'Organizza: Associazione Culturale Borgo Alto',
  ],
  call: 5,   // the line that asks the reader to act
};
export const posterU = u => ({ head: smooth(0.05, 0.2, u), info: smooth(0.25, 0.45, u), call: smooth(0.5, 0.65, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.D.2 relative pronouns: two sentences become one ----------
// Artemisia Gentileschi was born in Rome in 1593 (baptismal record, 8 July 1593; source: https://www.britannica.com/biography/Artemisia-Gentileschi).
export const REL = {
  a: 'Artemisia Gentileschi dipinse molti quadri famosi.', b: 'Artemisia Gentileschi nacque a Roma nel 1593.',
  second: ['Artemisia Gentileschi', 'nacque a Roma nel 1593.'],
  joined: ['Artemisia Gentileschi,', 'che', 'nacque a Roma nel 1593,', 'dipinse', 'molti quadri famosi.'],
  rel: 1, clause: 2,
};
export const relU = u => ({ drop: smooth(0.15, 0.4, u), que: smooth(0.4, 0.55, u), back: smooth(0.9, 0.99, u) });
export const RELATIVES = [
  ['che', 'that, which, who: subject or object, people or things', 'Il quadro che abbiamo visto è di Caravaggio.'],
  ['cui', 'after a preposition', 'La pittrice di cui ti ho parlato vive a Lugano.'],
  ['il quale, la quale, i quali, le quali', 'a formal who/which, often after a preposition', 'Il museo nel quale lavoro apre alle nove.'],
  ['quello che, ciò che', 'what, the thing that', 'Quello che mi piace di più è il colore.'],
  ['il cui, la cui, i cui, le cui', 'whose (the article agrees with what is owned)', 'È un artista le cui opere sono agli Uffizi.'],
];

// ---------- 2.D.2 transitions, by job ----------
export const TRANS = [
  { job: 'adding', it: ['inoltre', 'anche', 'per di più'] },
  { job: 'contrast', it: ['tuttavia', 'invece', 'anche se'] },
  { job: 'cause and result', it: ['poiché', 'perciò', 'quindi'] },
  { job: 'concluding', it: ['in conclusione', 'insomma', 'per concludere'] },
];

// ---------- comparisons: two towers, one sentence each ----------
// heights of the hypothetical museum (left, fixed) and cathedral (right) in each turn
export const COMP = {
  left: 4, rights: [5.4, 4, 2.6],
  sentences: ['Il museo è meno alto del duomo.', 'Il museo è alto come il duomo.', 'Il museo è più alto del duomo.'],
  en: ['The museum is less tall than the cathedral.', 'The museum is as tall as the cathedral.', 'The museum is taller than the cathedral.'],
};
export const IRREG = [['buono', 'migliore', 'il migliore'], ['cattivo', 'peggiore', 'il peggiore'], ['grande', 'maggiore', 'il maggiore'], ['piccolo', 'minore', 'il minore']];

// ---------- 2.A.4 register: the same invitation to a friend and to a panel ----------
export const REG = [
  { gap: 2.2, who: 'a friend', it: 'Vieni alla mia presentazione? Ti piacerà.', form: 'tu' },
  { gap: 8, who: 'a panel of judges', it: 'Buongiorno a tutti. Vi presento il mio progetto: spero che vi interessi.', form: 'voi, formal' },
];
export const regU = u => ({ far: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = {
  topic: 'In che modo la musica esprime l’identità di una comunità?',
  sources: ['Fonte 1: un’intervista', 'Fonte 2: un articolo', 'Fonte 3: un grafico'],
  factors: ['gli strumenti', 'i testi delle canzoni', 'le feste'],
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.26 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 91, 123–126) ----------
export const PRES = {
  prep: 3, talk: 3, factors: 3, points: 11, weight: '20%',
  rows: [['Task completion', 2], ['Cultural understanding', 2], ['Organization', 2], ['Language control', 3], ['Delivery', 2]],
  parts: [
    ['Introduzione', 'the topic, the community you chose, and your three factors'],
    ['Fattore 1', 'one factor, a specific example from your research, and what it shows'],
    ['Fattore 2', 'the second factor: perspective linked to a product or practice'],
    ['Fattore 3', 'the third factor, with a source named'],
    ['Conclusione', 'what the three add up to, and a closing thought'],
  ],
};
export const presU = u => PRES.parts.map((_, i) => smooth(0.04 + 0.17 * i, 0.16 + 0.17 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.4 intonation: one sentence, said as a statement and as a question ----------
// the syllables' pitch, 0 low – 1 high: a statement falls at the end, a yes/no question (standard Italian) rises
// The page's regional note (yes/no questions rise then fall in Naples and Bari): source:
// https://ifl.phil-fak.uni-koeln.de/sites/linguistik/Phonetik/pdf-publications/2015/Grice_Savino_Caffo_Roettger-The_tune_drives_the_text.pdf
export const TONE = {
  syl: ['Vie', 'ni', 'al', 'con', 'cer', 'to'],
  statement: [0.5, 0.45, 0.4, 0.45, 0.55, 0.1], question: [0.45, 0.4, 0.35, 0.35, 0.45, 1],
  forms: ['Vieni al concerto.', 'Vieni al concerto?'],
};
export const tonU = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u));   // 0: statement, 1: question
