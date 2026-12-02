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
export const UNITS = ["家庭与社区", "语言与文化", "艺术与创造力", "科学与技术", "当代生活", "全球背景"];
export const MODES = [
  { key: 'interpretive', name: "理解诠释", does: "理解你读到和听到的内容:文章、信件、图表、文学文本、通知、对话" },
  { key: 'interpersonal', name: "人际交流", does: "与某人交流：在考试中是项目问答（口头）和电子邮件回复（书面）" },
  { key: 'presentational', name: "表达演示", does: "为听众说或写：项目陈述和故事叙述" },
];
// Japan, about 124 million people (Statistics Bureau of Japan, 2024 estimate: 123.8 million); the regions the opener lights,
// cut from the asia map's Japan tiles by latitude and longitude (0.5° tiles, so the coasts are approximate)
export const PEOPLE = 124;
export const REGIONS = [
  { name: "北海道", ja: '北海道', read: 'ほっかいどう', in: t => t.lat >= 41.4 },
  { name: "本州", ja: '本州', read: 'ほんしゅう', in: t => t.lat < 41.4 && t.lat >= 33.4 && !(t.lon < 132.1 && t.lat < 33.95) && !(t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35) },
  { name: "四国", ja: '四国', read: 'しこく', in: t => t.lon >= 132 && t.lon <= 134.9 && t.lat < 34.35 && t.lat >= 32.5 },
  { name: "九州", ja: '九州', read: 'きゅうしゅう', in: t => t.lon < 132.1 && t.lat < 33.95 && t.lat >= 29 },
  { name: "冲绳", ja: '沖縄', read: 'おきなわ', in: t => t.lat < 29 },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 103), with one example: the New Year ----------
