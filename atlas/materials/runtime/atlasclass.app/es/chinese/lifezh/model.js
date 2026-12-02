// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// learning objectives, task types and advice are its own (Unit 5 opener and its Areas of Challenge, pp. 71–73; Project
// Q&A scoring, pp. 131–139); the story, the email, the scripts and the survey are written for Atlas and hypothetical,
// and the pages say so. Dates on the opener's strip are public record. Chinese is written once, in simplified
// characters; ../hant.js gives the traditional. Each scene reads one clock (seconds); with reduced motion each holds its
// own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { years: 20, ppp: 15, story: 16, mail: 16, chart: 16, guide: 20, dance: 16, aspect: 18, compare: 18, de: 20, qa: 20, speak: 20 };
export const STILL = { years: 17, ppp: 11, story: 10, mail: 10, chart: 12, guide: 15, dance: 4, aspect: 11, compare: 4, de: 3, qa: 9, speak: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the opener: twenty years on a strip (essential question: how has contemporary life changed in the last 20 years?) ----------
// source: https://en.wikipedia.org/wiki/Beijing%E2%80%93Tianjin_intercity_railway (opened 1 Aug 2008, designed for 350 km/h); https://en.wikipedia.org/wiki/WeChat (21 Jan 2011)
export const YEARS = { from: 2006, to: 2026 };
export const EVENTS = [
  { y: 2008.6, zh: '北京奥运会', en: "los Juegos Olímpicos de Verano de Pekín (agosto de 2008)" },
  { y: 2008.58, zh: '京津城际铁路', en: "la línea interurbana Pekín–Tianjin, la primera línea de China construida para 350 km/h (agosto de 2008)", up: true },
  { y: 2011.05, zh: '微信', en: "WeChat, la aplicación de mensajería (enero de 2011)" },
  { y: 2022.1, zh: '北京冬奥会', en: "los Juegos Olímpicos de Invierno de Pekín (febrero de 2022)" },
];
export const yearsU = u => EVENTS.map((_, i) => smooth(0.06 + 0.18 * i, 0.16 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const EQ = ['现代生活在过去二十年中有什么变化？', '文化价值以及传统对现在的生活有什么影响？', '是什么影响了人们对现代生活中重要事物的看法？'];

// ---------- 3.A.1 the gaokao: product, practice, perspective ----------
export const PPP = [
  { key: 'product', name: "Producto", zh: '高考试卷', py: "gao1kao3 shi4juan4", eg: "el propio examen nacional de ingreso a la universidad, que se presenta desde el 7 de junio de cada año" },
  { key: 'practice', name: "Práctica", zh: '全社会帮考生', py: "quan2 she4hui4 bang1 kao3sheng1", eg: "ciudades enteras que ayudan a los candidatos: calles silenciosas cerca de los sitios de examen, conductores a los que se pide no tocar la bocina, viajes gratis en taxi que ofrecen algunos conductores" },
  { key: 'perspective', name: "Perspectiva", zh: '重视教育', py: "zhong4shi4 jiao4yu4", eg: "la educación se valora como el camino a un mejor futuro para toda la familia" },
];
export const GAOKAO = { day: "7 de junio" };
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.3 inference from a literary text (written for Atlas) ----------
export const STORY = {
  title: "饺子",
  lines: [
    '每年春节，外婆都会包很多很多饺子，多得吃不完。',
    '她一边包，一边看墙上的钟，好像在等什么人。',
    '今年，饺子还是包了那么多，可是外婆包得很慢。',
    '晚上九点，门铃响了。外婆放下手里的饺子，跑得比谁都快。',
    '门口站着的是舅舅，他在国外工作，已经三年没回家了。',
    '外婆什么也没说，只是转身去厨房，又包起了饺子。',
  ],
  clue: [1, 3], infer: 5,
  // what the reader is to infer, and from what
  meaning: "La abuela hace tantos dumplings porque siempre está esperando que su hijo vuelva a casa; hacer más para él dice lo que ella no dice en voz alta",
};
export const readU = u => ({ clue: smooth(0.08, 0.3, u), infer: smooth(0.45, 0.65, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.3 correspondence: a polite refusal, read between the lines (written for Atlas) ----------
export const MAIL = {
  from: '王经理', to: '李明', subject: '关于暑期实习',
  lines: [
    '谢谢你对我们公司暑期实习的兴趣，也谢谢你寄来的材料。',
    '你的中文和英文都很好，给我们留下了很深的印象。',
    '不过，今年的实习名额已经满了。',
    '我们会把你的材料留下来，明年有机会的话，一定先联系你。',
    '祝你学习顺利！',
  ],
  turn: 2, soft: [1, 3],
};
export const mailU = u => ({ soft: smooth(0.08, 0.3, u), turn: smooth(0.45, 0.65, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 audio and chart: what students do after school (a hypothetical survey of 500 students in Hangzhou) ----------
export const SURVEY = {
  title: "放学以后最常做的事", n: 500, place: "una encuesta a 500 estudiantes de secundaria de Hangzhou (hipotética)",
  rows: [['上补习班', "clases particulares después de la escuela", 44], ['运动', "deporte o ejercicio", 21], ['玩手机', "tiempo en el teléfono", 18], ['做家务', 'housework', 10], ['打工', "un trabajo de medio tiempo", 7]],
};
export const REPORT = [
  ['A', '调查发现，杭州的高中生放学以后，最常做的事是上补习班，差不多占了一半。'],
  ['A', '运动的学生只有五分之一左右。'],
  ['B', '我也想去打篮球，可是妈妈说高考最重要，每天晚上都要上数学课和英语课。'],
  ['A', '专家提醒，青少年每天应该至少运动一个小时，运动其实也能帮助学习。'],
];
export const CHART_KEY = 1;   // the row the report and the expert turn on: sports
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- instructional guidance: a cooking teacher's steps for tomato and egg (written for Atlas) ----------
export const GUIDE = {
  script: [
    ['A', '同学们，今天我们学做一个最简单的家常菜：西红柿炒鸡蛋。'],
    ['A', '第一步，把三个鸡蛋打在碗里，加一点儿盐，用筷子打匀。'],
    ['A', '第二步，西红柿洗干净，切成小块。'],
    ['A', '第三步，锅里放油，油热了以后先炒鸡蛋，鸡蛋熟了就盛出来。'],
    ['A', '最后，炒西红柿，炒出汤以后，再把鸡蛋放回去，加一点儿糖，就可以出锅了。'],
  ],
  steps: [['打鸡蛋', "bate los huevos con un poco de sal"], ['切西红柿', "lava y corta los tomates"], ['先炒鸡蛋', "fríe primero los huevos y luego sácalos"], ['再炒西红柿', "fríe los tomates, devuelve los huevos, añade azúcar"]],
  eggs: 3,
};
export const guideU = u => [0, 1, 2, 3].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- a presentation (written for Atlas): square dancing ----------
export const DANCE = {
  script: [
    ['A', '大家好！如果你傍晚去中国的城市公园，常常会看到一群人跟着音乐跳舞，这就是广场舞。'],
    ['A', '跳广场舞的大多是退休的阿姨，她们说，跳舞不但能锻炼身体，而且能交朋友。'],
    ['A', '可是，也有住在附近的居民抱怨音乐太吵，影响休息。'],
    ['A', '现在，有些城市规定了跳舞的时间和音量，还有人开始戴耳机跳“静音广场舞”。'],
    ['A', '我觉得，广场舞说明老年人很重视健康和社区生活，问题是怎么让每个人都满意。'],
  ],
  rows: 3, cols: 5,
};
export const danceU = u => ({ step: Math.sin(2 * Math.PI * u * 4), turn: u });

// ---------- 2.A.1 aspect: 了, 过, 着, each on its own time strip (now at 0) ----------
export const ASPECT = [
  { key: 'le', p: '了', py: 'le5', name: "una acción completada, o un cambio", eg: ['我吃了饺子。', '下雨了。'], en: ["Comí dumplings.", "Ahora está lloviendo (antes no)."], t: -0.5 },
  { key: 'guo', p: '过', py: 'guo5', name: "una experiencia, en algún momento del pasado", eg: ['我去过北京。', '我没吃过臭豆腐。'], en: ["He estado en Pekín (una vez, en algún momento).", "Nunca he comido tofu apestoso."], t: -0.75 },
  { key: 'zhe', p: '着', py: 'zhe5', name: "un estado en curso", eg: ['门开着。', '她穿着旗袍。'], en: ["La puerta está abierta.", "Ella lleva puesto un qipao."], t: 0 },
];
export const aspectU = u => ({ grow: smooth(0.1, 0.5, u), back: smooth(0.88, 0.98, u) });

// ---------- 3.A.2 comparisons: two bars (hypothetical: hours of sleep on school nights) ----------
export const COMPARE = [
  { a: ['小明', 9], b: ['小红', 7], zh: '小明比小红睡得多。', en: "Xiaoming duerme más que Xiaohong.", form: "A 比 B + adjetivo" },
  { a: ['小红', 7], b: ['小明', 9], zh: '小红没有小明睡得那么多。', en: "Xiaohong no duerme tanto como Xiaoming.", form: "A 没有 B 那么 + adjetivo" },
  { a: ['小红', 7], b: ['小华', 7], zh: '小红跟小华睡得一样多。', en: "Xiaohong duerme tanto como Xiaohua.", form: "A 跟 B 一样 + adjetivo" },
];
export const compareU = u => ({ grow: smooth(0.05, 0.35, u), back: smooth(0.88, 1, u) });

// ---------- 2.A.1 the complement of degree: verb + 得 + how ----------
export const DE = [
  { w: ['他', '说', '得', '很快'], py: "ta1 shuo1 de5 hen3 kuai4", en: "Habla rápido." },
  { w: ['她', '唱', '得', '非常好'], py: "ta1 chang4 de5 fei1chang2 hao3", en: "Canta muy bien." },
  { w: ['我', '跑', '得', '不快'], py: "wo3 pao3 de5 bu2 kuai4", en: "No corro rápido." },
  { w: ['他中文', '说', '得', '很流利'], py: "ta1 zhong1wen2 shuo1 de5 hen3 liu2li4", en: "Habla chino con fluidez." },
];
export const deU = u => ({ swap: smooth(0.05, 0.25, u) });

// ---------- the Project Q&A in depth (CED p. 103 and pp. 136–139: 9 points) ----------
export const QA = {
  intro: [['A', '谢谢你的报告。我对你研究的话题很感兴趣，想问你几个问题。']],
  qs: [
    [['A', '你是怎么找到研究资料的？']],
    [['A', '在你研究的城市，年轻人的饮食习惯有什么变化？']],
    [['A', '跟你们社区比，那里的人对健康的看法有什么不同？']],
    [['A', '如果你可以给那里的中学生一个建议，你会说什么？']],
  ],
  // a full-credit answer to the comparison question, spoken (written for Atlas)
  model: [['A', '跟我们社区比，那里的人更重视饮食和健康的关系。比如，很多家庭会根据季节吃不同的东西，夏天喝绿豆汤，冬天多喝热汤。在我们社区，大家更常用运动来保持健康，很少想到吃什么跟季节有关。我觉得，这说明那里的人把健康看成是日常生活的一部分。']],
  rows: [["Ejecución de la tarea", 2], ["Comprensión cultural", 2], ["Control de la lengua", 3], ["Fluidez", 2]],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the speaking section on a clock, in minutes (CED p. 101) ----------
export const SPEAK = { prep: 3, talk: 3, qa: 4, answer: 40 / 60, points: [11, 9], share: [20, 15] };
export const speakU = u => ({ t: (SPEAK.prep + SPEAK.talk + SPEAK.qa * SPEAK.answer) * smooth(0.05, 0.85, u) * (1 - smooth(0.92, 1, u)) });
