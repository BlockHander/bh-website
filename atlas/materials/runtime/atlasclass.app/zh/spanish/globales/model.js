// Global contexts (CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The CED's skills,
// learning objectives and Argumentative Essay scoring (pp. 91, 99–113) are its own; the reports, articles, charts and
// the worked essay are written for Atlas and hypothetical, and the pages say so. Real places named on the map were
// checked: Galápagos belong to Ecuador; Lake Titicaca lies on the Peru–Bolivia border; the Atacama in northern Chile is
// among the driest places on Earth; the monarch butterfly overwinters in the forests of Michoacán and the State of
// Mexico (UNESCO Monarch Butterfly Biosphere Reserve); Iquitos, in the Peruvian Amazon, has no road link to the rest of
// the country; the Teide, on Tenerife (Canary Islands), is Spain's highest peak. Medellín's Metrocable opened in 2004 and
// La Paz's Mi Teleférico in 2014. Each scene reads one clock (seconds); with reduced motion each holds STILL.
// source: https://telemedellin.tv/?p=57317 (Metrocable Línea K, 2004) · https://en.wikipedia.org/wiki/Mi_Teleférico (30 May 2014)
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, report: 16, cable: 16, link: 16, context: 16, real: 16, hypo: 16, imperf: 18, conn: 20, sources: 15, claims: 16, essay: 18, rubric: 15, timing: 16 };
export const STILL = { map: 14, report: 12, cable: 12, link: 12, context: 12, real: 10, hypo: 11, imperf: 7, conn: 6, sources: 11, claims: 12, essay: 13, rubric: 12, timing: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the opener: the natural world, place by place ([lon, lat], the country that holds it) ----------
export const PLACES = [
  { es: "Islas Galápagos", en: "加拉帕戈斯群岛", at: [-90.5, -0.6], has: ["厄瓜多尔"], what: "太平洋上的群岛，属于厄瓜多尔" },
  { es: "Desierto de Atacama", en: "阿塔卡马沙漠", at: [-69.6, -24.0], has: ["智利"], what: "地球上最干燥的地方之一，在智利北部" },
  { es: "Lago Titicaca", en: "的的喀喀湖", at: [-69.4, -15.8], has: ["秘鲁", "玻利维亚"], what: "秘鲁和玻利维亚边境上的一个安第斯高原湖" },
  { es: "Iquitos", en: "Iquitos", at: [-73.25, -3.75], has: ["秘鲁"], what: "秘鲁亚马孙地区的一座城市，没有公路通到：只能走水路或坐飞机到达" },
  { es: "Bosques de la mariposa monarca", en: "帝王蝶森林", at: [-100.25, 19.6], has: ['Mexico'], what: "米却肯州和墨西哥州的山地森林，帝王蝶在那里过冬" },
  { es: "El Teide", en: "泰德峰", at: [-16.64, 28.27], has: ["西班牙"], what: "加那利群岛特内里费岛上的火山：西班牙的最高峰" },
];
export const mapAt = u => { const n = PLACES.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, on: smooth(0, 0.15, v) * (1 - smooth(0.9, 1, v)) }; };

// ---------- 1.B.3 an audio report, heard twice (written for Atlas, Bolivian voices) ----------
export const REPORT = [
  ['A', "En el pueblo de Tuni Alto, a cuatro mil metros de altura, el agua de las casas siempre vino del glaciar."],
  ['A', "Pero el hielo retrocede cada año, y los vecinos ya ven la roca donde antes había nieve."],
  ['B', "Mi abuelo decía que el glaciar era nuestro tanque de agua. Ahora tenemos que guardarla en estanques y cuidarla gota a gota."],
  ['A', "Con ayuda de una universidad, el pueblo construyó tres estanques y aprendió técnicas antiguas para retener la lluvia."],
  ['B', "No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él."],
];
export const REPORT_LANG = 'es-BO';
// the two plays: the first for the gist (who, where, what problem), the second for details and attitude
export const PASSES = [
  { name: 'first play', listen: "大意：谁、在哪里、什么问题", notes: ["Tuni Alto", 'glaciar', "el hielo retrocede"] },
  { name: "第二遍", listen: "细节、数字、说话者的态度", notes: ["3 estanques", 'universidad', "técnicas antiguas", "tono: resignado pero decidido"] },
];
export const reportU = u => ({ a: smooth(0.04, 0.44, u), b: smooth(0.5, 0.9, u), back: smooth(0.94, 1, u) });

