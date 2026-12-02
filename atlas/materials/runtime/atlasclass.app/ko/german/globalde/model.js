// Global contexts (CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The CED's skills,
// learning objectives, essay prompt form and Argumentative Essay scoring (pp. 77–78, 91, 107–115) are its own; the
// reports, articles, charts and the worked essay are written for Atlas and hypothetical, and the pages say so.
// The Rhine, as drawn on the opener (checked against Britannica, "Rhine River", and the Swiss Rhine ports, port-of-switzerland.ch):
// it rises in the Swiss Alps (Graubünden, near Lake Toma); it is the border between Switzerland and Liechtenstein and then
// Austria; it flows through Lake Constance (Bodensee), whose shores are German, Austrian and Swiss; from Basel, where the
// Swiss Rhine ports give landlocked Switzerland its route to the sea, to near Karlsruhe it is the French–German border; it
// crosses Germany past Mainz, Koblenz and Cologne and reaches the North Sea through the Netherlands, at Rotterdam, Europe's
// largest port. Germany's Autobahn has no general speed limit on many stretches, only a recommended 130 km/h
// (Autobahn-Richtgeschwindigkeits-Verordnung). Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, report: 16, bike: 16, link: 16, context: 16, real: 16, hypo: 16, gen: 18, conn: 16, sources: 15, claims: 16, essay: 18, rubric: 15, timing: 16 };
export const STILL = { map: 23, report: 12, bike: 12, link: 12, context: 12, real: 9, hypo: 9, gen: 5, conn: 11, sources: 11, claims: 12, essay: 13, rubric: 12, timing: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: the Rhine from the Alps to the North Sea ([lon, lat]) ----------
export const RHINE = [[8.67, 46.63], [9.41, 46.82], [9.53, 46.95], [9.52, 47.14], [9.6, 47.45], [9.17, 47.66], [8.63, 47.7], [8.1, 47.58], [7.59, 47.56],
  [7.55, 48.0], [7.8, 48.58], [8.2, 48.98], [8.46, 49.49], [8.27, 50.0], [7.9, 49.97], [7.6, 50.36], [7.1, 50.73], [6.96, 50.94], [6.77, 51.23],
  [6.7, 51.5], [6.25, 51.83], [5.86, 51.86], [5.0, 51.85], [4.48, 51.92], [4.13, 51.98]];
// how far along the river (0–1) each point lies, by distance on the map
const seg = RHINE.slice(1).map((p, i) => Math.hypot((p[0] - RHINE[i][0]) * Math.cos(p[1] * Math.PI / 180), p[1] - RHINE[i][1]));
const total = seg.reduce((a, b) => a + b, 0);
export const ALONG = RHINE.map((_, i) => seg.slice(0, i).reduce((a, b) => a + b, 0) / total);
// stops: i is the river point it sits on; has: the countries lit there (Liechtenstein is too small for the map's tiles: a pin)
export const STOPS = [
  { de: "Graubünden", en: "Graubünden", i: 0, has: ["스위스"], what: "라인강은 스위스 알프스의 그라우뷘덴주에서 발원합니다" },
  { de: "Liechtenstein", en: "Liechtenstein", i: 3, has: [], what: "라인강은 리히텐슈타인과 스위스의 국경입니다" },
  { de: "Bodensee", en: "보덴호", i: 5, has: ["독일", "오스트리아", "스위스"], what: "강은 보덴호를 지나는데, 호숫가는 독일, 오스트리아, 스위스에 걸쳐 있습니다" },
  { de: "바젤", en: "바젤", i: 8, has: ["스위스"], what: "스위스의 라인강 항구들: 내륙국 스위스가 바다로 나가는 길" },
  { de: "Oberrhein", en: "상류 라인강", i: 10, has: ["프랑스", "독일"], what: "바젤에서 카를스루에 근처까지 라인강은 프랑스와 독일의 국경입니다" },
  { de: "Köln", en: "쾰른", i: 17, has: ["독일"], what: "라인강은 마인츠, 코블렌츠, 쾰른을 지나 독일을 가로지릅니다" },
  { de: "로테르담", en: "로테르담", i: 23, has: ["네덜란드"], what: "네덜란드를 거쳐 북해에 닿으며, 로테르담은 유럽에서 가장 큰 항구입니다" },
];
export const COUNTRIES = 6;   // Switzerland, Liechtenstein, Austria, Germany, France, the Netherlands
// the river grows over most of the run, holds, and is taken back at the end; the stop now reached
export const mapU = u => ({ flow: smooth(0.02, 0.8, u), back: smooth(0.92, 1, u) });
export const stopNow = u => { const f = mapU(u).flow; let k = 0; STOPS.forEach((s, i) => { if (f >= ALONG[s.i] - 1e-6) k = i; }); return k; };

// ---------- 1.B.3 an audio report, heard twice (written for Atlas; a hypothetical Swiss village, Swiss voices) ----------
export const REPORT = [
  ['A', "In Schönegg, einem Bergdorf in Graubünden, kam das Wasser im Sommer immer vom Gletscher."],
  ['A', "Doch der Gletscher wird jedes Jahr kleiner, und wo früher Eis lag, sieht man heute nackten Fels."],
  ['B', "Mein Grossvater hat immer gesagt, der Gletscher sei unser Wasserspeicher. Heute müssen wir das Wasser selbst speichern, Tropfen für Tropfen."],
  ['A', "Mit Hilfe einer Fachhochschule hat die Gemeinde drei Speicherbecken gebaut und alte Bewässerungskanäle wieder geöffnet."],
  ['B', "Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben."],
];
export const REPORT_LANG = 'de-CH';
export const PASSES = [
  { name: 'first play', listen: "요지: 누가, 어디서, 무슨 문제인가", notes: ["Schönegg", "Gletscher", "wird kleiner"] },
  { name: "두 번째 듣기", listen: "세부 내용, 숫자, 화자의 태도", notes: ["3 Speicherbecken", "Fachhochschule", "alte Kanäle", "Ton: traurig, aber entschlossen"] },
];
export const reportU = u => ({ a: smooth(0.04, 0.44, u), b: smooth(0.5, 0.9, u), back: smooth(0.94, 1, u) });

// ---------- 1.C.1 article and chart: a cycle highway (written for Atlas; the city and numbers are hypothetical) ----------
export const ARTICLE = {
  title: "Mit dem Rad schneller in die Stadt",
  lines: [
    "Vor drei Jahren eröffnete die Stadt Lindheim ihren ersten Radschnellweg: zwölf Kilometer lang, vier Meter breit und fast ohne Ampeln.",
    "Er verbindet drei Stadtteile im Norden mit dem Hauptbahnhof.",
    "Für Jana Weber, Pflegerin im Klinikum, hat sich der Alltag verändert: „Ich bin jetzt in 25 Minuten bei der Arbeit, und das Fitnessstudio spare ich mir.“",
    "Auch die Geschäfte am Weg melden mehr Kundschaft, weil viele Pendler unterwegs anhalten.",
    "Nicht alle sind zufrieden: In der Südstadt, wohin der Weg nicht führt, fragen sich viele, warum das Geld nur in den Norden geflossen ist.",
  ],
};
// share of trips made by bike (%), before and after; `route`: whether the cycle highway reaches the district
export const SHARE = [
  { area: "Nordheide", before: 9, after: 21, route: true },
  { area: "Am Bach", before: 11, after: 24, route: true },
  { area: "Waldsiedlung", before: 8, after: 19, route: true },
  { area: "Südstadt", before: 10, after: 11, route: false },
];
export const bikeU = u => ({ before: smooth(0.04, 0.24, u), after: smooth(0.36, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 1.C.2 connecting the two: each article claim tied to the chart row that bears it out ----------
export const LINKS = [
  { claim: "drei Stadtteile im Norden", row: "노선이 있는 세 구역: 8–11% → 19–24%" },
  { claim: "Jana fährt jetzt Rad", row: "노선이 있는 곳: 비율이 두 배 넘게 늘었음" },
  { claim: "die Südstadt fragt, warum", row: "노선이 없는 쥐트슈타트: 10% → 11%" },
];
export const linkU = u => LINKS.map((_, i) => smooth(0.06 + 0.24 * i, 0.24 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from its context ----------
export const CONTEXT = { words: ["Nach Wochen der", "Trockenheit", "mussten die Behörden", "das Wasser rationieren."], target: 1, clues: [0, 3], en: 'drought', parts: ['trocken', '-heit'] };
export const contextU = u => ({ c0: smooth(0.1, 0.25, u), c1: smooth(0.3, 0.45, u), guess: smooth(0.55, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.1 a real condition: two plain clauses become one sentence with wenn ----------
// the tiles, and two orders of them: two main clauses, then the wenn-sentence. In the wenn-clause the verb goes to the
// end; the whole clause then fills the first place, so the main clause opens with its verb (verb second).
export const REAL = {
  words: ["Wenn", 'es', 'regnet', 'morgen', 'sagen', 'wir', "den Ausflug", 'ab'],
  plain: [1, 2, 3, 5, 4, 6, 7], wenn: [0, 1, 3, 2, 4, 5, 6, 7], cond: 2, verb: 4,
  plainDe: "Es regnet morgen. Wir sagen den Ausflug ab.", de: "Wenn es morgen regnet, sagen wir den Ausflug ab.", en: "내일 비가 오면 우리는 여행을 취소할 것입니다.",
};
export const realU = u => ({ go: smooth(0.2, 0.55, u) * (1 - smooth(0.86, 0.98, u)) });

// ---------- 2.A.1 a hypothetical condition: the Konjunktiv II ----------
// real: present in both clauses; hypothetical: hätten in the condition, würden … lassen in the result (würde first, the
// infinitive at the very end)
export const HYPO = {
  words: ["Wenn", 'wir', "mehr Busse", 'haben', 'lassen', 'würden', "die Leute", "das Auto", 'stehen', 'lassen'],
  real: [0, 1, 2, 3, 4, 6, 7, 8], hypo: [0, 1, 2, 3, 5, 6, 7, 8, 9], cond: 3, fin: [4, 5], inf: 9,
  forms: { real: 'haben', hypo: 'hätten' },
  realDe: "Wenn wir mehr Busse haben, lassen die Leute das Auto stehen.", hypoDe: "Wenn wir mehr Busse hätten, würden die Leute das Auto stehen lassen.",
  realEn: "버스가 더 많아지면 사람들은 차를 집에 둡니다.", hypoEn: "버스가 더 많다면 사람들은 차를 집에 둘 것입니다.",
};
export const hypoU = u => ({ lever: smooth(0.08, 0.18, u) * (1 - smooth(0.86, 0.96, u)), go: smooth(0.2, 0.5, u) * (1 - smooth(0.86, 0.98, u)) });
export const PERSONS = ['ich', 'du', "er, sie, es", 'wir', 'ihr', "sie, Sie"];
export const KII = [
  { inf: 'sein', forms: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'] },
  { inf: 'haben', forms: ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'] },
  { inf: 'werden', forms: ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'] },
];
export const MODALS = [['können', 'könnte'], ['müssen', 'müsste'], ['dürfen', 'dürfte'], ['sollen', 'sollte']];
export const PAST = { de: "Wenn die Stadt den Radweg früher gebaut hätte, wären weniger Autos unterwegs gewesen.", en: "시가 자전거 도로를 더 일찍 지었더라면 도로의 차가 더 적었을 것입니다." };

// ---------- 2.A.1 the genitive in formal writing: spoken dative → written genitive ----------
export const GEN = [
  { prep: 'wegen', dat: ['dem', "Regen"], gen: ['des', "Regens"], en: "비 때문에", g: 'masculine' },
  { prep: 'trotz', dat: ['den', "hohen Kosten"], gen: ['der', "hohen Kosten"], en: "높은 비용에도 불구하고", g: 'plural' },
  { prep: 'während', dat: ['dem', "Sommer"], gen: ['des', "Sommers"], en: "여름 동안", g: 'masculine' },
  { prep: 'statt', dat: ['dem', "자동차"], gen: ['des', "Autos"], en: "자동차 대신", g: 'neuter' },
];
export const ARTICLES = [['masculine', "des Flusses", "des + 명사에 -s 또는 -es"], ['neuter', "des Landes", "des + 명사에 -s 또는 -es"], ['feminine', "der Stadt", "der, 명사는 그대로"], ['plural', "der Länder", "der, 명사는 그대로"]];
export const genU = u => ({ flip: smooth(0.35, 0.5, u), back: smooth(0.9, 1, u) });

// ---------- 2.D.2 connectors: what each kind does to the verb ----------
// two rows of tiles: und → deshalb sends the verb forward (verb second); denn → weil sends it to the end
export const CONN = [
  { words: ["Die Wege sind sicher,", 'und', 'deshalb', "viele Leute", 'fahren', 'Rad.'], a: [0, 1, 3, 4, 5], b: [0, 2, 4, 3, 5], verb: 4, from: 'und', to: 'deshalb',
    aDe: "Die Wege sind sicher, und viele Leute fahren Rad.", bDe: "Die Wege sind sicher, deshalb fahren viele Leute Rad.", rule: "deshalb은 첫 자리를 차지하므로 동사가 바로 뒤에 옵니다" },
  { words: ["Viele Leute fahren Rad,", 'denn', 'weil', "die Wege", 'sind', 'sicher.'], a: [0, 1, 3, 4, 5], b: [0, 2, 3, 5, 4], verb: 4, from: 'denn', to: 'weil',
    aDe: "Viele Leute fahren Rad, denn die Wege sind sicher.", bDe: "Viele Leute fahren Rad, weil die Wege sicher sind.", rule: "weil은 종속절을 시작하므로 동사가 끝으로 갑니다" },
];
export const connU = u => ({ a: smooth(0.1, 0.32, u), b: smooth(0.45, 0.67, u), back: smooth(0.86, 0.98, u) });
export const KINDS = [
  { kind: 'coordinating: no change', words: ['und', 'aber', 'oder', 'denn', 'sondern'], eg: "Das Projekt ist teuer, aber die Stadt baut den Radweg." },
  { kind: 'adverbs: the verb comes next', words: ['deshalb', 'trotzdem', 'außerdem', 'dann', 'stattdessen'], eg: "Das Projekt ist teuer, trotzdem baut die Stadt den Radweg." },
  { kind: 'subordinating: the verb goes to the end', words: ['weil', 'obwohl', 'dass', 'wenn', 'damit'], eg: "Die Stadt baut den Radweg, obwohl das Projekt teuer ist." },
];

// ---------- the worked essay (written for Atlas; its sources and numbers are hypothetical) ----------
export const PROMPT = "Sollte es auf deutschen Autobahnen ein allgemeines Tempolimit geben?";
export const INSTR = "Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage:";
export const SOURCES = [
  { key: 'Q1', de: "Quellenmaterial 1: Hörtext", name: "속도 제한을 둔 시험 구간에 대한 라디오 보도", kind: 'audio' },
  { key: 'Q2', de: "Quellenmaterial 2: Artikel", name: "속도 제한에 반대하는 의견 칼럼", kind: 'article' },
  { key: 'Q3', de: "Quellenmaterial 3: Infografik", name: "시험 구간의 전후를 비교한 표", kind: 'chart' },
];
export const ESSAY_AUDIO = [
  ['A', "Seit zwei Jahren gilt auf einem fünfzig Kilometer langen Testabschnitt bei Wendburg ein Tempolimit von 130 Kilometern pro Stunde."],
  ['B', "Ich fahre die Strecke jeden Tag zur Arbeit. Ehrlich gesagt bin ich entspannter: Keiner drängelt mehr, und ich komme kaum später an."],
  ['A', "Die Polizei meldet weniger schwere Unfälle. Doch nicht alle sind überzeugt: Ein Autoclub spricht von einem Eingriff in die Freiheit der Fahrer."],
];
export const ESSAY_ARTICLE = "Ein Tempolimit klingt vernünftig, aber es trifft die Falschen. Wer auf dem Land wohnt und täglich achtzig Kilometer zur Arbeit pendelt, hat keine Bahn, die ihn pünktlich bringt. Für diese Menschen zählt jede Minute. Statt neue Verbote zu erlassen, sollte der Staat endlich in Bus und Bahn investieren.";
export const CHART = [
  ["Unfälle mit Schwerverletzten pro Jahr", 41, 29],
  ["Staus pro Monat", 18, 12],
  ["Fahrzeit für 50 km im Durchschnitt (Minuten)", 27, 29],
];
export const CLAIMS = [
  { de: "Ein Tempolimit macht die Autobahn sicherer.", srcs: ['Q1', 'Q3'] },
  { de: "Es kostet die Pendler kaum Zeit.", srcs: ['Q1', 'Q3'] },
  { de: "Aber ohne Bus und Bahn bleibt das Land benachteiligt.", srcs: ['Q2', 'Q3'] },
];
export const THESIS = "Ein allgemeines Tempolimit wäre richtig, wenn der Staat gleichzeitig Bus und Bahn auf dem Land ausbaut.";
export const PARAS = [
  { name: "서론", de: `Kaum eine Frage wird in Deutschland so leidenschaftlich diskutiert wie das Tempolimit. Meiner Meinung nach wäre ein allgemeines Tempolimit richtig, wenn der Staat gleichzeitig Bus und Bahn auf dem Land ausbaut.` },
  { name: "주장 1: 안전", de: "Erstens macht ein Tempolimit die Autobahn sicherer. Laut der Infografik (Quelle 3) sank die Zahl der Unfälle mit Schwerverletzten auf dem Testabschnitt von 41 auf 29 pro Jahr, und auch der Hörtext (Quelle 1) berichtet, dass die Polizei weniger schwere Unfälle meldet. Das bedeutet, dass weniger Familien einen Menschen verlieren." },
  { name: "주장 2: 시간", de: "Zweitens kostet das Tempolimit kaum Zeit. Der Pendler in Quelle 1 sagt, er komme „kaum später“ an, und die Infografik bestätigt das: Für 50 Kilometer braucht man im Durchschnitt 29 statt 27 Minuten. Gleichzeitig gab es weniger Staus, nämlich 12 statt 18 pro Monat." },
  { name: "양보와 반박", de: "Es stimmt zwar, dass Pendler auf dem Land oft keine Alternative zum Auto haben, wie der Artikel (Quelle 2) betont. Trotzdem spricht das nicht gegen ein Tempolimit, sondern für bessere Busse und Bahnen." },
  { name: "결론", de: "Zusammenfassend lässt sich sagen, dass ein Tempolimit Leben rettet und wenig kostet. Wenn der Staat außerdem in den Nahverkehr investieren würde, müsste niemand zwischen Sicherheit und Pünktlichkeit wählen." },
];
export const essayU = u => PARAS.map((_, k) => smooth(0.06 + 0.15 * k, 0.18 + 0.15 * k, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- the rubric (CED pp. 111–115): rows and their maximum points ----------
export const RUBRIC = [
  { row: 'A', name: "위치", pts: 1, need: "문제에 직접 응답하는 입장(단서가 붙은 입장도 인정)" },
  { row: 'B', name: "자료 사용", pts: 2, need: "세 자료 모두를 이해해 사용(두 자료는 1점)" },
  { row: 'C', name: "논증", pts: 2, need: "증거로 설명한 주장, 정보를 되풀이만 한 것이 아님" },
  { row: 'D', name: "조직", pts: 2, need: "논리적인 문단과 흐름을 돕는 응집 장치" },
  { row: 'E', name: "언어 통제", pts: 3, need: "다양한 어휘와 구조, 이해를 방해하는 오류 없음" },
];
export const TOTAL = RUBRIC.reduce((a, r) => a + r.pts, 0);
export const rubricAt = u => { const n = RUBRIC.length, k = Math.min(Math.floor(u * n), n - 1); return { k, u: u * n - k }; };

// ---------- the 55 minutes: the CED's 6-minute countdown before the audio, then Atlas's suggested split ----------
export const MINUTES = 55, COUNTDOWN = 6;
export const PLAN = [
  { name: "문제와 글로 된 자료 읽기(카운트다운)", min: COUNTDOWN, pal: 'blue' },
  { name: "두 번 들으며 메모하기", min: 5, pal: 'blue' },
  { name: "계획: 입장, 세 주장, 각 주장의 자료", min: 8, pal: 'red' },
  { name: "쓰는 값", min: 30, pal: 'paper' },
  { name: "고치기: 대문자, 동사 위치, 어미", min: 6, pal: 'red' },
];
export const timingAt = u => u * MINUTES;
