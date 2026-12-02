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
  { name: "東京", ja: '東京', read: 'とうきょう', lon: 139.767, lat: 35.681 },
  { name: "名古屋", ja: '名古屋', read: 'なごや', lon: 136.882, lat: 35.171 },
  { name: "京都", ja: '京都', read: 'きょうと', lon: 135.759, lat: 34.986 },
  { name: "新大阪", ja: '新大阪', read: 'しんおおさか', lon: 135.500, lat: 34.734 },
];
// the line's course, roughly along the Pacific coast (Odawara, Shizuoka, Hamamatsu) and inland past Lake Biwa
export const LINE = [[139.767, 35.681], [139.15, 35.26], [138.39, 35.1], [137.73, 34.88], [136.882, 35.171], [136.4, 35.3], [135.759, 34.986], [135.5, 34.734]];
export const mapU = u => ({ grow: smooth(0.06, 0.7, u) * (1 - smooth(0.9, 0.98, u)) });

// ---------- 3.A.1 earthquake early warning and the drill (JMA public warnings since October 1, 2007; 防災の日 Sept 1,
// the anniversary of the 1923 Great Kantō earthquake) ----------
export const PPP = [
  { key: 'product', name: "生成物", ja: '産物', eg: "緊急地震速報、揺れが届く数秒前に、すべての携帯電話で鳴る地震の早期警報" },
  { key: 'practice', name: "演習", ja: '習慣', eg: "学校、職場、地域での訓練。多くは9月1日、防災の日に行われる" },
  { key: 'perspective', name: "視点", ja: '考え方', eg: "起きる前に備え、起きたときは互いに助け合う" },
];
export const EEW = 2007, BOUSAI = { day: '9月1日', year: 1923 };
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.A.2 counters: what is counted decides the counter, and 1, 3, 6, 8, 10 change its sound ----------
// reads: 1–5 with each counter (the sound changes are standard; 本 after 3 voices to ぼん)
export const COUNTERS = [
  { c: '本', read: 'ほん', for: "細長いもの:ペン、びん、傘、電車", thing: 'pen', reads: ['いっぽん', 'にほん', 'さんぼん', 'よんほん', 'ごほん'], odd: [0, 2] },
  { c: '枚', read: 'まい', for: "平らなもの:紙、切符、シャツ、皿", thing: 'sheet', reads: ['いちまい', 'にまい', 'さんまい', 'よんまい', 'ごまい'], odd: [] },
  { c: '台', read: 'だい', for: "機械や乗り物:コンピューター、電話、車", thing: 'machine', reads: ['いちだい', 'にだい', 'さんだい', 'よんだい', 'ごだい'], odd: [] },
  { c: '個', read: 'こ', for: "小さくてまとまったもの:りんご、消しゴム、電池", thing: "小さいもの", reads: ['いっこ', 'にこ', 'さんこ', 'よんこ', 'ごこ'], odd: [0] },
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
  { w: '電車', read: 'でんしゃ', part: '車', pen: 'vehicle', en: "電車" },
  { w: '電話', read: 'でんわ', part: '話', pen: 'talk', en: 'telephone' },
  { w: '電気', read: 'でんき', part: '気', pen: "気(エネルギー)", en: "電気、明かり" },
  { w: '電池', read: 'でんち', part: '池', pen: 'pond', en: 'battery' },
];

