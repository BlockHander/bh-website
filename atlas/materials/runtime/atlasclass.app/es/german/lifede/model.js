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
  work: { name: "Un día de trabajo", de: "ein Werktag", shops: [6, 20], events: [["Mittagessen", 12.5], ["Feierabend", 17], ["Abendbrot", 18.5], ["Ladenschluss", 20]] },
  sun: { name: "Un domingo", de: "ein Sonntag", shops: [8, 11], events: [["Spaziergang", 11.5], ["Kaffee und Kuchen", 15.5], ["Abendbrot", 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const BAKERY_SUNDAY = 3;   // hours a bakery could open on a Sunday under the old federal law (Länder vary)
export const ESSENTIAL = [
  ["Wie hat sich das Alltagsleben in den letzten 20 Jahren verändert?", "¿Cómo ha cambiado la vida cotidiana en los últimos 20 años?"],
  ["Welchen Einfluss haben kulturelle Werte und Traditionen auf das heutige Leben?", "¿Qué influencia tienen los valores y las tradiciones culturales en la vida de hoy?"],
];
export const CONTEXTS = ["Educación y carrera", "Entretenimiento y medios", "Comida y salud", "Cultura popular", "Deportes y ocio", "Viajes y turismo"];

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
    { line: 0, says: "Handy lautlos, Display nach unten", means: "Mia ha decidido, por su cuenta, guardar el teléfono" },
    { line: 5, says: "ein altes Lied summen", means: "su padre está contento y aliviado" },
    { line: 4, says: "das letzte Stück Käse", means: "muestra cariño sin palabras" },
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
  { de: "Buchen Sie online einen Termin beim Bürgeramt.", en: "Reserva una cita en línea en la oficina de atención ciudadana." },
  { de: "Melden Sie sich innerhalb von zwei Wochen nach dem Einzug an.", en: "Regístrate dentro de las dos semanas posteriores a la mudanza." },
  { de: "Bringen Sie die Wohnungsgeberbestätigung Ihres Vermieters mit.", en: "Lleva la confirmación de tu arrendador de que vives allí." },
  { de: "Nehmen Sie Ihren Personalausweis oder Reisepass mit.", en: "Lleva tu documento de identidad o tu pasaporte." },
  { de: "Bewahren Sie die Meldebescheinigung gut auf.", en: "Guarda el certificado de registro en un lugar seguro." },
];
export const STEP_INFER = 4;   // the step whose reason is left unsaid: banks, employers and schools will ask for it
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the verb at the end: denn keeps it second, weil, dass and ob send it to the end ----------
// one main clause, then a joining word and a clause whose words are subject, verb, rest; end: the verb goes last
export const MAIN = "Ich bleibe zu Hause,";
export const JOIN = [
  { w: 'denn', end: false, en: "Me quedo en casa, pues estoy cansado.", kind: 'coordinating: the verb stays second' },
  { w: 'weil', end: true, en: "Me quedo en casa porque estoy cansado.", kind: 'subordinating: the verb goes to the end' },
];
export const CLAUSE = ['ich', 'bin', 'müde'];
export const VERB = 1;
// in each turn the joining word appears, then (for weil) the verb slides to the end, then it all settles back
export const clauseU = u => ({ join: smooth(0.04, 0.16, u), slide: smooth(0.28, 0.5, u) * (1 - smooth(0.86, 0.98, u)) });
export const SUBORD = [['weil', 'because'], ['dass', 'that'], ['ob', 'whether'], ['wenn', "si, cuando, siempre que"], ['obwohl', 'although'], ['als', "cuando (una vez, en el pasado)"], ['damit', "para que"], ['bevor', 'before'], ['nachdem', 'after']];
export const COORD = [['und', 'and'], ['aber', 'but'], ['oder', 'or'], ['denn', "porque, pues"], ['sondern', "sino"]];

// ---------- 2.A.1 modal verbs: the modal is second, the infinitive goes to the end ----------
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const MODALS = [
  { v: 'können', en: "poder, ser capaz de", f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] },
  { v: 'müssen', en: "deber, tener que", f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'] },
  { v: 'dürfen', en: "poder, tener permiso para", f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'] },
];
export const MORE_MODALS = [
  { v: 'sollen', en: "deber, se supone que", f: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'] },
  { v: 'wollen', en: "querer", f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
  { v: 'möchten', en: "quisiera", f: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'] },
];
// the Sunday rule as a sentence: modal second (red), infinitive last (blue)
export const RULE = { words: ["Am Sonntag", 'darf', 'man', "keinen Rasen", 'mähen'], modal: 1, inf: 4, en: "Los domingos no se puede cortar el césped." };

// ---------- 2.A.1 two-way prepositions: wohin? takes the accusative, wo? the dative ----------
export const WECHSEL = ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen'];
export const PUT = [
  { words: ["Ich", 'lege', "das Buch", 'in', 'die', "Tasche"], q: "Wohin?", kase: "Akkusativ", en: "Pongo el libro en la bolsa." },
  { words: ["Das Buch", 'liegt', 'jetzt', 'in', 'der', "Tasche"], q: "Wo?", kase: "Dativ", en: "El libro está (puesto) en la bolsa ahora." },
];
export const ART = 4;   // the article tile, whose case changes
export const PAIRS = [['legen', 'liegen', "poner (acostado) / estar (acostado)"], ['stellen', 'stehen', "poner (de pie) / estar de pie"], ['hängen', 'hängen', "colgar (algo) / estar colgado"], ['setzen', 'sitzen', "sentar / estar sentado"]];
// first half: the book travels into the bag (motion: accusative); second half: it rests there (location: dative)
export const wechselU = u => ({ fly: smooth(0.06, 0.4, u), rest: smooth(0.5, 0.56, u) * (1 - smooth(0.92, 1, u)), back: smooth(0.92, 1, u) });

// ---------- 2.A.1 the future: present + a time word, or werden + infinitive ----------
export const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
export const PLANS = [
  { t: 1, de: "Morgen fahre ich nach Hamburg.", en: "Mañana voy a Hamburgo.", kind: 'present' },
  { t: 3, de: "Nach dem Abitur mache ich ein Praktikum.", en: "Después del Abitur hago unas prácticas.", kind: 'present' },
  { t: 6, de: "In zehn Jahren werde ich in der Schweiz arbeiten.", en: "Dentro de diez años estaré trabajando en Suiza.", kind: 'werden' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register in writing: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "un amigo", open: "Liebe Anna,", close: "Viele Grüße", you: 'du', gap: 2.6 },
  { who: "un profesor que conoces", open: "Liebe Frau Weber,", close: "Viele Grüße", you: "Sie", gap: 5.6 },
  { who: "una empresa o una oficina", open: "Sehr geehrte Damen und Herren,", close: "Mit freundlichen Grüßen", you: "Sie", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Gestern", 'habe', 'Entschuldigung,', 'bin', "ich nach Wien gefahren"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['also…', "na ja…", "mal sehen…", "wie soll ich sagen…", "ich meine…", "genauer gesagt…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Laut Quelle 1 …", "Según la fuente 1, …"],
  ["In dem Interview, das ich gehört habe, sagt …", "En la entrevista que escuché, … dice"],
  ["Die Grafik zeigt, dass …", "El gráfico muestra que …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "El domingo en Alemania", right: "El domingo en muchos pueblos de EE. UU.",
  rows: [
    { kind: 'product', a: "las tiendas cierran todo el día, por ley; una panadería puede abrir unas horas por la mañana", b: "las tiendas y los centros comerciales abren, a menudo todo el día" },
    { kind: 'practice', a: "un paseo, Kaffee und Kuchen con la familia, sin cortar el césped ni hacer trabajos ruidosos", b: "mandados, compras, deportes, trabajo en el jardín" },
    { kind: 'perspective', a: "El domingo es un día de descanso protegido, compartido por todos a la vez", b: "El domingo es tiempo libre, que cada familia usa como elige" },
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
  rubric: [["Ejecución de la tarea", 2, "responder cada pregunta de forma adecuada y completa"], ["Comprensión cultural", 2, "una comparación cultural, o una reflexión sobre las perspectivas y los productos o las prácticas, en al menos una respuesta"],
    ["Control de la lengua", 3, "una variedad de vocabulario y estructuras, errores que no impidan la comprensión"], ["Fluidez", 2, "pronunciación clara, ritmo y entonación naturales"]],
  shape: ["Respuesta", "Razón", "Ejemplo", "Conectar"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
