// Science and technology (CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives, the essay prompt's stable wording (p. 101) and the Argumentative Essay's rows and points
// (Scoring Guidelines, pp. 111–115) are its own; every article, interview, chart, instruction and essay is written for
// Atlas, its people and numbers hypothetical, and the pages say so. The map's places and dates are real (sources below).
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, context: 16, compound: 18, cognates: 16, chart: 16, interview: 18, steps: 20, imper: 15, split: 16, passive: 16, sources: 18, essay: 20, cohesion: 18, rubric: 20 };
export const STILL = { map: 17, context: 12, compound: 4, cognates: 13, chart: 13, interview: 10, steps: 15, imper: 3, split: 6, passive: 6, sources: 15, essay: 17, cohesion: 2, rubric: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: five places of science in the German-speaking countries ----------
// Deutsches Museum, Munich: founded 1903 by Oskar von Miller (deutsches-museum.de). Carl Zeiss opened his workshop in
// Jena in 1846 (zeiss.com, history). ETH Zurich: founded 1855; Einstein graduated there in 1900 (ethz.ch). CERN:
// founded 1954, its main site at Meyrin near Geneva, on the Swiss–French border (home.cern). Naturhistorisches Museum
// Wien: opened 1889 (nhm.at). Coordinates rounded to a tenth of a degree.
export const DACH = ["Jerman", "Austria", "Switzerland"];
export const PLACES = [
  { name: "Deutsches Museum", city: "München", lon: 11.6, lat: 48.1, year: 1903, what: "muzium sains dan teknologi, diasaskan oleh jurutera Oskar von Miller" },
  { name: "Carl Zeiss", city: "Jena", lon: 11.6, lat: 50.9, year: 1846, what: "bengkel Carl Zeiss untuk mikroskop dan kanta" },
  { name: "ETH Zürich", city: "Zürich", lon: 8.5, lat: 47.4, year: 1855, what: "universiti teknikal persekutuan, tempat Albert Einstein bergraduat pada 1900" },
  { name: "CERN", city: "Genf", lon: 6.1, lat: 46.2, year: 1954, what: "makmal Eropah untuk fizik zarah, di sempadan Switzerland–Perancis" },
  { name: "Naturhistorisches Museum", city: "Wien", lon: 16.4, lat: 48.2, year: 1889, what: "muzium sejarah semula jadi di Ringstraße" },
];
export const mapU = u => PLACES.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => mapU(u).reduce((a, v, i) => v > 0.5 ? i : a, -1);

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Die Bauern", 'bewässern', "ihre Felder", 'seltener,', 'weil', "ein Sensor", "die Feuchtigkeit", "im Boden", 'misst.'],
  unknown: 1, cues: [0, 6, 7], gloss: "air (ladang mereka)", en: "Petani menyiram ladang mereka kurang kerap, kerana sensor mengukur kelembapan dalam tanah." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 compound nouns: the last noun sets the gender ----------
// parts: [first, last] with their own articles; the compound takes the last one's (Duden)
export const COMPOUNDS = [
  { parts: [['die', "Jarum"], ['der', "Schuh"]], art: 'der', word: "Handschuh", en: "sarung tangan (kasut tangan)" },
  { parts: [['die', "Kraft"], ['das', "Werk"]], art: 'das', word: "Kraftwerk", en: "stesen janakuasa (kerja tenaga)" },
  { parts: [['die', "Sonne"], ['die', "Energie"]], art: 'die', word: "Sonnenenergie", en: "tenaga suria", link: 'n' },
];
export const compoundU = u => ({ join: smooth(0.2, 0.45, u) * (1 - smooth(0.85, 0.97, u)), art: smooth(0.45, 0.58, u) * (1 - smooth(0.85, 0.95, u)) });
export const LONG = [["das Handy + das Ladegerät", "das Handyladegerät", "pengecas telefon"], ["die Daten + der Schutz", "der Datenschutz", "perlindungan data"],
  ["der Strom + der Verbrauch", "der Stromverbrauch", "penggunaan elektrik"], ["die Umwelt + der Schutz", "der Umweltschutz", "perlindungan alam sekitar"],
  ["die Forschung + das Labor", "das Forschungslabor", "makmal penyelidikan"], ["das Klima + der Wandel", "der Klimawandel", "perubahan iklim"]];

// ---------- 1.B.5 cognates and false friends ----------
export const COGNATES = [
  { de: "die Technologie", looks: 'technology', means: 'technology', true: true },
  { de: "das Handy", looks: 'handy', means: "telefon bimbit", true: false },
  { de: 'bekommen', looks: 'become', means: "mendapat, menerima", true: false },
  { de: "das Gift", looks: 'gift', means: 'poison', true: false },
];
export const FALSE = [["das Handy", "telefon bimbit (handy = praktisch)"], ['bekommen', "mendapat (to become = werden)"], ["das Gift", "racun (a gift = das Geschenk)"],
  ["der Chef, die Chefin", "bos (a chef = der Koch, die Köchin)"], ['aktuell', "semasa, terkini (actual = tatsächlich)"], ['eventuell', "mungkin (eventually = schließlich)"],
  ['sensibel', "peka (sensible = vernünftig)"], ['also', "jadi, oleh itu (also = auch)"]];
export const TRUE = ["das Labor", "die Energie", "der Computer", "das Experiment", 'digital', "die Physik"];
export const cognatesU = u => COGNATES.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 1.C.1 article and chart: plug-in balcony solar in Leipzig (hypothetical) ----------
export const ARTICLE = {
  title: "Strom vom eigenen Balkon",
  lines: [
    "In einer Wohnungsgenossenschaft in Leipzig hängen seit dem Frühling an vielen Balkonen kleine Solarmodule.",
    "Bei einer Umfrage nannten vier von fünf Haushalten einen Hauptgrund: Sie wollen Strom sparen.",
    "Ein Modul liefert genug Strom für den Kühlschrank und das WLAN, aber nicht für die ganze Wohnung.",
    "Einige Nachbarn finden die Module hässlich und sorgen sich um die Sicherheit.",
    "„Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“, sagt die Vorsitzende der Genossenschaft.",
  ],
  link: 1,
};
export const SURVEY = {
  title: "Warum haben Sie ein Balkonkraftwerk?", place: "Umfrage unter 600 Haushalten in Leipzig (hypothetisch)",
  rows: [["Strom sparen", 81], ["die Umwelt schützen", 64], ["unabhängiger sein", 38], ["Technik ausprobieren", 21], ["die Nachbarn haben eins", 12]],
};
export const CHART_KEY = 0;   // the row the article's second sentence rounds to "vier von fünf"
export const chartU = u => ({ bars: SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))), tie: smooth(0.5, 0.66, u) * (1 - smooth(0.88, 0.96, u)) });