// ---------- 1.C.1 audio and chart: smartphone time (hypothetical survey) and a radio report ----------
export const SURVEY = {
  title: "高校生のスマホの使用時間（一日）", n: 2000, en: "高校生のスマホの1日の使用時間(2,000人の架空の調査)",
  rows: [['1時間未満', "1時間未満", 8], ['1〜2時間', "1〜2時間", 21], ['2〜3時間', "2〜3時間", 30], ['3〜4時間', "3〜4時間", 23], ['4時間以上', "4時間以上", 18]],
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
  { ja: 'カードを置く', en: "カードをトレーに置く" },
  { ja: '「チャージ」を押す', en: "「チャージ」を押す" },
  { ja: '金額を選ぶ', en: "金額を選ぶ" },
  { ja: 'お金を入れる', en: "お金を入れる" },
  { ja: 'カードを取る', en: "カードを取る" },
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
  { v: '読む', p: '読める', g: 'u', en: "読む → 読める" }, { v: '話す', p: '話せる', g: 'u', en: "話す → 話せる" }, { v: '使う', p: '使える', g: 'u', en: "使う → 使える" },
  { v: '見る', p: '見られる', g: 'ru', en: "見る → 見られる" }, { v: '食べる', p: '食べられる', g: 'ru', en: "食べる → 食べられる" },
  { v: 'する', p: 'できる', g: 'irr', en: "する → できる" }, { v: '来る', p: '来られる', g: 'irr', en: "来る → 来られる" },
];
export const GROUP = { u: "五段動詞:語尾のuをeにして、+ る", ru: "一段動詞:る を られる に", irr: "2つの不規則動詞:する → できる、来る → 来られる" };

// ---------- 2.C.3 advice: 〜たほうがいい and 〜ないほうがいい ----------
export const ADVICE = [
  { words: ['早く', '寝た', 'ほうがいい', 'です。'], en: "早く寝たほうがいいです。", form: "過去形の普通形(た)+ ほうがいい:する" },
  { words: ['寝る前に', 'スマホを', '見ない', 'ほうがいい', 'です。'], en: "寝る前にスマホを見ないほうがいいです。", form: "否定の普通形(ない)+ ほうがいい:しない" },
];
export const adviceU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.D.2 cohesive devices: the connectors that join a presentation's sentences ----------
export const CONNECT = [
  { c: 'まず', en: 'first', does: "並べ始める" }, { c: 'それに', en: "さらに", does: "点を加える" },
  { c: 'しかし', en: 'however', does: "反対側に話を移す" }, { c: 'だから', en: "だから、したがって", does: "結果を導く" },
];
export const SENTS = [14, 18, 16, 20, 15];   // lengths (characters) of the five sentences the connectors join
export const connectU = u => CONNECT.map((_, i) => smooth(0.08 + 0.18 * i, 0.18 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.3 loanwords, clipped: long katakana words shortened to four kana ----------
export const LOAN = [
  { from: "パソコン", parts: ['パ', 'ー', 'ソ', 'ナル', 'コン', 'ピューター'], keep: [0, 2, 4], to: 'パソコン' },
  { from: "リモコン", parts: ['リモ', 'ート', 'コン', 'トロール'], keep: [0, 2], to: 'リモコン' },
];
export const MORELOAN = [['スマホ', 'smartphone'], ['コンセント', "電気のコンセント(「concentric plug」から日本で作られた語)"], ['ノートパソコン', "ノートパソコン(「notebook」のPC)"], ['アプリ', "アプリ"], ['ネット', "インターネット"], ['メール', "メール、またはメッセージ"]];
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
  target: 2, word: '優勝', read: 'ゆうしょう', en: "優勝", other: 3, word2: '部室', read2: 'ぶしつ', en2: "部室",
};
export const mailU = u => ({ a: smooth(0.06, 0.2, u), b: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- the Project Presentation (CED p. 103): 3 minutes to prepare, 3 to present, 11 points ----------
export const PRES = {
  prep: 3, talk: 3, points: 11, weight: 20,
  parts: [
    { ja: 'はじめに', en: "導入:調べた話題とコミュニティ" },
    { ja: '一つ目の点', en: "1つ目の要因、資料からの例つき" },
    { ja: '二つ目の点', en: "2つ目の要因" },
    { ja: '三つ目の点', en: "3つ目の要因" },
    { ja: 'まとめ', en: "結論:産物と習慣が視点について示すこと" },
  ],
  rows: [["課題の遂行", 2], ["文化の理解", 2], ["組織", 2], ["言語コントロール", 3], ["話し方", 2]],
};
export const presU = u => PRES.parts.map((_, k) => { const a = 0.04 + k * 0.17; return smooth(a, a + 0.05, u) * (1 - smooth(a + 0.13, a + 0.17, u)); });
export const clockU = u => smooth(0.04, 0.94, u) * (PRES.prep + PRES.talk);   // minutes into the task
