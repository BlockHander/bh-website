// Global contexts (AP Japanese CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills, learning objectives and task types are its own; the survey, the radio report, the conversation and the
// article are written for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with
// reduced motion each holds its own still moment (STILL).
// Facts and their sources: Japan's natural World Heritage sites and years (UNESCO World Heritage List, whc.unesco.org:
// Shirakami-Sanchi and Yakushima 1993, Shiretoko 2005, Ogasawara Islands 2011, Amami-Ōshima, Tokunoshima, northern
// Okinawa and Iriomote 2021); plastic shopping bags charged nationwide from July 1, 2020 (Ministry of Economy, Trade and
// Industry); mountain heights (Geospatial Information Authority of Japan: Fuji 3,776 m, Kitadake 3,193 m, Okuhotakadake
// 3,190 m); the Convention of Kanagawa (1854), the Meiji Restoration (1868), the Tokyo Olympics of 1964 and of 2021
// (the Games named Tokyo 2020, postponed a year); the Japanese school year starting in April (MEXT).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 18, ppp: 15, chart: 16, talk: 18, article: 16, cite: 16, reg: 18, keigo: 18, updown: 16, compare: 16, columns: 16, opinion: 16, history: 20, qa: 20 };
export const STILL = { map: 15, ppp: 11, chart: 12, talk: 4, article: 13, cite: 3, reg: 14, keigo: 3, updown: 4, compare: 12, columns: 13, opinion: 10, history: 12, qa: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'ja-JP';

// ---------- the opener: Japan's five natural World Heritage sites, pinned in the order they were inscribed ----------
// source: https://whc.unesco.org/en/list/663 (Shirakami 1993), /662 (Yakushima 1993), /1193 (Shiretoko 2005), /1362 (Ogasawara 2011), /1574 (Amami–Okinawa 2021); 5 natural of 27: https://www.bunka.go.jp/english/policy/cultural_properties/introduction/world_heritage/
export const SITES = [
  { name: "白神山地", ja: '白神山地', read: 'しらかみさんち', year: 1993, lon: 140.1, lat: 40.5, what: "山毛櫸林" },
  { name: "屋久島", ja: '屋久島', read: 'やくしま', year: 1993, lon: 130.5, lat: 30.35, what: "古老的杉樹" },
  { name: "知床", ja: '知床', read: 'しれとこ', year: 2005, lon: 145.1, lat: 44.1, what: "海冰、海洋與陸地" },
  { name: "小笠原群島", ja: '小笠原諸島', read: 'おがさわらしょとう', year: 2011, lon: 142.2, lat: 27.1, what: "其他地方找不到的島嶼物種" },
  { name: "奄美大島、德之島、沖繩島北部及西表島", ja: '奄美・沖縄', read: 'あまみ・おきなわ', year: 2021, lon: 129.5, lat: 28.3, what: "亞熱帶森林" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.15 * i, 0.13 + 0.15 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- 3.A.1 もったいない: the furoshiki, wrapping and reusing, and the regret at waste ----------
export const PPP = [
  { key: 'product', name: "產物", ja: '産物', eg: "風呂敷（furoshiki），一塊方形的布，用來包禮物、便當盒或瓶子，之後摺起來重複使用" },
  { key: 'practice', name: "練習", ja: '習慣', eg: "用布而不是紙來包裝、自備購物袋、垃圾分類" },
  { key: 'perspective', name: "觀點", ja: '考え方', eg: "もったいない：對浪費某樣仍然有用的東西的惋惜" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 audio and chart: what people do for the environment (a hypothetical survey) ----------
export const BAG = 2020;   // shopping bags charged from July 1, 2020
export const SURVEY = {
  title: "環境のためにしていること（複数回答）", n: 1200, en: "人們為環境做了什麼（針對 1,200 名成年人的假設性調查；可選一個以上答案）",
  rows: [['ごみを分別する', "垃圾分類", 86], ['マイバッグを使う', "自備購物袋", 79], ['水筒を持ち歩く', "帶水壺", 41], ['自転車や電車で移動する', "騎腳踏車或搭電車", 33], ['地元の野菜を買う', "購買當地蔬菜", 24]],
};
export const REPORT = [
  ['A', '千二百人に、環境のためにしていることを聞きました。一番多かったのは、ごみの分別で、八割を超えました。'],
  ['A', 'マイバッグを使う人も、約八割です。二〇二〇年にレジ袋が有料になってから、大きく増えました。'],
  ['B', '最初は面倒だと思いましたが、今はかばんにいつもマイバッグを入れています。'],
  ['A', '一方で、地元の野菜を買う人は、四人に一人ほどでした。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 1;   // the bag row: the report ties it to the 2020 charge

// ---------- 1.B.3 a conversation: two students on studying abroad (written for Atlas) ----------
// who: 0 Ken (for going), 1 Mai (doubtful)
export const TALK = [
  { who: 0, ja: '来年、一年間アメリカに留学しようと思っているんだ。' },
  { who: 1, ja: "えっ、本当？　でも、大学の受験はどうするの？" },
  { who: 0, ja: '帰ってきてから準備するよ。英語が話せるようになりたいし、いろいろな考え方を知りたいんだ。' },
  { who: 1, ja: 'そうか。私はちょっと心配だな。一年は長いよ。' },
  { who: 0, ja: '確かに大変だと思う。でも、今しかできない経験だから。' },
];
export const SPEAKERS = [{ ja: 'ケン', en: "Ken", view: "想去：英語與新的思考方式" }, { ja: 'まい', en: "Mai", view: "擔心：考試，以及離開一整年" }];

// ---------- 1.B.4 an article's structure: problem, cause, efforts, the writer's view (written for Atlas) ----------
export const ARTICLE = {
  title: "海のプラスチックごみ",
  lines: [
    '今、世界の海にプラスチックごみが増えている。',
    '海に流れたプラスチックは細かくなり、魚や鳥が食べてしまうこともある。',
    'その多くは、町で捨てられたごみが川から海に流れたものだと言われている。',
    '日本では、二〇二〇年からレジ袋が有料になった。',
    'ペットボトルを回収して、新しいボトルを作る会社も増えている。',
    'しかし、一人一人が使う量を減らさなければ、問題は解決しないだろう。',
  ],
  parts: [{ name: "問題", lines: [0, 1], pal: 'red' }, { name: "原因", lines: [2], pal: 'dark' }, { name: "目前為止的努力", lines: [3, 4], pal: 'blue' }, { name: "作者的看法", lines: [5], pal: 'red' }],
};
export const articleU = u => ARTICLE.parts.map((_, i) => smooth(0.05 + 0.2 * i, 0.12 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.C.5 citing a source: 〜によると … 〜そうです ----------
export const CITE = [
  { src: '天気予報', read: 'てんきよほう', en: "天氣預報", claim: ['明日は', '雨が', '降る'], cen: "明天會下雨" },
  { src: '新聞', read: 'しんぶん', en: "報紙", claim: ['外国人の', '観光客が', '増えている'], cen: "外國觀光客正在增加" },
  { src: 'この調査', read: 'このちょうさ', en: "這項調查", claim: ['八割の人が', '分別を', 'している'], cen: "十個人中有八個人會做垃圾分類" },
];
export const citeU = u => ({ k: Math.min(Math.floor(u * 3), 2), v: frac(u * 3) });

// ---------- 2.A.4 register: one verb, three distances ----------
export const LEVELS = [
  { name: "普通體", ja: '行く？', to: "朋友或家人", gap: 2.5 },
  { name: "禮貌體（です・ます）", ja: '行きますか。', to: "不太熟的同學、陌生人", gap: 5.5 },
  { name: "敬語（keigo）", ja: 'いらっしゃいますか。', to: "老師的客人、客人、面試官", gap: 9 },
];
// each turn starts from the last level's gap (the third's, at the wrap) and eases to its own, so the loop closes
export const regU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k, p = LEVELS[(k + 2) % 3].gap; return { k, gap: p + (LEVELS[k].gap - p) * smooth(0, 0.25, v) }; };

// ---------- 2.A.4 honorific (sonkeigo) and humble (kenjōgo) verbs ----------
export const KEIGO = [
  { v: '行く・来る', en: "去、來", son: 'いらっしゃる', ken: 'まいる' },
  { v: 'いる', en: "在（某處）", son: 'いらっしゃる', ken: 'おる' },
  { v: '言う', en: 'say', son: 'おっしゃる', ken: '申す' },
  { v: '食べる', en: 'eat', son: '召し上がる', ken: 'いただく' },
  { v: '見る', en: "看", son: 'ご覧になる', ken: '拝見する' },
  { v: 'する', en: 'do', son: 'なさる', ken: 'いたす' },
];
export const READ = { 申す: 'もうす', 召し上がる: 'めしあがる', ご覧になる: 'ごらんになる', 拝見する: 'はいけんする' };

// ---------- 2.A.4 up and down: sonkeigo raises the other person; kenjōgo lowers yourself ----------
export const UPDOWN = [
  { ja: '先生は何時にいらっしゃいますか。', en: "老師幾點會來？", who: 1, dir: 1, form: "尊敬語：老師的動作，被抬高" },
  { ja: '明日、私が先生の研究室にまいります。', en: "明天我會到您的辦公室去。", who: 0, dir: -1, form: "謙讓語：我自己的動作，被降低" },
];
export const updownU = u => ({ k: u < 0.5 ? 0 : 1, v: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 1, frac(u * 2))) });

// ---------- 2.A.1 comparison: より, のほうが, 一番 (heights from the Geospatial Information Authority) ----------
export const PEAKS = [
  { ja: '富士山', read: 'ふじさん', en: "富士山", m: 3776 },
  { ja: '北岳', read: 'きただけ', en: "北岳", m: 3193 },
  { ja: '奥穂高岳', read: 'おくほたかだけ', en: "奧穗高岳", m: 3190 },
];
export const compareU = u => PEAKS.map((_, i) => smooth(0.01 + 0.1 * i, 0.09 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const lit = u => u > 0.5 && u < 0.9;   // when 一番 lights the tallest

// ---------- 3.A.2 a cultural comparison: school in Japan and in the US ----------
export const COMPARE = [
  { topic: "誰打掃教室", jp: '生徒が掃除する', us: "清潔人員", same: false },
  { topic: "學校午餐", jp: '給食を教室で食べる', us: "自助餐廳", same: false },
  { topic: "學年開始", jp: '四月', us: "8 月或 9 月", same: false },
  { topic: "放學後的社團", jp: '部活動', us: "社團與校隊", same: true },
];
export const columnsU = u => COMPARE.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.1 an opinion, organized: position, reason, example, conclusion ----------
export const OPINION = [
  { ja: '私は、大学生は留学したほうがいいと思います。', en: "立場：〜と思います", key: '意見' },
  { ja: 'なぜなら、ほかの国の考え方を知ることができるからです。', en: "理由：なぜなら〜からです", key: '理由' },
  { ja: 'たとえば、私の兄はドイツに留学して、環境問題への考え方が変わりました。', en: "例子：たとえば", key: '例' },
  { ja: 'だから、若いうちに一度は外国で生活してみるべきだと思います。', en: "結論：だから", key: 'まとめ' },
];
export const opinionU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.3 Japan and the world: four dates ----------
export const EVENTS = [
  { year: 1854, ja: '開国', read: 'かいこく', en: "神奈川條約向美國船隻開放日本港口" },
  { year: 1868, ja: '明治維新', read: 'めいじいしん', en: "明治維新：新政府著手現代化" },
  { year: 1964, ja: '東京オリンピック', read: 'とうきょうオリンピック', en: "亞洲首次舉辦的奧運，新幹線為此開通" },
  { year: 2021, ja: '東京2020大会', read: 'とうきょうにせんにじゅうたいかい', en: "延後一年舉行的東京 2020 奧運，大多數場館都沒有觀眾" },
];
export const historyU = u => EVENTS.map((_, i) => smooth(0.01 + 0.12 * i, 0.07 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- the Project Q&A (CED p. 103), on a presentation about the environment ----------
export const QA = {
  intro: [['A', '発表、ありがとうございました。環境について、いくつか質問をします。']],
  qs: [
    [['A', 'この地域の取り組みの中で、一番効果があると思うものは何ですか。どうしてですか。']],
    [['A', '調べた資料の中で、一番おもしろかった情報を教えてください。']],
    [['A', 'あなたのコミュニティーの環境への取り組みと比べて、どうですか。']],
    [['A', 'この発表のために調べて、あなたの考えはどう変わりましたか。']],
  ],
  en: ["在這個地區的各種努力中，你認為哪一種最有效，為什麼？", "告訴我你研究過的資料來源中最有趣的資訊。", "這與你自己社區為環境所做的努力相比如何？", "研究這場簡報之後，你的想法有什麼改變？"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };
