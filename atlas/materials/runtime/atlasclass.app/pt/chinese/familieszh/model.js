// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives and task types are its own (pp. 6, 11, 17–18, 23–24, 101–104); the letter, the
// announcement, the radio report, the survey and the family are written for Atlas and hypothetical, and the pages say so.
// Chinese is written once, in simplified characters; ../hant.js gives the traditional. Tones are Chao's five-level pitch
// numbers (1 lowest, 5 highest), the standard description of Mandarin's tones. Each scene reads one clock (seconds);
// with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, guide: 20, chart: 16, tones: 20, sandhi: 18, kin: 21, measure: 20, order: 16, circ: 16, qa: 20, sets: 16 };
export const STILL = { map: 19, ppp: 11, read: 9, guide: 15, chart: 12, tones: 13, sandhi: 4, kin: 9, measure: 6, order: 10, circ: 11, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the course (CED pp. 6, 11–13, 101) ----------
export const UNITS = ["Famílias e Comunidades", "Língua e Cultura", "Arte e Criatividade", "Ciência e Tecnologia", "Vida Contemporânea", "Contextos Globais"];
export const MODES = [
  { name: "Interpretativo", does: "entender o que você lê e ouve: artigos, e-mails, anúncios, histórias, gráficos, relatos, conversas" },
  { name: "Interpessoal", does: "trocar com alguém: no exame, as Perguntas e Respostas do Projeto (faladas) e a Resposta de E-mail (escrita)" },
  { name: "Apresentacional", does: "falar ou escrever para um público: a Apresentação do Projeto e a Narração de História" },
];
// where Mandarin is an official language, by its local name, and where it is a large community's language; names as
// world/geo.js has them (Hong Kong and Macau are inside China's tiles on this map)
export const PLACES = [
  { name: 'China', zh: '中国', says: '普通话', py: 'Pu3tong1hua4', en: "a fala comum", has: ['China'], official: true, script: 'simplified' },
  { name: "Taiwan", zh: '台湾', says: '国语', py: 'Guo2yu3', en: "a língua nacional", has: ["Taiwan"], official: true, script: 'traditional' },
  { name: "Singapura", zh: '新加坡', says: '华语', py: 'Hua2yu3', en: "a língua chinesa", has: ["Singapura"], official: true, script: 'simplified' },
  { name: "Malásia", zh: '马来西亚', says: '华语', py: 'Hua2yu3', en: "a língua chinesa", has: ["Malásia"], official: false, script: 'simplified' },
];
export const mapU = u => PLACES.map((_, i) => smooth(0.05 + 0.16 * i, 0.15 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const placeNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
// the two writing systems and the romanization (dates: the PRC's first simplification scheme, 1956; Hanyu Pinyin, 1958)
export const SCRIPTS = { simplified: 1956, pinyin: 1958 };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example: the New Year's Eve dinner ----------
export const PPP = [
  { key: 'product', name: "Produto", zh: '产品', def: "um artefato tangível ou intangível: roupas, ferramentas, comida, monumentos, obras de arte, histórias", eg: "os pratos do jantar de reencontro: dumplings e um peixe inteiro" },
  { key: 'practice', name: "Praticar", zh: '习俗', def: "um padrão de comportamento social: como as pessoas se cumprimentam, convivem ou celebram feriados", eg: "voltar para casa na véspera de Ano-Novo, por mais longe que seja, para comer junto a uma mesa redonda" },
  { key: 'perspective', name: "Perspectiva", zh: '观念', def: "os valores, crenças e atitudes que informam os produtos e as práticas", eg: "uma família deve estar junta (团圆) na virada do ano" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 correspondence: an email, written for Atlas (the people are hypothetical) ----------
export const LETTER = {
  from: '林小雨', to: '大卫', subject: '奶奶的生日',
  lines: [
    '这个星期六是我奶奶的八十岁生日，我们全家要在她家给她过生日。',
    '我想请你一起来，因为奶奶一直很想见见我的美国朋友。',
    '那天中午，我爸爸、叔叔和姑姑都会带着家人来，一共有十几个人。',
    '我妈妈和婶婶一早就开始包饺子，我负责去买蛋糕。',
    '吃饭的时候，大家会一起吃长寿面，祝奶奶健康长寿。',
    '奶奶家离地铁站不远，坐二号线到人民公园站就到了。',
    '如果你能来，请在星期四以前告诉我。',
  ],
  main: 1, details: [2, 3, 4, 5],
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 instructional guidance: a community center's recorded instructions (written for Atlas) ----------
export const GUIDE = {
  script: [
    ['A', '各位居民，大家好！今年的中秋晚会九月二十五号晚上在社区中心举行，欢迎全家一起参加。'],
    ['A', '想参加的居民，请先在社区网站上报名，写清楚家里有几个人参加。'],
    ['A', '报名以后，请在星期三以前到一楼服务台交费，每个家庭二十块钱。'],
    ['A', '晚会当天，请六点以前到社区中心二楼的大厅。'],
    ['A', '每个家庭请带一个家乡菜，和邻居们一起分享。月饼和水果由社区准备。'],
  ],
  // the steps the figure deals out, in order, with what each says
  steps: [['上网报名', "inscreva-se no site"], ['星期三以前交费', "pague até quarta-feira"], ['六点以前到二楼', "chegue ao 2.º andar até as seis"], ['带一个家乡菜', "leve um prato de casa"]],
  fee: 20,
};
export const guideU = u => [0, 1, 2, 3].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.1 audio and chart: a survey of 600 families in Chengdu, and a radio report on it (both hypothetical) ----------
export const SURVEY = {
  title: "周末家庭活动", n: 600, place: "uma pesquisa com 600 famílias de Chengdu (hipotética)",
  rows: [['一起吃饭', "comer juntos", 68], ['看望老人', "visitar parentes mais velhos", 47], ['逛公园', "ir a um parque", 35], ['运动', 'exercise', 22], ['参加社区活动', "atividades comunitárias", 16]],
};
export const REPORT = [
  ['A', '听众朋友们好。最近一项调查访问了成都的六百个家庭，问他们周末最常和家人做什么。'],
  ['A', '结果显示，三分之二以上的家庭会一起吃饭，将近一半的家庭会去看望老人。'],
  ['B', '我们家每个星期天都回爷爷奶奶家吃饭，这是我们家的老规矩。'],
  ['A', '不过，参加社区活动的家庭比较少，还不到五分之一。'],
  ['B', '平时上班太忙了，周末我们只想跟自己家人在一起。'],
];
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 4;   // the row the report singles out: community activities, under a fifth

// ---------- 2.B.3 the four tones as pitch contours, Chao's numbers (1 low, 5 high) over the syllable's time 0..1 ----------
// tone 1 high level (55), 2 rising (35), 3 low dipping (214), 4 falling (51); the neutral tone is short, its pitch set
// by the syllable before it (after a first tone, about 2).
export const TONE = [
  t => 5,
  t => 3 + 2 * smooth(0.1, 1, t),
  t => 2 - 5.5 * t + 7.5 * t * t,   // through (0, 2), (0.4, 1), (1, 4): Chao's 214
  t => 5 - 4 * smooth(0, 1, t) ,
];
export const NEUTRAL = 2;
export const MA = [
  { zh: '妈', py: 'ma1', en: 'mother', tone: 1, chao: '55' },
  { zh: '麻', py: 'ma2', en: "cânhamo; dormente", tone: 2, chao: '35' },
  { zh: '马', py: 'ma3', en: 'horse', tone: 3, chao: '214' },
  { zh: '骂', py: 'ma4', en: "repreender", tone: 4, chao: '51' },
  { zh: '吗', py: 'ma5', en: "a partícula interrogativa", tone: 0, chao: 'short' },
];
// each syllable sits in its own slot on the board: x from slot * SLOT to slot * SLOT + 1
export const SLOT = 1.35;

// ---------- 2.B.3 tone changes (sandhi): what the syllable is written as, and what is said ----------
// each: the two syllables, their written tones, and the first syllable's spoken tone
export const SANDHI = [
  { zh: ['你', '好'], py: ['ni3', 'hao3'], said: "ni2 hao3", tones: [3, 3], to: 2, rule: "um terceiro tom antes de outro terceiro tom é dito como segundo tom" },
  { zh: ['不', '是'], py: ['bu4', 'shi4'], said: "bu2 shi4", tones: [4, 4], to: 2, rule: "不 (bù) antes de um quarto tom é dito bú" },
  { zh: ['一', '起'], py: ['yi1', 'qi3'], said: "yi4 qi3", tones: [1, 3], to: 4, rule: "一 (yī) antes de um primeiro, segundo ou terceiro tom é dito yì" },
];
export const sandhiU = u => ({ k: Math.min(Math.floor(u * 3), 2), m: smooth(0.35, 0.65, u * 3 % 1) * (1 - smooth(0.9, 1, u * 3 % 1)) });

// ---------- 2.A.2 a family in three generations: Chinese names the side and the age ----------
// x, gen (0 grandparents, 1 parents and their siblings, 2 children); side: f father's, m mother's
export const KIN = [
  { key: 'yeye', zh: '爷爷', py: 'ye2ye5', en: "pai do pai", x: -4.8, gen: 0 }, { key: 'nainai', zh: '奶奶', py: 'nai3nai5', en: "mãe do pai", x: -2.4, gen: 0 },
  { key: 'waigong', zh: '外公', py: 'wai4gong1', en: "pai da mãe", x: 2.4, gen: 0 }, { key: 'waipo', zh: '外婆', py: 'wai4po2', en: "mãe da mãe", x: 4.8, gen: 0 },
  { key: 'shushu', zh: '叔叔', py: 'shu1shu5', en: "irmão mais novo do pai", x: -5.4, gen: 1 }, { key: 'baba', zh: '爸爸', py: 'ba4ba5', en: 'father', x: -1.8, gen: 1 },
  { key: 'mama', zh: '妈妈', py: 'ma1ma5', en: 'mother', x: 1.8, gen: 1 }, { key: 'jiujiu', zh: '舅舅', py: 'jiu4jiu5', en: "irmão da mãe", x: 5.4, gen: 1 },
  { key: 'tangge', zh: '堂哥', py: 'tang2ge1', en: "primo mais velho, do lado do pai", x: -5.4, gen: 2 }, { key: 'jiejie', zh: '姐姐', py: 'jie3jie5', en: "irmã mais velha", x: -2.4, gen: 2 },
  { key: 'wo', zh: '我', py: 'wo3', en: 'me', x: 0, gen: 2 }, { key: 'biaomei', zh: '表妹', py: 'biao3mei4', en: "prima mais nova, do lado da mãe", x: 5.4, gen: 2 },
];
export const TIES = [['yeye', 'nainai'], ['waigong', 'waipo'], ['baba', 'mama'], ['nainai', 'baba'], ['nainai', 'shushu'], ['waipo', 'mama'], ['waipo', 'jiujiu'],
  ['baba', 'wo'], ['baba', 'jiejie'], ['shushu', 'tangge'], ['jiujiu', 'biaomei']];
export const WALK = ['jiejie', 'nainai', 'waigong', 'shushu', 'jiujiu', 'tangge', 'biaomei'];
export const MORE = [['伯伯', 'bo2bo5', "irmão mais velho do pai"], ['姑姑', 'gu1gu5', "irmã do pai"], ['阿姨', 'a1yi2', "irmã da mãe (também qualquer mulher da idade de um dos pais)"],
  ['哥哥', 'ge1ge5', "irmão mais velho"], ['弟弟', 'di4di5', "irmão mais novo"], ['妹妹', 'mei4mei5', "irmã mais nova"]];

// ---------- 2.A.1 measure words: number + measure word + noun ----------
export const MEASURE = [
  { n: '三', m: '口', noun: '人', py: "san1 kou3 ren2", en: "três (membros da família)", why: "口 (boca): as pessoas de uma casa" },
  { n: '两', m: '本', noun: '书', py: "liang3 ben3 shu1", en: "dois livros", why: "本: volumes encadernados; e 两, não 二, antes de um classificador" },
  { n: '一', m: '只', noun: '猫', py: "yi4 zhi1 mao1", en: "um gato", why: "只: a maioria dos animais" },
  { n: '四', m: '张', noun: '照片', py: "si4 zhang1 zhao4pian4", en: "quatro fotos", why: "张: coisas planas (papel, mesas, ingressos, rostos)" },
  { n: '五', m: '个', noun: '朋友', py: "wu3 ge5 peng2you5", en: "cinco amigos", why: "个: o classificador geral, para pessoas e muito mais" },
];
export const measureU = u => ({ swap: smooth(0.05, 0.25, u), back: smooth(0.88, 1, u) });

// ---------- 2.A.1 word order: subject, time, place, manner, then the verb ----------
// the tiles in English's order first; the time, place and company move in front of the verb
export const ORDER = {
  words: [['我', 'I', 'subject'], ['吃饭', 'eat', 'verb'], ['跟奶奶', "com a vovó", "com quem"], ['在家', "em casa", 'place'], ['每天晚上', "toda noite", 'time']],
  english: [0, 1, 2, 3, 4], chinese: [0, 4, 3, 2, 1],
  topic: ['饺子', '我最喜欢吃'],
};
export const orderU = u => ({ move: smooth(0.15, 0.55, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ['过年的时候', '奶奶给了我'], missing: '红包', fill: ['一个', '里面放着钱的', '红信封'], en: "um envelope vermelho com dinheiro dentro" };
export const FRAMES = [
  ['一种……的东西', "um tipo de coisa que…"], ['就是……', "que é…; quero dizer…"], ['用来……的', "usado para…"],
  ['跟……差不多，可是……', "mais ou menos igual a…, mas…"], ['……的人', "uma pessoa que…"], ['……的地方', "um lugar onde…"],
];
export const circU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- the Project Q&A (CED p. 103): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', '谢谢你的报告。下面我想问你几个问题。']],
  qs: [
    [['A', '你为什么选择春节团圆这个话题？']],
    [['A', '在你的研究中，哪个资料对你的帮助最大？为什么？']],
    [['A', '你们社区过节的方式和你研究的有什么相同和不同？']],
    [['A', '如果有机会去那里过春节，你最想做什么？']],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 104) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 25 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["Áudio e Gráfico", "Relato em Áudio", "Conversa", "Orientações", "Apresentação"], readTypes: ["Artigo", "Artigo e Gráfico", "Correspondência", "Texto Literário", "Material Promocional"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