// ---------- 1.C.1 an interview, in Swiss voices (written for Atlas; the researcher is hypothetical) ----------
// Swiss Standard German writes ss for ß (Strasse, misst), so the script does too
export const INTERVIEW = [
  ['A', "Heute ist die Forscherin Lea Brunner bei uns. Sie vermisst Gletscher mit Drohnen. Frau Brunner, wie kam es dazu?"],
  ['B', "Früher sind wir mit Messstangen über das Eis gelaufen. Das war gefährlich, und wir haben pro Tag nur wenige Punkte geschafft."],
  ['A', "Und was macht die Drohne anders?"],
  ['B', "Sie fliegt in einer Stunde über den ganzen Gletscher und macht Tausende Fotos. Daraus berechnet der Computer ein genaues 3D-Modell."],
  ['A', "Kann eine Drohne die Arbeit auf dem Eis ganz ersetzen?"],
  ['B', "Nein. Wir müssen die Daten immer noch vor Ort überprüfen. Aber wir sehen jetzt viel genauer, wie schnell das Eis schmilzt."],
];
export const INTERVIEW_LANG = 'de-CH';
export const interviewU = u => { const n = INTERVIEW.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, up: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.C.3 instructional guidance: protect your account (written for Atlas; Austrian voice) ----------
// verb: the two halves of the command as they stand in the sentence; neg: the one telling you what not to do
export const STEPS = [
  { de: "Laden Sie zuerst die neue App herunter.", verb: "Laden … herunter", neg: false },
  { de: "Erstellen Sie ein Passwort mit mindestens zwölf Zeichen.", verb: "Erstellen", neg: false },
  { de: "Schalten Sie die Anmeldung in zwei Schritten ein.", verb: "Schalten … ein", neg: false },
  { de: "Geben Sie Ihren Code niemals an andere Personen weiter.", verb: "Geben … niemals … weiter", neg: true },
  { de: "Melden Sie sich an öffentlichen Computern immer ab.", verb: "Melden … ab", neg: false },
];
export const STEPS_LANG = 'de-AT';
export const stepsU = u => STEPS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the imperative: Sie, du, ihr ----------
export const IMP_ROWS = ["Sie", 'du', 'ihr'];
export const IMP_VERBS = ['machen', 'nehmen', 'sein'];
export const IMPS = [["Machen Sie!", "Nehmen Sie!", "Seien Sie!"], ['Mach!', 'Nimm!', 'Sei!'], ['Macht!', 'Nehmt!', 'Seid!']];
export const IMP_HOW = [
  ["Sie", "infinitif, kemudian Sie", "Machen Sie das Licht aus!"],
  ['du', "bentuk du tanpa -st (dan tanpa du); perubahan batang e → i/ie kekal, perubahan a → ä tidak", "Mach das Licht aus! Nimm den Schlüssel! Fahr langsam!"],
  ['ihr', "bentuk ihr, tanpa ihr", "Macht das Licht aus!"],
];

// ---------- 2.A.1 separable verbs: the prefix goes to the end ----------
// tiles in index order; inf: the infinitive's order (the prefix joined on), main: the main clause's order
export const SPLIT = [
  { words: ['ein', 'schalten', "Sie", "das Gerät"], show: ['ein', 'schalten', "Sie", "das Gerät"], main: ['ein', "Schalten", "Sie", "das Gerät"], inf: [0, 1], order: [1, 2, 3, 0],
    infinitive: 'einschalten', sentence: "Schalten Sie das Gerät ein.", en: "Hidupkan peranti itu." },
  { words: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], show: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], main: ['auf', 'lade', "Ich", "das Handy", "jeden Abend"], inf: [0, 1], order: [2, 1, 3, 4, 0],
    infinitive: 'aufladen', sentence: "Ich lade das Handy jeden Abend auf.", en: "Saya mengecas telefon saya setiap petang." },
];
export const PREFIX = 0;
export const splitU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const SEP = [['ein', "einschalten (menghidupkan), einkaufen"], ['aus', "ausschalten (mematikan), ausdrucken (mencetak)"], ['an', "anrufen (menelefon), anmelden (log masuk)"],
  ['ab', "abmelden (log keluar), abschicken (menghantar)"], ['auf', "aufladen (mengecas), aufnehmen (merakam)"], ['herunter', "herunterladen (memuat turun)"], ['zu', "zumachen (menutup)"], ['mit', "mitbringen (membawa bersama)"]];
