// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
// Facts used, checked 2026-11-13: German is an official language of Germany, Austria, Liechtenstein (the only one),
// Switzerland (with French, Italian, Romansh), Luxembourg (with Luxembourgish and French) and Belgium (with Dutch and
// French; the German-speaking Community in the east), and co-official in South Tyrol, Italy. Sundays are protected as
// days of rest by Art. 140 of the German Basic Law (taking over Art. 139 of the Weimar Constitution). The federal
// Mehrgenerationenhaus program began in 2006 (BMFSFJ).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, cases: 20, v2: 18, tree: 20, gefallen: 16, gap: 16, stress: 18, qa: 20, sets: 16 };
export const STILL = { map: 22, ppp: 11, read: 9, chart: 12, agree: 18, cases: 13, v2: 4, tree: 9, gefallen: 12, gap: 11, stress: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the course (CED pp. 21–23, 89) ----------
export const UNITS = ["Keluarga dan Komuniti", "Bahasa dan Budaya", "Seni dan Kreativiti", "Sains dan Teknologi", "Kehidupan Kontemporari", "Konteks Global"];
export const MODES = [
  { key: 'interpretive', name: "Interpretatif", does: "fahami apa yang anda baca dan dengar: artikel, carta, teks sastera, laporan audio, temu bual" },
  { key: 'interpersonal', name: "Interpersonal", does: "berinteraksi dengan seseorang: dalam peperiksaan, Soal Jawab Projek" },
  { key: 'presentational', name: "Persembahan", does: "bercakap atau menulis untuk khalayak: Pembentangan Projek dan Esei Hujah" },
];
// the opener lights the German-speaking world a place at a time: three countries as tiles (world/geo.js names), then
// four places too small for the map's tiles, as pins
export const REGIONS = [
  { name: "Jerman", de: "Deutschland", has: ["Jerman"], note: "Bahasa Jerman ialah bahasa rasmi" },
  { name: "Austria", de: "Österreich", has: ["Austria"], note: "Bahasa Jerman ialah bahasa rasmi, dengan standard Austria tersendiri" },
  { name: "Switzerland", de: "die Schweiz", has: ["Switzerland"], note: "salah satu daripada empat bahasa kebangsaan, bersama bahasa Perancis, Itali dan Romansh" },
];
export const PINS = [
  { name: "Liechtenstein", de: "Liechtenstein", lon: 9.52, lat: 47.14, note: "Bahasa Jerman ialah satu-satunya bahasa rasminya" },
  { name: "Luxembourg", de: "Luxemburg", lon: 6.13, lat: 49.61, note: "rasmi bersama Luxembourgish dan bahasa Perancis" },
  { name: "Belgium Timur", de: "Ostbelgien", lon: 6.03, lat: 50.63, note: "Komuniti Berbahasa Jerman Belgium; rasmi bersama bahasa Belanda dan Perancis" },
  { name: "Tyrol Selatan", de: "Südtirol", lon: 11.35, lat: 46.5, note: "sebuah wilayah Itali yang bahasa Jerman menjadi bahasa rasmi bersama bahasa Itali" },
];
export const STEPS = REGIONS.length + PINS.length;
export const COUNTRIES = 6;   // Germany, Austria, Switzerland, Liechtenstein, Luxembourg, Belgium
export const mapU = u => Array.from({ length: STEPS }, (_, i) => smooth(0.04 + 0.11 * i, 0.12 + 0.11 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const stepNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
export const placeOf = k => k < REGIONS.length ? REGIONS[k] : PINS[k - REGIONS.length];

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "Hasil", de: "das Produkt", def: "artifak ketara atau tidak ketara: pakaian, alatan, makanan, monumen, karya seni, cerita", eg: "kek hari Ahad, sering dibakar di rumah" },
  { key: 'practice', name: "Latihan", de: "die Praktik", def: "corak tingkah laku sosial: cara orang memberi salam, bergaul, meraikan", eg: "Kaffee und Kuchen: keluarga berkumpul sekitar pukul tiga petang Ahad untuk kopi dan kek" },
  { key: 'perspective', name: "Perspektif", de: "die Perspektive", def: "nilai, kepercayaan dan sikap di sebalik produk dan amalan", eg: "Hari Ahad ialah masa yang dilindungi, untuk berehat dan untuk satu sama lain" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical house in a real Leipzig district) ----------
export const ARTICLE = {
  title: "Ein Haus für alle Generationen",
  lines: [
    "Im Leipziger Stadtteil Gohlis steht ein altes Backsteinhaus, in dem jeden Tag Menschen von drei bis neunzig Jahren ein und aus gehen.",
    "Das Mehrgenerationenhaus ist kein Altersheim und kein Kindergarten, sondern ein Treffpunkt, an dem Jung und Alt einander helfen.",
    "Vormittags lesen Rentnerinnen den Kindern aus der Kita nebenan Geschichten vor.",
    "Nachmittags erklären Jugendliche den Senioren, wie man mit dem Smartphone Fotos an die Enkel schickt.",
    "Im Café im Erdgeschoss kostet ein Mittagessen vier Euro; gekocht wird von Freiwilligen.",
    "Am Wochenende repariert ein pensionierter Schreiner kaputtes Spielzeug.",
    "Finanziert wird das Haus von der Stadt und durch Spenden.",
    "„Hier bin ich nicht die Alte, sondern die Oma von allen“, sagt die 81-jährige Helga Bauer und lacht.",
  ],
  main: 1, details: [2, 3, 4, 5, 6],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical repair café in a real Graz district) ----------
export const FLYER = {
  lines: [
    "Repair-Café Lend",
    "Wegwerfen? Nicht mit uns!",
    "Bring deinen kaputten Toaster, dein Fahrrad oder deine Lieblingshose mit – wir reparieren gemeinsam.",
    "Ehrenamtliche Elektriker, Schneiderinnen und Tischler helfen dir dabei.",
    "Jeden ersten Samstag im Monat, 14 bis 17 Uhr, im Pfarrsaal Lend",
    "Eintritt frei – Spenden für Kaffee und Kuchen sind willkommen.",
    "Bitte höchstens zwei Gegenstände pro Person.",
  ],
  purpose: 2, items: 2,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Vienna with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "Was machen Familien am Wochenende?", n: 900, place: "tinjauan terhadap 900 keluarga di Vienna (hipotesis)",
  rows: [["gemeinsam essen", 64], ["Ausflüge ins Grüne", 47], ["Verwandte besuchen", 38], ["Sport treiben", 26], ["im Verein aktiv sein", 19]],
};
export const REPORT = [
  ['A', "Grüß Gott und willkommen. Eine neue Umfrage unter neunhundert Wiener Familien zeigt: Das Wochenende gehört der Familie."],
  ['A', "Fast zwei von drei Familien sagen, dass sie am Wochenende vor allem gemeinsam essen."],
  ['B', "Bei uns ist das Sonntagsessen fix. Da kommen die Großeltern und meine Schwester mit den Kindern, und am Nachmittag gehen wir in den Wienerwald."],
  ['A', "Überraschend ist, wie wenige Familien im Verein aktiv sind: weniger als jede fünfte."],
  ['B', "Unter der Woche sind wir alle so eingespannt. Am Wochenende wollen wir einfach Zeit miteinander, ohne Termine."],
];
export const REPORT_LANG = 'de-AT';   // the reporter and the resident speak Austrian German
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 4;   // the row the report singles out: clubs, under one in five

// ---------- 2.A.1 gender: der, die, das; the noun changes and its words follow ----------
// g: m, f, n or p (plural, which has one form for all three genders)
export const FORMS = [
  { words: ["Der", 'neue', "Nachbar", 'wohnt', 'hier'], g: 'm', en: "Jiran baharu (lelaki) tinggal di sini." },
  { words: ["Die", 'neue', "Nachbarin", 'wohnt', 'hier'], g: 'f', en: "Jiran baharu (perempuan) tinggal di sini." },
  { words: ["Das", 'neue', "Kind", 'wohnt', 'hier'], g: 'n', en: "Kanak-kanak baharu tinggal di sini." },
  { words: ["Die", 'neuen', "Nachbarn", 'wohnen', 'hier'], g: 'p', en: "Jiran-jiran baharu tinggal di sini." },
];
export const GENDER = { m: 'masculine', f: 'feminine', n: 'neuter', p: 'plural' };
export const NOUN = 2, AGREES = [0, 1], VERB = 3;
// within each form's turn: the noun flips, then the article, the adjective and the verb follow
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });

