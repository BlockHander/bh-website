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
export const DACH = ["जर्मनी", "ऑस्ट्रिया", "स्विट्ज़रलैंड"];
export const PLACES = [
  { name: "Deutsches Museum", city: "München", lon: 11.6, lat: 48.1, year: 1903, what: "विज्ञान और प्रौद्योगिकी का संग्रहालय, जिसकी स्थापना इंजीनियर Oskar von Miller ने की" },
  { name: "Carl Zeiss", city: "येना", lon: 11.6, lat: 50.9, year: 1846, what: "Carl Zeiss की सूक्ष्मदर्शी और लेंस बनाने की कार्यशाला" },
  { name: "ETH Zürich", city: "ज़्यूरिख़", lon: 8.5, lat: 47.4, year: 1855, what: "संघीय तकनीकी विश्वविद्यालय, जहाँ Albert Einstein ने 1900 में स्नातक किया" },
  { name: "CERN", city: "Genf", lon: 6.1, lat: 46.2, year: 1954, what: "कण भौतिकी की यूरोपीय प्रयोगशाला, स्विस-फ़्रांसीसी सीमा पर" },
  { name: "Naturhistorisches Museum", city: "Wien", lon: 16.4, lat: 48.2, year: 1889, what: "Ringstraße पर प्राकृतिक इतिहास संग्रहालय" },
];
export const mapU = u => PLACES.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => mapU(u).reduce((a, v, i) => v > 0.5 ? i : a, -1);

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Die Bauern", 'bewässern', "ihre Felder", 'seltener,', 'weil', "ein Sensor", "die Feuchtigkeit", "im Boden", 'misst.'],
  unknown: 1, cues: [0, 6, 7], gloss: "सींचना (उनके खेत)", en: "किसान अपने खेतों को कम बार सींचते हैं, क्योंकि एक सेंसर मिट्टी की नमी मापता है।" };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 compound nouns: the last noun sets the gender ----------
// parts: [first, last] with their own articles; the compound takes the last one's (Duden)
export const COMPOUNDS = [
  { parts: [['die', "सुई"], ['der', "Schuh"]], art: 'der', word: "Handschuh", en: "दस्ताना (एक हाथ का जूता)" },
  { parts: [['die', "Kraft"], ['das', "Werk"]], art: 'das', word: "Kraftwerk", en: "बिजलीघर (एक बिजली का कारख़ाना)" },
  { parts: [['die', "Sonne"], ['die', "Energie"]], art: 'die', word: "Sonnenenergie", en: "सौर ऊर्जा", link: 'n' },
];
export const compoundU = u => ({ join: smooth(0.2, 0.45, u) * (1 - smooth(0.85, 0.97, u)), art: smooth(0.45, 0.58, u) * (1 - smooth(0.85, 0.95, u)) });
export const LONG = [["das Handy + das Ladegerät", "das Handyladegerät", "फ़ोन चार्जर"], ["die Daten + der Schutz", "der Datenschutz", "डेटा संरक्षण"],
  ["der Strom + der Verbrauch", "der Stromverbrauch", "बिजली की खपत"], ["die Umwelt + der Schutz", "der Umweltschutz", "पर्यावरण संरक्षण"],
  ["die Forschung + das Labor", "das Forschungslabor", "शोध प्रयोगशाला"], ["das Klima + der Wandel", "der Klimawandel", "जलवायु परिवर्तन"]];

