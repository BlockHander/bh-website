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
export const DACH = ["독일", "오스트리아", "스위스"];
export const PLACES = [
  { name: "Deutsches Museum", city: "München", lon: 11.6, lat: 48.1, year: 1903, what: "엔지니어 오스카어 폰 밀러가 세운 과학 기술 박물관" },
  { name: "Carl Zeiss", city: "예나", lon: 11.6, lat: 50.9, year: 1846, what: "카를 차이스의 현미경과 렌즈 공방" },
  { name: "ETH Zürich", city: "취리히", lon: 8.5, lat: 47.4, year: 1855, what: "알베르트 아인슈타인이 1900년에 졸업한 연방 공과대학" },
  { name: "CERN", city: "Genf", lon: 6.1, lat: 46.2, year: 1954, what: "스위스와 프랑스 국경에 있는 유럽 입자 물리 연구소" },
  { name: "Naturhistorisches Museum", city: "Wien", lon: 16.4, lat: 48.2, year: 1889, what: "링슈트라세에 있는 자연사 박물관" },
];
export const mapU = u => PLACES.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => mapU(u).reduce((a, v, i) => v > 0.5 ? i : a, -1);

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Die Bauern", 'bewässern', "ihre Felder", 'seltener,', 'weil', "ein Sensor", "die Feuchtigkeit", "im Boden", 'misst.'],
  unknown: 1, cues: [0, 6, 7], gloss: "(그들의 밭에) 물을 주다", en: "센서가 흙의 수분을 재기 때문에 농부들은 밭에 물을 덜 자주 줍니다." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 compound nouns: the last noun sets the gender ----------
// parts: [first, last] with their own articles; the compound takes the last one's (Duden)
export const COMPOUNDS = [
  { parts: [['die', "시침"], ['der', "Schuh"]], art: 'der', word: "Handschuh", en: "장갑(손 신발)" },
  { parts: [['die', "Kraft"], ['das', "Werk"]], art: 'das', word: "Kraftwerk", en: "발전소(전력 공장)" },
  { parts: [['die', "Sonne"], ['die', "Energie"]], art: 'die', word: "Sonnenenergie", en: "태양 에너지", link: 'n' },
];
export const compoundU = u => ({ join: smooth(0.2, 0.45, u) * (1 - smooth(0.85, 0.97, u)), art: smooth(0.45, 0.58, u) * (1 - smooth(0.85, 0.95, u)) });
export const LONG = [["das Handy + das Ladegerät", "das Handyladegerät", "휴대폰 충전기"], ["die Daten + der Schutz", "der Datenschutz", "데이터 보호"],
  ["der Strom + der Verbrauch", "der Stromverbrauch", "전기 사용량"], ["die Umwelt + der Schutz", "der Umweltschutz", "환경 보호"],
  ["die Forschung + das Labor", "das Forschungslabor", "연구실"], ["das Klima + der Wandel", "der Klimawandel", "기후 변화"]];

// ---------- 1.B.5 cognates and false friends ----------
export const COGNATES = [
  { de: "die Technologie", looks: 'technology', means: 'technology', true: true },
  { de: "das Handy", looks: 'handy', means: "휴대폰", true: false },
  { de: 'bekommen', looks: 'become', means: "받다", true: false },
  { de: "das Gift", looks: 'gift', means: 'poison', true: false },
];
export const FALSE = [["das Handy", "휴대폰(handy = praktisch)"], ['bekommen', "받다(to become = werden)"], ["das Gift", "독(a gift = das Geschenk)"],
  ["der Chef, die Chefin", "상사(a chef = der Koch, die Köchin)"], ['aktuell', "현재의, 최신의(actual = tatsächlich)"], ['eventuell', "어쩌면(eventually = schließlich)"],
  ['sensibel', "민감한(sensible = vernünftig)"], ['also', "그래서, 따라서(also = auch)"]];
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
  ["Sie", "부정사 형태 다음에 Sie", "Machen Sie das Licht aus!"],
  ['du', "-st를 뗀 du 형태(du도 없음). e → i/ie 어간 모음 변화는 남고, a → ä 변화는 남지 않음", "Mach das Licht aus! Nimm den Schlüssel! Fahr langsam!"],
  ['ihr', "ihr 형태, ihr 없이", "Macht das Licht aus!"],
];

// ---------- 2.A.1 separable verbs: the prefix goes to the end ----------
// tiles in index order; inf: the infinitive's order (the prefix joined on), main: the main clause's order
export const SPLIT = [
  { words: ['ein', 'schalten', "Sie", "das Gerät"], show: ['ein', 'schalten', "Sie", "das Gerät"], main: ['ein', "Schalten", "Sie", "das Gerät"], inf: [0, 1], order: [1, 2, 3, 0],
    infinitive: 'einschalten', sentence: "Schalten Sie das Gerät ein.", en: "기기를 켜세요." },
  { words: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], show: ['auf', 'laden', "Ich", "das Handy", "jeden Abend"], main: ['auf', 'lade', "Ich", "das Handy", "jeden Abend"], inf: [0, 1], order: [2, 1, 3, 4, 0],
    infinitive: 'aufladen', sentence: "Ich lade das Handy jeden Abend auf.", en: "나는 저녁마다 휴대폰을 충전합니다." },
];
export const PREFIX = 0;
export const splitU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const SEP = [['ein', "einschalten(켜다), einkaufen"], ['aus', "ausschalten(끄다), ausdrucken(출력하다)"], ['an', "anrufen(전화하다), anmelden(로그인하다)"],
  ['ab', "abmelden(로그아웃하다), abschicken(보내다)"], ['auf', "aufladen(충전하다), aufnehmen(녹음하다)"], ['herunter', "herunterladen(내려받다)"], ['zu', "zumachen(닫다)"], ['mit', "mitbringen(가져오다)"]];
