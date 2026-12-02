// Art and creativity (CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the survey, the museum's visitors, the article, the market poster and the
// presentation are written for Atlas and hypothetical, and the pages say so. Facts about real places, people and works
// are sourced beside them. Each scene reads one clock (seconds); with reduced motion each holds its own still (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, chart: 16, trend: 18, article: 18, poem: 18, poster: 16, rel: 16, comp: 18, reg: 16, research: 16, pres: 20, inton: 16, stress: 16 };
export const STILL = { map: 17, ppp: 11, chart: 12, trend: 14, article: 15, poem: 14, poster: 9, rel: 11, comp: 3, reg: 12, research: 12, pres: 17, inton: 12, stress: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'de-DE';

// ---------- the opener: five places of art in the German-speaking countries (lon, lat) ----------
// Bauhaus: founded by Walter Gropius in Weimar in 1919, moved to Dessau in 1925 (Gropius's school building opened in
// 1926), closed in Berlin in 1933; the Weimar and Dessau sites are UNESCO World Heritage (1996). Secession: the Vienna
// artists' association's exhibition building (Joseph Maria Olbrich, 1897–98), its motto over the door "Der Zeit ihre
// Kunst. Der Kunst ihre Freiheit."; Gustav Klimt's Beethoven Frieze (1902) is inside. Salzburg: Wolfgang Amadeus Mozart
// born there on 27 January 1756 (Getreidegasse 9); the Salzburg Festival since 1920. Bonn: Ludwig van Beethoven born
// there in December 1770 (baptized 17 December). Basel: the Kunstmuseum's collection goes back to the Amerbach Cabinet,
// bought by the city in 1661; the art fair Art Basel since 1970.
export const SITES = [
  { key: 'bauhaus', name: "Bauhaus", where: "Dessau, Deutschland", at: [12.23, 51.84], what: "1919년 발터 그로피우스가 바이마르에 세운 예술·디자인 학교로, 1925년 데사우로 옮겼다" },
  { key: 'bonn', name: "Beethoven-Haus", where: "Bonn, Deutschland", at: [7.10, 50.74], what: "루트비히 판 베토벤이 1770년 12월에 태어난 집" },
  { key: 'basel', name: "Kunstmuseum Basel", where: "Basel, Schweiz", at: [7.59, 47.55], what: "1661년부터 이어진 시립 컬렉션이며, 1970년부터는 아트 바젤 아트페어의 본거지" },
  { key: 'salzburg', name: "Mozarts Geburtshaus", where: "Salzburg, Österreich", at: [13.04, 47.80], what: "볼프강 아마데우스 모차르트가 1756년에 태어난 곳. 잘츠부르크 음악제는 1920년부터 열려 왔다" },
  { key: 'secession', name: "탈퇴", where: "Wien, Österreich", at: [16.37, 48.20], what: "1898년에 지어진 빈 예술가의 집으로, 안에 구스타프 클림트의 베토벤 프리즈(1902)가 있다" },
];
export const MOTTO = "Der Zeit ihre Kunst. Der Kunst ihre Freiheit.";
export const DACH = ["독일", "오스트리아", "스위스"];   // the countries the europe map holds (no Liechtenstein, Luxembourg)
export const CENTER = [11, 49];   // lon, lat the opener's camera looks at
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.15 * i, 0.15 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 art as a product: the Bauhaus ----------
// Marcel Breuer designed his tubular-steel club chair (B3, later called "Wassily") at the Bauhaus in 1925. The Bauhaus
// taught in workshops (metal, weaving, furniture, pottery...), at first each led by an artist (Formmeister) and a
// craftsman (Werkmeister). "Kunst und Technik – eine neue Einheit" was the title of Gropius's 1923 lecture and the
// Bauhaus exhibition of that year.
export const PPP = [
  { key: 'product', name: "생성물", de: "das Produkt", eg: "바우하우스의 강관 의자(마르셀 브로이어, 1925). 단순하고 가벼우며 공장에서 만들 수 있게 설계됨" },
  { key: 'practice', name: "연습", de: "die Praxis", eg: "공방에서 배우기: 예술가와 장인이 나란히 가르치고, 학생이 손으로 직접 만든다" },
  { key: 'perspective', name: "관점", de: "die Perspektive", eg: "예술과 공예는 함께 속하며, 좋은 디자인은 일상에 쓸모가 있어야 한다: “Kunst und Technik – eine neue Einheit”(1923)" },
];
export const BAUHAUS = { founded: 1919, dessau: 1925, chair: 1925, unity: 1923, closed: 1933, unesco: 1996 };
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.47, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 data points: a survey and a radio report from Vienna (both hypothetical) ----------
export const SURVEY = {
  title: "Was haben Jugendliche im letzten Jahr gemacht?", n: 1200, place: "eine Umfrage unter 1.200 Wiener Jugendlichen von 15 bis 24 Jahren (hypothetisch)",
  rows: [["ins Kino gehen", 78], ["ein Konzert besuchen", 52], ["ins Museum gehen", 41], ["ins Theater gehen", 23], ["in die Oper gehen", 9]],
};
export const REPORT = [
  ['A', "Kino, Konzert, Museum: Das machen junge Wienerinnen und Wiener am liebsten, wenn sie ausgehen. Das zeigt eine Umfrage unter tausendzweihundert Jugendlichen."],
  ['A', "Fast vier von fünf waren im letzten Jahr im Kino. Die Oper dagegen kommt nur auf neun Prozent, ausgerechnet in Wien."],
  ['B', "Ich war mit meiner Oma einmal auf einem Stehplatz in der Staatsoper. Ehrlich gesagt war es super, aber allein wäre ich nie hingegangen."],
  ['A', "Die Museen können sich freuen: Mehr als jeder dritte Jugendliche war im letzten Jahr in einer Ausstellung."],
];
export const REPORT_LANG = 'de-AT';   // a Viennese reporter and listener
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 4;   // the row the report singles out: the opera, in the city of the opera

// ---------- 1.A.2 a trend: a city museum's visitors, in thousands (hypothetical) ----------
export const TREND = { title: "Besucher des Stadtmuseums (in Tausend, hypothetisch)", years: [2019, 2020, 2021, 2022, 2023, 2024], v: [150, 42, 70, 118, 160, 171] };
export const trendU = u => TREND.v.map((_, i) => smooth(0.04 + 0.1 * i, 0.14 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lowest = () => TREND.v.indexOf(Math.min(...TREND.v));
export const passed = () => TREND.v.findIndex((v, i) => i > 0 && v > TREND.v[0]);   // the first year above 2019's level

// ---------- 1.B.4 how an article is organized (written for Atlas; the East Side Gallery is real) ----------
// The East Side Gallery: about 1.3 km of the Berlin Wall along the Mühlenstraße, painted in 1990 by more than a hundred
// artists from over twenty countries.
export const ARTICLE = {
  title: "Eine Wand für alle",
  lines: [
    "Vor einem Jahr war die Rückwand der Turnhalle in der Lindenstraße einfach nur grau.",
    "Heute erzählt dort ein vierzig Meter langes Wandbild die Geschichte des Viertels, von der alten Brauerei bis zum Spielplatz von heute.",
    "Die Idee ist nicht neu: 1990 bemalten in Berlin mehr als hundert Künstlerinnen und Künstler aus über zwanzig Ländern ein Stück der Mauer, die heutige East Side Gallery.",
    "In der Lindenstraße haben junge Künstler ein halbes Jahr lang ältere Nachbarn interviewt und ihre Erinnerungen in Bilder verwandelt.",
    "„Jetzt steht mein Vater an der Wand, so wie er 1975 vor seiner Bäckerei stand“, sagt Jens Albrecht, der die Bäckerei heute führt.",
    "Das Wandbild zeigt: Kunst muss nicht im Museum hängen, um allen zu gehören.",
  ],
  // what each sentence does in the structure
  roles: [["Einstieg", "도입: 이전"], ["Thema", "주제: 이후"], ["Hintergrund", "배경: 역사"], ["Entwicklung", "어떻게 이루어졌는가"], ["Zitat", "목소리"], ["Fazit", "요점"]],
};

// ---------- 1.B.4 a literary text: Rilke, Der Panther ----------
// Rainer Maria Rilke (born Prague 1875, died Val-Mont, Switzerland, 1926), "Der Panther. Im Jardin des Plantes, Paris",
// written in Paris around 1902, in Neue Gedichte (Leipzig: Insel, 1907), p. 37; verbatim from Wikisource
// (https://de.wikisource.org/w/index.php?title=Der_Panther&action=raw, fetched 2026-11-13), its old spellings kept.
export const POEM = {
  who: "Rainer Maria Rilke, <i>Der Panther</i> (<i>Neue Gedichte</i>, 1907)",
  stanzas: [
    ["Sein Blick ist vom Vorübergehn der Stäbe", "so müd geworden, daß er nichts mehr hält.", "Ihm ist, als ob es tausend Stäbe gäbe", "und hinter tausend Stäben keine Welt."],
    ["Der weiche Gang geschmeidig starker Schritte,", "der sich im allerkleinsten Kreise dreht,", "ist wie ein Tanz von Kraft um eine Mitte,", "in der betäubt ein großer Wille steht."],
    ["Nur manchmal schiebt der Vorhang der Pupille", "sich lautlos auf –. Dann geht ein Bild hinein,", "geht durch der Glieder angespannte Stille –", "und hört im Herzen auf zu sein."],
  ],
  // what each stanza does: the gaze, the walk, the image that enters and dies
  roles: [["der Blick", "시선: 창살뿐이고 세계는 없다"], ["der Gang", "걸음: 마비된 의지를 도는 원"], ["das Bild", "이미지가 들어오고, 심장에서 죽는다"]],
};
export const POEM_LINES = POEM.stanzas.flatMap((s, i) => [...s, ...(i < POEM.stanzas.length - 1 ? [''] : [])]);
export const STANZA_AT = [0, 5, 10];   // each stanza's first line in POEM_LINES (blank lines between)

// ---------- 1.B.4 promotional material: a crafts-market poster (written for Atlas) ----------
export const POSTER = {
  lines: [
    "7. Kunsthandwerkermarkt am Rheinufer",
    "Keramik, Schmuck, Holz und Textil von 60 Kunsthandwerkern aus der Region",
    "Samstag und Sonntag, 6. und 7. September · 10 bis 18 Uhr",
    "Eintritt frei",
    "Offene Werkstatt für Kinder: Töpfern am Sonntag um 14 Uhr (Anmeldung nötig)",
    "Sie machen selbst Kunsthandwerk? Bewerben Sie sich bis zum 30. Juni für einen Stand!",
    "Veranstalter: Kulturverein Altstadt e. V.",
  ],
  call: 5,   // the line that asks the reader to act
  makers: 60,
};
export const posterU = u => ({ head: smooth(0.05, 0.2, u), info: smooth(0.25, 0.45, u), call: smooth(0.5, 0.65, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.D.2 relative clauses: the second sentence joins the first, its verb goes to the end ----------
// tiles: 0 the main clause, 1 the relative pronoun, 2 the finite verb, 3 the object, 4 the participle, 5 the repeated subject.
// Albrecht Dürer (1471–1528) painted his self-portrait in a fur-trimmed robe in 1500 (Alte Pinakothek, Munich).
export const REL = {
  a: "Das ist der Maler.", b: "Der Maler hat das Selbstbildnis gemalt.",
  tiles: ["Das ist der Maler,", 'der', 'hat', "das Selbstbildnis", 'gemalt.', "Der Maler"],
  from: [5, 2, 3, 4], to: [0, 1, 3, 4, 2],
  joined: "Das ist der Maler, der das Selbstbildnis gemalt hat.",
  pron: 1, verb: 2,
};
export const relU = u => ({ go: smooth(0.2, 0.55, u) * (1 - smooth(0.88, 0.99, u)), was: smooth(0.2, 0.55, u) });
// the relative pronoun: gender and number from the noun it refers to, case from its job in its own clause
export const RELATIVES = [
  ["Nominativ", 'der', 'die', 'das', 'die'], ["Akkusativ", 'den', 'die', 'das', 'die'],
  ["Dativ", 'dem', 'der', 'dem', 'denen'], ["Genitiv", 'dessen', 'deren', 'dessen', 'deren'],
];
export const REL_EG = [
  ["Der Maler, der das Bild gemalt hat, kommt aus Nürnberg.", "der: 화가는 gemalt hat의 주어(1격)"],
  ["Der Maler, den ich bewundere, kommt aus Nürnberg.", "den: 화가는 bewundere의 목적어(4격)"],
  ["Der Maler, dem das Museum gehört, kommt aus Nürnberg.", "dem: gehören은 3격을 취한다"],
  ["Die Künstlerin, mit der ich gesprochen habe, lebt in Wien.", "der: mit은 3격을 취하고, die Künstlerin은 여성이다"],
  ["Die Künstler, denen wir zuhören, kommen aus Basel.", "denen: 복수 3격"],
];

// ---------- comparisons: two towers, one sentence each ----------
// heights of the hypothetical museum (left, fixed) and cathedral (right) in each turn
export const COMP = {
  left: 4, rights: [5.4, 4, 2.6],
  sentences: ["Das Museum ist niedriger als der Dom.", "Das Museum ist so hoch wie der Dom.", "Das Museum ist höher als der Dom."],
  en: ["박물관은 대성당보다 낮다.", "박물관은 대성당만큼 높습니다.", "박물관은 대성당보다 더 높습니다."],
};
// real heights: Ulm Minster's tower 161.53 m, the world's tallest church tower from 1890 until the Sagrada Família passed
// it in Oct 2025 (source: https://www.guinnessworldrecords.com/world-records/69127-tallest-cathedral-spire); Cologne
// Cathedral's spires 157.38 m (source: https://www.planet-wissen.de/kultur/nordrhein_westfalen/koelner_dom/pwiesuperlativedeskoelnerdoms100.html)
export const TOWERS = { ulm: 161.53, koeln: 157.38 };
export const IRREG = [['gut', 'besser', "am besten"], ['viel', 'mehr', "am meisten"], ['gern', 'lieber', "am liebsten"], ['hoch', 'höher', "am höchsten"], ['groß', 'größer', "am größten"], ['nah', 'näher', "am nächsten"]];

// ---------- 2.A.4 register: the same invitation to a friend and to a panel ----------
export const REG = [
  { gap: 2.2, who: "친구", de: "Kommst du zu meiner Präsentation? Sie wird dir gefallen.", form: 'du' },
  { gap: 8, who: "심사위원단", de: "Kommen Sie zu meiner Präsentation? Sie wird Ihnen gefallen.", form: "Sie" },
];
export const regU = u => ({ far: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.C.2 research: sources tied to the factors they support ----------
export const RESEARCH = {
  topic: "Wie drückt Musik die Identität einer Gemeinschaft aus?",
  sources: ["Quelle 1: ein Interview", "Quelle 2: ein Artikel", "Quelle 3: eine Grafik"],
  factors: ["die Instrumente", "die Lieder", "die Feste"],
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.26 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 91, 125–129) ----------
export const PRES = {
  prep: 3, talk: 3, factors: 3, points: 11, weight: '20%',
  rows: [["과제 완성도", 2], ["문화 이해", 2], ["조직", 2], ["언어 통제", 3], ["전달", 2]],
  parts: [
    ["Einleitung", "주제, 고른 공동체, 세 가지 요인"],
    ["Faktor 1", "하나의 요인, 조사에서 나온 구체적인 예, 그것이 보여 주는 것"],
    ["Faktor 2", "두 번째 요인: 산물이나 관행에 연결된 관점"],
    ["Faktor 3", "세 번째 요인, 출처를 밝힘"],
    ["Schluss", "세 가지를 합친 의미와 마무리 생각"],
  ],
};
export const presU = u => PRES.parts.map((_, i) => smooth(0.04 + 0.17 * i, 0.16 + 0.17 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.4 intonation: the same words as a statement and as a question ----------
// the syllables' pitch, 0 low – 1 high: a statement falls at the end, a question asked in statement order rises
export const TONE = {
  syl: ["Du", 'kommst', 'zum', "Kon", 'zert'],
  statement: [0.45, 0.5, 0.4, 0.45, 0.1], question: [0.4, 0.45, 0.35, 0.4, 1],
  forms: ["Du kommst zum Konzert.", "Du kommst zum Konzert?"],
};
export const tonU = u => smooth(0.4, 0.55, u) * (1 - smooth(0.9, 0.99, u));   // 0: statement, 1: question

// ---------- 2.B.4 word stress: German stresses the stem, but not always the first syllable ----------
export const STRESS = [
  { word: "Künstler", syl: ["Künst", 'ler'], at: 0, why: "고유어: 어간, 첫 음절에 강세" },
  { word: "Museum", syl: ["Mu", 'se', 'um'], at: 1, why: "라틴어에서 온 말: 끝에서 두 번째 음절에 강세" },
  { word: "Malerei", syl: ["Ma", 'le', 'rei'], at: 2, why: "어미 -ei는 항상 강세를 받는다" },
  { word: 'ausstellen', syl: ['aus', 'stel', 'len'], at: 0, why: "분리 접두사(aus-)가 강세를 받는다" },
];