export const PPP = [
  { key: 'product', name: "产物", ja: '産物', def: "一种文化创造出来的有形或无形的东西:食物、服装、工具、建筑、故事、歌曲", eg: "おせち料理(osechi):装在多层漆器食盒里的新年菜肴" },
  { key: 'practice', name: "练习", ja: '習慣', def: "一种社会行为模式:人们如何问候、吃饭、庆祝、轮流", eg: "一家人在元旦聚在一起,一起吃御节料理并去神社参拜(初詣)" },
  { key: 'perspective', name: "视角", ja: '考え方', def: "产品和实践背后的价值观、信念和态度", eg: "一年应该一起、干净地开始,并把美好的祝愿大声说出来" },
];
// the wishes the dishes carry (common explanations, as in any guide to osechi)
export const OSECHI = [['黒豆', 'くろまめ', "黑豆", "まめに:勤勤恳恳、身体健康"], ['数の子', 'かずのこ', "鲱鱼子", "很多卵:很多孩子"], ['えび', 'えび', 'shrimp', "弯曲的背:长寿"]];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 the three scripts: one sentence, its runs lit by script ----------
// 私はアメリカの高校生です。 I am an American high-school student. s: k kanji, h hiragana, t katakana
export const SCRIPT = [
  { w: '私', read: 'わたし', s: 'k' }, { w: 'は', s: 'h' }, { w: 'アメリカ', s: 't' }, { w: 'の', s: 'h' }, { w: '高校生', read: 'こうこうせい', s: 'k' }, { w: 'です。', s: 'h' },
];
export const SCRIPTS = [
  { key: 'k', name: "汉字", ja: '漢字', does: "表意:名词,以及动词和形容词的词干", n: "日常使用 2,136 个(常用汉字表);AP 列表要求大约 400 个" },
  { key: 'h', name: "平假名", ja: 'ひらがな', does: "表语法:助词、动词和形容词的词尾,以及没有通用汉字的词", n: "46 个基本字符" },
  { key: 't', name: "片假名", ja: 'カタカナ', does: "拼写外来语和外国人名,并表示强调", n: "46 个基本字符,发音相同" },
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
export const DAYS_EN = ["周一", "周二", "周三", "周四", "周五", "周六", "太阳"];
export const GOMI = [
  { day: 0, ja: '燃えるごみ', read: 'もえるごみ', en: "可燃垃圾", pal: 'red' },
  { day: 2, ja: 'プラスチック', en: 'plastics', pal: 'blue' },
  { day: 3, ja: '燃えるごみ', read: 'もえるごみ', en: "可燃垃圾", pal: 'red' },
  { day: 4, ja: 'びん・缶', read: 'びん・かん', en: "瓶子和罐子", pal: 'blue' },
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
  title: "家族と晩ご飯を食べる回数", n: 1000, en: "高中生与家人一起吃晚饭的频率(一项针对 1,000 名学生的假设调查)",
  rows: [['毎日', "每天", 38], ['週に4〜6回', "每周 4–6 次", 27], ['週に1〜3回', "每周 1–3 次", 24], ['ほとんどない', "几乎从不", 11]],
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
  { w: '母', read: 'はは', p: 'は', role: 'topic', en: "我母亲(至于)" },
  { w: '毎朝', read: 'まいあさ', p: '', role: 'time', en: "每天早上" },
  { w: '台所', read: 'だいどころ', p: 'で', role: "动作发生的地点", en: "在厨房里" },
  { w: 'お弁当', read: 'おべんとう', p: 'を', role: 'object', en: "便当" },
  { w: '作ります', read: 'つくります', p: null, role: 'verb', en: 'makes' },
];
export const ORDERS = [[0, 1, 2, 3, 4], [1, 3, 0, 2, 4], [2, 0, 1, 3, 4]];
export const PARTICLES = [
  { p: 'は', name: "wa", does: "话题:这个句子讲的是什么", eg: '母は先生です。', en: "我母亲是老师。" },
  { p: 'が', name: "ga", does: "主语,在它是新信息时,或用在喜欢、想要、能力之后", eg: '妹が来ました。', en: "我妹妹来了。" },
  { p: 'を', name: 'o', does: "动作的直接宾语", eg: 'お弁当を作ります。', en: "(她)做便当。" },
  { p: 'に', name: "ni", does: "一个点:时间、目的地、事物所在之处、给予的对象", eg: '七時に学校に行きます。', en: "我 7 点去学校。" },
  { p: 'で', name: 'de', does: "动作发生的地点,或所用的手段", eg: '公園でバスケをします。', en: "我们在公园里打篮球。" },
];

// ---------- 2.A.1 wa and ga: the same subject, two questions ----------
export const WAGA = [
  { q: "だれが来ましたか。", qen: "谁来了?", a: ['祖母', 'が', '来ました。'], en: "我祖母来了。(新信息:是谁)" },
  { q: "おばあさんは？", qen: "那你祖母呢?", a: ['祖母', 'は', '来ませんでした。'], en: "我祖母,她没来。(话题,已经知道)" },
];
export const wagaU = u => ({ k: u < 0.5 ? 0 : 1, v: frac(u * 2) });

// ---------- 2.A.2 family words: my family (humble) and someone else's (honorific): uchi and soto ----------
// x, gen (0 grandparents, 1 parents, 2 children)
export const TREE = [
  { key: 'sofu', mine: '祖父', mr: 'そふ', yours: 'おじいさん', en: 'grandfather', x: -1.4, gen: 0 }, { key: 'sobo', mine: '祖母', mr: 'そぼ', yours: 'おばあさん', en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'chichi', mine: '父', mr: 'ちち', yours: 'お父さん', en: 'father', x: -1.4, gen: 1 }, { key: 'haha', mine: '母', mr: 'はは', yours: 'お母さん', en: 'mother', x: 1.4, gen: 1 },
  { key: 'ani', mine: '兄', mr: 'あに', yours: 'お兄さん', en: "哥哥", x: -3.4, gen: 2 }, { key: 'me', mine: '私', mr: 'わたし', yours: '私', en: 'me', x: -1.0, gen: 2 },
  { key: 'imouto', mine: '妹', mr: 'いもうと', yours: '妹さん', en: "妹妹", x: 1.2, gen: 2 }, { key: 'otouto', mine: '弟', mr: 'おとうと', yours: '弟さん', en: "弟弟", x: 3.4, gen: 2 },
];
export const MORE = [['姉', 'あね', 'お姉さん', "姐姐"], ['両親', 'りょうしん', 'ご両親', 'parents'], ['家族', 'かぞく', 'ご家族', 'family'], ['夫', 'おっと', 'ご主人', 'husband'], ['娘', 'むすめ', '娘さん', 'daughter'], ['息子', 'むすこ', '息子さん', 'son']];
export const familyU = u => ({ soto: smooth(0.42, 0.58, u) * (1 - smooth(0.9, 1, u)) });

// ---------- 2.C.1 likes: が marks the thing liked; the thing changes, the particle doesn't ----------
export const SUKI = [
  { words: ['私', 'は', '夏祭り', 'が', '好きです。'], en: "我喜欢夏日祭。" },
  { words: ['私', 'は', '花火', 'が', '大好きです。'], en: "我爱烟花。" },
];
export const LIKED = 2, GA = 3;
export const sukiU = u => ({ swap: smooth(0.42, 0.52, u), back: smooth(0.9, 1, u) });
export const OPINION = [['〜が好きです', "我喜欢……"], ['〜が大好きです', "我很爱……"], ['〜はあまり好きじゃないです', "我不太喜欢……"], ['AよりBのほうが好きです', "比起 A,我更喜欢 B"],
  ['〜と思います', "我认为……"], ['〜と思いません', "我不认为……"], ['〜からです', "这是因为……"], ['たとえば、〜', "比如说,……"]];

// ---------- 2.B.1 circumlocution: describe it with a clause before a noun ----------
export const GAP = { before: '土曜日に', after: 'をします。', missing: 'potluck', fill: ['みんなが', '料理を', '持ってくる', 'パーティー'] };
export const FRAMES = [['〜するものです', "那是一种……的东西"], ['〜する人です', "那是一个……的人"], ['〜するところです', "那是一个……的地方"],
  ['〜みたいなものです', "那有点像……"], ['〜の反対です', "那与……相反"], ['つまり、〜', "换句话说,……"]];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: every mora takes one beat, long vowels and small っ included ----------
// a pair of words differing by one mora (at: the extra mora in the longer word)
export const MORA = [
  { a: ['お', 'ば', 'さ', 'ん'], b: ['お', 'ば', 'あ', 'さ', 'ん'], at: 2, en: ['aunt', 'grandmother'], why: "长元音 ああ 是 2 个音拍" },
  { a: ['き', 'て'], b: ['き', 'っ', 'て'], at: 1, en: ["来(て形)", "邮票"], why: "小的 っ 是一个无声的音拍,即停顿的促音" },
  { a: ['びょ', 'う', 'い', 'ん'], b: ['び', 'よ', 'う', 'い', 'ん'], at: 1, en: ['hospital', "美容院"], why: "びょ 是 1 个音拍;び・よ 是 2 个" },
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
  en: ["你为什么选择这个主题?", "在你研究的材料中,哪一份对你帮助最大,为什么?", "与你自己社区的某个活动相比,有什么相同,有什么不同?", "如果你能见到那个社群的某个人,你想问他什么?"],
  seconds: 40, plays: 2, points: 9, weight: 15,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 104) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 25 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["音频与图表", "音频报道", "对话", "指示说明", "表示层"], readTypes: ["文章", "文章与图表", "书信", "文学文本", "宣传材料"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