export const INSEP = ['be-', 'emp-', 'ent-', 'er-', 'ge-', 'miss-', 'ver-', 'zer-'];

// ---------- 2.A.1 the passive: werden + Partizip II, a bracket around the middle ----------
// tiles: 0 the plant / in the plant, 1 recycelt, 2 the phone, 3 wird. Active: 0 1 2; passive: 2 3 0 1
export const PASSIVE = {
  active: { words: ["Das Werk", 'recycelt', "das Handy"], order: [0, 1, 2], en: "공장이 휴대폰을 재활용합니다." },
  passive: { words: ["im Werk", 'recycelt', "Das Handy", 'wird'], order: [2, 3, 0, 1], en: "휴대폰은 공장에서 재활용됩니다." },
};
export const passiveU = u => ({ s: smooth(0.15, 0.45, u) * (1 - smooth(0.8, 0.97, u)) });
export const PASS_MORE = [["Das Gerät wird getestet.", "그 기기는 검사되고 있습니다."], ["Die Daten wurden gespeichert.", "데이터가 저장되었습니다."],
  ["Das Gerät ist schon repariert worden.", "그 기기는 이미 수리되었습니다."], ["Hier wird nicht geraucht.", "여기서는 금연입니다(글자 그대로: 여기서는 담배를 피우지 않는다)."]];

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
  { row: 'A', name: "위치", max: 1, top: "문제에 직접 답하는 입장을 제시한다" },
  { row: 'B', name: "자료 사용", max: 2, top: "세 자료를 모두 활용해 입장을 뒷받침하며, 오해가 있어도 사소하거나 없다" },
  { row: 'C', name: "논증", max: 2, top: "주장을 포함하고 그것이 근거로 입장을 어떻게 뒷받침하는지 설명한다" },
  { row: 'D', name: "조직", max: 2, top: "다양한 응집 장치를 효과적으로 사용한 논리적인 생각의 흐름" },
  { row: 'E', name: "언어 통제", max: 3, top: "폭넓고 다양한 어휘와 구조, 이해를 방해하는 오류 없음" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 1, 2, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Einleitung", de: "das Thema und Ihr Standpunkt", role: "서론: 주제와 자신의 입장(A행)" },
  { name: "Argument 1", de: "ein Grund, mit Belegen aus einer Quelle", role: "주장 1, 자료에서 가져온 근거와 그 설명" },
  { name: "Argument 2", de: "ein weiterer Grund, mit einer anderen Quelle", role: "주장 2, 다른 자료와 함께" },
  { name: "Argument 3", de: "der Einwand und Ihre Antwort", role: "반대편 입장에 대한 응답: 흔히 세 번째 자료" },
  { name: "Schluss", de: "fasst zusammen und rundet ab", role: "결론: 입장을 이유와 함께 다시 말하기" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 connectors and the word order they set ----------
// tiles: 0 the connector, 1 Schüler, 2 lernen, 3 weniger. Each turn one order: a plain sentence; deshalb (the verb stays
// second, so the subject moves behind it); weil (a subordinate clause: the verb goes to the end).
export const LINK = { first: "Das Handy lenkt ab.", words: ['deshalb', "die Schüler", 'lernen', 'weniger'], VERB: 2, SUBJ: 1, CONJ: 0,
  turns: [
    { c: '', order: [1, 2, 3], text: "Die Schüler lernen weniger.", what: "주절: 동사 두 번째" },
    { c: "Deshalb", order: [0, 2, 1, 3], text: "Deshalb lernen die Schüler weniger.", what: "deshalb은 첫 자리를 차지하므로 동사는 두 번째에 머물고 주어가 그 뒤로 옮겨 갑니다" },
    { c: 'weil', order: [0, 1, 3, 2], text: "…, weil die Schüler weniger lernen.", what: "weil은 종속절을 시작하므로 동사가 끝으로 갑니다" },
  ] };
export const CONNECTORS = [["außerdem, zudem", "in addition", "동사 두 번째: Außerdem spart es Geld."], ["deshalb, daher", 'therefore', "동사 두 번째: Deshalb lohnt es sich."],
  ['trotzdem', 'nevertheless', "동사 두 번째: Trotzdem gibt es Kritik."], ["einerseits … andererseits", "한편으로는 … 다른 한편으로는", "동사 두 번째"],
  ["weil, da", "~ 때문에, ~이므로", "동사 마지막: …, weil es Geld spart."], ['obwohl', 'although', "동사 마지막: …, obwohl es teuer ist."],
  ['dass', 'that', "동사 마지막: Ich finde, dass …"], ["aber, denn, und, oder", "그러나, 왜냐하면, 그리고, 또는", "변화 없음: …, denn es spart Geld."],
  ["zum Beispiel", "예를 들면", "동사 두 번째"], ['zusammenfassend', "요약하면", "동사 두 번째: Zusammenfassend lässt sich sagen, …"]];
