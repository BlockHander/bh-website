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
export const UNITS = ["家族とコミュニティ", "言語と文化", "芸術と創造性", "科学と技術", "現代の暮らし", "グローバルな文脈"];
export const MODES = [
  { key: 'interpretive', name: "解釈", does: "読んだものや聞いたものを理解する: 記事、グラフ、文学作品、音声レポート、インタビュー" },
  { key: 'interpersonal', name: "対人", does: "誰かとやり取りする: 試験では、プロジェクトのQ&A" },
  { key: 'presentational', name: "発表", does: "聴衆に向けて話したり書いたりする: プロジェクトの発表と、論述エッセイ" },
];
// the opener lights the German-speaking world a place at a time: three countries as tiles (world/geo.js names), then
// four places too small for the map's tiles, as pins
export const REGIONS = [
  { name: "ドイツ", de: "Deutschland", has: ["ドイツ"], note: "ドイツ語が公用語" },
  { name: "オーストリア", de: "Österreich", has: ["オーストリア"], note: "ドイツ語が公用語で、独自のオーストリア標準がある" },
  { name: "スイス", de: "die Schweiz", has: ["スイス"], note: "フランス語、イタリア語、ロマンシュ語とともに、4つの国語の1つ" },
];
export const PINS = [
  { name: "Liechtenstein", de: "Liechtenstein", lon: 9.52, lat: 47.14, note: "ドイツ語が唯一の公用語" },
  { name: "ルクセンブルク", de: "Luxemburg", lon: 6.13, lat: 49.61, note: "ルクセンブルク語とフランス語とともに公用語" },
  { name: "東ベルギー", de: "Ostbelgien", lon: 6.03, lat: 50.63, note: "ベルギーのドイツ語共同体。オランダ語、フランス語とともに公用語" },
  { name: "南チロル", de: "Südtirol", lon: 11.35, lat: 46.5, note: "イタリアの州で、ドイツ語がイタリア語とともに共同公用語" },
];
export const STEPS = REGIONS.length + PINS.length;
export const COUNTRIES = 6;   // Germany, Austria, Switzerland, Liechtenstein, Luxembourg, Belgium
export const mapU = u => Array.from({ length: STEPS }, (_, i) => smooth(0.04 + 0.11 * i, 0.12 + 0.11 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const stepNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
export const placeOf = k => k < REGIONS.length ? REGIONS[k] : PINS[k - REGIONS.length];

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "生成物", de: "das Produkt", def: "形のあるまたは形のない人工物：衣服、道具、食べ物、記念物、美術作品、物語", eg: "日曜日のケーキ、多くは家で焼かれる" },
  { key: 'practice', name: "演習", de: "die Praktik", def: "社会的な行動のパターン: 人がどうあいさつし、交流し、祝うか", eg: "Kaffee und Kuchen：日曜日の午後3時ごろ、家族がコーヒーとケーキのために集まる" },
  { key: 'perspective', name: "視点", de: "die Perspektive", def: "産物や実践の下にある、価値観、信念、態度", eg: "日曜日は守られた時間で、休息と、お互いのための時間" },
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
  title: "Was machen Familien am Wochenende?", n: 900, place: "ウィーンの900世帯についての調査（架空）",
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
  { words: ["Der", 'neue', "Nachbar", 'wohnt', 'hier'], g: 'm', en: "新しい隣人（男性）がここに住んでいる。" },
  { words: ["Die", 'neue', "Nachbarin", 'wohnt', 'hier'], g: 'f', en: "新しい隣人（女性）がここに住んでいる。" },
  { words: ["Das", 'neue', "Kind", 'wohnt', 'hier'], g: 'n', en: "新しい子どもがここに住んでいる。" },
  { words: ["Die", 'neuen', "Nachbarn", 'wohnen', 'hier'], g: 'p', en: "新しい隣人たちがここに住んでいる。" },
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
export const SENTENCE = { words: ["Der", "Vater", 'gibt', 'dem', "Sohn", 'den', "球", 'des', "Nachbarn"], en: "父は息子に隣の人のボールをあげる。" };
// each noun phrase: its article and noun tiles, its case (row of ART), its gender (column) and its role
export const ROLES = [
  { art: 0, noun: 1, c: 0, g: 0, role: "主語：誰があげるか", q: "Wer?" },
  { art: 3, noun: 4, c: 2, g: 0, role: "間接目的語：誰にあげるか", q: "Wem?" },
  { art: 5, noun: 6, c: 1, g: 0, role: "直接目的語：何をあげるか", q: "Wen oder was?" },
  { art: 7, noun: 8, c: 3, g: 0, role: "持ち主：誰の", q: "Wessen?" },
];

// ---------- 2.A.1 the verb in second place: three orders of one sentence, the verb never moves from slot 2 ----------
export const V2 = { words: ["Der Opa", 'besucht', "am Sonntag", "den Enkel"], verb: 1, en: "おじいちゃんは日曜日に孫を訪ねる。",
  orders: [[0, 1, 2, 3], [2, 1, 0, 3], [3, 1, 0, 2]], first: ["主語", "時を表す句", "目的語"] };
// within each turn: hold the order, then slide to the next one
export const v2U = u => smooth(0.62, 0.92, u);

// ---------- 2.A.2 family vocabulary: three generations ----------
export const TREE = [
  { key: 'opa', de: "der Großvater", en: "祖父（der Opa）", x: -1.4, gen: 0 }, { key: 'oma', de: "die Großmutter", en: "祖母（die Oma）", x: 1.4, gen: 0 },
  { key: 'mutter', de: "die Mutter", en: 'mother', x: -3.6, gen: 1 }, { key: 'vater', de: "der Vater", en: 'father', x: -1.2, gen: 1 }, { key: 'tante', de: "die Tante", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'ich', de: 'ich', en: 'me', x: -4.2, gen: 2 }, { key: 'schwester', de: "die Schwester", en: 'sister', x: -1.8, gen: 2 }, { key: 'cousin', de: "der Cousin", en: "いとこ（男性。女性は die Cousine）", x: 3.6, gen: 2 },
];
export const WALK = ['schwester', 'vater', 'oma', 'tante', 'cousin'];
export const MORE = [["der Enkel, die Enkelin", "孫息子、孫娘"], ["der Neffe, die Nichte", "甥、姪"], ["die Geschwister", "きょうだいをまとめて"],
  ["der Schwiegervater, die Schwiegermutter", "義理の父、義理の母"], ["der Schwager, die Schwägerin", "義理の兄弟、義理の姉妹"], ["der Pate, die Patin", "名づけ親(男性、女性)"],
  ["die Stiefmutter, der Halbbruder", "継母、異父（異母）兄弟"], ["die Patchworkfamilie", "再婚家族"]];

// ---------- 2.C.1 opinions with gefallen: the verb agrees with what is liked ----------
export const GEFALLEN = [
  { words: ["Mir", 'gefällt', 'das', "Fest", "im Dorf"], n: 's', en: "私は村の祭りが好きです。" },
  { words: ["Mir", 'gefallen', 'die', "Feste", "im Dorf"], n: 'p', en: "私は村の祭りたちが好きです。" },
];
export const LIKED = 3, GVERB = 1;
export const gefallenU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Ich finde, dass …", "Meiner Meinung nach …", "Ich glaube, …", "Mir gefällt …", "Ich mag …", "Am liebsten …", "Ich bin dafür, dass …", "Ich bin dagegen, dass …"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: "Wir machen am Samstag", missing: 'potluck', fill: ["ein Fest,", "bei dem", 'jeder', 'etwas', 'mitbringt.'] };
export const FRAMES = [
  ["Das ist ein Ding, mit dem man …", "〜するときに使うものです。"], ["Das ist eine Person, die …", "〜する人です。"], ["Das ist ein Ort, wo …", "〜する場所です。"],
  ["Das ist so ähnlich wie …, aber …", "〜に少し似ていますが、〜です。"], ["Das ist das Gegenteil von …", "〜の反対です。"], ["Ich meine, …", "つまり、〜ということです。"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables (as German hyphenates them); at: the stressed one; why: the rule
export const STRESS = [
  { word: "Abendessen", syl: ['A', 'bend', 'es', 'sen'], at: 0, why: "固有の語：アクセントは最初の音節" },
  { word: "Geschwister", syl: ["Ge", 'schwis', 'ter'], at: 1, why: "ge- はアクセントのつかない接頭辞：語幹がアクセントをとる" },
  { word: "Familie", syl: ["Fa", 'mi', 'lie'], at: 1, why: "ラテン語由来の語：アクセントは mi にあり、-lie は -li-e と発音する" },
  { word: "Universität", syl: ['U', 'ni', 'ver', 'si', 'tät'], at: 4, why: "-tät で終わるラテン語由来の語：アクセントは最後の音節" },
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
  listenTypes: ["音声と図表", "音声レポート", "指示の案内", "インタビュー", "プレゼンテーション"], readTypes: ["記事", "記事と図表", "文学テキスト", "宣伝資料"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