// ---------- 1.B.5 cognates and false friends ----------
export const COGNATES = [
  { de: "die Technologie", looks: 'technology', means: 'technology', true: true },
  { de: "das Handy", looks: 'handy', means: "मोबाइल फ़ोन", true: false },
  { de: 'bekommen', looks: 'become', means: "पाना, प्राप्त करना", true: false },
  { de: "das Gift", looks: 'gift', means: 'poison', true: false },
];
export const FALSE = [["das Handy", "मोबाइल फ़ोन (handy = praktisch)"], ['bekommen', "पाना (to become = werden)"], ["das Gift", "ज़हर (a gift = das Geschenk)"],
  ["der Chef, die Chefin", "बॉस (a chef = der Koch, die Köchin)"], ['aktuell', "मौजूदा, अद्यतन (actual = tatsächlich)"], ['eventuell', "संभवतः (eventually = schließlich)"],
  ['sensibel', "संवेदनशील (sensible = vernünftig)"], ['also', "इसलिए, अतः (also = auch)"]];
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
  ["Sie", "क्रिया का मूल रूप, फिर Sie", "Machen Sie das Licht aus!"],
  ['du', "du रूप बिना -st के (और बिना du के); e → i/ie का स्वर-परिवर्तन बना रहता है, a → ä का नहीं", "Mach das Licht aus! Nimm den Schlüssel! Fahr langsam!"],
  ['ihr', "ihr रूप, बिना ihr के", "Macht das Licht aus!"],
];

// ---------- 2.A.1 separable verbs: the prefix goes to the end ----------
// tiles in index order; inf: the infinitive's order (the prefix joined on), main: the main clause's order
export const SPLIT = [
  { words: ['ein', 'schalten', "Sie", "das Gerät"], show: ['ein', 'schalten', "Sie", "das Gerät"], main: ['ein', "Schalten", "Sie", "das Gerät"], inf: [0, 1], order: [1, 2, 3, 0],
    infinitive: 'einschalten', sentence: "Schalten Sie das Gerät ein.", en: "उपकरण चालू कीजिए।" },
  { words: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], show: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], main: ['auf', 'lade', "Ich", "das Handy", "jeden Abend"], inf: [0, 1], order: [2, 1, 3, 4, 0],
    infinitive: 'aufladen', sentence: "Ich lade das Handy jeden Abend auf.", en: "मैं हर शाम अपना फ़ोन चार्ज करता/करती हूँ।" },
];
export const PREFIX = 0;
export const splitU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const SEP = [['ein', "einschalten (चालू करना), einkaufen"], ['aus', "ausschalten (बंद करना), ausdrucken (प्रिंट करना)"], ['an', "anrufen (फ़ोन करना), anmelden (लॉग इन करना)"],
  ['ab', "abmelden (लॉग आउट करना), abschicken (भेज देना)"], ['auf', "aufladen (चार्ज करना), aufnehmen (रिकॉर्ड करना)"], ['herunter', "herunterladen (डाउनलोड करना)"], ['zu', "zumachen (बंद करना)"], ['mit', "mitbringen (साथ लाना)"]];
export const INSEP = ['be-', 'emp-', 'ent-', 'er-', 'ge-', 'miss-', 'ver-', 'zer-'];