// ---------- 2.A.1 the four cases: one sentence, four noun phrases, the article marks each one's role ----------
export const CASES = ["Nominativ", "Akkusativ", "Dativ", "Genitiv"];
export const CASE_EN = ['nominative', 'accusative', 'dative', 'genitive'];
export const GENDERS = ['maskulin', 'feminin', 'neutral', "Plural"];
// the definite article: rows the cases (in the order above), columns the genders
export const ART = [['der', 'die', 'das', 'die'], ['den', 'die', 'das', 'die'], ['dem', 'der', 'dem', 'den'], ['des', 'der', 'des', 'der']];
export const SENTENCE = { words: ["Der", "Vater", 'gibt', 'dem', "Sohn", 'den', "Bola", 'des', "Nachbarn"], en: "Si bapa memberikan bola jiran kepada si anak." };
// each noun phrase: its article and noun tiles, its case (row of ART), its gender (column) and its role
export const ROLES = [
  { art: 0, noun: 1, c: 0, g: 0, role: "subjek: siapa yang memberi", q: "Wer?" },
  { art: 3, noun: 4, c: 2, g: 0, role: "objek tak langsung: kepada siapa", q: "Wem?" },
  { art: 5, noun: 6, c: 1, g: 0, role: "objek langsung: apa yang diberi", q: "Wen oder was?" },
  { art: 7, noun: 8, c: 3, g: 0, role: "pemilik: kepunyaan siapa", q: "Wessen?" },
];

