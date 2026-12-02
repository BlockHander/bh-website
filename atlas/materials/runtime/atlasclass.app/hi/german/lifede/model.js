// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the story, survey, radio report, guide, sentences and the Q&A are written
// for Atlas, and every number in them is hypothetical (the pages say so). Real rules, checked 2026-11-13:
//   shop hours: set by each Land since the 2006 federalism reform; Bavaria's own law (from 1 Aug 2025) keeps shops shut
//     20:00–6:00 and all Sunday; the old federal law let bakeries open up to three hours on a Sunday
//     (de.wikipedia.org/wiki/Ladenschluss, from the laws it cites)
//   Sunday rest: Grundgesetz Art. 140 with Weimar Constitution Art. 139 ("Der Sonntag und die staatlich anerkannten
//     Feiertage bleiben als Tage der Arbeitsruhe und der seelischen Erhebung gesetzlich geschützt.")
//   noise: 32. BImSchV § 7: in residential areas machines such as lawn mowers may not run on Sundays and holidays at
//     all, nor 20:00–7:00 on working days
//   registration: Bundesmeldegesetz § 17 (register within two weeks of moving in), § 19 (the landlord's
//     Wohnungsgeberbestätigung)
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, clause: 24, modal: 18, wechsel: 16, future: 16, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, clause: 11, modal: 7, wechsel: 6, future: 12, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: a working day and a Sunday in a Bavarian town (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
export const DAYS = {
  work: { name: "एक कामकाजी दिन", de: "ein Werktag", shops: [6, 20], events: [["Mittagessen", 12.5], ["Feierabend", 17], ["Abendbrot", 18.5], ["Ladenschluss", 20]] },
  sun: { name: "एक रविवार", de: "ein Sonntag", shops: [8, 11], events: [["Spaziergang", 11.5], ["Kaffee und Kuchen", 15.5], ["Abendbrot", 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const BAKERY_SUNDAY = 3;   // hours a bakery could open on a Sunday under the old federal law (Länder vary)
export const ESSENTIAL = [
  ["Wie hat sich das Alltagsleben in den letzten 20 Jahren verändert?", "पिछले 20 वर्षों में रोज़मर्रा का जीवन कैसे बदला है?"],
  ["Welchen Einfluss haben kulturelle Werte und Traditionen auf das heutige Leben?", "सांस्कृतिक मूल्य और परंपराएँ आज के जीवन पर क्या प्रभाव डालती हैं?"],
];
export const CONTEXTS = ["शिक्षा और करियर", "मनोरंजन और मीडिया", "भोजन और स्वास्थ्य", "लोकप्रिय संस्कृति", "खेल और फ़ुरसत", "यात्रा और पर्यटन"];

// ---------- 1.C.3 inference: a short narrative written for Atlas ----------
export const STORY = {
  lines: [
    "Am Freitagabend stellte Mia ihr Handy lautlos und legte es mit dem Display nach unten neben ihren Teller.",
    "Ihr Vater sah kurz hoch, sagte aber nichts.",
    "Seit Monaten hatte es beim Abendbrot fast jeden Abend Streit über die Bildschirmzeit gegeben.",
    "Heute erzählte Mia von der Klassenfahrt nach Dresden, bis ihr Tee kalt war.",
    "Als sie aufstand, schob ihr Vater ihr wortlos das letzte Stück Käse hin.",
    "Später hörte sie ihn in der Küche ein altes Lied summen, das sie seit Jahren nicht mehr von ihm gehört hatte.",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 0, says: "Handy lautlos, Display nach unten", means: "मिया ने अपने आप फ़ोन को दूर रखने का फ़ैसला किया है" },
    { line: 5, says: "ein altes Lied summen", means: "उसके पिता खुश और निश्चिंत हैं" },
    { line: 4, says: "das letzte Stück Käse", means: "वह बिना शब्दों के स्नेह दिखाता है" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Graz, Austria) ----------
export const BIKE = {
  title: "Schülerinnen und Schüler, die mit dem Rad zur Schule fahren", place: "jährliche Befragung an Grazer Schulen (hypothetisch)",
  rows: [['2014', 18], ['2017', 21], ['2020', 26], ['2023', 31]],
};
export const REPORT = [
  ['A', "In Graz fahren immer mehr Jugendliche mit dem Rad zur Schule: Vor knapp zehn Jahren war es nicht einmal jeder Fünfte, heute ist es fast jeder Dritte."],
  ['B', "Früher hat mich meine Mama jeden Tag mit dem Auto gebracht. Seit es den neuen Radweg am Fluss gibt, fahr ich allein, das geht sogar schneller."],
  ['A', "Die Stadt will bis zum nächsten Jahr drei weitere Radwege zu Schulen bauen. Eltern wünschen sich vor allem sichere Kreuzungen."],
];
export const REPORT_LANG = 'de-AT';   // a reporter and a student from Graz: Austrian German
export const chartU = u => BIKE.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.C.3 instructional guidance: registering at a new address in Germany (written for Atlas, real rules) ----------
export const STEPS = [
  { de: "Buchen Sie online einen Termin beim Bürgeramt.", en: "नागरिक-कार्यालय में ऑनलाइन अपॉइंटमेंट बुक कीजिए।" },
  { de: "Melden Sie sich innerhalb von zwei Wochen nach dem Einzug an.", en: "रहने आने के दो हफ़्ते के भीतर पंजीकरण कराइए।" },
  { de: "Bringen Sie die Wohnungsgeberbestätigung Ihres Vermieters mit.", en: "मकान-मालिक की यह पुष्टि साथ ले जाइए कि आप वहाँ रहते हैं।" },
  { de: "Nehmen Sie Ihren Personalausweis oder Reisepass mit.", en: "अपना पहचान-पत्र या पासपोर्ट साथ ले जाइए।" },
  { de: "Bewahren Sie die Meldebescheinigung gut auf.", en: "पंजीकरण-प्रमाणपत्र को सुरक्षित जगह रखिए।" },
];
export const STEP_INFER = 4;   // the step whose reason is left unsaid: banks, employers and schools will ask for it
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the verb at the end: denn keeps it second, weil, dass and ob send it to the end ----------
// one main clause, then a joining word and a clause whose words are subject, verb, rest; end: the verb goes last
export const MAIN = "Ich bleibe zu Hause,";
export const JOIN = [
  { w: 'denn', end: false, en: "मैं घर पर रुक रहा/रही हूँ, क्योंकि मैं थका/थकी हूँ।", kind: 'coordinating: the verb stays second' },
  { w: 'weil', end: true, en: "मैं घर पर रुक रहा/रही हूँ क्योंकि मैं थका/थकी हूँ।", kind: 'subordinating: the verb goes to the end' },
];
export const CLAUSE = ['ich', 'bin', 'müde'];
export const VERB = 1;
// in each turn the joining word appears, then (for weil) the verb slides to the end, then it all settles back
export const clauseU = u => ({ join: smooth(0.04, 0.16, u), slide: smooth(0.28, 0.5, u) * (1 - smooth(0.86, 0.98, u)) });
export const SUBORD = [['weil', 'because'], ['dass', 'that'], ['ob', 'whether'], ['wenn', "अगर, जब, जब कभी"], ['obwohl', 'although'], ['als', "जब (एक बार, अतीत में)"], ['damit', "ताकि"], ['bevor', 'before'], ['nachdem', 'after']];
export const COORD = [['und', 'and'], ['aber', 'but'], ['oder', 'or'], ['denn', "क्योंकि, चूँकि"], ['sondern', "बल्कि"]];

// ---------- 2.A.1 modal verbs: the modal is second, the infinitive goes to the end ----------
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const MODALS = [
  { v: 'können', en: "सकना, समर्थ होना", f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] },
  { v: 'müssen', en: "पड़ना, करना ही होना", f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'] },
  { v: 'dürfen', en: "सकने की अनुमति होना", f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'] },
];
export const MORE_MODALS = [
  { v: 'sollen', en: "चाहिए, करना अपेक्षित होना", f: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'] },
  { v: 'wollen', en: "चाहना", f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
  { v: 'möchten', en: "चाहेंगे", f: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'] },
];
// the Sunday rule as a sentence: modal second (red), infinitive last (blue)
export const RULE = { words: ["Am Sonntag", 'darf', 'man', "keinen Rasen", 'mähen'], modal: 1, inf: 4, en: "रविवार को आप घास नहीं काट सकते।" };

// ---------- 2.A.1 two-way prepositions: wohin? takes the accusative, wo? the dative ----------
export const WECHSEL = ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen'];
export const PUT = [
  { words: ["Ich", 'lege', "das Buch", 'in', 'die', "Tasche"], q: "Wohin?", kase: "Akkusativ", en: "मैं किताब को थैले में रखता/रखती हूँ।" },
  { words: ["Das Buch", 'liegt', 'jetzt', 'in', 'der', "Tasche"], q: "Wo?", kase: "Dativ", en: "किताब अब थैले में (पड़ी) है।" },
];
export const ART = 4;   // the article tile, whose case changes
export const PAIRS = [['legen', 'liegen', "रखना (लिटाकर) / पड़ा होना"], ['stellen', 'stehen', "खड़ा करना / खड़ा होना"], ['hängen', 'hängen', "टाँगना / टँगा होना"], ['setzen', 'sitzen', "बिठाना / बैठा होना"]];
// first half: the book travels into the bag (motion: accusative); second half: it rests there (location: dative)
export const wechselU = u => ({ fly: smooth(0.06, 0.4, u), rest: smooth(0.5, 0.56, u) * (1 - smooth(0.92, 1, u)), back: smooth(0.92, 1, u) });

// ---------- 2.A.1 the future: present + a time word, or werden + infinitive ----------
export const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
export const PLANS = [
  { t: 1, de: "Morgen fahre ich nach Hamburg.", en: "कल मैं हैम्बर्ग जा रहा/रही हूँ।", kind: 'present' },
  { t: 3, de: "Nach dem Abitur mache ich ein Praktikum.", en: "Abitur के बाद मैं इंटर्नशिप कर रहा/रही हूँ।", kind: 'present' },
  { t: 6, de: "In zehn Jahren werde ich in der Schweiz arbeiten.", en: "दस साल में मैं स्विट्ज़रलैंड में काम कर रहा/रही होऊँगा/होऊँगी।", kind: 'werden' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register in writing: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "एक दोस्त", open: "Liebe Anna,", close: "Viele Grüße", you: 'du', gap: 2.6 },
  { who: "एक शिक्षक जिन्हें आप जानते हैं", open: "Liebe Frau Weber,", close: "Viele Grüße", you: "Sie", gap: 5.6 },
  { who: "एक कंपनी या कार्यालय", open: "Sehr geehrte Damen und Herren,", close: "Mit freundlichen Grüßen", you: "Sie", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Gestern", 'habe', 'Entschuldigung,', 'bin', "ich nach Wien gefahren"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['also…', "na ja…", "mal sehen…", "wie soll ich sagen…", "ich meine…", "genauer gesagt…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Laut Quelle 1 …", "स्रोत 1 के अनुसार, …"],
  ["In dem Interview, das ich gehört habe, sagt …", "जिस साक्षात्कार को मैंने सुना, उसमें … कहता है"],
  ["Die Grafik zeigt, dass …", "चार्ट दिखाता है कि …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "जर्मनी में रविवार", right: "अमेरिका के कई शहरों में रविवार",
  rows: [
    { kind: 'product', a: "कानून से दुकानें पूरे दिन बंद; एक बेकरी सुबह कुछ घंटे खुल सकती है", b: "दुकानें और मॉल खुले, अक्सर पूरे दिन" },
    { kind: 'practice', a: "सैर, परिवार के साथ Kaffee und Kuchen, घास-कटाई या शोर वाला काम नहीं", b: "छोटे-मोटे काम, खरीदारी, खेल, बगीचे का काम" },
    { kind: 'perspective', a: "रविवार एक सुरक्षित विश्राम-दिवस है, जो सबके लिए एक साथ है", b: "रविवार खाली समय है, जिसे हर परिवार अपनी मर्ज़ी से इस्तेमाल करता है" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));
// a voice from Zurich: in Switzerland too most shops close on Sundays (station and airport shops are the exception)
export const ZURICH = [['A', "Bei uns in Zürich ist am Sonntag fast alles zu, nur die Läden im Hauptbahnhof sind offen. Am Sonntag gehen wir meistens wandern oder an den See."]];
export const ZURICH_LANG = 'de-CH';

// ---------- the Project Q&A (CED p. 91; scoring guidelines) ----------
export const QA = {
  intro: [['A', "Danke für deine Präsentation über Vereine und Freizeit in Österreich. Ich stelle dir jetzt vier Fragen."]],
  qs: [
    "Wie hast du die Informationen für deine Präsentation gefunden?",
    "Was hat dich bei deiner Recherche am meisten überrascht?",
    "Wie unterscheidet sich die Freizeit der Jugendlichen dort von der Freizeit in deiner Gemeinde?",
    "Glaubst du, dass Vereine in zwanzig Jahren noch so wichtig sein werden? Warum oder warum nicht?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["कार्य-निष्पादन", 2, "हर प्रश्न का उपयुक्त और पूरा उत्तर देना"], ["सांस्कृतिक समझ", 2, "कम से कम एक उत्तर में एक सांस्कृतिक तुलना, या दृष्टिकोणों और उत्पादों/प्रथाओं पर चिंतन"],
    ["भाषा-नियंत्रण", 3, "शब्दावली और संरचनाओं की विविधता, ऐसी ग़लतियाँ जो समझ में बाधा न डालें"], ["प्रवाह", 2, "स्पष्ट उच्चारण, स्वाभाविक गति और स्वर-उतार-चढ़ाव"]],
  shape: ["उत्तर", "तर्क", "उदाहरण", "जोड़"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