export const INSEP = ['be-', 'emp-', 'ent-', 'er-', 'ge-', 'miss-', 'ver-', 'zer-'];

// ---------- 2.A.1 the passive: werden + Partizip II, a bracket around the middle ----------
// tiles: 0 the plant / in the plant, 1 recycelt, 2 the phone, 3 wird. Active: 0 1 2; passive: 2 3 0 1
export const PASSIVE = {
  active: { words: ["Das Werk", 'recycelt', "das Handy"], order: [0, 1, 2], en: "Kilang itu mengitar semula telefon itu." },
  passive: { words: ["im Werk", 'recycelt', "Das Handy", 'wird'], order: [2, 3, 0, 1], en: "Telefon itu dikitar semula di kilang." },
};
export const passiveU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const PASS_MORE = [["Das Gerät wird getestet.", "Peranti itu sedang diuji."], ["Die Daten wurden gespeichert.", "Data itu telah disimpan."],
  ["Das Gerät ist schon repariert worden.", "Peranti itu sudah dibaiki."], ["Hier wird nicht geraucht.", "Dilarang merokok di sini (secara harfiah: di sini tidak dirokok)."]];

// ---------- the Argumentative Essay (CED pp. 91, 101, 111–115) ----------
// The CED's sample prompt reads "Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: …" (p. 101)
export const ESSAY = { minutes: 55, points: 10, weight: '15%', countdown: 6, plays: 2,
  prompt: "Sollten Mieterinnen und Mieter das Recht haben, ein Balkonkraftwerk zu installieren?" };