// ---------- 2.A.1 the verb in second place: three orders of one sentence, the verb never moves from slot 2 ----------
export const V2 = { words: ["Der Opa", 'besucht', "am Sonntag", "den Enkel"], verb: 1, en: "Datuk melawat cucunya pada hari Ahad.",
  orders: [[0, 1, 2, 3], [2, 1, 0, 3], [3, 1, 0, 2]], first: ["subjek", "frasa masa", "objek"] };
// within each turn: hold the order, then slide to the next one
export const v2U = u => smooth(0.62, 0.92, u);

// ---------- 2.A.2 family vocabulary: three generations ----------
export const TREE = [
  { key: 'opa', de: "der Großvater", en: "datuk (der Opa)", x: -1.4, gen: 0 }, { key: 'oma', de: "die Großmutter", en: "nenek (die Oma)", x: 1.4, gen: 0 },
  { key: 'mutter', de: "die Mutter", en: 'mother', x: -3.6, gen: 1 }, { key: 'vater', de: "der Vater", en: 'father', x: -1.2, gen: 1 }, { key: 'tante', de: "die Tante", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'ich', de: 'ich', en: 'me', x: -4.2, gen: 2 }, { key: 'schwester', de: "die Schwester", en: 'sister', x: -1.8, gen: 2 }, { key: 'cousin', de: "der Cousin", en: "sepupu (lelaki; perempuan ialah die Cousine)", x: 3.6, gen: 2 },
];
export const WALK = ['schwester', 'vater', 'oma', 'tante', 'cousin'];
export const MORE = [["der Enkel, die Enkelin", "cucu lelaki, cucu perempuan"], ["der Neffe, die Nichte", "anak saudara lelaki, anak saudara perempuan"], ["die Geschwister", "adik-beradik bersama"],
  ["der Schwiegervater, die Schwiegermutter", "bapa mentua, ibu mentua"], ["der Schwager, die Schwägerin", "abang ipar atau adik ipar (lelaki), kakak ipar atau adik ipar (perempuan)"], ["der Pate, die Patin", "bapa angkat, ibu angkat (ibu bapa baptis)"],
  ["die Stiefmutter, der Halbbruder", "ibu tiri, abang atau adik tiri (lelaki)"], ["die Patchworkfamilie", "keluarga campuran"]];