// ---------- 2.A.1 the passive: werden + Partizip II, a bracket around the middle ----------
// tiles: 0 the plant / in the plant, 1 recycelt, 2 the phone, 3 wird. Active: 0 1 2; passive: 2 3 0 1
export const PASSIVE = {
  active: { words: ["Das Werk", 'recycelt', "das Handy"], order: [0, 1, 2], en: "संयंत्र फ़ोन को रीसायकल करता है।" },
  passive: { words: ["im Werk", 'recycelt', "Das Handy", 'wird'], order: [2, 3, 0, 1], en: "फ़ोन संयंत्र में रीसायकल किया जाता है।" },
};
export const passiveU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const PASS_MORE = [["Das Gerät wird getestet.", "उपकरण की जाँच की जा रही है।"], ["Die Daten wurden gespeichert.", "डेटा सहेजा गया।"],
  ["Das Gerät ist schon repariert worden.", "उपकरण की मरम्मत पहले ही की जा चुकी है।"], ["Hier wird nicht geraucht.", "यहाँ धूम्रपान नहीं (शब्दशः: यहाँ धूम्रपान नहीं किया जाता)।"]];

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
  { row: 'A', name: "स्थिति", max: 1, top: "ऐसी राय रखता है जो सीधे प्रश्न का उत्तर देती है" },
  { row: 'B', name: "स्रोत का प्रयोग", max: 2, top: "राय के समर्थन में तीनों स्रोतों का उपयोग करता है, मामूली या बिना किसी ग़लत व्याख्या के" },
  { row: 'C', name: "तर्क", max: 2, top: "दावे शामिल करता है और समझाता है कि वे प्रमाण के साथ राय का समर्थन कैसे करते हैं" },
  { row: 'D', name: "संगठन", max: 2, top: "विचारों का तार्किक क्रम, कई तरह के संसक्ति-साधनों के प्रभावी उपयोग के साथ" },
  { row: 'E', name: "भाषा-नियंत्रण", max: 3, top: "शब्दावली और संरचनाओं की विस्तृत विविधता, कोई ऐसी त्रुटि नहीं जो समझ में बाधा डाले" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 1, 2, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Einleitung", de: "das Thema und Ihr Standpunkt", role: "भूमिका: विषय और आपकी राय (Row A)" },
  { name: "Argument 1", de: "ein Grund, mit Belegen aus einer Quelle", role: "दावा 1, किसी स्रोत के प्रमाण के साथ, समझाया हुआ" },
  { name: "Argument 2", de: "ein weiterer Grund, mit einer anderen Quelle", role: "दावा 2, किसी और स्रोत के साथ" },
  { name: "Argument 3", de: "der Einwand und Ihre Antwort", role: "दूसरा पक्ष, जिसका उत्तर दिया गया: अक्सर तीसरा स्रोत" },
  { name: "Schluss", de: "fasst zusammen und rundet ab", role: "निष्कर्ष: राय, अपने कारणों के साथ दोबारा कही गई" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 connectors and the word order they set ----------
// tiles: 0 the connector, 1 Schüler, 2 lernen, 3 weniger. Each turn one order: a plain sentence; deshalb (the verb stays
// second, so the subject moves behind it); weil (a subordinate clause: the verb goes to the end).
export const LINK = { first: "Das Handy lenkt ab.", words: ['deshalb', "die Schüler", 'lernen', 'weniger'], VERB: 2, SUBJ: 1, CONJ: 0,
  turns: [
    { c: '', order: [1, 2, 3], text: "Die Schüler lernen weniger.", what: "एक मुख्य उपवाक्य: क्रिया दूसरे स्थान पर" },
    { c: "Deshalb", order: [0, 2, 1, 3], text: "Deshalb lernen die Schüler weniger.", what: "deshalb पहला स्थान लेता है: क्रिया दूसरे स्थान पर रहती है, कर्ता उसके बाद चला जाता है" },
    { c: 'weil', order: [0, 1, 3, 2], text: "…, weil die Schüler weniger lernen.", what: "weil आश्रित उपवाक्य शुरू करता है: क्रिया अंत में जाती है" },
  ] };
export const CONNECTORS = [["außerdem, zudem", "in addition", "क्रिया दूसरी: Außerdem spart es Geld."], ["deshalb, daher", 'therefore', "क्रिया दूसरी: Deshalb lohnt es sich."],
  ['trotzdem', 'nevertheless', "क्रिया दूसरी: Trotzdem gibt es Kritik."], ["einerseits … andererseits", "एक ओर … दूसरी ओर", "क्रिया दूसरी"],
  ["weil, da", "क्योंकि, चूँकि", "क्रिया अंतिम: …, weil es Geld spart."], ['obwohl', 'although', "क्रिया अंतिम: …, obwohl es teuer ist."],
  ['dass', 'that', "क्रिया अंतिम: Ich finde, dass …"], ["aber, denn, und, oder", "पर, क्योंकि, और, या", "कोई बदलाव नहीं: …, denn es spart Geld."],
  ["zum Beispiel", "उदाहरण के लिए", "क्रिया दूसरी"], ['zusammenfassend', "सारांश में", "क्रिया दूसरी: Zusammenfassend lässt sich sagen, …"]];