// ---------- 1.C.1 article and chart: a cable car (written for Atlas; the city and numbers are hypothetical) ----------
export const ARTICLE = {
  title: "El teleférico que acercó la montaña",
  lines: [
    "Durante décadas, los barrios altos de Valle Alto estuvieron a más de una hora del centro en autobús.",
    "Hace tres años, la ciudad inauguró un teleférico con cuatro estaciones que conecta esos barrios con el metro.",
    "Para Rosa Quispe, que trabaja en un hospital del centro, el cambio fue enorme: “Ahora llego antes de que salga el sol, y vuelvo a tiempo para cenar con mis hijos”.",
    "Los comerciantes de las estaciones dicen que venden más, porque por primera vez pasan turistas por el barrio.",
    "No todos están contentos: algunos vecinos de las zonas sin estación se quejan de que el dinero se gastó solo en una parte de la ciudad.",
  ],
};
// minutes to the center, before and after (hypothetical); `cable`: whether the barrio has a station
export const COMMUTE = [
  { barrio: "Las Lomas", before: 68, after: 31, cable: true },
  { barrio: "San Roque", before: 74, after: 29, cable: true },
  { barrio: "El Mirador", before: 61, after: 34, cable: true },
  { barrio: "La Quebrada", before: 70, after: 66, cable: false },
];
export const cableU = u => ({ before: smooth(0.04, 0.24, u), after: smooth(0.36, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 1.C.2 connecting the two: each article claim tied to the chart row that bears it out ----------
export const LINKS = [
  { claim: "barrios altos, más de una hora", row: "之前:61–74 分钟" },
  { claim: "Rosa llega antes", row: "之后：大约一半的时间" },
  { claim: "zonas sin estación se quejan", row: "La Quebrada: 70 → 66" },
];
export const linkU = u => LINKS.map((_, i) => smooth(0.06 + 0.24 * i, 0.24 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from its context ----------
export const CONTEXT = { words: ["Tras meses de", 'sequía', ", el gobierno tuvo que", "racionar el agua", "en la capital."], target: 1, clues: [0, 3], en: 'drought' };
export const contextU = u => ({ c0: smooth(0.1, 0.25, u), c1: smooth(0.3, 0.45, u), guess: smooth(0.55, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.1 si-clauses ----------
// real: si + present → future (or a command); the condition may happen
export const REAL = { words: ["Si", 'llueve', 'mañana,', 'cancelaremos', "la excursión."], cond: 1, result: 3, en: "如果明天下雨,我们就取消旅行。" };
// hypothetical: the same sentence flipped: si + imperfect subjunctive → conditional
export const HYPO = [
  { words: ["Si", 'tenemos', "más autobuses,", "la gente", 'dejará', "el coche."], mood: "真实：可能发生", en: "只要我们有更多的公交车,人们就会放弃开车。" },
  { words: ["Si", 'tuviéramos', "más autobuses,", "la gente", 'dejaría', "el coche."], mood: "假设：现在并非如此", en: "假如我们现在有更多的公交车,人们就会放弃开车。" },
];
export const HCOND = 1, HRES = 4;
export const hypoU = u => ({ cond: smooth(0.2, 0.32, u), res: smooth(0.34, 0.46, u), back: smooth(0.86, 0.98, u) });
export const PAST = { es: "Si hubieran construido el metro, no habría tanto tráfico.", en: "如果他们修了地铁，就不会有这么多交通拥堵了。" };

// ---------- 2.A.1 the imperfect subjunctive: the preterite's ellos form, minus -ron, plus -ra ----------
export const PERSONS = ['yo', 'tú', "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"];
const END = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'];
export const VERBS = [
  { inf: 'hablar', pret: 'hablaron', stem: 'habla' },
  { inf: 'tener', pret: 'tuvieron', stem: 'tuvie' },
  { inf: "ser / ir", pret: 'fueron', stem: 'fue' },
];
// the nosotros form takes an accent on the vowel before -ramos
const acc = { a: 'á', e: 'é' };
export const imperf = (v, r) => r === 3 ? v.stem.slice(0, -1) + acc[v.stem.at(-1)] + END[r] : v.stem + END[r];
export const TRIGGERS = [
  ["Si + 未完成过去时虚拟式", "Si fuera alcalde, haría más parques."],
  ["Ojalá + 未完成过去时虚拟式（现在不太可能实现的愿望）", "Ojalá hubiera menos coches en el centro."],
  ["过去式的触发词 + que", "El gobierno pidió que la gente ahorrara agua."],
  ["como si", "Habla como si conociera la ciudad."],
];

// ---------- 2.D.2 connectors: one sentence frame, five relations ----------
export const CONN = [
  { a: "El tranvía es caro", c: "sin embargo,", b: "la ciudad lo necesita.", rel: "对比:但是,然而" },
  { a: "El tranvía es rápido", c: "por lo tanto,", b: "mucha gente lo usa.", rel: "结果:因此" },
  { a: "El tranvía no contamina", c: 'además,', b: "es silencioso.", rel: "补充:也,而且" },
  { a: "El autobús llega a todos lados;", c: "en cambio,", b: "el tranvía no.", rel: "两件事之间的对比：另一方面" },
  { a: "Construirán el tranvía", c: 'aunque', b: "cueste más.", rel: "让步：即使（尚未成为事实时用虚拟式）" },
];

// ---------- the worked essay (written for Atlas; its sources and numbers are hypothetical) ----------
export const PROMPT = "¿Deberían las ciudades cerrar su centro histórico a los coches?";
export const SOURCES = [
  { key: 'F1', es: "Fuente 1: audio", name: "一则关于一座封闭市中心的城市的电台报道", kind: 'audio' },
  { key: 'F2', es: "Fuente 2: artículo", name: "一篇反对封闭的评论专栏", kind: 'article' },
  { key: 'F3', es: "Fuente 3: gráfico", name: "一张城市前后对比的表格", kind: 'chart' },
];
export const ESSAY_AUDIO = [
  ['A', "Hace dos años, la ciudad de Almedina cerró su centro histórico a los coches particulares."],
  ['B', "Yo tengo una zapatería en la plaza. Al principio pensé que me arruinaría; hoy entra más gente, porque se pasea más tranquila."],
  ['A', "Los médicos de la ciudad celebran que el aire está más limpio. Pero algunos mayores se quejan: el autobús los deja lejos de su casa."],
];
export const ESSAY_ARTICLE = "Cerrar el centro suena bien en una postal. Pero quien vive en la periferia y trabaja de noche no tiene metro ni autobús a las cuatro de la mañana. Para esa enfermera, para ese panadero, el coche no es un capricho: es la única manera de llegar. Antes de prohibir, las ciudades deberían ofrecer una alternativa real.";
export const CHART = [
  ["Dióxido de nitrógeno en el centro (µg/m³, media anual)", 48, 31],
  ["Peatones por hora en la calle Mayor", 1200, 2100],
  ["Comercios abiertos en el centro", 214, 223],
  ["Tiempo medio desde la periferia en transporte público (min)", 34, 41],
];
// claims and the sources that support each
export const CLAIMS = [
  { es: "El aire mejora y la salud también.", srcs: ['F1', 'F3'] },
  { es: "El comercio no se arruina: gana clientes.", srcs: ['F1', 'F3'] },
  { es: "Pero sin transporte público, la periferia pierde.", srcs: ['F2', 'F3'] },
];
export const THESIS = "Las ciudades deberían cerrar su centro a los coches, siempre que antes mejoren el transporte público para quienes viven lejos.";
export const PARAS = [
  { name: "引言", es: `Pocas medidas urbanas dividen tanto como cerrar el centro a los coches. En mi opinión, ${THESIS[0].toLowerCase()}${THESIS.slice(1)}` },
  { name: "论点 1：健康", es: "En primer lugar, el aire mejora. Según el gráfico (Fuente 3), el dióxido de nitrógeno en el centro bajó de 48 a 31 microgramos por metro cúbico, y los médicos citados en el reportaje (Fuente 1) celebran un aire más limpio. Es decir, la medida protege la salud de quienes viven y trabajan allí." },
  { name: "论点 2：商业", es: "En segundo lugar, el comercio no se arruina. La zapatera de la Fuente 1 temía perder clientes; sin embargo, hoy entra más gente. Los datos lo confirman: los peatones por hora pasaron de 1.200 a 2.100 y los comercios abiertos, de 214 a 223." },
  { name: "让步与反驳", es: "Es cierto, como afirma la Fuente 2, que quien trabaja de noche en la periferia depende del coche, y el gráfico muestra que el viaje en transporte público desde la periferia subió de 34 a 41 minutos. No obstante, este problema no justifica mantener los coches, sino exige autobuses nocturnos y mejores conexiones antes de cerrar." },
  { name: "总结", es: "En conclusión, cerrar el centro mejora la salud y la vida de la ciudad. Si las ciudades ampliaran primero su transporte público, nadie tendría que elegir entre un centro limpio y llegar a tiempo al trabajo." },
];
export const essayU = u => PARAS.map((_, k) => smooth(0.06 + 0.15 * k, 0.18 + 0.15 * k, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- the rubric (CED pp. 109–113): rows and their maximum points ----------
export const RUBRIC = [
  { row: 'A', name: "位置", pts: 1, need: "直接回应题目的立场（有保留的立场也算）" },
  { row: 'B', name: "资料使用", pts: 2, need: "三份资料都用到并且理解正确（用两份资料得 1 分）" },
  { row: 'C', name: "论证", pts: 2, need: "用证据解释论点，而不是重复所给的信息" },
  { row: 'D', name: "组织", pts: 2, need: "合乎逻辑的段落和增强行文流畅的衔接手段" },
  { row: 'E', name: "语言控制", pts: 3, need: "词汇和结构多样，没有妨碍理解的错误" },
];
export const TOTAL = RUBRIC.reduce((a, r) => a + r.pts, 0);
export const rubricAt = u => { const n = RUBRIC.length, k = Math.min(Math.floor(u * n), n - 1); return { k, u: u * n - k }; };

// ---------- the 55 minutes: the CED's 6-minute countdown before the audio, then Atlas's suggested split ----------
export const MINUTES = 55, COUNTDOWN = 6;
export const PLAN = [
  { name: "阅读题目和书面资料（倒计时）", min: COUNTDOWN, pal: 'blue' },
  { name: "听两遍，做笔记", min: 5, pal: 'blue' },
  { name: "计划：立场、三个论点、每个论点的资料", min: 8, pal: 'red' },
  { name: "写下", min: 30, pal: 'paper' },
  { name: "修改：重音符、一致关系、连接词", min: 6, pal: 'red' },
];
export const timingAt = u => u * MINUTES;