// ---------- 2.C.1 opinions with gefallen: the verb agrees with what is liked ----------
export const GEFALLEN = [
  { words: ["Mir", 'gefällt', 'das', "Fest", "im Dorf"], n: 's', en: "Saya suka pesta kampung itu." },
  { words: ["Mir", 'gefallen', 'die', "Feste", "im Dorf"], n: 'p', en: "Saya suka pesta-pesta kampung itu." },
];
export const LIKED = 3, GVERB = 1;
export const gefallenU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Ich finde, dass …", "Meiner Meinung nach …", "Ich glaube, …", "Mir gefällt …", "Ich mag …", "Am liebsten …", "Ich bin dafür, dass …", "Ich bin dagegen, dass …"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: "Wir machen am Samstag", missing: 'potluck', fill: ["ein Fest,", "bei dem", 'jeder', 'etwas', 'mitbringt.'] };
export const FRAMES = [
  ["Das ist ein Ding, mit dem man …", "Ia sesuatu yang anda gunakan untuk …"], ["Das ist eine Person, die …", "Ia seseorang yang …"], ["Das ist ein Ort, wo …", "Ia tempat di mana …"],
  ["Das ist so ähnlich wie …, aber …", "Ia agak seperti …, tetapi …"], ["Das ist das Gegenteil von …", "Ia bertentangan dengan …"], ["Ich meine, …", "Maksud saya, …"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables (as German hyphenates them); at: the stressed one; why: the rule
export const STRESS = [
  { word: "Abendessen", syl: ['A', 'bend', 'es', 'sen'], at: 0, why: "perkataan asli: tekanan pada suku kata pertama" },
  { word: "Geschwister", syl: ["Ge", 'schwis', 'ter'], at: 1, why: "ge- ialah awalan yang tidak pernah bertekanan: batang menerima tekanan" },
  { word: "Familie", syl: ["Fa", 'mi', 'lie'], at: 1, why: "perkataan daripada bahasa Latin: tekanan pada mi, dan -lie disebut -li-e" },
  { word: "Universität", syl: ['U', 'ni', 'ver', 'si', 'tät'], at: 4, why: "perkataan daripada bahasa Latin yang berakhir dengan -tät: tekanan pada suku kata terakhir" },
];
export const UMLAUT = [["der Bruder", "die Brüder"], ["die Mutter", "die Mütter"], ["der Vater", "die Väter"], ['schon', 'schön']];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Hallo! Vielen Dank für deine Präsentation über Familienfeste. Ich möchte dir jetzt ein paar Fragen stellen."]],
  qs: [
    [['A', "Warum hast du diese Region für dein Projekt gewählt?"]],
    [['A', "Welche Quelle war für dich am hilfreichsten, und warum?"]],
    [['A', "Wie unterscheidet sich dieses Fest von einer Tradition in deiner Gemeinde?"]],
    [['A', "Wenn du mit einer Person aus dieser Region sprechen könntest, was würdest du sie fragen?"]],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 92) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Audio dan Carta", "Laporan Audio", "Panduan Arahan", "Temu bual", "Persembahan"], readTypes: ["Artikel", "Artikel dan Carta", "Teks Sastera", "Bahan Promosi"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
