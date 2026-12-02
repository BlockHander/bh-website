// Science and technology (AP Japanese CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws.
// The CED's skills, learning objectives and task types are its own; the survey, the radio report, the station guidance,
// the email and the presentation are written for Atlas and hypothetical, and the pages say so. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 16, ppp: 15, count: 18, num: 16, kanji: 16, chart: 16, steps: 20, pot: 18, advice: 16, connect: 18, loan: 16, mail: 16, pres: 20, clock: 18 };
export const STILL = { map: 13, ppp: 11, count: 5, num: 11, kanji: 2, chart: 12, steps: 9, pot: 4, advice: 3, connect: 15, loan: 6, mail: 9, pres: 9, clock: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the opener: the Tokaido Shinkansen, Tokyo to Shin-Osaka (opened October 1, 1964; 515.4 km of line, JR Central) ----------
export const OPENED = 1964, KM = 515.4;
export const STATIONS = [
  { name: "Tokio", ja: '東京', read: 'とうきょう', lon: 139.767, lat: 35.681 },
  { name: "Nagoya", ja: '名古屋', read: 'なごや', lon: 136.882, lat: 35.171 },
  { name: "Kioto", ja: '京都', read: 'きょうと', lon: 135.759, lat: 34.986 },
  { name: "Shin-Osaka", ja: '新大阪', read: 'しんおおさか', lon: 135.500, lat: 34.734 },
];
// the line's course, roughly along the Pacific coast (Odawara, Shizuoka, Hamamatsu) and inland past Lake Biwa
export const LINE = [[139.767, 35.681], [139.15, 35.26], [138.39, 35.1], [137.73, 34.88], [136.882, 35.171], [136.4, 35.3], [135.759, 34.986], [135.5, 34.734]];
export const mapU = u => ({ grow: smooth(0.06, 0.7, u) * (1 - smooth(0.9, 0.98, u)) });

// ---------- 3.A.1 earthquake early warning and the drill (JMA public warnings since October 1, 2007; 防災の日 Sept 1,
// the anniversary of the 1923 Great Kantō earthquake) ----------
export const PPP = [
  { key: 'product', name: "Producto", ja: '産物', eg: "緊急地震速報, la alerta temprana de terremotos que suena en todos los teléfonos segundos antes de que llegue el temblor" },
  { key: 'practice', name: "Práctica", ja: '習慣', eg: "simulacros en la escuela, en el trabajo y en el vecindario, muchos de ellos el 1 de septiembre, el Día de la Prevención de Desastres" },
  { key: 'perspective', name: "Perspectiva", ja: '考え方', eg: "estar listos antes de que ocurra, y cuidarse unos a otros cuando ocurre" },
];
export const EEW = 2007, BOUSAI = { day: '9月1日', year: 1923 };
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.A.2 counters: what is counted decides the counter, and 1, 3, 6, 8, 10 change its sound ----------
// reads: 1–5 with each counter (the sound changes are standard; 本 after 3 voices to ぼん)
export const COUNTERS = [
  { c: '本', read: 'ほん', for: "cosas largas y delgadas: plumas, botellas, paraguas, trenes", thing: 'pen', reads: ['いっぽん', 'にほん', 'さんぼん', 'よんほん', 'ごほん'], odd: [0, 2] },
  { c: '枚', read: 'まい', for: "cosas planas: papel, boletos, camisas, platos", thing: 'sheet', reads: ['いちまい', 'にまい', 'さんまい', 'よんまい', 'ごまい'], odd: [] },
  { c: '台', read: 'だい', for: "máquinas y vehículos: computadoras, teléfonos, coches", thing: 'machine', reads: ['いちだい', 'にだい', 'さんだい', 'よんだい', 'ごだい'], odd: [] },
  { c: '個', read: 'こ', for: "cosas pequeñas y compactas: manzanas, gomas, baterías", thing: "cosa pequeña", reads: ['いっこ', 'にこ', 'さんこ', 'よんこ', 'ごこ'], odd: [0] },
];
export const countU = u => ({ n: Math.min(Math.floor(smooth(0.05, 0.85, u) * 5.999), 5), back: smooth(0.9, 1, u) });

// ---------- 1.A.2 big numbers: Japanese groups digits by four (万, 億), English by three ----------
export const BIG = [
  { n: 10000, ja: '一万', read: 'いちまん' }, { n: 100000, ja: '十万', read: 'じゅうまん' }, { n: 1000000, ja: '百万', read: 'ひゃくまん' },
  { n: 10000000, ja: '一千万', read: 'いっせんまん' }, { n: 100000000, ja: '一億', read: 'いちおく' },
];
export const POP = 124000000;   // Japan's population, rounded (see Chapter 1)
export const jaNum = n => { const oku = Math.floor(n / 1e8), man = Math.floor(n % 1e8 / 1e4), rest = n % 1e4; return `${oku ? `${oku}億` : ''}${man ? `${man}万` : ''}${rest || ''}`; };
export const DIGITS = '123456789';
export const numU = u => ({ split: smooth(0.15, 0.4, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 a kanji you know, inside words you don't: 電 (electricity) ----------
export const DEN = { k: '電', read: 'でん', en: 'electricity' };
export const COMPOUNDS = [
  { w: '電車', read: 'でんしゃ', part: '車', pen: 'vehicle', en: "tren eléctrico" },
  { w: '電話', read: 'でんわ', part: '話', pen: 'talk', en: 'telephone' },
  { w: '電気', read: 'でんき', part: '気', pen: "espíritu, energía", en: "electricidad; una luz" },
  { w: '電池', read: 'でんち', part: '池', pen: 'pond', en: 'battery' },
];

// ---------- 1.C.1 audio and chart: smartphone time (hypothetical survey) and a radio report ----------
export const SURVEY = {
  title: "高校生のスマホの使用時間（一日）", n: 2000, en: "Tiempo diario con el smartphone de estudiantes de preparatoria (una encuesta hipotética de 2,000)",
  rows: [['1時間未満', "menos de 1 hora", 8], ['1〜2時間', "1–2 horas", 21], ['2〜3時間', "2–3 horas", 30], ['3〜4時間', "3–4 horas", 23], ['4時間以上', "4 horas o más", 18]],
};
export const REPORT = [
  ['A', '高校生二千人を対象にした調査で、スマホを一日に二時間以上使う人は、七割を超えることがわかりました。'],
  ['A', '四時間以上使う人も、五人に一人近くいます。専門家は、寝る前の使用が睡眠に影響すると注意しています。'],
  ['B', '私は宿題で調べものをするので、使う時間が長くなります。でも、夜十一時からはスマホを部屋の外に置くようにしています。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 4;
// two hours or more: the report's "over seven in ten"
export const OVER2 = SURVEY.rows.slice(2).reduce((a, r) => a + r[2], 0);

// ---------- 1.A.1 instructional guidance: topping up a transit IC card (written for Atlas) ----------
export const STEPS = [
  { ja: 'カードを置く', en: "pon la tarjeta en la bandeja" },
  { ja: '「チャージ」を押す', en: "presiona «cargar»" },
  { ja: '金額を選ぶ', en: "elige el monto" },
  { ja: 'お金を入れる', en: "introduce el dinero" },
  { ja: 'カードを取る', en: "toma la tarjeta" },
];
export const GUIDE = [
  ['A', 'ICカードのチャージの仕方を説明します。'],
  ['A', 'まず、カードを機械の上に置いてください。次に、画面の「チャージ」を押します。'],
  ['A', 'それから、チャージしたい金額を選んで、お金を入れてください。'],
  ['A', '最後に、カードを取るのを忘れないでください。一万円札も使えます。'],
];
export const stepsU = u => STEPS.map((_, k) => { const a = 0.04 + k * 0.17; return smooth(a, a + 0.06, u) * (1 - smooth(a + 0.12, a + 0.17, u)); });

// ---------- 2.A.1 the potential form: what a device lets you do ----------
// g: u (godan), ru (ichidan), irr (irregular)
export const POT = [
  { v: '読む', p: '読める', g: 'u', en: "leer → poder leer" }, { v: '話す', p: '話せる', g: 'u', en: "hablar → poder hablar" }, { v: '使う', p: '使える', g: 'u', en: "usar → poder usar" },
  { v: '見る', p: '見られる', g: 'ru', en: "ver → poder ver" }, { v: '食べる', p: '食べられる', g: 'ru', en: "comer → poder comer" },
  { v: 'する', p: 'できる', g: 'irr', en: "hacer → poder hacer" }, { v: '来る', p: '来られる', g: 'irr', en: "venir → poder venir" },
];
export const GROUP = { u: "verbos en u: la u final pasa a e, + る", ru: "verbos en ru: る pasa a られる", irr: "los dos irregulares: する → できる, 来る → 来られる" };

// ---------- 2.C.3 advice: 〜たほうがいい and 〜ないほうがいい ----------
export const ADVICE = [
  { words: ['早く', '寝た', 'ほうがいい', 'です。'], en: "Más te vale acostarte temprano.", form: "pasado llano (た) + ほうがいい: hazlo" },
  { words: ['寝る前に', 'スマホを', '見ない', 'ほうがいい', 'です。'], en: "Más te vale no mirar el teléfono antes de dormir.", form: "negativo llano (ない) + ほうがいい: no lo hagas" },
];
export const adviceU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.D.2 cohesive devices: the connectors that join a presentation's sentences ----------
export const CONNECT = [
  { c: 'まず', en: 'first', does: "abre una lista" }, { c: 'それに', en: "además", does: "añade un punto" },
  { c: 'しかし', en: 'however', does: "pasa al otro lado" }, { c: 'だから', en: "así que, por lo tanto", does: "saca la consecuencia" },
];
export const SENTS = [14, 18, 16, 20, 15];   // lengths (characters) of the five sentences the connectors join
export const connectU = u => CONNECT.map((_, i) => smooth(0.08 + 0.18 * i, 0.18 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.3 loanwords, clipped: long katakana words shortened to four kana ----------
export const LOAN = [
  { from: "computadora personal", parts: ['パ', 'ー', 'ソ', 'ナル', 'コン', 'ピューター'], keep: [0, 2, 4], to: 'パソコン' },
  { from: "control remoto", parts: ['リモ', 'ート', 'コン', 'トロール'], keep: [0, 2], to: 'リモコン' },
];
export const MORELOAN = [['スマホ', 'smartphone'], ['コンセント', "un enchufe eléctrico (hecho en Japón a partir de «concentric plug»)"], ['ノートパソコン', "una laptop (una PC «notebook»)"], ['アプリ', "una app"], ['ネット', "internet"], ['メール', "un correo o un mensaje de texto"]];
export const loanU = u => ({ k: u < 0.5 ? 0 : 1, v: smooth(0.2, 0.6, frac(u * 2)) * (1 - smooth(0.88, 1, frac(u * 2))) });

// ---------- 1.B.5 correspondence: an email from a friend in a robotics club (written for Atlas) ----------
export const MAIL = {
  from: '中村さくら', subject: 'ロボット大会',
  lines: [
    'ジェイクさん、元気？',
    'この前話したロボット大会、先週の土曜日にあったよ。',
    '私たちのチームのロボットは、ボールを運ぶ競技で優勝したんだ！',
    '準備は大変で、毎日夜八時まで部室で作業していたけど、みんなで協力したからできたと思う。',
    '来年は海外の大会にも出たいな。',
    'ジェイクさんの学校にもロボット部ある？今度教えてね。',
  ],
  target: 2, word: '優勝', read: 'ゆうしょう', en: "ganaron el primer lugar", other: 3, word2: '部室', read2: 'ぶしつ', en2: "el cuarto del club",
};
export const mailU = u => ({ a: smooth(0.06, 0.2, u), b: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- the Project Presentation (CED p. 103): 3 minutes to prepare, 3 to present, 11 points ----------
export const PRES = {
  prep: 3, talk: 3, points: 11, weight: 20,
  parts: [
    { ja: 'はじめに', en: "introducción: el tema y la comunidad que investigaste" },
    { ja: '一つ目の点', en: "el primer factor, con un ejemplo de una fuente" },
    { ja: '二つ目の点', en: "el segundo factor" },
    { ja: '三つ目の点', en: "el tercer factor" },
    { ja: 'まとめ', en: "conclusión: lo que los productos y las prácticas muestran sobre la perspectiva" },
  ],
  rows: [["Ejecución de tareas", 2], ["Comprensión cultural", 2], ["Organización", 2], ["Control del lenguaje", 3], ["Dicción", 2]],
};
export const presU = u => PRES.parts.map((_, k) => { const a = 0.04 + k * 0.17; return smooth(a, a + 0.05, u) * (1 - smooth(a + 0.13, a + 0.17, u)); });
export const clockU = u => smooth(0.04, 0.94, u) * (PRES.prep + PRES.talk);   // minutes into the task
