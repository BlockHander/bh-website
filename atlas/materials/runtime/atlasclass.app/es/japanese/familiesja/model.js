// Families and communities (AP Japanese CED Unit 1, effective Fall 2026): everything the pages quote and the figure
// draws. The CED's skills, learning objectives and task types are its own; the letter, the announcement, the radio
// report, the survey and the family are written for Atlas and hypothetical, and the pages say so. Each scene reads one
// clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, ppp: 15, scripts: 15, read: 16, gomi: 16, chart: 16, order: 16, waga: 16, family: 16, suki: 16, gap: 16, mora: 18, qa: 20, sets: 16 };
export const STILL = { map: 16, ppp: 11, scripts: 4, read: 9, gomi: 13, chart: 12, order: 3, waga: 3, family: 4, suki: 3, gap: 11, mora: 7, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the course (CED pp. 13, 17–18, 101) ----------
export const UNITS = ["Familias y comunidades", "Lengua y cultura", "Arte y creatividad", "Ciencia y tecnología", "Vida contemporánea", "Contextos globales"];
export const MODES = [
  { key: 'interpretive', name: "Interpretativo", does: "entender lo que lees y oyes: artículos, cartas, gráficos, textos literarios, anuncios, conversaciones" },
  { key: 'interpersonal', name: "Interpersonal", does: "intercambiar con alguien: en el examen, las preguntas y respuestas del proyecto (orales) y la Respuesta por correo electrónico (escrita)" },
  { key: 'presentational', name: "Presentacional", does: "hablar o escribir para un público: la Presentación del proyecto y la Narración de una historia" },
];
// Japan, about 124 million people (Statistics Bureau of Japan, 2024 estimate: 123.8 million); the regions the opener lights,
// cut from the asia map's Japan tiles by latitude and longitude (0.5° tiles, so the coasts are approximate)
export const PEOPLE = 124;
export const REGIONS = [
  { name: "Hokkaido", ja: '北海道', read: 'ほっかいどう', in: t => t.lat >= 41.4 },
  { name: "Honshu", ja: '本州', read: 'ほんしゅう', in: t => t.lat < 41.4 && t.lat >= 33.4 && !(t.lon < 132.1 && t.lat < 33.95) && !(t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35) },
  { name: "Shikoku", ja: '四国', read: 'しこく', in: t => t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35 && t.lat >= 32.5 },
  { name: "Kyushu", ja: '九州', read: 'きゅうしゅう', in: t => t.lon < 132.1 && t.lat < 33.95 && t.lat >= 29 },
  { name: "Okinawa", ja: '沖縄', read: 'おきなわ', in: t => t.lat < 29 },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 103), with one example: the New Year ----------
export const PPP = [
  { key: 'product', name: "Producto", ja: '産物', def: "algo tangible o intangible que una cultura produce: comida, ropa, herramientas, edificios, relatos, canciones", eg: "おせち料理 (osechi): platillos de Año Nuevo empacados en cajas de laca apiladas" },
  { key: 'practice', name: "Práctica", ja: '習慣', def: "un patrón de conducta social: cómo se saluda, se come, se celebra, se espera el turno", eg: "la familia se reúne el día de Año Nuevo, come el osechi en conjunto y visita un santuario (初詣)" },
  { key: 'perspective', name: "Perspectiva", ja: '考え方', def: "los valores, creencias y actitudes que hay debajo de los productos y las prácticas", eg: "un año debe comenzar juntos, con limpieza y con buenos deseos dichos en voz alta" },
];
// the wishes the dishes carry (common explanations, as in any guide to osechi)
export const OSECHI = [['黒豆', 'くろまめ', "frijoles negros", "まめに: trabajar con empeño y mantenerse sano"], ['数の子', 'かずのこ', "huevas de arenque", "muchos huevos: muchos hijos"], ['えび', 'えび', 'shrimp', "un lomo encorvado: una vida larga"]];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 the three scripts: one sentence, its runs lit by script ----------
// 私はアメリカの高校生です。 I am an American high-school student. s: k kanji, h hiragana, t katakana
export const SCRIPT = [
  { w: '私', read: 'わたし', s: 'k' }, { w: 'は', s: 'h' }, { w: 'アメリカ', s: 't' }, { w: 'の', s: 'h' }, { w: '高校生', read: 'こうこうせい', s: 'k' }, { w: 'です。', s: 'h' },
];
export const SCRIPTS = [
  { key: 'k', name: "kanji", ja: '漢字', does: "llevan el significado: sustantivos y raíces de verbos y adjetivos", n: "2,136 de uso cotidiano (la lista jōyō); la lista de AP pide unos 400" },
  { key: 'h', name: "hiragana", ja: 'ひらがな', does: "llevan la gramática: partículas, terminaciones de verbos y adjetivos, y palabras sin kanji común", n: "46 signos básicos" },
  { key: 't', name: "katakana", ja: 'カタカナ', does: "escriben préstamos y nombres extranjeros, y añaden énfasis", n: "46 signos básicos, los mismos sonidos" },
];

// ---------- 1.B.1, 1.A.1 correspondence: a host mother's email, written for Atlas (a hypothetical family) ----------
export const LETTER = {
  from: '山田ゆみ', subject: 'ホームステイについて',
  lines: [
    'ケイトさん、はじめまして。山田ゆみです。',
    '来月からケイトさんがうちにホームステイすることになって、家族みんなでとても楽しみにしています。',
    'うちは五人家族です。夫と、高校生の娘と、小学生の息子と、夫の母がいます。',
    '夫の母は毎朝早く起きて、庭で野菜を作っています。',
    '晩ご飯はたいてい七時ごろ、家族みんなで食べます。',
    '来月の第一土曜日には近所の神社でお祭りがあるので、いっしょに行きましょう。',
    '何か食べられない物があったら、教えてくださいね。',
    '会えるのを楽しみにしています。',
  ],
  main: 1, details: [2, 3, 4, 5, 6], people: 5,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 instructional guidance: how the neighborhood puts out its rubbish (written for Atlas; hypothetical) ----------
// day 0 = Monday … 6 = Sunday; kind: what goes out; pal: red burnable, blue recyclable
export const DAYS = ['月', '火', '水', '木', '金', '土', '日'];
export const DAYS_EN = ["lun", "mar", "mié", "jue", "vie", "sáb", "Sol"];
export const GOMI = [
  { day: 0, ja: '燃えるごみ', read: 'もえるごみ', en: "basura combustible", pal: 'red' },
  { day: 2, ja: 'プラスチック', en: 'plastics', pal: 'blue' },
  { day: 3, ja: '燃えるごみ', read: 'もえるごみ', en: "basura combustible", pal: 'red' },
  { day: 4, ja: 'びん・缶', read: 'びん・かん', en: "botellas y latas", pal: 'blue' },
];
export const BY = 8;   // out by eight in the morning
export const NOTICE = [
  ['A', 'さくら町に引っ越してきた皆さん、ようこそ。ごみの出し方を説明します。'],
  ['A', '燃えるごみは、月曜日と木曜日です。'],
  ['A', 'プラスチックは水曜日、びんと缶は金曜日に出してください。'],
  ['A', 'ごみは、朝八時までに、公民館の前の決められた場所に出してください。'],
  ['A', '前の日の夜には出さないでください。カラスがごみを散らかしてしまいますから。'],
  ['A', 'わからないことがあったら、町内会の田中までどうぞ。'],
];
export const gomiU = u => ({ week: u, up: GOMI.map(g => smooth(0.04 + g.day * 0.12, 0.1 + g.day * 0.12, u) * (1 - smooth(0.9, 0.98, u))) });

// ---------- 1.A.2 / 1.A.1 audio and chart: a radio report with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "家族と晩ご飯を食べる回数", n: 1000, en: "Con qué frecuencia cenan en familia los estudiantes de secundaria (una encuesta hipotética a 1,000 estudiantes)",
  rows: [['毎日', "todos los días", 38], ['週に4〜6回', "4–6 veces por semana", 27], ['週に1〜3回', "1–3 veces por semana", 24], ['ほとんどない', "casi nunca", 11]],
};
export const REPORT = [
  ['A', '高校生千人に聞いたアンケートによると、毎日家族と晩ご飯を食べる人は、約四割でした。'],
  ['A', '一方、ほとんど家族と食べない人も、十人に一人ぐらいいます。'],
  ['B', 'うちは両親の仕事が遅いので、平日は一人で食べることが多いです。でも、日曜日の夜は必ずみんなで鍋を食べます。'],
  ['A', '部活や塾で帰りが遅くなることも、理由の一つのようです。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: almost never, about one in ten

// ---------- 2.A.1 word order and particles: the verb stays last, the particles travel with their nouns ----------
// 母は毎朝台所でお弁当を作ります。 My mother makes box lunches in the kitchen every morning.
// chunks: a noun (or time word) and its particle; the verb last
export const SENT = [
  { w: '母', read: 'はは', p: 'は', role: 'topic', en: "mi madre (en cuanto a)" },
  { w: '毎朝', read: 'まいあさ', p: '', role: 'time', en: "todas las mañanas" },
  { w: '台所', read: 'だいどころ', p: 'で', role: "lugar de la acción", en: "en la cocina" },
  { w: 'お弁当', read: 'おべんとう', p: 'を', role: 'object', en: "loncheras" },
  { w: '作ります', read: 'つくります', p: null, role: 'verb', en: 'makes' },
];
export const ORDERS = [[0, 1, 2, 3, 4], [1, 3, 0, 2, 4], [2, 0, 1, 3, 4]];
export const PARTICLES = [
  { p: 'は', name: "wa", does: "el tema: de qué trata la oración", eg: '母は先生です。', en: "Mi madre es profesora." },
  { p: 'が', name: "ga", does: "el sujeto, cuando es información nueva o después de gustos, deseos y capacidades", eg: '妹が来ました。', en: "Vino mi hermana pequeña." },
  { p: 'を', name: 'o', does: "el objeto directo de una acción", eg: 'お弁当を作ります。', en: "(Ella) prepara loncheras." },
  { p: 'に', name: "ni", does: "un punto: un momento, un destino, dónde existe algo, la persona a quien se da", eg: '七時に学校に行きます。', en: "Voy a la escuela a las siete." },
  { p: 'で', name: 'de', does: "dónde ocurre una acción, o por qué medio", eg: '公園でバスケをします。', en: "Jugamos baloncesto en el parque." },
];

// ---------- 2.A.1 wa and ga: the same subject, two questions ----------
export const WAGA = [
  { q: "だれが来ましたか。", qen: "¿Quién vino?", a: ['祖母', 'が', '来ました。'], en: "Vino mi abuela. (información nueva: quién)" },
  { q: "おばあさんは？", qen: "¿Y tu abuela?", a: ['祖母', 'は', '来ませんでした。'], en: "Mi abuela, ella no vino. (el tema, ya conocido)" },
];
export const wagaU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.A.2 family words: my family (humble) and someone else's (honorific): uchi and soto ----------
// x, gen (0 grandparents, 1 parents, 2 children)
export const TREE = [
  { key: 'sofu', mine: '祖父', mr: 'そふ', yours: 'おじいさん', en: 'grandfather', x: -1.4, gen: 0 }, { key: 'sobo', mine: '祖母', mr: 'そぼ', yours: 'おばあさん', en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'chichi', mine: '父', mr: 'ちち', yours: 'お父さん', en: 'father', x: -1.4, gen: 1 }, { key: 'haha', mine: '母', mr: 'はは', yours: 'お母さん', en: 'mother', x: 1.4, gen: 1 },
  { key: 'ani', mine: '兄', mr: 'あに', yours: 'お兄さん', en: "hermano mayor", x: -3.4, gen: 2 }, { key: 'me', mine: '私', mr: 'わたし', yours: '私', en: 'me', x: -1.0, gen: 2 },
  { key: 'imouto', mine: '妹', mr: 'いもうと', yours: '妹さん', en: "hermana menor", x: 1.2, gen: 2 }, { key: 'otouto', mine: '弟', mr: 'おとうと', yours: '弟さん', en: "hermano menor", x: 3.4, gen: 2 },
];
export const MORE = [['姉', 'あね', 'お姉さん', "hermana mayor"], ['両親', 'りょうしん', 'ご両親', 'parents'], ['家族', 'かぞく', 'ご家族', 'family'], ['夫', 'おっと', 'ご主人', 'husband'], ['娘', 'むすめ', '娘さん', 'daughter'], ['息子', 'むすこ', '息子さん', 'son']];
export const familyU = u => ({ soto: smooth(0.42, 0.58, u) * (1 - smooth(0.9, 1, u)) });

// ---------- 2.C.1 likes: が marks the thing liked; the thing changes, the particle doesn't ----------
export const SUKI = [
  { words: ['私', 'は', '夏祭り', 'が', '好きです。'], en: "Me gustan las fiestas de verano." },
  { words: ['私', 'は', '花火', 'が', '大好きです。'], en: "Me encantan los fuegos artificiales." },
];
export const LIKED = 2, GA = 3;
export const sukiU = u => ({ swap: smooth(0.42, 0.52, u), back: smooth(0.9, 1, u) });
export const OPINION = [['〜が好きです', "Me gusta …"], ['〜が大好きです', "Me encanta …"], ['〜はあまり好きじゃないです', "No me gusta mucho …"], ['AよりBのほうが好きです', "Me gusta B más que A"],
  ['〜と思います', "Creo que …"], ['〜と思いません', "No creo que …"], ['〜からです', "es porque …"], ['たとえば、〜', "por ejemplo, …"]];

// ---------- 2.B.1 circumlocution: describe it with a clause before a noun ----------
export const GAP = { before: '土曜日に', after: 'をします。', missing: 'potluck', fill: ['みんなが', '料理を', '持ってくる', 'パーティー'] };
export const FRAMES = [['〜するものです', "es algo que …"], ['〜する人です', "es una persona que …"], ['〜するところです', "es un lugar donde …"],
  ['〜みたいなものです', "es algo así como …"], ['〜の反対です', "es lo contrario de …"], ['つまり、〜', "en otras palabras, …"]];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: every mora takes one beat, long vowels and small っ included ----------
// a pair of words differing by one mora (at: the extra mora in the longer word)
export const MORA = [
  { a: ['お', 'ば', 'さ', 'ん'], b: ['お', 'ば', 'あ', 'さ', 'ん'], at: 2, en: ['aunt', 'grandmother'], why: "la vocal larga ああ son dos pulsos" },
  { a: ['き', 'て'], b: ['き', 'っ', 'て'], at: 1, en: ["ven (forma en te)", "sello postal"], why: "la っ pequeña es un pulso silencioso, una oclusiva sostenida" },
  { a: ['びょ', 'う', 'い', 'ん'], b: ['び', 'よ', 'う', 'い', 'ん'], at: 1, en: ['hospital', "salón de belleza"], why: "びょ es un pulso; び・よ son dos" },
];

// ---------- the Project Q&A (CED p. 103): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', '発表、ありがとうございました。これから、いくつか質問をします。']],
  qs: [
    [['A', 'どうしてこのテーマを選びましたか。']],
    [['A', '調べた資料の中で、どの資料が一番役に立ちましたか。それはどうしてですか。']],
    [['A', 'あなたのコミュニティーの行事と比べて、どんなところが同じですか。どんなところが違いますか。']],
    [['A', 'もしその地域の人に会えたら、どんなことを聞いてみたいですか。']],
  ],
  en: ["¿Por qué elegiste este tema?", "¿Cuál de las fuentes que investigaste te ayudó más, y por qué?", "En comparación con un evento de tu propia comunidad, ¿qué es igual y qué es diferente?", "Si pudieras conocer a alguien de esa comunidad, ¿qué te gustaría preguntarle?"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 104) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 25 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Audio y gráfico", "Informe de audio", "Conversación", "Indicaciones", "Presentación"], readTypes: ["Artículo", "Artículo y gráfico", "Correspondencia", "Texto literario", "Material promocional"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
