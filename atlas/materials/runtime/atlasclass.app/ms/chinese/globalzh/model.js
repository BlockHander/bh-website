// Global contexts (CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The CED's skills,
// learning objectives and task types are its own (Unit 6 opener; Story Narration, pp. 103, 112, 115–118; Exam Overview,
// p. 101); the article, the chart, the reports, the conversation, the notice and the stories are written for Atlas and
// hypothetical, and the pages say so. Real facts (sources): the Yangtze, about 6,300 km, is China's longest river and the
// Yellow River, about 5,464 km, its second (Encyclopaedia Britannica, "Yangtze River", "Yellow River"); the courses below
// follow the cities each river passes (Britannica). Chinese is written once, in simplified characters; ../hant.js gives
// the traditional. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { rivers: 20, chart: 16, read: 16, talk: 20, synth: 18, infer: 16, build: 18, pairs: 20, bei: 16, seq: 24, story: 24, rubric: 16, type: 20, exam: 18 };
export const STILL = { rivers: 17, chart: 12, read: 9, talk: 15, synth: 14, infer: 11, build: 14, pairs: 3, bei: 10, seq: 21, story: 22, rubric: 12, type: 4, exam: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the opener: China's two great rivers, [lon, lat] through the cities they pass ----------
export const RIVERS = [
  { key: 'yangtze', zh: '长江', py: "Chang2 Jiang1", en: "Sungai Yangtze", km: 6300, nick: ['长江', "sungai yang panjang"],
    path: [[91, 33.6], [97, 33], [100.2, 27.5], [104.6, 28.8], [106.5, 29.6], [111.3, 30.7], [114.3, 30.6], [117, 30.5], [118.8, 32.1], [121.8, 31.4]],
    cities: [['重庆', "Chongqing", 106.5, 29.6], ['武汉', "Wuhan", 114.3, 30.6], ['上海', "Shanghai", 121.5, 31.2]] },
  { key: 'yellow', zh: '黄河', py: "Huang2 He2", en: "Sungai Kuning", km: 5464, nick: ['母亲河', "sungai ibu"],
    path: [[96, 35], [101, 36], [103.8, 36.1], [106.3, 38.5], [110, 40.6], [111, 39], [110.4, 34.6], [113.6, 34.8], [117, 36.7], [118.9, 37.8]],
    cities: [['兰州', "Lanzhou", 103.8, 36.1], ['郑州', "Zhengzhou", 113.6, 34.8]] },
];
export const riversU = u => RIVERS.map((_, i) => smooth(0.05 + 0.4 * i, 0.4 + 0.4 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.2 audio and chart: one city's electricity, 2016 and 2026 (hypothetical) ----------
export const POWER = {
  title: "城市用电来源", place: "elektrik sebuah bandar mengikut sumber (hipotesis)",
  rows: [['煤', 'coal', 68, 45], ['水力', 'hydropower', 18, 20], ['风力', 'wind', 6, 15], ['太阳能', 'solar', 3, 14], ['其他', 'other', 5, 6]],
  years: [2016, 2026],
};
export const REPORT = [
  ['A', '十年前，这座城市三分之二以上的电来自烧煤。'],
  ['A', '现在，用煤发的电已经不到一半了，太阳能和风力发电增加得最快。'],
  ['B', '我家去年在屋顶上装了太阳能板，夏天电费少了一大半。'],
  ['A', '不过专家说，太阳能和风力受天气影响，城市还需要更好的办法来储存电。'],
];
export const chartU = u => POWER.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out with wind: solar, the fastest growth

// ---------- 1.B.1 / 1.A.1 an article: a river brought back (written for Atlas; the river and people hypothetical) ----------
export const ARTICLE = {
  title: "小河又清了",
  lines: [
    '二十年前，流过清水镇的这条小河又黑又臭，河里几乎没有鱼。',
    '经过十多年的治理，现在河水变清了，小河又成了镇上最美的地方。',
    '镇政府先关了河边的三家造纸厂，又建了污水处理厂。',
    '镇上的居民也组织了“河长”志愿队，每个周末沿河捡垃圾。',
    '去年夏天，有人在河里看到了多年不见的白鹭。',
    '七十岁的李爷爷说：“我小时候在这条河里游泳，现在我的孙子也能了。”',
  ],
  main: 1, details: [2, 3, 4],
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.3 a conversation (written for Atlas): two classmates disagree, then meet halfway ----------
export const TALK = [
  ['A', '听说学校下个学期要禁止在食堂用一次性的纸杯和塑料袋了。'],
  ['B', '我觉得太麻烦了！每天还要自己带杯子，忘了怎么办？'],
  ['A', '可是我们学校一天要用两千多个纸杯，太浪费了。'],
  ['B', '这倒是。如果食堂能卖便宜的杯子，忘带的时候可以买一个，我就同意。'],
  ['A', '好主意！我们可以把这个建议写给学生会。'],
];
// each speaker's position after each line: 0 against, 1 for (A is for throughout; B comes round at line 4)
export const STANCE = [[1, 0], [1, 0], [1, 0], [1, 1], [1, 1]];
export const talkU = u => { const k = Math.min(Math.floor(u * TALK.length), TALK.length - 1), v = u * TALK.length - k; return { k, v }; };

// ---------- 1.C.2 synthesis: two sources, one conclusion (written for Atlas; hypothetical) ----------
export const SYNTH = {
  s1: ['越来越多的城市开始建自行车专用道。', '研究发现，骑车上班的人比开车的人更少生病。'],
  s2: [['2016', 4], ['2021', 9], ['2026', 17]],   // share of commuters who cycle, %
  conclusion: '城市建自行车道，骑车上班的人越来越多，对环境和健康都有好处。',
  en: "bandar yang membina lorong basikal mempunyai lebih ramai orang berbasikal ke tempat kerja, yang membantu alam sekitar dan kesihatan",
};
export const synthU = u => ({ a: smooth(0.08, 0.3, u), b: smooth(0.3, 0.52, u), c: smooth(0.55, 0.75, u), back: smooth(0.9, 0.98, u) });

// ---------- 1.C.3 inference: a notice whose point is never said outright (written for Atlas) ----------
export const NOTICE = {
  lines: ['各位游客：', '本景区每天只接待五千名游客。', '今天的门票已经全部预订完了。', '明天的门票可以在网上预订。', '谢谢您的理解。'],
  implied: 2, said: "anda tidak boleh melawat hari ini; tempah dalam talian untuk esok",
};
export const inferU = u => ({ lit: smooth(0.1, 0.3, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.4 how a report is built: problem, cause, solution (an audio report, written for Atlas) ----------
export const BUILD = {
  script: [
    ['A', '每年春天，北方的一些城市都会遇到沙尘天气，天空变成黄色，人们出门都要戴口罩。'],
    ['A', '沙尘的一个重要原因，是城市西北边的草原和土地越来越干，风一吹，沙子就飞起来了。'],
    ['A', '为了解决这个问题，几十年来，人们在北方种了大量的树和草，建起了“绿色长城”。'],
    ['A', '专家说，这些年沙尘天气已经比以前少了，可是种树的工作还要继续下去。'],
  ],
  parts: [['问题', "masalahnya: ribut debu setiap musim bunga"], ['原因', "puncanya: padang rumput dan tanah yang kering"], ['办法', "penyelesaiannya: menanam pokok dan rumput"], ['结果', "hasilnya: ribut debu berkurangan, kerja diteruskan"]],
};
export const buildU = u => BUILD.parts.map((_, i) => smooth(0.06 + 0.2 * i, 0.18 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 connectors: 一……就……, 只要……就……, 除了……以外 ----------
export const PAIRS = [
  { a: '一', b: '就', py: "yi1 … jiu4", en: "sebaik sahaja … (maka)", s: ['风一吹', '沙子就飞起来了'] },
  { a: '只要', b: '就', py: "zhi3yao4 … jiu4", en: "asalkan … (maka)", s: ['只要大家都少用塑料袋', '河水就会更干净'] },
  { a: '除了', b: '以外', py: "chu2le5 … yi3wai4", en: "selain daripada; tambahan pula", s: ['除了熊猫', '以外，四川还有很多珍稀动物'] },
];
export const pairsU = u => ({ k: Math.min(Math.floor(u * PAIRS.length), PAIRS.length - 1), m: smooth(0.15, 0.5, u * PAIRS.length % 1) * (1 - smooth(0.88, 1, u * PAIRS.length % 1)) });

// ---------- 2.A.1 the 被 passive: the thing affected comes first ----------
// active: 大风 把 小树 吹倒了; passive: 小树 被 大风 吹倒了 (the tiles: doer, marker, thing, verb)
export const BEI = {
  words: [['大风', "angin kuat", 'doer'], ['把', 'bǎ', 'marker'], ['小树', "pokok kecil", 'thing'], ['吹倒了', "meniup tumbang", 'verb']],
  active: [0, 1, 2, 3], passive: [2, 1, 0, 3], marker: ['把', '被'],
  en: ["Angin kuat meniup pokok kecil itu sehingga tumbang.", "Pokok kecil itu ditiup tumbang oleh angin kuat."],
};
export const beiU = u => ({ move: smooth(0.15, 0.5, u), back: smooth(0.85, 0.98, u) });

// ---------- 2.D.1 a story's time words, on a time strip ----------
export const SEQ = [
  { zh: '先', py: 'xian1', en: 'first', t: 0.4 }, { zh: '然后', py: 'ran2hou4', en: 'then', t: 1.3 }, { zh: '突然', py: 'tu1ran2', en: 'suddenly', t: 2.2 },
  { zh: '没想到', py: "mei2 xiang3dao4", en: 'unexpectedly', t: 3.0 }, { zh: '后来', py: 'hou4lai2', en: "kemudian", t: 3.9 }, { zh: '最后', py: 'zui4hou4', en: "pada akhirnya", t: 4.7 },
];
export const seqU = u => SEQ.map((_, i) => smooth(0.04 + 0.13 * i, 0.12 + 0.13 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Story Narration: four pictures (a model, written for Atlas) ----------
export const STORY = {
  pictures: [
    "Seorang budak lelaki dan datuknya menanam sebatang pokok kecil di halaman; budak itu memegang penyiram.",
    "Pada waktu malam ribut bertiup; pokok kecil itu membongkok hampir ke tanah.",
    "Pada waktu pagi budak itu mengikat pokok itu pada sebatang kayu dengan tali sementara datuknya memerhati sambil tersenyum.",
    "Bertahun-tahun kemudian pokok itu tinggi; budak itu, kini seorang pemuda, duduk di bawah naungannya bersama datuknya.",
  ],
  stages: [['开头', 'beginning'], ['经过', "apa yang berlaku"], ['转折', "pusingan"], ['结尾', 'ending']],
  tree: [0.8, 0.8, 0.8, 3.4],   // the tree's height in each panel
  lean: [0, 1.1, 0.1, 0],       // and how far it bends
  model: [
    '春天的一个星期六，小明和爷爷在院子里种了一棵小树。小明先挖了一个坑，然后爷爷把小树放进去，小明给它浇了很多水。爷爷说：“好好照顾它，它会跟你一起长大。”',
    '没想到，那天晚上突然刮起了大风，还下起了大雨。小明在床上听着外面的风声，一直担心他的小树。',
    '第二天一早，他就跑到院子里，发现小树被风吹弯了，几乎碰到了地上。小明找来一根木棍，用绳子把小树绑好。爷爷在旁边看着，笑着说：“你长大了。”',
    '后来，小树一年比一年高。十年以后，小明已经上大学了。放假的时候，他最喜欢和爷爷坐在大树下聊天。他常常想：这棵树和我真的是一起长大的。',
  ],
};
export const storyU = u => STORY.pictures.map((_, i) => smooth(0.04 + 0.22 * i, 0.16 + 0.22 * i, u) * (1 - smooth(0.92, 0.99, u)));

// ---------- the Story Narration's scoring (CED pp. 115–118): 8 points ----------
export const RUBRIC = [["Perkembangan cerita", 3, "sebuah cerita lengkap yang konsisten dengan keempat-empat gambar, dengan butiran dan/atau dialog yang relevan"],
  ["Organisasi", 2, "perkembangan yang logik, permulaan, pertengahan dan pengakhiran yang jelas, pelbagai perangkai wacana"],
  ["Kawalan bahasa", 3, "pelbagai kosa kata dan struktur yang luas, tiada kesilapan yang menghalang pemahaman"]];
export const rubricU = u => RUBRIC.map((_, i) => smooth(0.06 + 0.25 * i, 0.22 + 0.25 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.B.5 typing: one pinyin, several characters; pick the one the sentence needs ----------
export const TYPE = [
  { py: 'zai4', cands: ['在', '再'], key: 1, s: '明天___见！', en: "Jumpa lagi esok!", why: "再 sekali lagi; 在 di" },
  { py: 'de5', cands: ['的', '得', '地'], key: 1, s: '他跑___很快。', en: "Dia berlari dengan pantas.", why: "得 sebelum huraian bagaimana sesuatu kata kerja dilakukan" },
  { py: 'zuo4', cands: ['做', '作', '坐'], key: 2, s: '我们___高铁去北京。', en: "Kami menaiki kereta api laju ke Beijing.", why: "坐 menaiki, duduk; 做 melakukan; 作 dalam 工作, 作业" },
  { py: 'ta1', cands: ['他', '她', '它'], key: 2, s: '小树被风吹弯了，我把___绑好了。', en: "Pokok kecil itu dibengkokkan oleh angin; saya mengikatnya.", why: "它 untuk benda atau haiwan" },
];
export const typeU = u => ({ k: Math.min(Math.floor(u * TYPE.length), TYPE.length - 1), pick: smooth(0.35, 0.55, u * TYPE.length % 1) * (1 - smooth(0.9, 1, u * TYPE.length % 1)) });

// ---------- the whole exam (CED p. 101, as corrected August 2026) ----------
// source (Bluebook from May 2027): https://apcentral.collegeboard.org/courses/ap-chinese-language-and-culture/exam
export const EXAM = [
  { q: "Pembentangan Projek", sec: 'I', share: 20 }, { q: "Soal Jawab Projek", sec: 'I', share: 15 }, { q: "Penceritaan Kisah", sec: 'I', share: 7.5 },
  { q: "Balasan E-mel", sec: 'I', share: 7.5 }, { q: "Mendengar", sec: 'II', share: 25 }, { q: "Bacaan", sec: 'II', share: 25 },
];
export const MC = { listening: { n: 25, minutes: 25 }, reading: { n: 30, minutes: 40 } };
export const examU = u => EXAM.map((_, i) => smooth(0.05 + 0.14 * i, 0.15 + 0.14 * i, u) * (1 - smooth(0.92, 0.98, u)));