export const SOURCES = [
  { key: 'q1', name: "Quelle 1", kind: 'audio', de: "Hörtext" },
  { key: 'q2', name: "Quelle 2", kind: 'article', de: "Artikel" },
  { key: 'q3', name: "Quelle 3", kind: 'chart', de: "Infografik" },
];
export const CLAIMS = ["Balkonkraftwerke senken die Stromkosten.", "Sie helfen dem Klima, wenn viele mitmachen.", "Klare Regeln nehmen den Nachbarn die Sorgen."];
export const POSITION = "Mieter sollten das Recht haben, aber mit klaren Regeln.";
export const sourcesU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.24 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const ROWS = [
  { row: 'A', name: "Kedudukan", max: 1, top: "mengemukakan pendirian yang menjawab gesaan secara langsung" },
  { row: 'B', name: "Penggunaan sumber", max: 2, top: "menggunakan ketiga-tiga sumber untuk menyokong pendirian, dengan salah tafsir yang kecil atau tiada" },
  { row: 'C', name: "Hujah", max: 2, top: "mengandungi tuntutan dan menerangkan bagaimana tuntutan itu menyokong pendirian dengan bukti" },
  { row: 'D', name: "Organisasi", max: 2, top: "perkembangan idea yang logik, dengan pelbagai alat kohesi yang digunakan dengan berkesan" },
  { row: 'E', name: "Kawalan bahasa", max: 3, top: "pelbagai kosa kata dan struktur yang luas, tiada kesilapan yang menghalang pemahaman" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 1, 2, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Einleitung", de: "das Thema und Ihr Standpunkt", role: "pengenalan: topik dan pendirian anda (Baris A)" },
  { name: "Argument 1", de: "ein Grund, mit Belegen aus einer Quelle", role: "tuntutan 1, dengan bukti daripada sumber, diterangkan" },
  { name: "Argument 2", de: "ein weiterer Grund, mit einer anderen Quelle", role: "tuntutan 2, dengan sumber lain" },
  { name: "Argument 3", de: "der Einwand und Ihre Antwort", role: "pihak lain, dijawab: selalunya sumber ketiga" },
  { name: "Schluss", de: "fasst zusammen und rundet ab", role: "kesimpulan: pendirian, dinyatakan semula dengan sebab-sebabnya" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 connectors and the word order they set ----------
// tiles: 0 the connector, 1 Schüler, 2 lernen, 3 weniger. Each turn one order: a plain sentence; deshalb (the verb stays
// second, so the subject moves behind it); weil (a subordinate clause: the verb goes to the end).
export const LINK = { first: "Das Handy lenkt ab.", words: ['deshalb', "die Schüler", 'lernen', 'weniger'], VERB: 2, SUBJ: 1, CONJ: 0,
  turns: [
    { c: '', order: [1, 2, 3], text: "Die Schüler lernen weniger.", what: "klausa utama: kata kerja di tempat kedua" },
    { c: "Deshalb", order: [0, 2, 1, 3], text: "Deshalb lernen die Schüler weniger.", what: "deshalb mengambil tempat pertama: kata kerja kekal di tempat kedua, subjek berpindah ke belakangnya" },
    { c: 'weil', order: [0, 1, 3, 2], text: "…, weil die Schüler weniger lernen.", what: "weil memulakan klausa subordinat: kata kerja pergi ke hujung" },
  ] };
export const CONNECTORS = [["außerdem, zudem", "in addition", "kata kerja kedua: Außerdem spart es Geld."], ["deshalb, daher", 'therefore', "kata kerja kedua: Deshalb lohnt es sich."],
  ['trotzdem', 'nevertheless', "kata kerja kedua: Trotzdem gibt es Kritik."], ["einerseits … andererseits", "di satu pihak … di pihak lain", "kata kerja kedua"],
  ["weil, da", "kerana, memandangkan", "kata kerja terakhir: …, weil es Geld spart."], ['obwohl', 'although', "kata kerja terakhir: …, obwohl es teuer ist."],
  ['dass', 'that', "kata kerja terakhir: Ich finde, dass …"], ["aber, denn, und, oder", "tetapi, kerana, dan, atau", "tiada perubahan: …, denn es spart Geld."],
  ["zum Beispiel", "contohnya", "kata kerja kedua"], ['zusammenfassend', "kesimpulannya", "kata kerja kedua: Zusammenfassend lässt sich sagen, …"]];
