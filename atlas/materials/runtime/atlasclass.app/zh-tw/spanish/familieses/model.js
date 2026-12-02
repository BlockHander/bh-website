// Families and communities (CED Unit 1, effective Fall 2026): everything the pages quote and the figure draws. The
// CED's skills and learning objectives are its own; the article, flyer, radio report, survey and family are written
// for Atlas and hypothetical, and the pages say so. Each scene reads one clock (seconds); with reduced motion each holds
// its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, ppp: 15, read: 16, chart: 16, agree: 20, board: 18, tree: 20, gustar: 16, gap: 16, stress: 18, qa: 20, sets: 16 };
export const STILL = { map: 18, ppp: 11, read: 9, chart: 12, agree: 18, board: 7, tree: 9, gustar: 12, gap: 11, stress: 4, qa: 9, sets: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the course (CED pp. 6, 11–13, 89) ----------
export const UNITS = ["家庭與社群", "語言與文化", "藝術與創造力", "科學與科技", "當代生活", "全球情境"];
export const MODES = [
  { key: 'interpretive', name: "詮釋式", does: "理解你讀到和聽到的內容：文章、圖表、文學作品、音訊報導、訪談" },
  { key: 'interpersonal', name: "人際式", does: "與人交流：在考試中是專題問答" },
  { key: 'presentational', name: "表達式", does: "為觀眾說或寫：專題簡報和議論文" },
];
// Spanish is an official language in these 20 countries and in Puerto Rico (a US territory); names as world/geo.js has them
export const HISPANIC = ["西班牙", 'Mexico', "瓜地馬拉", "宏都拉斯", "薩爾瓦多", "尼加拉瓜", "哥斯大黎加", "巴拿馬", "古巴", 'Dominican Rep.',
  "波多黎各", "哥倫比亞", "委內瑞拉", "厄瓜多", "秘魯", "玻利維亞", "智利", "阿根廷", "巴拉圭", "烏拉圭", 'Eq. Guinea'];
export const COUNTRIES = HISPANIC.length - 1;
// the opener lights the Spanish-speaking world a region at a time
export const REGIONS = [
  { name: "西班牙", es: "España", has: ["西班牙"] },
  { name: 'Mexico', es: "México", has: ['Mexico'] },
  { name: "中美洲", es: "Centroamérica", has: ["瓜地馬拉", "宏都拉斯", "薩爾瓦多", "尼加拉瓜", "哥斯大黎加", "巴拿馬"] },
  { name: "加勒比海地區", es: "el Caribe", has: ["古巴", 'Dominican Rep.', "波多黎各"] },
  { name: "安地斯山區", es: "los Andes", has: ["哥倫比亞", "委內瑞拉", "厄瓜多", "秘魯", "玻利維亞", "智利"] },
  { name: "南錐", es: "el Cono Sur", has: ["阿根廷", "巴拉圭", "烏拉圭"] },
  { name: 'Equatorial Guinea', es: "Guinea Ecuatorial", has: ['Eq. Guinea'] },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "產物", es: 'producto', def: "有形或無形的人造物：服飾、工具、食物、紀念建築、藝術品、故事", eg: "漫長的星期天午餐和其中的菜餚" },
  { key: 'practice', name: "練習", es: 'práctica', def: "一種社會行為模式：人們如何打招呼、社交、慶祝", eg: "la sobremesa：飯後留在桌邊聊天" },
  { key: 'perspective', name: "觀點", es: 'perspectiva', def: "產品和習俗底下的價值、信念與態度", eg: "與家人相處的時間，比匆匆趕往下一件事更有價值" },
];
export const pppU = u => ({ a: smooth(0.05, 0.2, u), b: smooth(0.25, 0.4, u), c: smooth(0.45, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.B.1 / 1.A.1 an article, written for Atlas (a hypothetical family) ----------
export const ARTICLE = {
  title: "Tres generaciones bajo un mismo techo",
  lines: [
    "En un piso del barrio de San Isidro viven tres generaciones de la familia Romero: los abuelos, Carmen y Luis; su hija Elena con su esposo, y los dos hijos de la pareja.",
    "Para ellos, vivir juntos no es un sacrificio, sino una manera de cuidarse unos a otros.",
    "Elena y su esposo trabajan hasta las siete de la tarde.",
    "Mientras tanto, la abuela recoge a los niños del colegio y los ayuda con los deberes.",
    "Luis, el abuelo, se encarga de la compra y conoce a todos los vendedores del mercado.",
    "Los gastos de la casa se dividen entre las dos parejas.",
    "Los domingos, la comida familiar empieza a las dos y la sobremesa a veces dura hasta las seis.",
    "«Aquí nadie está solo», dice Carmen. «Eso no se paga con dinero».",
  ],
  main: 1, details: [2, 3, 4, 5, 6],
};
// ---------- 1.B.1 promotional material, written for Atlas (a hypothetical community center) ----------
export const FLYER = {
  lines: [
    "Centro Comunitario La Ceiba",
    "Taller de cocina entre generaciones",
    "¿Tu abuela prepara el mejor arroz con pollo del barrio? ¡Que te enseñe la receta!",
    "Abuelos y nietos cocinan juntos platos de familia y los comparten al final.",
    "Sábados de 10:00 a 12:00 · del 4 al 25 de octubre",
    "Gratis. Inscripciones en la recepción o al 555 01 23.",
    "Plazas limitadas: 12 parejas de abuelo y nieto.",
  ],
  purpose: 2, pairs: 12,
};
export const readU = u => ({ main: smooth(0.06, 0.2, u), det: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.A.1 audio and chart: a radio report from Mexico with a survey (both hypothetical) ----------
export const SURVEY = {
  title: "¿Qué hacen las familias los domingos?", n: 800, place: "una encuesta a 800 familias de Puebla (hipotética)",
  rows: [["comer juntos", 64], ["visitar a otros parientes", 41], ["ir al parque o al mercado", 33], ["actividades del barrio", 23], ["hacer deporte", 18]],
};
export const REPORT = [
  ['A', "Buenas tardes. Según una encuesta reciente a ochocientas familias de Puebla, el domingo sigue siendo el día de la familia."],
  ['A', "Casi dos de cada tres familias dicen que su actividad principal es comer juntos."],
  ['B', "En mi casa la comida del domingo es sagrada. Vienen mis hermanos, mis sobrinos, todos. Y después, si hace buen tiempo, vamos al parque."],
  ['A', "Lo que sorprende es lo poco que participan en las actividades del barrio: menos de una familia de cada cuatro."],
  ['B', "Es que entre semana trabajamos mucho. El domingo queremos estar con los nuestros, sin horarios."],
];
export const REPORT_LANG = 'es-MX';   // the reporter and the resident speak Mexican Spanish
export const chartU = u => SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const CHART_KEY = 3;   // the row the report singles out: the barrio's activities, under a quarter

// ---------- 2.A.1 agreement: article, noun, adjective and verb, in four forms ----------
// g: gender (m/f), n: number (s/p). The noun changes first; the others follow it.
export const FORMS = [
  { words: ["El", 'abuelo', 'cariñoso', 'cocina', 'paella'], g: 'm', n: 's' },
  { words: ["La", 'abuela', 'cariñosa', 'cocina', 'paella'], g: 'f', n: 's' },
  { words: ["Los", 'abuelos', 'cariñosos', 'cocinan', 'paella'], g: 'm', n: 'p' },
  { words: ["Las", 'abuelas', 'cariñosas', 'cocinan', 'paella'], g: 'f', n: 'p' },
];
export const NOUN = 1, AGREES = [0, 2], VERB = 3;
// within each form's turn: the noun flips, then the article, the adjective and the verb follow
export const agreeU = u => ({ noun: smooth(0.05, 0.2, u), art: smooth(0.22, 0.36, u), adj: smooth(0.38, 0.52, u), verb: smooth(0.54, 0.68, u) });

// ---------- 2.A.1 ser and estar, present tense ----------
export const PERSONS = ['yo', 'tú', "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"];
export const SER = ['soy', 'eres', 'es', 'somos', 'sois', 'son'];
export const ESTAR = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];
export const USES = [
  { verb: 'ser', use: 'origin', es: "Mi abuela es de Oaxaca.", en: "我的祖母是瓦哈卡人。" },
  { verb: 'estar', use: 'location', es: "Mi abuela está en Oaxaca.", en: "我的祖母（現在）在瓦哈卡。" },
  { verb: 'ser', use: "特質", es: "Mi primo es alegre.", en: "我的表哥是個開朗的人。" },
  { verb: 'estar', use: "一種狀態", es: "Mi primo está cansado.", en: "我的表哥（今天）累了。" },
  { verb: 'ser', use: "事件發生的地點", es: "La fiesta es en casa de mis tíos.", en: "派對在我伯母和伯父家。" },
  { verb: 'estar', use: "結果或狀態", es: "La mesa está puesta.", en: "桌子已經擺好了。" },
];

// ---------- 2.A.2 family vocabulary: three generations ----------
// x, gen (0 grandparents, 1 parents, 2 children); a Spanish noun and its English gloss
export const TREE = [
  { key: 'abuelo', es: "el abuelo", en: 'grandfather', x: -1.4, gen: 0 }, { key: 'abuela', es: "la abuela", en: 'grandmother', x: 1.4, gen: 0 },
  { key: 'madre', es: "la madre", en: 'mother', x: -3.6, gen: 1 }, { key: 'padre', es: "el padre", en: 'father', x: -1.2, gen: 1 }, { key: 'tia', es: "la tía", en: 'aunt', x: 3.6, gen: 1 },
  { key: 'yo', es: 'yo', en: 'me', x: -4.2, gen: 2 }, { key: 'hermana', es: "la hermana", en: 'sister', x: -1.8, gen: 2 }, { key: 'primo', es: "el primo", en: 'cousin', x: 3.6, gen: 2 },
];
// the walk from "yo": each relative in turn, named as the speaker would
export const WALK = ['hermana', 'madre', 'abuela', 'tia', 'primo'];
export const MORE = [["el nieto, la nieta", "孫子、孫女"], ["el sobrino, la sobrina", "姪子（外甥）、姪女（外甥女）"], ["el suegro, la suegra", "岳父（公公）、岳母（婆婆）"],
  ["el cuñado, la cuñada", "姻親兄弟、姊妹（如姊夫、嫂子）"], ["el padrino, la madrina", "教父、教母"], ["los compadres", "孩子的父母和教父母，彼此之間的稱呼"]];

// ---------- 2.C.1 opinions with gustar: the verb agrees with what is liked ----------
export const GUSTAR = [
  { words: ["Me", 'gusta', 'la', 'fiesta', "del barrio"], n: 's', en: "我喜歡社區派對。" },
  { words: ["Me", 'gustan', 'las', 'fiestas', "del barrio"], n: 'p', en: "我喜歡社區的那些派對。" },
];
export const LIKED = 3, GVERB = 1;
export const gustarU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Me gusta…", "Me encanta…", "Me molesta…", 'Prefiero…', "Creo que…", "Pienso que…", "En mi opinión,…", "Para mí,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Vamos a hacer", "el sábado."], missing: 'potluck', fill: ["una comida", 'donde', "cada uno", 'trae', "un plato"] };
export const FRAMES = [
  ["Es una cosa que se usa para…", "那是一種用來……的東西"], ["Es una persona que…", "他是一個……的人。"], ["Es un lugar donde…", "那是一個……的地方。"],
  ["Es como…, pero…", "它像……，但是……"], ["Es lo contrario de…", "它是……的相反。"], ["O sea,…", "我是說，……"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'familia', syl: ['fa', 'mi', 'lia'], at: 1, why: "以母音結尾：重音在倒數第二個音節，不寫重音符號" },
  { word: 'ciudad', syl: ['ciu', 'dad'], at: 1, why: "以 n 或 s 以外的子音結尾：重音在最後一個音節，不寫重音符號" },
  { word: 'corazón', syl: ['co', 'ra', 'zón'], at: 2, why: "以 n 結尾但重音在最後一個音節：重音符號標示出來" },
  { word: 'sábado', syl: ['sá', 'ba', 'do'], at: 0, why: "重音在倒數第三個音節：一律要寫重音符號" },
];
export const VOWELS = ['a', 'e', 'i', 'o', 'u'];

// ---------- the Project Q&A (CED p. 91): four questions, each heard twice, 40 seconds to answer ----------
export const QA = {
  intro: [['A', "Hola. Gracias por tu presentación sobre las celebraciones familiares. Ahora te voy a hacer algunas preguntas."]],
  qs: [
    [['A', "¿Por qué elegiste esta comunidad para tu investigación?"]],
    [['A', "¿Qué fuente te ayudó más a entender el tema y por qué?"]],
    [['A', "¿Cómo se compara esta celebración con alguna tradición de tu comunidad?"]],
    [['A', "Si pudieras hablar con una persona de esa comunidad, ¿qué le preguntarías?"]],
  ],
  seconds: 40, plays: 2, points: 9,
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, out: smooth(0, 0.2, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- the exam's multiple choice (CED p. 92) ----------
export const EXAM = { sets: 11, per: 5, listening: { sets: 5, n: 25, minutes: 40 }, reading: { sets: 6, n: 30, minutes: 40 },
  listenTypes: ["音訊與圖表", "音訊報導", "指示說明", "訪談", "表達層"], readTypes: ["文章", "文章與圖表", "文學文本", "宣傳資料"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
