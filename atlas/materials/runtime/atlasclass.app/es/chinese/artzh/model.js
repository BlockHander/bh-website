// Art and creativity (CED Unit 3, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives, task types and scoring rows are its own (pp. 45–56, 103, 131–139); the museum figures,
// the radio report, the presentation, the research notes and the model talk are written for Atlas and hypothetical,
// and the pages say so. Facts about real places and works, and their sources:
//   UNESCO World Heritage List (whc.unesco.org): Imperial Palaces (the Forbidden City) 1987, Mogao Caves 1987,
//   Mausoleum of the First Qin Emperor 1987, Classical Gardens of Suzhou 1997 (source: https://whc.unesco.org/en/list/439, /440, /441, /813); UNESCO Intangible Cultural Heritage
//   lists (ich.unesco.org; source: https://ich.unesco.org/en/RL/00219 for paper-cut): Chinese paper-cut 2009, Chinese calligraphy 2009, Peking opera 2010.
//   李白《静夜思》 as in 唐詩三百首 (https://zh.wikisource.org/w/index.php?title=靜夜思&action=raw); 李太白全集 and 全唐詩
//   read 看月光 / 望山月, which the page says. Public domain.
//   The Yingxian wooden pagoda (佛宫寺释迦塔, Shanxi) was built in 1056, under the Liao.
//   画龙点睛: the story of the painter 张僧繇 in 张彦远《历代名画记》 (9th century), told here in Atlas's words.
// Chinese is written once, in simplified characters; ../hant.js gives the traditional. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, bars: 16, trend: 18, talk: 20, link: 20, measure: 20, shide: 18, poem: 16, voice: 16, idiom: 16, research: 18, rubric: 20, frq: 16 };
export const STILL = { map: 19, ppp: 11, bars: 12, trend: 14, talk: 17, link: 4, measure: 2, shide: 3, poem: 12, voice: 12, idiom: 14, research: 15, rubric: 9, frq: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'zh-CN';

// ---------- the unit (CED pp. 45–48): its essential questions, in the CED's Chinese ----------
export const QUESTIONS = [
  ['艺术和创造力是怎样影响人们的日常生活的？', "¿Cómo puede influir el arte y la creatividad en la vida diaria?"],
  ['艺术是怎样挑战和反映文化观点的？', "¿Cómo desafía y a la vez refleja el arte las perspectivas culturales?"],
  ['社区是怎样重视艺术和创造力的？', "¿Cómo valoran las comunidades el arte y la creatividad?"],
  ['艺术是怎样记录历史的？', "¿Cómo se usa el arte para registrar la historia?"],
];
// places of artistic heritage on the World Heritage List, with the year each was inscribed
export const SITES = [
  { zh: '故宫', py: 'Gu4gong1', en: "la Ciudad Prohibida", where: "Pekín", lon: 116.4, lat: 39.9, year: 1987, what: "el palacio de los emperadores Ming y Qing, construido en 1406–1420" },
  { zh: '莫高窟', py: 'Mo4gao1ku1', en: "las Cuevas de Mogao", where: "Dunhuang", lon: 94.8, lat: 40.1, year: 1987, what: "templos budistas en cuevas pintados durante más de mil años en la Ruta de la Seda" },
  { zh: '秦始皇陵', py: "Qin2 Shi3huang2 ling2", en: "el mausoleo del Primer Emperador Qin", where: "cerca de Xi’an", lon: 109.3, lat: 34.4, year: 1987, what: "con su ejército de guerreros de terracota (兵马俑), descubierto en 1974" },
  { zh: '苏州园林', py: "Su1zhou1 yuan2lin2", en: "los jardines clásicos de Suzhou", where: "Suzhou", lon: 120.6, lat: 31.3, year: 1997, what: "jardines de eruditos: roca, agua, plantas y edificios compuestos como una pintura" },
];
export const mapU = u => SITES.map((_, i) => smooth(0.05 + 0.2 * i, 0.15 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const siteNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };
// intangible heritage the pages name: [Chinese, English, year inscribed]
export const ICH = [['剪纸', 'paper-cut', 2009], ['书法', 'calligraphy', 2009], ['京剧', "ópera de Pekín", 2010]];

// ---------- 3.A.1 the upside-down 福 on a New Year door ----------
export const PPP = [
  { key: 'product', name: "Producto", zh: '产品', eg: "el rombo de papel rojo con 福 (buena fortuna) escrito, y los papeles recortados de las ventanas" },
  { key: 'practice', name: "Práctica", zh: '习俗', eg: "pegar el 福 al revés en la puerta en Año Nuevo" },
  { key: 'perspective', name: "Perspectiva", zh: '观念', eg: "la esperanza de que llegue la buena fortuna: 福倒了, “la fortuna está al revés”, suena como 福到了, “la fortuna ha llegado”" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.42, u), c: smooth(0.48, 0.62, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.2 article and chart: a city museum's visitors, in 10,000s a year (hypothetical) ----------
export const VISITS = { title: "市博物馆参观人数（万人次）", unit: '万人次', rows: [[2019, 120], [2020, 40], [2021, 75], [2022, 90], [2023, 150], [2024, 160]] };
export const LOW = VISITS.rows.reduce((b, r, i) => r[1] < VISITS.rows[b][1] ? i : b, 0);
export const HIGH = VISITS.rows.reduce((b, r, i) => r[1] > VISITS.rows[b][1] ? i : b, 0);
export const TIMES = VISITS.rows[HIGH][1] / VISITS.rows[LOW][1];   // 2024 against 2020: 倍
export const ARTICLE = [
  '二〇二〇年，市博物馆的参观人数只有四十万人次，是这几年最少的。',
  '从二〇二一年开始，人数慢慢增加。',
  '二〇二三年，博物馆推出了“夜游博物馆”活动，晚上也可以参观，参观人数一下子增加到一百五十万人次。',
  '二〇二四年的参观人数是二〇二〇年的四倍。',
  '馆长说，年轻人越来越喜欢在博物馆里拍照，再把照片分享到网上。',
];
export const barsU = u => VISITS.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.A.2 a trend: the share of a city's primary pupils in a traditional-arts class (hypothetical) ----------
export const TREND = { rows: [[2018, 15], [2019, 17], [2020, 14], [2021, 19], [2022, 23], [2023, 27], [2024, 30]] };
export const DOUBLE = TREND.rows.at(-1)[1] / TREND.rows[0][1];   // 30 / 15: 翻了一番
export const REPORT = [
  ['A', '最近几年，越来越多的小学生在课外学习书法、国画和民乐。'],
  ['A', '二〇一八年，全市只有百分之十五的小学生参加传统艺术班；到了二〇二四年，这个数字上升到百分之三十，翻了一番。'],
  ['A', '只有二〇二〇年，因为很多课外班停课，人数下降了一些。'],
  ['B', '我女儿学书法学了三年。她说写毛笔字的时候心特别静。'],
];
export const trendU = u => ({ draw: smooth(0.06, 0.6, u), back: smooth(0.9, 0.98, u) });
export const WORDS = [['增加', 'zeng1jia1', "aumentar"], ['减少', 'jian3shao3', "disminuir"], ['上升', 'shang4sheng1', "subir"], ['下降', 'xia4jiang4', "bajar"],
  ['百分之三十', "bai3 fen1 zhi1 san1shi2", "30 por ciento"], ['四倍', "si4 bei4", "cuatro veces más"], ['翻了一番', "fan1 le5 yi4 fan1", 'doubled'], ['一下子', 'yi2xia4zi5', "de golpe"]];

// ---------- 1.B.4 a presentation's structure: a student's talk on Peking opera masks (written for Atlas) ----------
export const TALK = [
  ['A', '大家好！今天我想介绍京剧的脸谱。'],
  ['A', '首先，什么是脸谱？京剧演员把颜色画在脸上，观众一看就知道这个人物是什么样的人。'],
  ['A', '其次，不同的颜色有不同的意思。比如，红色表示忠诚和勇敢，关羽的脸就是红色的；黑色表示正直，包拯的脸是黑色的；白色常常表示奸诈，比如曹操。'],
  ['A', '最后，现在的设计师也喜欢把脸谱用在T恤和海报上，所以脸谱不只在舞台上。'],
  ['A', '总之，脸谱让观众很快就能了解人物，也是中国艺术的一张名片。谢谢大家！'],
];
// the five parts, each with the word that opens it
export const PARTS = [['开头', 'introduction', '大家好'], ['首先', 'first', '首先'], ['其次', 'second', '其次'], ['最后', 'last', '最后'], ['总之', "en suma", '总之']];
export const MASKS = [['红色', 'red', "lealtad y valentía", '关羽'], ['黑色', 'black', 'uprightness', '包拯'], ['白色', 'white', 'treachery', '曹操']];
export const talkU = u => PARTS.map((_, i) => smooth(0.06 + 0.16 * i, 0.16 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices: paired connectors around two clauses ----------
export const LINKS = [
  { a: '不但', b: '而且', c1: '她会画画', c2: '会写书法', py: "bu2dan4 … er2qie3", en: "no solo … sino también", s: '她不但会画画，而且会写书法。' },
  { a: '虽然', b: '但是', c1: '京剧很难懂', c2: '我很喜欢看', py: "sui1ran2 … dan4shi4", en: "aunque … (aun así)", s: '虽然京剧很难懂，但是我很喜欢看。' },
  { a: '因为', b: '所以', c1: '园林很美', c2: '游客很多', py: "yin1wei4 … suo3yi3", en: "porque … por lo tanto", s: '因为园林很美，所以游客很多。' },
  { a: '除了', b: '以外，还', c1: '旗袍', c2: '设计西装', py: "chu2le5 … yi3wai4, hai2", en: "además de … también", s: '除了旗袍以外，她还设计西装。' },
];
export const linkU = u => ({ lift: smooth(0.05, 0.3, u), back: smooth(0.85, 1, u) });

// ---------- 2.A.1 measure words for art ----------
export const MEASURE = [
  { n: '一', m: '幅', noun: '画', py: "yi4 fu2 hua4", en: "una pintura", why: "幅: pinturas, rollos, caligrafía" },
  { n: '一', m: '首', noun: '诗', py: "yi4 shou3 shi1", en: "un poema", why: "首: poemas y canciones" },
  { n: '一', m: '座', noun: '塔', py: "yi2 zuo4 ta3", en: "una pagoda", why: "座: cosas grandes y fijas: edificios, puentes, montañas" },
  { n: '一', m: '件', noun: '旗袍', py: "yi2 jian4 qi2pao2", en: "un qipao", why: "件: prendas de la parte superior del cuerpo, y asuntos" },
  { n: '一', m: '部', noun: '电影', py: "yi2 bu4 dian4ying3", en: "una película", why: "部: películas, novelas y otras obras largas" },
];
export const measureU = u => ({ swap: smooth(0.05, 0.25, u) });

// ---------- 2.A.1 是……的: the detail of something already done, set between 是 and 的 ----------
export const SHIDE = [
  { w: ['这座木塔', '是', '一〇五六年', '建', '的'], focus: 'when', en: "Esta pagoda de madera se construyó en 1056.", py: "shi4 … de5" },
  { w: ['这件旗袍', '是', '在上海', '做', '的'], focus: 'where', en: "Este qipao se hizo en Shanghái." },
  { w: ['这幅画', '是', '用毛笔', '画', '的'], focus: 'how', en: "Esta pintura se pintó con pincel." },
];
export const PAGODA = 1056;

// ---------- literary text: 静夜思 (as in 唐詩三百首), its rhymes and its parallel lines ----------
export const POEM = {
  title: "静夜思", author: '李白', dynasty: '唐',
  lines: ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'],
  py: ["chuang2 qian2 ming2 yue4 guang1", "yi2 shi4 di4 shang4 shuang1", "ju3 tou2 wang4 ming2 yue4", "di1 tou2 si1 gu4 xiang1"],
  en: ["Ante mi cama, la clara luz de la luna;", "creí que era escarcha en el suelo.", "Alzo la cabeza y contemplo la luna clara,", "bajo la cabeza y pienso en mi hogar."],
  rhyme: [[0, 4], [1, 4], [3, 4]],              // 光 霜 乡: the -ang rhyme, lines 1, 2, 4
  pair: [[2, 0], [2, 1], [3, 0], [3, 1]],       // 举头 / 低头: the parallel lines 3 and 4
};
export const poemU = u => ({ rhyme: smooth(0.08, 0.3, u), pair: smooth(0.4, 0.6, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.B.4 reading a line aloud: tones (Chao's numbers) and the pause after the second syllable ----------
export const TONE = [t => 5, t => 3 + 2 * smooth(0.1, 1, t), t => 2 - 5.5 * t + 7.5 * t * t, t => 5 - 4 * smooth(0, 1, t)];
export const LINE = { zh: [...'床前明月光'], tones: [2, 2, 2, 4, 1], pause: 2 };
export const SLOT = 1.2, GAP = 0.9;   // a syllable's column, and the pause after the second syllable
export const voiceU = u => smooth(0.05, 0.75, u) * (1 - smooth(0.92, 1, u));

// ---------- 2.A.3 an idiom from a painter's story ----------
export const IDIOM = { zh: [...'画龙点睛'], py: ['hua4', 'long2', 'dian3', 'jing1'], en: ['paint', 'dragon', 'dot', 'eye'],
  means: "la única pincelada final que da vida a toda una obra" };
export const MORE = [['栩栩如生', "xu3xu3 ru2 sheng1", "tan real como si estuviera vivo"], ['美不胜收', "mei3 bu2 sheng4 shou1", "más belleza de la que uno puede abarcar"],
  ['独一无二', "du2 yi1 wu2 er4", "único en su clase"], ['与众不同', "yu3 zhong4 bu4 tong2", "distinto de los demás"]];

// ---------- 2.C.2 research: sources tied to claims, on the qipao (the notes written for Atlas) ----------
// source (1920s Shanghai): https://english.shanghai.gov.cn/en-CultureHeritage/20231227/a52c5b48173c4e438c1d3655baa2e89d.html
export const RESEARCH = {
  topic: '旗袍', sources: [['博物馆网站', "el sitio web de un museo"], ['报纸文章', "un artículo de periódico"], ['设计师采访', "una entrevista con un diseñador"]],
  claims: [['现代旗袍二十年代在上海形成', "el qipao moderno tomó forma en la Shanghái de los años 1920"], ['旗袍越来越合身', "se fue ajustando más a lo largo de las décadas"], ['年轻设计师把旗袍变得更现代', "jóvenes diseñadores lo están modernizando"]],
  weak: '中国女人都穿旗袍', weakEn: "Todas las chinas usan qipao",
};
export const researchU = u => [0, 1, 2].map(i => smooth(0.08 + 0.22 * i, 0.24 + 0.22 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Presentation (CED pp. 103, 131–135): 3 minutes to prepare, 3 to speak, 11 points ----------
export const ROWS = [["Ejecución de la tarea", 2, "explicar al menos tres factores, con detalles pertinentes de tu investigación"],
  ["Comprensión cultural", 2, "ejemplos específicos que expliquen cómo se relacionan las perspectivas con los productos o las prácticas"],
  ["Organización", 2, "una introducción y una conclusión, y elementos de cohesión que sostengan la charla"],
  ["Control de la lengua", 3, "una amplia variedad de vocabulario y estructuras, expresiones culturalmente pertinentes, sin errores que impidan la comprensión"],
  ["Dicción", 2, "clara y segura, con un ritmo, una entonación y una pronunciación que el público sigue sin esfuerzo"]];
export const POINTS = ROWS.reduce((a, r) => a + r[1], 0);
export const PREP = 3, SPEAK = 3;
export const MODEL = [
  ['A', '大家好。我研究的话题是苏州的刺绣，也就是苏绣。'],
  ['A', '首先，苏绣有两千多年的历史，是中国四大名绣之一。'],
  ['A', '其次，苏绣的针法很细，一幅作品常常要绣好几个月。'],
  ['A', '另外，现在苏州有刺绣学校，年轻人也开始学这门手艺。'],
  ['A', '我觉得，这说明苏州人很重视慢慢做、做到最好的精神。'],
  ['A', '总之，苏绣不只是一种产品，也是一种生活态度。谢谢！'],
];
export const rubricU = u => ({ k: Math.min(Math.floor(u * ROWS.length), ROWS.length - 1) });

// ---------- Section I, the free response (CED p. 101) ----------
export const FRQ = [
  { name: "Presentación del Proyecto", zh: '项目演讲', weight: 20, time: "3 min para preparar, 3 para hablar" },
  { name: "Preguntas y respuestas del proyecto", zh: '项目问答', weight: 15, time: "4 preguntas, 40 s cada una" },
  { name: "Narración de una historia", zh: '看图写故事', weight: 7.5, time: "30 min para las dos tareas escritas" },
  { name: "Respuesta por correo electrónico", zh: '回复电子邮件', weight: 7.5, time: '' },
];
export const frqU = u => FRQ.map((_, i) => smooth(0.06 + 0.18 * i, 0.18 + 0.18 * i, u) * (1 - smooth(0.9, 0.98, u)));
