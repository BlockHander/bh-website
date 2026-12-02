// Language and culture (CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own. The poem is Leopardi's L'infinito (written 1819), verbatim from the 1835
// Naples edition of the Canti on Wikisource: https://it.wikisource.org/wiki/Canti_(1835)/L%27infinito
// Languages of Italy: Law 482 of 15 December 1999 protects twelve historical linguistic minorities; German is co-official
// in the province of Bolzano (Statute of Trentino-Alto Adige) and French in the Aosta Valley (its Statute, art. 38);
// Italian is a federal language of Switzerland (Constitution art. 4) and the language of Ticino; it is co-official in the
// coastal municipalities of Slovene Istria and in Croatia's Istria County. Swiss Italian words (natel, azione, licenza di
// condurre) and the regional words for watermelon, hanger and croissant are as the Treccani and Accademia della Crusca
// describe them. The article, survey, radio report, story and essay plan are written for Atlas and hypothetical.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, reg: 18, vos: 16, article: 16, report: 16, poem: 16, line: 18, past: 18, idioms: 20, words: 12, marks: 16, essay: 20, sources: 16, compare: 16 };
export const STILL = { map: 14, reg: 14, vos: 6, article: 11, report: 11, poem: 11, line: 13, past: 5, idioms: 2, words: 6, marks: 11, essay: 13, sources: 12, compare: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'it-IT';

// ---------- the opener: Italian and the languages beside it (country names as world/geo.js has them) ----------
// boxes [lon0, lon1, lat0, lat1], rough on purpose: the map's tiles are about half a degree across
export const AREAS = {
  ticino: { name: "Ticino dan Swiss berbahasa Italia", it: "la Svizzera italiana", country: 'Switzerland', box: [8.3, 10.3, 45.8, 46.7] },
  istria: { name: "Istria", it: 'l’Istria', country: ["Slovenia", "Kroasia"], box: [13.4, 14.3, 44.7, 45.65] },
  bolzano: { name: "Tirol Selatan (Bolzano)", it: "l’Alto Adige", other: "Jerman", box: [10.4, 12.5, 46.2, 47.1] },
  aosta: { name: "Lembah Aosta", it: "la Valle d’Aosta", other: "Prancis", box: [6.75, 7.95, 45.4, 46.0] },
};
const inBox = ([a, b, c, d], t) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
export const isItaly = t => t.country === 'Italy' && !isOther(t);
export const isOther = t => t.country === 'Italy' && (inBox(AREAS.bolzano.box, t) || inBox(AREAS.aosta.box, t));
export const isBeside = t => (t.country === 'Switzerland' && inBox(AREAS.ticino.box, t)) || (["Slovenia", "Kroasia"].includes(t.country) && inBox(AREAS.istria.box, t));
export const MINORITIES = ['albanese', 'catalana', 'germanica', 'greca', 'slovena', 'croata', 'francese', 'franco-provenzale', 'friulana', 'ladina', 'occitana', 'sarda'];
export const mapU = u => ({ gen: smooth(0.06, 0.22, u), part: smooth(0.3, 0.46, u), vos: smooth(0.54, 0.7, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.2 register as distance: three listeners, three gaps ----------
export const SITUATIONS = [
  { who: "a un amico", en: "kepada teman", form: 'tu', gap: 2.4, it: "Vieni alla festa sabato?" },
  { who: "a una vicina anziana", en: "kepada tetangga yang lebih tua", form: "Lei", gap: 5.6, it: "Viene alla festa sabato, signora?" },
  { who: "alla preside della scuola", en: "kepada kepala sekolah", form: "Lei", gap: 8, it: "Professoressa, viene anche Lei alla festa sabato?" },
];

// ---------- 1.B.2 the forms of "you", present tense ----------
export const YOU = ['tu', "Lei", 'voi', "Loro"];
export const VERBS = ['parlare', 'prendere', 'essere'];
export const FORMS = [['parli', 'prendi', 'sei'], ['parla', 'prende', 'è'], ['parlate', 'prendete', 'siete'], ['parlano', 'prendono', 'sono']];
export const WHERE = ["tidak formal, satu orang", "formal, satu orang", "jamak, tidak formal dan (kini) juga kelompok yang paling formal", "jamak formal: jarang, hotel dan upacara"];

// ---------- 1.B.2 an article and a chart (both hypothetical) ----------
export const ARTICLE = {
  title: "Erasmus a Napoli: tu o Lei?",
  lines: [
    "Sei appena arrivato a Napoli con l’Erasmus? Ecco una regola che nessuno ti spiegherà all’aeroporto.",
    "Con i compagni di corso si usa subito il tu, anche se vi siete appena conosciuti.",
    "Con i professori, invece, si usa il Lei, e si comincia con «Buongiorno, professore».",
    "Al bar e al mercato molti napoletani ti daranno del tu con un sorriso: puoi rispondere allo stesso modo.",
    "Ma con una persona anziana che non conosci, il Lei è sempre la scelta più sicura.",
    "Se non sai che cosa fare, aspetta: di solito è la persona più grande a proporre «Diamoci del tu!».",
  ],
  audience: 0,
};
export const CHART = { title: "Con chi usi il Lei?", n: 500, place: "un sondaggio a 500 studenti universitari di Napoli (ipotetico)",
  rows: [["con i professori", 94], ["con gli sconosciuti anziani", 87], ["con i datori di lavoro", 71], ["con i genitori degli amici", 38], ["con i compagni di corso", 3]] };
const M5 = u => CHART.rows.map((_, i) => smooth(0.22 + 0.08 * i, 0.34 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const articleU = u => ({ aud: smooth(0.05, 0.18, u), bars: M5(u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 an audio report with two points of view (written for Atlas) ----------
export const REPORT = [
  ['A', "Dobbiamo dire «riunione» o «meeting»? «Fine settimana» o «weekend»? Ne parliamo con due ospiti che non sono d’accordo."],
  ['B', "Le lingue hanno sempre preso parole in prestito. «Sport» e «film» vengono dall’inglese e nessuno se ne lamenta. Non sono affatto preoccupata: l’italiano è più vivo che mai."],
  ['C', "Io invece sono preoccupato. Quando in ufficio diciamo «facciamo una call» invece di «una telefonata», perdiamo parole che avevamo già. È solo pigrizia."],
  ['B', "Be’, su una cosa siamo d’accordo: l’importante è farsi capire da tutti."],
  ['C', "Questo sì. Parlare chiaro viene prima di tutto."],
];
export const VIEWS = [
  { who: "la linguista", en: "ahli bahasa", tone: 'relaxed, optimistic', points: ["Bahasa selalu meminjam", "«Sport», «film» dari bahasa Inggris", "Bahasa Italia berkembang pesat"] },
  { who: "lo scrittore", en: "the writer", tone: 'worried, critical', points: ["Peminjaman menyingkirkan kata", "«Call» untuk «telefonata»", "Itu kemalasan"] },
];
export const AGREE = "yang penting adalah dimengerti";
export const reportU = u => ({ a: smooth(0.04, 0.3, u), b: smooth(0.3, 0.56, u), tie: smooth(0.6, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 a literary text: Leopardi, L'infinito (all fifteen lines) ----------
export const POEM = {
  who: "Giacomo Leopardi", title: "L’infinito", year: 1819,   // written 1819 in Recanati; text of the 1835 Canti
  lines: [
    "Sempre caro mi fu quest’ermo colle,", "E questa siepe, che da tanta parte", "Dell’ultimo orizzonte il guardo esclude.",
    "Ma sedendo e mirando, interminati", "Spazi di là da quella, e sovrumani", "Silenzi, e profondissima quiete", "Io nel pensier mi fingo; ove per poco",
    "Il cor non si spaura. E come il vento", "Odo stormir tra queste piante, io quello", "Infinito silenzio a questa voce", "Vo comparando: e mi sovvien l’eterno,",
    "E le morte stagioni, e la presente", "E viva, e il suon di lei. Così tra questa", "Immensità s’annega il pensier mio:", "E il naufragar m’è dolce in questo mare.",
  ],
  back: [0, 1, 2], gone: [13, 14],   // blue: the hill and the hedge that shut out the view; red: the thought drowning, sweetly
};
export const poemU = u => ({ back: smooth(0.06, 0.2, u), gone: smooth(0.4, 0.56, u), out: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 narrating: imperfetto for the scene, passato prossimo for the events (written for Atlas) ----------
export const STORY = [
  { it: "Era la sera del 5 gennaio.", verb: 'era', tense: 'imperfect', span: [-0.95, 0.95] },
  { it: "Faceva freddo e tutta la famiglia era a casa dei nonni.", verb: "faceva, era", tense: 'imperfect', span: [-0.85, 0.85] },
  { it: "La nonna riempiva le calze per i nipoti.", verb: 'riempiva', tense: 'imperfect', span: [-0.75, 0.6] },
  { it: "All’improvviso è suonato il campanello.", verb: "è suonato", tense: 'perfect', at: -0.35 },
  { it: "Mio zio ha aperto la porta", verb: "ha aperto", tense: 'perfect', at: 0 },
  { it: "ed è entrata mia cugina, che arrivava da Milano.", verb: "è entrata", tense: 'perfect', at: 0.35 },
];
export const lineU = u => ({ spans: [0, 1, 2].map(i => smooth(0.04 + 0.08 * i, 0.2 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))),
  points: [3, 4, 5].map(i => smooth(0.4 + 0.12 * (i - 3), 0.48 + 0.12 * (i - 3), u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.A.1 the two past tenses of festeggiare ----------
export const PERSONS = ['io', 'tu', "lui, lei, Lei", 'noi', 'voi', 'loro'];
export const PERF = ["ho festeggiato", "hai festeggiato", "ha festeggiato", "abbiamo festeggiato", "avete festeggiato", "hanno festeggiato"];
export const IMPF = ['festeggiavo', 'festeggiavi', 'festeggiava', 'festeggiavamo', 'festeggiavate', 'festeggiavano'];
// with essere the participle agrees with the subject, like an adjective
export const ESSERE = ["sono arrivato, arrivata", "sei arrivato, arrivata", "è arrivato, arrivata", "siamo arrivati, arrivate", "siete arrivati, arrivate", "sono arrivati, arrivate"];
export const CUES = { perfect: ['ieri', "ieri sera", "l’anno scorso", 'all’improvviso', "una volta"], imperfect: ['sempre', "ogni anno", "tutti i giorni", "da bambino", 'mentre'] };

// ---------- 2.A.3 idioms ----------
export const IDIOMS = [
  { it: ["in bocca", 'al', 'lupo'], lit: 'into the wolf’s mouth', means: "semoga beruntung (jawabannya: crepi!)" },
  { it: ['essere', 'al', 'verde'], lit: 'to be at the green', means: "sedang bokek" },
  { it: ['avere', "le mani", 'bucate'], lit: 'to have holes in your hands', means: "menghambur-hamburkan uang" },
  { it: ['acqua', 'in', 'bocca'], lit: 'water in the mouth', means: "simpan untuk dirimu sendiri" },
  { it: ['prendere', "due piccioni", "con una fava"], lit: 'to catch two pigeons with one bean', means: "sekali dayung, dua tiga pulau terlampaui" },
];
// one word for "boy" in the regions' own languages, beside Italian ragazzo
export const BOY = [['ragazzo', "Italia"], ['bocia', "Veneto dan Trentino"], ['guaglione', "Napoli dan Campania"], ['carusu', "Sisilia"]];

// ---------- 2.A.2 one thing, three words: North, Centre, South ----------
export const PLACES = ["Nord", "Centro", "Sud"];
export const WORDS = [
  { en: 'watermelon', w: ['l’anguria', "il cocomero", "il mellone"] },
  { en: "gantungan baju", w: ['l’ometto', "la gruccia", "la stampella"] },
  { en: 'croissant', w: ["la brioche", "il cornetto", "il cornetto"] },
];
// Swiss Italian (Ticino): words of everyday life that differ from Italy's
export const SWISS = [["il natel", "il cellulare", "ponsel"], ['l’azione', 'l’offerta', "penawaran khusus"], ["la licenza di condurre", "la patente", "surat izin mengemudi"]];

// ---------- 2.B.5 written conventions: a sentence before and after ----------
export const MARKS = { wrong: ["Perche", 'la', "Festa", 'della', "Repubblica", 'e', 'il', '2', 'Giugno?'], right: ["Perché", 'la', "Festa", 'della', "Repubblica", 'è', 'il', '2', 'giugno?'],
  fixes: [[0, "perché: aksen akut pada é di akhir"], [5, "è (adalah) memakai aksen grave; e artinya dan"], [8, "nama bulan memakai huruf kecil"]] };
export const marksU = u => ({ fix: [0, 1, 2].map(i => smooth(0.2 + 0.18 * i, 0.32 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.D.1 an essay's paragraphs, with the words that open them ----------
export const ESSAY = [
  { part: "Pendahuluan dan posisi", it: "In primo luogo," },
  { part: "Argumen pertama, dengan sebuah sumber", it: 'Inoltre,' },
  { part: "Argumen kedua, dengan sebuah sumber", it: "D’altra parte," },
  { part: "Sisi lain, dan jawabannya", it: 'Tuttavia,' },
  { part: "Kesimpulan", it: "In conclusione," },
];
export const CONNECT = [["menambahkan", "inoltre, anche, per di più"], ["mempertentangkan", "tuttavia, invece, anche se"], ["menunjukkan hasil", "quindi, perciò, di conseguenza"],
  ["memberi contoh", "per esempio, cioè"], ["menyimpulkan", "in conclusione, insomma, per concludere"]];
export const essayU = u => ESSAY.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 2.C.4 three sources tied into three claims ----------
export const SOURCES = [
  { name: "Fonte 1", kind: 'audio', claim: "Le parole prese in prestito arricchiscono la lingua.", cite: "Secondo la linguista della Fonte 1, …" },
  { name: "Fonte 2", kind: 'articolo', claim: "Ma possono sostituire parole che esistono già.", cite: "Come afferma l’articolo (Fonte 2), …" },
  { name: "Fonte 3", kind: 'grafico', claim: "I giovani le usano più dei genitori.", cite: "Secondo il grafico (Fonte 3), …" },
];
export const sourcesU = u => SOURCES.map((_, i) => smooth(0.08 + 0.22 * i, 0.26 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.2 a cultural comparison: the Befana and a US Christmas ----------
export const COMPARE = {
  left: "la Befana (Italia)", right: "Christmas (Stati Uniti)",
  rows: [
    { aspect: "malam hadiah", l: "la notte tra il 5 e il 6 gennaio", r: "la notte tra il 24 e il 25 dicembre" },
    { aspect: "siapa yang membawanya", l: "la Befana, una vecchina su una scopa", r: "Santa Claus, su una slitta" },
    { aspect: "ke mana mereka pergi", l: "nella calza appesa", r: "sotto l’albero e nella calza" },
    { aspect: "untuk anak nakal", l: "il carbone (oggi di zucchero)", r: "il carbone, nelle storie" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.08 + 0.18 * i, 0.22 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
