// Language and culture (CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own. The poem is Goethe's "Ein gleiches" (Wandrers Nachtlied II, written 1780),
// verbatim from Goethe's Werke, Ausgabe letzter Hand, vol. 1 (Cotta, 1827), p. 99, as transcribed by Wikisource:
// https://de.wikisource.org/wiki/Ein_Gleiches (its spelling "Ueber", "Ruh’" kept). The article, survey, radio report,
// stories and essay sources are written for Atlas and hypothetical; the pages say so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, reg: 18, words: 20, article: 16, report: 16, poem: 16, klammer: 20, aux: 18, line: 20, idioms: 20, marks: 16, sources: 16, compare: 16 };
export const STILL = { map: 19, reg: 14, words: 6, article: 11, report: 11, poem: 11, klammer: 8, aux: 7, line: 16, idioms: 2, marks: 11, sources: 12, compare: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: how people say hello, region by region (country names as world/geo.js has them) ----------
// German is official in Germany, Austria, Switzerland (one of four national languages), Liechtenstein (the only one)
// and Luxembourg (beside French and Luxembourgish); also in Belgium (its German-speaking Community) and in South Tyrol.
// Germany is split here by latitude only to place its greetings: Moin is the north's, Grüß Gott the south's.
export const MAP = { key: 'europe', width: 70, crop: [3.5, 19.5, 44.8, 56], mid: [11, 50.5] };
export const REGIONS = [
  { name: "Jerman Utara", de: "Norddeutschland", hi: 'Moin!', has: t => t.country === 'Germany' && t.lat >= 52.6 },
  { name: "Jerman Tengah", de: "Mitteldeutschland", hi: "Guten Tag!", has: t => t.country === 'Germany' && t.lat >= 50 && t.lat < 52.6 },
  { name: "Jerman Selatan", de: "Süddeutschland", hi: "Grüß Gott!", has: t => t.country === 'Germany' && t.lat < 50 },
  { name: 'Austria', de: "Österreich", hi: "Servus! Grüß Gott!", has: t => t.country === 'Austria' },
  { name: 'Switzerland', de: "die Schweiz", hi: 'Grüezi!', has: t => t.country === 'Switzerland' },
];
// too small for the map's tiles: pinned (lon, lat of the capitals)
export const PINS = [
  { name: "Liechtenstein", de: "Liechtenstein", hi: "Grüezi! Hoi!", lon: 9.52, lat: 47.14 },
  { name: "Luxembourg", de: "Luxemburg", hi: "Moien! (bahasa Luxembourg)", lon: 6.13, lat: 49.61 },
];
export const mapU = u => [...REGIONS, ...PINS].map((_, i) => smooth(0.04 + 0.11 * i, 0.12 + 0.11 * i, u) * (1 - smooth(0.88, 0.97, u)));
export const regionNow = u => { let k = -1; mapU(u).forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 1.B.2 register as distance: du, ihr, Sie ----------
export const SITUATIONS = [
  { who: "zu einer Freundin", en: "kepada rakan", form: 'du', gap: 2.4, de: "Kommst du am Samstag zum Fest?" },
  { who: "zu zwei Freunden", en: "kepada dua orang rakan", form: 'ihr', gap: 3.2, de: "Kommt ihr am Samstag zum Fest?" },
  { who: "zur Nachbarin", en: "kepada jiran yang lebih tua", form: "Sie", gap: 5.6, de: "Kommen Sie am Samstag zum Fest?" },
  { who: "zur Schulleiterin", en: "kepada pengetua", form: "Sie", gap: 8, de: "Frau Becker, kommen Sie am Samstag zum Fest?" },
];
// the three forms of "you" with sein, haben and kommen, present tense
export const YOU = [
  { form: 'du', use: "seorang yang anda kenal rapat: keluarga, rakan, kanak-kanak, rakan sekelas", sein: 'bist', haben: 'hast', kommen: 'kommst' },
  { form: 'ihr', use: "dua orang atau lebih yang masing-masing anda panggil du", sein: 'seid', haben: 'habt', kommen: 'kommt' },
  { form: "Sie", use: "seorang atau lebih orang dewasa yang anda tidak kenal rapat, atau secara rasmi: sentiasa ditulis dengan huruf besar", sein: 'sind', haben: 'haben', kommen: 'kommen' },
];

// ---------- 2.A.2 one thing, three countries' words ----------
export const PLACES = ["Deutschland", "Österreich", "Schweiz"];
export const WORDS = [
  { en: "roti kecil", w: ["das Brötchen", "die Semmel", "das Brötli"] },
  { en: 'cream', w: ["die Sahne", "das Obers", "der Rahm"] },
  { en: 'potato', w: ["die Kartoffel", "der Erdapfel", "die Kartoffel"] },
  { en: "Januari", w: ["der Januar", "der Jänner", "der Januar"] },
  { en: 'bicycle', w: ["das Fahrrad", "das Fahrrad", "das Velo"] },
];
// two voices for the same request (written for Atlas): Vienna and Zurich
export const VOICES = [
  { lang: 'de-AT', where: "Vienna", de: "Grüß Gott! Zwei Semmeln und einen Kaffee mit Schlagobers, bitte." },
  { lang: 'de-CH', where: "Zurich", de: "Grüezi! Zwei Brötli und einen Kaffee mit Rahm, bitte." },
];

// ---------- 1.B.2 an article and a chart (both hypothetical) ----------
export const ARTICLE = {
  title: "Du oder Sie? So klappt dein erster Tag in der Lehre",
  lines: [
    "Du fängst im September deine Lehre an und weißt nicht, wie du deine neuen Kollegen ansprechen sollst?",
    "Keine Sorge: Diese Frage stellen sich fast alle Azubis.",
    "In vielen Betrieben duzen sich die jungen Leute vom ersten Tag an.",
    "Die Chefin oder den Chef siezt du aber, bis sie dir das Du anbieten.",
    "Das Du bietet immer die ältere oder ranghöhere Person an, nie umgekehrt.",
    "Unser Tipp: Hör am ersten Tag gut zu und mach es wie die anderen.",
  ],
  audience: 0,
};
export const CHART = { title: "Wen duzen junge Azubis bei der Arbeit?", n: 600, place: "eine Umfrage unter 600 Auszubildenden (hypothetisch)",
  rows: [["gleichaltrige Kollegen", 94], ["ältere Kollegen", 61], ["die Chefin oder den Chef", 27], ["Kunden", 8]] };
const bars = u => CHART.rows.map((_, i) => smooth(0.22 + 0.08 * i, 0.34 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const articleU = u => ({ aud: smooth(0.05, 0.18, u), bars: bars(u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 an audio report with two points of view (written for Atlas) ----------
export const REPORT = [
  ['A', "Meeting oder Besprechung, downloaden oder herunterladen? Englische Wörter sind im Deutschen überall. Wir haben zwei Meinungen dazu gehört."],
  ['B', "Sprachen haben schon immer Wörter geliehen. Das Wort Fenster kommt aus dem Lateinischen, und niemand regt sich darüber auf. Ich sehe das ganz gelassen: Das Deutsche lebt."],
  ['C', "Ich sehe das kritischer. Wenn wir nur noch vom Meeting reden, vergessen wir gute deutsche Wörter. Oft ist das einfach Bequemlichkeit."],
  ['B', "In einem Punkt sind wir uns aber einig: Hauptsache, alle verstehen einander."],
  ['C', "Da haben Sie recht. Klar sprechen ist das Wichtigste."],
];
export const VIEWS = [
  { who: "die Sprachwissenschaftlerin", en: "ahli bahasa", tone: 'relaxed, optimistic', points: ["Bahasa sentiasa meminjam", "Fenster berasal daripada bahasa Latin", "Bahasa Jerman masih hidup"] },
  { who: "der Journalist", en: "wartawan", tone: 'critical, worried', points: ["Peminjaman menyingkirkan perkataan", "Meeting untuk Besprechung", "Selalunya sekadar kemalasan"] },
];
export const AGREE = "yang penting ialah semua orang faham";
export const reportU = u => ({ a: smooth(0.04, 0.3, u), b: smooth(0.3, 0.56, u), tie: smooth(0.6, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.B.3 a literary text: Goethe, Ein gleiches ----------
export const POEM = {
  who: "Johann Wolfgang von Goethe", title: "Ein gleiches", written: 1780, year: 1827,
  lines: ["Ueber allen Gipfeln", "Ist Ruh’,", "In allen Wipfeln", "Spürest du", "Kaum einen Hauch;", "Die Vögelein schweigen im Walde.", "Warte nur, balde", "Ruhest du auch."],
  world: [0, 1, 2, 3, 4, 5], you: [6, 7],
};
export const poemU = u => ({ world: smooth(0.06, 0.2, u), you: smooth(0.4, 0.56, u), out: smooth(0.9, 0.98, u) });

// ---------- 2.A.1 the Perfekt: the helping verb second, the participle at the end (the sentence bracket) ----------
// tiles: every word either sentence uses; now: the present's order; perf: the Perfekt's order (indices into words)
export const KLAMMER = [
  { words: ["Wir", 'kaufen', 'haben', "in Salzburg", "Mozartkugeln", 'gekauft'], now: [0, 1, 3, 4], perf: [0, 2, 3, 4, 5], aux: 2, part: 5, en: "Kami membeli Mozartkugeln di Salzburg." },
  { words: ["Wir", 'fahren', 'sind', "am Sonntag", "nach Wien", 'gefahren'], now: [0, 1, 3, 4], perf: [0, 2, 3, 4, 5], aux: 2, part: 5, en: "Kami pergi ke Vienna pada hari Ahad." },
];
// within each sentence's half of the run: present, then the bracket closes, then back
export const klammerU = u => ({ go: smooth(0.15, 0.45, u) * (1 - smooth(0.82, 0.97, u)) });

// ---------- 2.A.1 haben or sein: the helping verbs, present tense ----------
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
export const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
export const PARTS = { haben: ['gekauft', 'gegessen', 'gesehen', 'besucht', 'telefoniert'], sein: ['gefahren', 'gegangen', 'gekommen', 'aufgestanden', 'geblieben'] };

// ---------- 1.B.3 narrating the past: one evening told twice, written (Präteritum) and spoken (Perfekt) ----------
// t: where each event sits on the time line (−1 … 1)
export const STORY = [
  { at: -0.7, prat: "Am Abend kamen alle zu den Großeltern.", perf: "Am Abend sind alle zu den Großeltern gekommen.", v: ['kamen', "sind … gekommen"] },
  { at: -0.25, prat: "Die Oma backte Vanillekipferl.", perf: "Die Oma hat Vanillekipferl gebacken.", v: ['backte', "hat … gebacken"] },
  { at: 0.2, prat: "Dann klingelte es an der Tür.", perf: "Dann hat es an der Tür geklingelt.", v: ['klingelte', "hat … geklingelt"] },
  { at: 0.65, prat: "Mein Onkel öffnete, und meine Cousine stand draußen.", perf: "Mein Onkel hat aufgemacht, und meine Cousine stand draußen.", v: ['öffnete', "hat … aufgemacht"] },
];
// first half: the written telling lights blue; second half: the spoken one, red
export const lineU = u => ({ posts: STORY.map((_, i) => smooth(0.04 + 0.08 * i, 0.12 + 0.08 * i, u) * (1 - smooth(0.92, 0.99, u))), spoken: smooth(0.48, 0.56, u) * (1 - smooth(0.92, 0.99, u)) });

// ---------- 2.A.3 idioms ----------
export const IDIOMS = [
  { de: ['jemandem', "die Daumen", 'drücken'], lit: 'to press the thumbs for someone', means: "menyilangkan jari untuk seseorang" },
  { de: ["Tomaten", "auf den Augen", 'haben'], lit: 'to have tomatoes on your eyes', means: "tidak melihat apa yang betul-betul di hadapan mata" },
  { de: ['nur', "Bahnhof", 'verstehen'], lit: 'to understand only train station', means: "langsung tidak faham apa-apa" },
  { de: ["Schwein", 'haben'], lit: 'to have pig', means: "bernasib baik" },
  { de: ["um den heißen Brei", 'herumreden'], lit: 'to talk around the hot porridge', means: "berkias-kias" },
];

// ---------- 2.B.5 written conventions: a sentence before and after ----------
export const MARKS = { wrong: ["Ich", 'weiss', 'dass', 'die', 'kinder', 'heute', 'schule', 'haben.'], right: ["Ich", 'weiß,', 'dass', 'die', "Kinder", 'heute', "Schule", 'haben.'],
  fixes: [[1, "ß selepas vokal panjang atau ei, dan koma sebelum dass"], [4, "setiap kata nama menggunakan huruf besar: Kinder"], [6, "Schule juga ialah kata nama"]] };
export const marksU = u => ({ fix: [0, 1, 2].map(i => smooth(0.2 + 0.18 * i, 0.32 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 2.C.4 three sources tied into three claims ----------
export const SOURCES = [
  { name: "Quelle 1", kind: 'Audio', claim: "Anglizismen bereichern die Sprache.", cite: "Laut der Sprachwissenschaftlerin in Quelle 1 …" },
  { name: "Quelle 2", kind: 'Artikel', claim: "Aber sie verdrängen manchmal deutsche Wörter.", cite: "Wie der Artikel (Quelle 2) zeigt, …" },
  { name: "Quelle 3", kind: 'Grafik', claim: "Junge Leute benutzen sie öfter als ihre Eltern.", cite: "Aus der Grafik (Quelle 3) geht hervor, dass …" },
];
export const sourcesU = u => SOURCES.map((_, i) => smooth(0.08 + 0.22 * i, 0.26 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 3.A.2 a cultural comparison: Christmas in Germany and in the United States ----------
export const COMPARE = {
  left: "Weihnachten in Deutschland", right: "Christmas in den USA",
  rows: [
    { aspect: "bila hadiah dibuka", l: "am Heiligabend, dem 24. Dezember", r: "am Morgen des 25. Dezember" },
    { aspect: "siapa yang membawanya", l: "das Christkind oder der Weihnachtsmann", r: "Santa Claus" },
    { aspect: "apa yang diletakkan oleh kanak-kanak", l: "am 5. Dezember: Stiefel für den Nikolaus", r: "am 24. Dezember: Milch und Kekse" },
    { aspect: "minggu-minggu sebelumnya", l: "Adventskranz und Weihnachtsmarkt", r: "Lichterketten am Haus" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.08 + 0.18 * i, 0.22 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
