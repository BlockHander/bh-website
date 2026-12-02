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
  { name: "China continental", zh: '中国大陆', has: ['China'], script: 'simplified' },
  { name: "Malásia", zh: '马来西亚', has: ["Malásia"], script: 'simplified' },
  { name: "Taiwan", zh: '台湾', has: ["Taiwan"], script: 'traditional' },
  { name: "Hong Kong", zh: '香港', has: ["Hong Kong"], script: 'traditional' },
];
export const mapU = u => SCRIPTS.map((_, i) => smooth(0.05 + 0.18 * i, 0.15 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
// the CED's essential questions for the unit (p. 33), in its own Chinese
export const ESSENTIAL = [
  ['语言和文化是怎样互相影响的？', "Como a língua e a cultura se influenciam?"],
  ['语言和文化是怎样随着时间变化的？', "Como a língua e a cultura evoluem com o tempo?"],
  ['科技是怎样影响语言和文化的？', "Como a tecnologia influencia a língua e a cultura?"],
];
// the 1988 list of common characters (现代汉语常用字表): 2,500 common and 1,000 less common; the Kangxi Dictionary's 214 radicals
export const COMMON = { common: 2500, less: 1000, radicals: 214 };

// ---------- 2.B.5 compound ideographs: two meanings make a third ----------
export const IDEO = [
  { parts: ['女', '子'], glosses: ['woman', 'child'], ch: '好', py: 'hao3', en: 'good' },
  { parts: ['日', '月'], glosses: ['sun', 'moon'], ch: '明', py: 'ming2', en: 'bright' },
  { parts: ['亻', '木'], glosses: ['person', 'tree'], ch: '休', py: 'xiu1', en: "descansar" },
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
  { rad: '讠', radEn: 'speech', ch: '请', py: 'qing3', en: "convidar; por favor" },
  { rad: '忄', radEn: 'heart', ch: '情', py: 'qing2', en: 'feeling' },
] };

// ---------- 2.B.5 simplified and traditional: a component simplified once changes every character it is in ----------
export const SIMP = [
  { trad: '言', simp: '讠', en: 'speech', eg: [['說', '说', 'shuo1', "falar"], ['語', '语', 'yu3', 'language']] },
  { trad: '門', simp: '门', en: 'door', eg: [['問', '问', 'wen4', "perguntar"], ['們', '们', 'men5', "sufixo de plural"]] },
  { trad: '馬', simp: '马', en: 'horse', eg: [['媽', '妈', 'ma1', 'mother'], ['嗎', '吗', 'ma5', "partícula interrogativa"]] },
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
export const INPUT = { py: 'qing', cands: ['青', '请', '清', '情', '晴'], want: 1, word: '请问', wordEn: "com licença (posso perguntar)" };
export const inputU = u => ({ type: smooth(0.05, 0.3, u), pick: smooth(0.45, 0.65, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.4 register: 你 and 您, and the titles that go with them ----------
export const REG = [
  { to: "um colega de classe", zh: '小王，你好！', gap: 2.4, formal: false },
  { to: "a mãe de um amigo", zh: '阿姨，您好！', gap: 6, formal: true },
  { to: "seu professor", zh: '王老师，您好！', gap: 7.5, formal: true },
  { to: "um primo mais novo", zh: '表妹，你好！', gap: 2.4, formal: false },
];
export const TITLES = [['老师', 'lao3shi1', "professor (também qualquer pessoa mais velha como um professor)"], ['先生', 'xian1sheng5', 'Mr.'], ['女士', 'nv3shi4', 'Ms.'], ['阿姨', 'a1yi2', "tia: uma mulher da idade dos seus pais"],
  ['叔叔', 'shu1shu5', "tio: um homem da idade dos seus pais"], ['校长', 'xiao4zhang3', 'principal']];

// ---------- 2.A.3 成语: four-character idioms, character by character ----------
export const IDIOMS = [
  { zh: '守株待兔', py: "shou3 zhu1 dai4 tu4", gl: ['guard', "toco de árvore", "esperar", 'hare'], en: "esperar a sorte em vez de trabalhar; agarrar-se ao que funcionou uma vez", src: 'Han Feizi: a farmer saw a hare break its neck on a stump, left his plough and waited by the stump for another' },
  { zh: '画蛇添足', py: "hua4 she2 tian1 zu2", gl: ['draw', 'snake', 'add', 'feet'], en: "estragar algo por exagerar", src: 'Zhanguo ce: in a race to draw a snake, the man who finished first added feet, and lost the wine' },
  { zh: '一举两得', py: "yi4 ju3 liang3 de2", gl: ['one', 'act', 'two', 'gains'], en: "ganhar duas coisas com um só ato", src: '' },
  { zh: '入乡随俗', py: "ru4 xiang1 sui2 su2", gl: ['enter', 'village', 'follow', 'customs'], en: "ao chegar a um lugar novo, siga seus costumes", src: '' },
];

// ---------- 2.B.5 punctuation: the full-width marks, in one sentence ----------
export const PUNCT = {
  tokens: ['我最喜欢', '《', '西游记', '》', '、', '《', '红楼梦', '》', '和', '《', '水浒传', '》', '。'],
  marks: { '《': ['书名号', 'shu1ming2hao4', "sinais de título: em torno do título de um livro, filme ou canção"], '》': ['书名号', 'shu1ming2hao4', "sinais de título"],
    '、': ['顿号', 'dun4hao4', "a vírgula de enumeração: entre os itens de uma lista"], '。': ['句号', 'ju4hao4', "o ponto final: um pequeno círculo"] },
  order: ['《', '、', '。'],
};
export const LIST = [['，', '逗号', "vírgula, entre orações"], ['、', '顿号', "vírgula de enumeração, entre os itens de uma lista"], ['。', '句号', "ponto final"], ['？', '问号', "ponto de interrogação"], ['！', '感叹号', "ponto de exclamação"],
  ['“”', '引号', "aspas (Taiwan e Hong Kong escrevem 「」)"], ['《》', '书名号', "sinais de título"], ['：', '冒号', "dois-pontos, também depois da saudação de um e-mail"]];

// ---------- 2.A.4 / 2.D.1 the email: its parts, in order ----------
export const EMAIL = [
  { part: 'greeting', zh: '王老师：', en: "o nome ou título, depois dois-pontos, numa linha própria" },
  { part: 'opening', zh: '您好！', en: "您 para um professor ou uma pessoa mais velha, 你 para um amigo" },
  { part: 'body', zh: '谢谢您的邮件。……', en: "responda a todas as perguntas feitas, com detalhes" },
  { part: 'closing', zh: "此致　敬礼", en: "此致 敬礼 para um professor (formal); 祝好 ou 祝你快乐 para um amigo" },
  { part: 'signature', zh: "学生 马克", en: "seu nome, com o seu grau de relação se for formal" },
];
export const emailU = u => EMAIL.map((_, i) => smooth(0.06 + 0.15 * i, 0.16 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the exam's writing section (CED pp. 101, 103, 115–122) ----------
export const WRITING = { minutes: 30, story: { points: 8, weight: 7.5, rows: [["Desenvolvimento da narrativa", 3], ["Organização", 2], ["Controle da língua", 3]] },
  email: { points: 8, weight: 7.5, rows: [["Desenvolvimento da mensagem", 3], ["Organização", 2], ["Controle da língua", 3]] } };
export const writeU = u => [0, 1, 2, 3].map(i => smooth(0.06 + 0.14 * i, 0.16 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
