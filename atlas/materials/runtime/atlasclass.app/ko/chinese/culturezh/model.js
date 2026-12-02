// Language and culture (CED Unit 2, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives and task types are its own (pp. 17–18, 33–44); the ad, the column, the conversation, the
// report and the emails are written for Atlas and hypothetical, and the pages say so. Character facts (components,
// simplified forms, readings) are those of standard dictionaries (现代汉语词典; the 1964 General List of Simplified
// Characters); the two idioms' sources are the Han Feizi (五蠹) and the Zhanguo ce (齐策). Chinese is written once, in
// simplified characters; ../hant.js gives the traditional. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 18, build: 18, sound: 20, simp: 18, read: 16, door: 16, input: 15, register: 16, idiom: 24, punct: 18, email: 20, write: 16 };
export const STILL = { map: 12, build: 4.5, sound: 3, simp: 4, read: 9, door: 12, input: 12, register: 12, idiom: 4, punct: 10, email: 14, write: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the opener: where each script is written (names as world/geo.js has them; Singapore and Macau are too small
// for this map's tiles). Simplified: the PRC's scheme of 1956 and General List of 1964, adopted by Singapore (1969–76)
// and Malaysia's Chinese schools; traditional: Taiwan, Hong Kong, Macau.
export const SCRIPTS = [
  { name: "중국 본토", zh: '中国大陆', has: ['China'], script: 'simplified' },
  { name: "말레이시아", zh: '马来西亚', has: ["말레이시아"], script: 'simplified' },
  { name: "타이완", zh: '台湾', has: ["타이완"], script: 'traditional' },
  { name: "홍콩", zh: '香港', has: ["홍콩"], script: 'traditional' },
];
export const mapU = u => SCRIPTS.map((_, i) => smooth(0.05 + 0.18 * i, 0.15 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
// the CED's essential questions for the unit (p. 33), in its own Chinese
export const ESSENTIAL = [
  ['语言和文化是怎样互相影响的？', "언어와 문화는 어떻게 서로에게 영향을 주는가?"],
  ['语言和文化是怎样随着时间变化的？', "언어와 문화는 시간이 흐르며 어떻게 변하는가?"],
  ['科技是怎样影响语言和文化的？', "기술은 언어와 문화에 어떤 영향을 주는가?"],
];
// the 1988 list of common characters (现代汉语常用字表): 2,500 common and 1,000 less common; the Kangxi Dictionary's 214 radicals
export const COMMON = { common: 2500, less: 1000, radicals: 214 };

// ---------- 2.B.5 compound ideographs: two meanings make a third ----------
export const IDEO = [
  { parts: ['女', '子'], glosses: ['woman', 'child'], ch: '好', py: 'hao3', en: 'good' },
  { parts: ['日', '月'], glosses: ['sun', 'moon'], ch: '明', py: 'ming2', en: 'bright' },
  { parts: ['亻', '木'], glosses: ['person', 'tree'], ch: '休', py: 'xiu1', en: "쉬다" },
];
export const buildU = u => ({ join: smooth(0.15, 0.5, u), back: smooth(0.88, 1, u) });

// ---------- 2.B.5 semantic-phonetic compounds: a meaning part (the radical) and a sound part ----------
// 妈 and 河 first, then the 青 family: one sound part, four radicals, four words
export const PHONO = [
  { rad: '女', radEn: 'woman', snd: '马', sndPy: 'ma3', ch: '妈', py: 'ma1', en: 'mother' },
  { rad: '氵', radEn: 'water', snd: '可', sndPy: 'ke3', ch: '河', py: 'he2', en: 'river' },
];
export const QING = { snd: '青', py: 'qing1', rows: [
  { rad: '氵', radEn: 'water', ch: '清', py: 'qing1', en: 'clear' },
  { rad: '日', radEn: 'sun', ch: '晴', py: 'qing2', en: 'sunny' },
  { rad: '讠', radEn: 'speech', ch: '请', py: 'qing3', en: "청하다; 부디" },
  { rad: '忄', radEn: 'heart', ch: '情', py: 'qing2', en: 'feeling' },
] };

// ---------- 2.B.5 simplified and traditional: a component simplified once changes every character it is in ----------
export const SIMP = [
  { trad: '言', simp: '讠', en: 'speech', eg: [['說', '说', 'shuo1', "말하다"], ['語', '语', 'yu3', 'language']] },
  { trad: '門', simp: '门', en: 'door', eg: [['問', '问', 'wen4', "묻다"], ['們', '们', 'men5', "복수 접미사"]] },
  { trad: '馬', simp: '马', en: 'horse', eg: [['媽', '妈', 'ma1', 'mother'], ['嗎', '吗', 'ma5', "의문 조사"]] },
];
export const simpU = u => ({ k: Math.min(Math.floor(u * 3), 2), m: smooth(0.2, 0.5, u * 3 % 1) * (1 - smooth(0.88, 1, u * 3 % 1)) });

// ---------- 1.B.2 promotional material (written for Atlas; the camp is hypothetical) ----------
export const AD = {
  lines: [
    '寻根中文夏令营',
    '你是在海外长大的华裔青少年吗？想更了解爸爸妈妈的家乡吗？',
    '七月十日到七月三十日，在杭州学中文、练书法、包粽子、学太极拳。',
    '适合十三到十七岁、会说一点儿中文的学生。',
    '费用：每人八千元，包括住宿和三餐，不包括机票。',
    '报名截止日期：五月一日。名额有限，欲报从速！',
  ],
  audience: [1, 3], fee: 8000, ages: [13, 17],
};
// ---------- 1.B.3 an opinion column (written for Atlas) ----------
export const COLUMN = {
  title: "网络用语，该不该进课堂？",
  lines: [
    '现在的年轻人说话，离不开网络用语。',
    '“点赞”“打卡”这些词，十年前很少有人用，今天连爷爷奶奶都会说。',
    '有些家长担心，孩子习惯了网络语言，作文也写得越来越随便。',
    '我却不这么看。',
    '语言本来就是活的，每个时代都有自己的新词。',
    '只要学生知道什么场合用什么语言，网络用语也可以让中文更有活力。',
  ],
  other: [2], own: [3, 4, 5],
};
export const readU = u => ({ a: smooth(0.06, 0.2, u), b: smooth(0.3, 0.5, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.3 a conversation (written for Atlas): two students and the Spring Festival couplets ----------
export const TALK = [
  ['A', '马克，下个星期就是春节了，你会写春联吗？'],
  ['B', '我在书法课上学过一点儿，可是写得不好看。'],
  ['A', '没关系，我奶奶说，春联最重要的是心意。你来我家，我们一起写吧。'],
  ['B', '太好了！我还想问你，为什么有的人把“福”字倒着贴？'],
  ['A', '因为“倒”和“到”的发音一样，“福倒了”听起来就是“福到了”。'],
  ['B', '原来是这样！那我也要在房间门上贴一个。'],
];
export const doorU = u => ({ strips: smooth(0.05, 0.3, u), fu: smooth(0.45, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 1.B.3 an audio report (written for Atlas; the survey is hypothetical): typing and forgetting characters ----------
export const REPORT = [
  ['A', '现在很多人用手机和电脑写字，常常用拼音输入法：先打出拼音，再从几个汉字里选一个。'],
  ['A', '一项对五百名大学生的调查发现，超过一半的人遇到过“提笔忘字”的情况：拿起笔来，却想不起一个常用字怎么写。'],
  ['B', '我就是这样。上个星期给奶奶写贺卡，有一个很简单的字，我怎么也想不起来。'],
  ['A', '不过，也有老师认为不必太担心。她说，只要多读多写，手写的能力很快就能恢复。'],
];
// the pinyin input figure: typing qing, the candidates, and the one wanted
export const INPUT = { py: 'qing', cands: ['青', '请', '清', '情', '晴'], want: 1, word: '请问', wordEn: "실례합니다(여쭤봐도 될까요)" };
export const inputU = u => ({ type: smooth(0.05, 0.3, u), pick: smooth(0.45, 0.65, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.4 register: 你 and 您, and the titles that go with them ----------
export const REG = [
  { to: "반 친구", zh: '小王，你好！', gap: 2.4, formal: false },
  { to: "친구의 어머니", zh: '阿姨，您好！', gap: 6, formal: true },
  { to: "선생님", zh: '王老师，您好！', gap: 7.5, formal: true },
  { to: "어린 사촌", zh: '表妹，你好！', gap: 2.4, formal: false },
];
export const TITLES = [['老师', 'lao3shi1', "선생님(선생님 같은 어른도 포함)"], ['先生', 'xian1sheng5', 'Mr.'], ['女士', 'nv3shi4', 'Ms.'], ['阿姨', 'a1yi2', "아주머니: 부모님 나이대의 여성"],
  ['叔叔', 'shu1shu5', "아저씨: 부모님 나이대의 남성"], ['校长', 'xiao4zhang3', 'principal']];

// ---------- 2.A.3 成语: four-character idioms, character by character ----------
export const IDIOMS = [
  { zh: '守株待兔', py: "shou3 zhu1 dai4 tu4", gl: ['guard', "나무 그루터기", "기다리다", 'hare'], en: "일은 하지 않고 운을 기다리다; 한 번 통했던 것에 매달리다", src: 'Han Feizi: a farmer saw a hare break its neck on a stump, left his plough and waited by the stump for another' },
  { zh: '画蛇添足', py: "hua4 she2 tian1 zu2", gl: ['draw', 'snake', 'add', 'feet'], en: "지나치게 해서 일을 망치다", src: 'Zhanguo ce: in a race to draw a snake, the man who finished first added feet, and lost the wine' },
  { zh: '一举两得', py: "yi4 ju3 liang3 de2", gl: ['one', 'act', 'two', 'gains'], en: "한 번의 행동으로 두 가지를 얻다", src: '' },
  { zh: '入乡随俗', py: "ru4 xiang1 sui2 su2", gl: ['enter', 'village', 'follow', 'customs'], en: "새로운 곳에 가면 그곳의 풍속을 따르다", src: '' },
];

// ---------- 2.B.5 punctuation: the full-width marks, in one sentence ----------
export const PUNCT = {
  tokens: ['我最喜欢', '《', '西游记', '》', '、', '《', '红楼梦', '》', '和', '《', '水浒传', '》', '。'],
  marks: { '《': ['书名号', 'shu1ming2hao4', "서명호: 책, 영화, 노래 제목을 감싼다"], '》': ['书名号', 'shu1ming2hao4', "서명호"],
    '、': ['顿号', 'dun4hao4', "모점: 목록의 항목 사이"], '。': ['句号', 'ju4hao4', "마침표: 작은 동그라미"] },
  order: ['《', '、', '。'],
};
export const LIST = [['，', '逗号', "쉼표, 절과 절 사이"], ['、', '顿号', "모점(頓號), 나열하는 항목 사이"], ['。', '句号', "마침표"], ['？', '问号', "물음표"], ['！', '感叹号', "느낌표"],
  ['“”', '引号', "따옴표(타이완과 홍콩은 「」를 쓴다)"], ['《》', '书名号', "서명호"], ['：', '冒号', "쌍점, 이메일의 인사말 뒤에도 쓴다"]];

// ---------- 2.A.4 / 2.D.1 the email: its parts, in order ----------
export const EMAIL = [
  { part: 'greeting', zh: '王老师：', en: "이름이나 호칭, 그다음 쌍점, 한 줄로" },
  { part: 'opening', zh: '您好！', en: "선생님이나 어른께는 您, 친구에게는 你" },
  { part: 'body', zh: '谢谢您的邮件。……', en: "묻는 것에 모두, 세부 사항과 함께 답한다" },
  { part: 'closing', zh: "此致　敬礼", en: "선생님께는 此致 敬礼(격식); 친구에게는 祝好 또는 祝你快乐" },
  { part: 'signature', zh: "学生 马克", en: "이름, 격식을 차릴 때는 관계도 함께" },
];
export const emailU = u => EMAIL.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the exam's writing section (CED pp. 101, 103, 115–122) ----------
export const WRITING = { minutes: 30, story: { points: 8, weight: 7.5, rows: [["서사 전개", 3], ["조직", 2], ["언어 통제", 3]] },
  email: { points: 8, weight: 7.5, rows: [["내용 전개", 3], ["조직", 2], ["언어 통제", 3]] } };
export const writeU = u => [0, 1, 2, 3].map(i => smooth(0.06 + 0.14 * i, 0.16 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
