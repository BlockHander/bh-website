// Science and technology (CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// learning objectives and task types are its own (Unit 4 opener; Email Response scoring, pp. 119–122); the article, the
// chart, the reports, the ad and the emails are written for Atlas and hypothetical, and the pages say so. Chinese is
// written once, in simplified characters; ../hant.js gives the traditional. Each scene reads one clock (seconds); with
// reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { four: 20, qr: 15, words: 20, context: 16, link: 18, report: 16, talk: 18, ad: 16, glue: 20, advice: 16, reg: 16, email: 20, exam: 16 };
export const STILL = { four: 17, qr: 11, words: 3, context: 10, link: 13, report: 9, talk: 13, ad: 9, glue: 4, advice: 9, reg: 11, email: 15, exam: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the opener: the four great inventions, as Chinese schoolbooks name them (四大发明) ----------
export const FOUR = [
  { zh: '造纸术', py: 'zao4zhi3shu4', en: 'papermaking' }, { zh: '印刷术', py: 'yin4shua1shu4', en: 'printing' },
  { zh: '火药', py: 'huo3yao4', en: 'gunpowder' }, { zh: '指南针', py: 'zhi3nan2zhen1', en: "kompas" },
];
export const fourU = u => FOUR.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const fourNow = u => { let k = -1; fourU(u).forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 paying by QR code: product, practice, perspective ----------
export const PPP = [
  { key: 'product', name: "Hasil", zh: '二维码', py: 'er4wei2ma3', eg: "kod QR yang dicetak pada kad di gerai pasar" },
  { key: 'practice', name: "Latihan", zh: '扫码支付', py: "sao3ma3 zhi1fu4", eg: "membayar untuk hampir apa-apa sahaja dengan mengimbasnya menggunakan telefon, malah semangkuk mi" },
  { key: 'perspective', name: "Perspektif", zh: '方便', py: 'fang1bian4', eg: "kemudahan dan kelajuan dihargai, dan alat baharu diterima dengan cepat sebaik sahaja ia mudah" },
];
// the QR code: a 9 × 9 grid of cells, some raised (a pattern, not a working code)
export const QR = Array.from({ length: 81 }, (_, i) => { const r = Math.floor(i / 9), c = i % 9; const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3); return corner ? !(r % 3 === 1 && c % 3 === 1) : ((r * 7 + c * 5 + r * c) % 3 === 0); });
export const qrU = u => ({ a: smooth(0.05, 0.25, u), b: smooth(0.3, 0.45, u), c: smooth(0.5, 0.65, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.5 building words from parts: each part's meaning, and the word they make ----------
export const WORDS = [
  { parts: [['电', 'electric'], ['脑', 'brain']], word: '电脑', py: 'dian4nao3', en: 'computer' },
  { parts: [['手', 'hand'], ['机', 'machine']], word: '手机', py: 'shou3ji1', en: "telefon bimbit" },
  { parts: [['网', 'net'], ['购', 'buy']], word: '网购', py: 'wang3gou4', en: "membeli-belah dalam talian" },
  { parts: [['高', 'high'], ['铁', "besi (rel)"]], word: '高铁', py: 'gao1tie3', en: "kereta api laju (singkatan bagi 高速铁路)" },
];
export const wordsU = u => ({ join: smooth(0.15, 0.45, u), back: smooth(0.85, 1, u) });

// ---------- 1.B.5 a word in context: an article, written for Atlas ----------
export const ARTICLE = {
  title: "奶奶学会了网购",
  lines: [
    '七十岁的刘奶奶以前从来不在网上买东西。',
    '她说，看不到、摸不到的东西，她不放心。',
    '去年冬天下大雪，她出不了门，孙女就教她用手机买菜。',
    '没想到，第二天早上，菜就送到了家门口。',
    '现在刘奶奶成了“网购达人”，还常常教楼里的老邻居怎么用。',
  ],
  word: 4, clue: [3, 4], target: '网购达人', guess: "pakar membeli-belah dalam talian",
};
export const contextU = u => ({ word: smooth(0.06, 0.2, u), clue: smooth(0.35, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.1 article and chart: claims tied to rows (hypothetical survey of 1,000 adults in one city) ----------
export const LINK = {
  rows: [['网购', "membeli-belah dalam talian", 86], ['扫码支付', "membayar dengan kod QR", 91], ['在线看病', "berjumpa doktor dalam talian", 34], ['用智能音箱', "menggunakan pembesar suara pintar", 22]],
  claims: [['大部分人已经习惯了扫码支付', "kebanyakan orang sudah biasa membayar dengan kod QR", 1], ['在线看病还不太普遍', "berjumpa doktor dalam talian belum lagi biasa", 2], ['网购的人比用智能音箱的人多得多', "jauh lebih ramai orang membeli-belah dalam talian berbanding menggunakan pembesar suara pintar", 0]],
  n: 1000,
};
export const linkU = u => LINK.claims.map((_, i) => smooth(0.08 + 0.25 * i, 0.25 + 0.25 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- an audio report (written for Atlas): high-speed rail and a small city ----------
export const REPORT = [
  ['A', '高铁开通以前，从小城到省会要坐五个小时的汽车；现在，只要一个小时。'],
  ['A', '很多在省会工作的年轻人，周末都能回家看父母了。'],
  ['B', '以前我一个月才回来一次，现在每个周五晚上坐高铁回家，星期天晚上再回去。'],
  ['A', '不过，也有小店老板说，年轻人去省会买东西越来越方便，小城的生意反而不好做了。'],
];
export const TRIP = { before: 5, after: 1 };   // hours
export const reportU = u => ({ go: smooth(0.1, 0.5, u), back: smooth(0.85, 0.98, u) });

// ---------- a conversation (written for Atlas): two classmates and an AI homework app ----------
export const TALK = [
  ['A', '小美，你用过那个人工智能写作业的软件吗？'],
  ['B', '用过一次，它写得很快，可是有好几个地方是错的。'],
  ['A', '那老师发现了吗？'],
  ['B', '我没交它写的。我只是用它帮我检查语法，作文还是自己写的。'],
  ['A', '这个办法不错，既能学习，又不会被老师批评。'],
];
// whose turn: A blue, B paper; the line being said is red
export const talkU = u => ({ k: Math.min(Math.floor(u * TALK.length), TALK.length - 1) });

// ---------- promotional material (written for Atlas): an ad for a smart watch, and who it is for ----------
export const AD = {
  lines: ['“健康管家”智能手表', '爸爸妈妈年纪大了，您不在身边，放心吗？', '心跳不正常、摔倒了，手表会马上给您的手机发消息。', '字大、声音大，老人一学就会。', '春节特价：九百九十九元，送给父母最好的礼物！'],
  audience: 1, buyer: "anak dewasa yang tinggal jauh daripada ibu bapa", user: "ibu bapa yang lebih tua", price: 999,
};
export const adU = u => ({ aud: smooth(0.08, 0.25, u), user: smooth(0.4, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.D.2 cohesive devices: paired connectors join two clauses ----------
export const GLUE = [
  { a: '虽然', b: '但是', py: "sui1ran2 … dan4shi4", en: "walaupun … (tetapi)", s: ['虽然高铁票比较贵', '但是很节省时间'] },
  { a: '因为', b: '所以', py: "yin1wei4 … suo3yi3", en: "kerana … maka", s: ['因为奶奶不会用手机', '所以我教她网购'] },
  { a: '不但', b: '而且', py: "bu2dan4 … er2qie3", en: "bukan sahaja … malah", s: ['扫码支付不但方便', '而且很快'] },
  { a: '如果', b: '就', py: "ru2guo3 … jiu4", en: "jika … maka", s: ['如果你有问题', '就给我发邮件'] },
];
export const glueU = u => ({ k: Math.min(Math.floor(u * GLUE.length), GLUE.length - 1), m: smooth(0.15, 0.5, u * GLUE.length % 1) * (1 - smooth(0.88, 1, u * GLUE.length % 1)) });

// ---------- 2.C.3 advice, and 2.A.3 idiomatic expressions ----------
export const ADVICE = [['你应该……', "anda patut…"], ['你最好……', "lebih baik anda…"], ['我建议你……', "saya cadangkan anda…"], ['要是我是你，我会……', "jika saya anda, saya akan…"], ['别忘了……', "jangan lupa…"]];
export const IDIOMS = [
  { zh: '一举两得', py: "yi4 ju3 liang3 de2", lit: 'one action, two gains', en: "sekali tepuk dua lalat" },
  { zh: '越来越', py: 'yue4lai2yue4', lit: 'more and more', en: "semakin lama semakin (越来越方便)" },
  { zh: '一路平安', py: "yi2 lu4 ping2'an1", lit: 'peace all the way', en: "semoga selamat dalam perjalanan" },
  { zh: '祝你好运', py: "zhu4 ni3 hao3yun4", lit: 'wish you good luck', en: "semoga berjaya" },
];
export const adviceU = u => ({ k: Math.min(Math.floor(u * 4), 3), lift: smooth(0.1, 0.3, u * 4 % 1) * (1 - smooth(0.8, 1, u * 4 % 1)) });

// ---------- 2.A.4 register: the same request to a friend and to a principal ----------
export const REG = {
  friend: { to: '小林：', hi: '你好！', ask: '你能不能告诉我……', bye: '祝好！' },
  formal: { to: '尊敬的王校长：', hi: '您好！', ask: '请问您能否告诉我……', bye: "此致　敬礼！" },
};
export const regU = u => ({ gap: smooth(0.3, 0.6, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- the Email Response (CED pp. 103, 119–122): 8 points ----------
export const EMAIL = {
  points: 8, rows: [["Perkembangan mesej", 3], ["Organisasi", 2], ["Kawalan bahasa", 3]],
  parts: [['称呼', "salam: nama, kemudian 你好 atau 您好", 'paper'], ['回答一', "permintaan pertama, dijawab dengan butiran", 'red'], ['回答二', "permintaan kedua, dijawab dengan butiran", 'red'], ['结尾', "penutup: 祝好 atau 此致敬礼, dan nama anda", 'paper']],
  // the email a student answers (written for Atlas)
  from: '赵老师', subject: '科技节',
  lines: ['同学们好：', '学校下个月要举办第一届科技节，想听听大家的意见。你觉得科技节上应该有哪些活动？另外，你愿意帮什么忙？请在星期五以前回复。谢谢！', '赵老师'],
};
export const emailU = u => EMAIL.parts.map((_, i) => smooth(0.06 + 0.18 * i, 0.18 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the free-response section (CED p. 101) ----------
export const FRQ = [
  { q: "Pembentangan Projek", part: "A: pertuturan", share: 20, time: "3 min untuk bersedia, 3 untuk bercakap" },
  { q: "Soal Jawab Projek", part: "A: pertuturan", share: 15, time: "4 soalan, 40 s setiap satu" },
  { q: "Penceritaan Kisah", part: "B: penulisan", share: 7.5, time: "30 min untuk kedua-duanya" },
  { q: "Balasan E-mel", part: "B: penulisan", share: 7.5, time: '' },
];
export const examU = u => FRQ.map((_, i) => smooth(0.06 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
