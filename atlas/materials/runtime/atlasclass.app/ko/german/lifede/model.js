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
  work: { name: "평일", de: "ein Werktag", shops: [6, 20], events: [["Mittagessen", 12.5], ["Feierabend", 17], ["Abendbrot", 18.5], ["Ladenschluss", 20]] },
  sun: { name: "일요일", de: "ein Sonntag", shops: [8, 11], events: [["Spaziergang", 11.5], ["Kaffee und Kuchen", 15.5], ["Abendbrot", 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const BAKERY_SUNDAY = 3;   // hours a bakery could open on a Sunday under the old federal law (Länder vary)
export const ESSENTIAL = [
  ["Wie hat sich das Alltagsleben in den letzten 20 Jahren verändert?", "지난 20년 동안 일상생활은 어떻게 달라졌는가?"],
  ["Welchen Einfluss haben kulturelle Werte und Traditionen auf das heutige Leben?", "문화적 가치와 전통은 오늘날의 삶에 어떤 영향을 미치는가?"],
];
export const CONTEXTS = ["교육과 진로", "오락과 미디어", "음식과 건강", "대중문화", "스포츠와 여가", "여행과 관광"];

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
    { line: 0, says: "Handy lautlos, Display nach unten", means: "미아는 스스로 휴대폰을 치우기로 했습니다" },
    { line: 5, says: "ein altes Lied summen", means: "아버지는 기쁘고 마음이 놓입니다" },
    { line: 4, says: "das letzte Stück Käse", means: "그는 말없이 애정을 보입니다" },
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
  { de: "Buchen Sie online einen Termin beim Bürgeramt.", en: "시민 사무소 예약을 온라인으로 합니다." },
  { de: "Melden Sie sich innerhalb von zwei Wochen nach dem Einzug an.", en: "이사 후 2주 안에 신고합니다." },
  { de: "Bringen Sie die Wohnungsgeberbestätigung Ihres Vermieters mit.", en: "그곳에 산다는 집주인의 확인서를 가져갑니다." },
  { de: "Nehmen Sie Ihren Personalausweis oder Reisepass mit.", en: "신분증이나 여권을 가져갑니다." },
  { de: "Bewahren Sie die Meldebescheinigung gut auf.", en: "신고 증명서를 안전한 곳에 보관합니다." },
];
export const STEP_INFER = 4;   // the step whose reason is left unsaid: banks, employers and schools will ask for it
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 the verb at the end: denn keeps it second, weil, dass and ob send it to the end ----------
// one main clause, then a joining word and a clause whose words are subject, verb, rest; end: the verb goes last
export const MAIN = "Ich bleibe zu Hause,";
export const JOIN = [
  { w: 'denn', end: false, en: "나는 집에 있습니다, 피곤하기 때문입니다.", kind: 'coordinating: the verb stays second' },
  { w: 'weil', end: true, en: "나는 피곤해서 집에 있습니다.", kind: 'subordinating: the verb goes to the end' },
];
export const CLAUSE = ['ich', 'bin', 'müde'];
export const VERB = 1;
// in each turn the joining word appears, then (for weil) the verb slides to the end, then it all settles back
export const clauseU = u => ({ join: smooth(0.04, 0.16, u), slide: smooth(0.28, 0.5, u) * (1 - smooth(0.86, 0.98, u)) });
export const SUBORD = [['weil', 'because'], ['dass', 'that'], ['ob', 'whether'], ['wenn', "만약, ~할 때, ~할 때마다"], ['obwohl', 'although'], ['als', "~했을 때(과거에 한 번)"], ['damit', "~하도록"], ['bevor', 'before'], ['nachdem', 'after']];
export const COORD = [['und', 'and'], ['aber', 'but'], ['oder', 'or'], ['denn', "왜냐하면"], ['sondern', "오히려"]];

// ---------- 2.A.1 modal verbs: the modal is second, the infinitive goes to the end ----------
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const MODALS = [
  { v: 'können', en: "~할 수 있다", f: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] },
  { v: 'müssen', en: "~해야 한다", f: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'] },
  { v: 'dürfen', en: "~해도 된다", f: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'] },
];
export const MORE_MODALS = [
  { v: 'sollen', en: "~해야 한다, ~하기로 되어 있다", f: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'] },
  { v: 'wollen', en: "~하고 싶다", f: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
  { v: 'möchten', en: "~하고 싶다", f: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'] },
];
// the Sunday rule as a sentence: modal second (red), infinitive last (blue)
export const RULE = { words: ["Am Sonntag", 'darf', 'man', "keinen Rasen", 'mähen'], modal: 1, inf: 4, en: "일요일에는 잔디를 깎으면 안 됩니다." };

// ---------- 2.A.1 two-way prepositions: wohin? takes the accusative, wo? the dative ----------
export const WECHSEL = ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen'];
export const PUT = [
  { words: ["Ich", 'lege', "das Buch", 'in', 'die', "Tasche"], q: "Wohin?", kase: "Akkusativ", en: "나는 책을 가방에 넣습니다." },
  { words: ["Das Buch", 'liegt', 'jetzt', 'in', 'der', "Tasche"], q: "Wo?", kase: "Dativ", en: "책은 이제 가방 안에 있습니다." },
];
export const ART = 4;   // the article tile, whose case changes
export const PAIRS = [['legen', 'liegen', "눕히다 / 누워 있다"], ['stellen', 'stehen', "세워 놓다 / 서 있다"], ['hängen', 'hängen', "걸다 / 걸려 있다"], ['setzen', 'sitzen', "앉히다 / 앉아 있다"]];
// first half: the book travels into the bag (motion: accusative); second half: it rests there (location: dative)
export const wechselU = u => ({ fly: smooth(0.06, 0.4, u), rest: smooth(0.5, 0.56, u) * (1 - smooth(0.92, 1, u)), back: smooth(0.92, 1, u) });

// ---------- 2.A.1 the future: present + a time word, or werden + infinitive ----------
export const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
export const PLANS = [
  { t: 1, de: "Morgen fahre ich nach Hamburg.", en: "내일 나는 함부르크에 갑니다.", kind: 'present' },
  { t: 3, de: "Nach dem Abitur mache ich ein Praktikum.", en: "아비투어 후에 나는 인턴을 합니다.", kind: 'present' },
  { t: 6, de: "In zehn Jahren werde ich in der Schweiz arbeiten.", en: "10년 후에 나는 스위스에서 일하고 있을 것입니다.", kind: 'werden' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register in writing: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "친구", open: "Liebe Anna,", close: "Viele Grüße", you: 'du', gap: 2.6 },
  { who: "아는 선생님", open: "Liebe Frau Weber,", close: "Viele Grüße", you: "Sie", gap: 5.6 },
  { who: "회사나 관공서", open: "Sehr geehrte Damen und Herren,", close: "Mit freundlichen Grüßen", you: "Sie", gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Gestern", 'habe', 'Entschuldigung,', 'bin', "ich nach Wien gefahren"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['also…', "na ja…", "mal sehen…", "wie soll ich sagen…", "ich meine…", "genauer gesagt…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Laut Quelle 1 …", "자료 1에 따르면, …"],
  ["In dem Interview, das ich gehört habe, sagt …", "제가 들은 인터뷰에서 …는 말합니다"],
  ["Die Grafik zeigt, dass …", "도표는 …를 보여 줍니다"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "독일의 일요일", right: "미국 여러 마을의 일요일",
  rows: [
    { kind: 'product', a: "법에 따라 상점이 하루 종일 닫음. 빵집은 아침에 몇 시간 열 수 있음", b: "상점과 쇼핑몰이 열려 있음, 흔히 하루 종일" },
    { kind: 'practice', a: "산책, 가족과 함께하는 Kaffee und Kuchen, 잔디 깎기나 시끄러운 일은 하지 않음", b: "볼일, 쇼핑, 운동, 마당 일" },
    { kind: 'perspective', a: "일요일은 모두가 한꺼번에 함께하는 보호받는 휴식일", b: "일요일은 각 가족이 원하는 대로 쓰는 자유 시간" },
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
  rubric: [["과제 수행", 2, "각 질문에 알맞고 충분하게 답하기"], ["문화 이해", 2, "적어도 한 답에서 문화 비교, 또는 관점과 산물/실천에 대한 성찰"],
    ["언어 통제", 3, "다양한 어휘와 구조, 이해를 방해하지 않는 오류"], ["유창성", 2, "또렷한 발음, 자연스러운 속도와 억양"]],
  shape: ["정답", "이성", "예시", "연결"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
