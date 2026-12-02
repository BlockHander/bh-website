// Science and technology (CED Unit 4, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills, learning objectives and the Argumentative Essay's rows and points (Scoring Guidelines, pp. 105–113) are its own;
// every article, interview, chart, instruction and essay is written for Atlas, its people and numbers hypothetical, and
// the pages say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { sources: 18, context: 16, parts: 18, cognates: 16, chart: 16, interview: 18, steps: 20, commands: 16, subj: 20, se: 16, essay: 20, cohesion: 20, rubric: 20 };
export const STILL = { sources: 15, context: 12, parts: 3, cognates: 13, chart: 13, interview: 10, steps: 15, commands: 3, subj: 3, se: 12, essay: 17, cohesion: 7, rubric: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the Argumentative Essay (CED pp. 91, 99–100, 105–113) ----------
export const ESSAY = { minutes: 55, points: 10, weight: '15%', countdown: 6, plays: 2,
  prompt: "¿Deben las escuelas prohibir el uso de teléfonos celulares durante las clases?" };
export const SOURCES = [
  { key: 'f1', name: "Fuente 1", kind: 'audio', es: "un informe de radio" },
  { key: 'f2', name: "Fuente 2", kind: 'article', es: "un artículo" },
  { key: 'f3', name: "Fuente 3", kind: 'chart', es: "un gráfico" },
];
export const CLAIMS = ["Los celulares distraen a los estudiantes.", "Los celulares sirven para buscar información en clase.", "Una regla clara ayuda más que una prohibición total."];
export const POSITION = "Las escuelas deben limitar el celular, no prohibirlo.";
// one tie per source, in turn; then all three hold
export const sourcesU = u => [0, 1, 2].map(i => smooth(0.08 + 0.2 * i, 0.24 + 0.2 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const ROWS = [
  { row: 'A', name: "位置", max: 1, top: "提出直接回应题目的立场" },
  { row: 'B', name: "资料使用", max: 2, top: "运用全部三份材料来支持立场,没有误解或只有轻微误解" },
  { row: 'C', name: "论证", max: 2, top: "提出论点,并用证据解释这些论点如何支持立场" },
  { row: 'D', name: "组织", max: 2, top: "逻辑结构清晰,并用衔接手段增强行文流畅度" },
  { row: 'E', name: "语言控制", max: 3, top: "丰富多样的词汇和结构，没有妨碍理解的错误" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Los", 'agricultores', 'riegan', 'menos', 'porque', "un sensor", 'mide', "la humedad", "del suelo."],
  unknown: 2, cues: [1, 7, 8], gloss: "水（它们的庄稼）", en: "农民之所以少浇水,是因为传感器测量了土壤的湿度。" };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'desconectar', bits: ['des', 'conect', 'ar'], en: "断开连接", why: "des- 表示取消：conectar → desconectar" },
  { word: 'inalámbrico', bits: ['in', 'alámbr', 'ico'], en: 'wireless', why: "in-（没有）+ alambre（电线）+ -ico（形容词）" },
  { word: 'teletrabajo', bits: ['tele', 'trabaj', 'o'], en: "远程工作", why: "tele-（远距离）+ trabajo（工作）" },
];
export const AFFIX = [['des-', "取消或反转", "descargar（下载），desactivar"], ["in-, im-", 'not', "inseguro, imposible"], ['re-', 'again', "reiniciar（重新启动），reciclar"],
  ['-ción', '-tion', "la conexión, la investigación"], ["-dor, -dora", "做某事的人或机器", "el investigador, la computadora"], ['-mente', '-ly', "rápidamente, fácilmente"], ["-able, -ible", '-able', "reciclable, accesible"]];

// ---------- 1.B.5 cognates and false cognates ----------
// true: the look-alike means the same
export const COGNATES = [
  { es: "la tecnología", looks: 'technology', means: 'technology', true: true },
  { es: "la aplicación", looks: 'application', means: "申请,应用程序", true: true },
  { es: 'actual', looks: 'actual', means: "当前的,当代的", true: false },
  { es: 'realizar', looks: 'realize', means: "实施、执行", true: false },
];
export const FALSE = [['actual', "current（actual = real, verdadero）"], ['realizar', "实施、执行（to realize = darse cuenta）"], ["la carpeta", "folder（carpet = la alfombra）"],
  ["la librería", "bookstore（library = la biblioteca）"], ['éxito', "success（exit = la salida）"], ['embarazada', "pregnant（embarrassed = avergonzada）"], ["la red", "网络"]];
export const cognatesU = u => COGNATES.map((_, i) => smooth(0.06 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- 1.C.1 article and chart: a school in Valparaíso, Chile (hypothetical) ----------
export const ARTICLE = {
  title: "Un liceo sin pantallas… por un día",
  lines: [
    "Cada jueves, en un liceo de Valparaíso, los estudiantes guardan sus celulares en una caja al entrar a clase.",
    "La idea surgió después de una encuesta: casi ocho de cada diez alumnos usaban el teléfono para mensajes durante las clases.",
    "Los profesores dicen que los jueves los estudiantes participan más y se distraen menos.",
    "Sin embargo, algunos alumnos protestan: usan el celular para buscar palabras o consultar el horario del autobús.",
    "«No queremos castigar la tecnología, sino aprender a usarla», explica la directora.",
  ],
  link: 1,
};
export const SURVEY = {
  title: "¿Para qué usan el celular los estudiantes durante las clases?", place: "encuesta a 500 estudiantes de Valparaíso (hipotética)",
  rows: [['mensajes', 78], ["redes sociales", 61], ["buscar información", 44], ["calculadora o agenda", 29], ['juegos', 17]],
};
export const CHART_KEY = 0;   // the row the article's second sentence rounds to "casi ocho de cada diez"
export const chartU = u => ({ bars: SURVEY.rows.map((_, i) => smooth(0.04 + 0.08 * i, 0.16 + 0.08 * i, u) * (1 - smooth(0.9, 0.98, u))), tie: smooth(0.5, 0.66, u) * (1 - smooth(0.88, 0.96, u)) });

// ---------- 1.C.1 an interview, in Argentine voices (written for Atlas; the engineer is hypothetical) ----------
export const INTERVIEW = [
  ['A', "Hoy nos acompaña la ingeniera Lucía Ferreyra, que diseñó una aplicación para los viñedos de Mendoza. Lucía, ¿cómo surgió la idea?"],
  ['B', "Mi abuelo tenía un viñedo y regaba a ojo, como se hacía siempre. En los años de sequía perdía muchísima agua."],
  ['A', "¿Y qué hace exactamente la aplicación?"],
  ['B', "Unos sensores miden la humedad del suelo y la aplicación le avisa al productor cuándo regar y cuánto. Así se ahorra hasta un tercio del agua."],
  ['A', "¿Es cara para un productor pequeño?"],
  ['B', "Ese era el desafío. Por eso la ofrecemos a las cooperativas: los vecinos comparten los sensores y el costo."],
];
export const INTERVIEW_LANG = 'es-AR';
export const interviewU = u => { const n = INTERVIEW.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, up: smooth(0, 0.25, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 2.C.3 instructional guidance: protect your account (written for Atlas; Mexican voice) ----------
export const STEPS = [
  { es: "Crea una contraseña larga, de por lo menos doce caracteres.", verb: "Crea", neg: false },
  { es: "Activa la verificación en dos pasos.", verb: "Activa", neg: false },
  { es: "No compartas tu código con nadie, ni siquiera con tus amigos.", verb: "No compartas", neg: true },
  { es: "Actualiza las aplicaciones en cuanto lo pida el teléfono.", verb: "Actualiza", neg: false },
  { es: "Cierra la sesión cuando uses una computadora pública.", verb: "Cierra", neg: false },
];
export const STEPS_LANG = 'es-MX';
export const stepsU = u => STEPS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.A.1 commands: tú and usted, affirmative and negative ----------
export const CMD_ROWS = ["tú, sí", "tú, no", "usted, sí", "usted, no"];
export const CMD_VERBS = ['apagar', 'guardar', 'hacer'];
export const CMDS = [['apaga', 'guarda', 'haz'], ["no apagues", "no guardes", "no hagas"], ['apague', 'guarde', 'haga'], ["no apague", "no guarde", "no haga"]];
export const IRREG = [['hacer', 'haz'], ['poner', 'pon'], ['salir', 'sal'], ['tener', 'ten'], ['venir', 'ven'], ['decir', 'di'], ['ir', 've'], ['ser', 'sé']];

// ---------- 2.A.1 the subjunctive: a trigger flips the clause ----------
// subj: the trigger takes the subjunctive; the clause's verb is then apagues, else apagas
export const TRIG = [
  { es: "Recomiendo que", en: "我建议", subj: true, why: "建议" },
  { es: "Es importante que", en: "重要的是", subj: true, why: "表示判断的无人称表达" },
  { es: "Quiero que", en: "我想要", subj: true, why: "愿望,带有新的主语" },
  { es: "Es verdad que", en: "确实是", subj: false, why: "陈述事实:直陈式" },
];
export const CLAUSE = { ind: 'apagas', subj: 'apagues', rest: "el celular en clase." };
export const SUBJ_FORMS = [['hablar', 'hablo', 'hable'], ['comer', 'como', 'coma'], ['vivir', 'vivo', 'viva'], ['tener', 'tengo', 'tenga'], ['escribir', 'escribo', 'escriba']];
export const SUBJ_IRREG = [['ser', 'sea'], ['ir', 'vaya'], ['saber', 'sepa'], ['estar', 'esté'], ['dar', 'dé'], ['haber', 'haya']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 se: impersonal and passive ----------
export const SE = [
  { words: ["Se", 'vende', 'un', 'teléfono', 'usado.'], n: 's', en: "一部二手手机出售。" },
  { words: ["Se", 'venden', 'unos', 'teléfonos', 'usados.'], n: 'p', en: "二手手机出售。" },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Se habla español.", "说西班牙语。"], ["Se necesitan voluntarios.", "需要志愿者。"], ["Se dice que la inteligencia artificial cambiará el trabajo.", "据说人工智能将改变工作。"], ["En este laboratorio se trabaja mucho.", "人们在这个实验室里工作很努力。"]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introducción", es: "presenta el tema y tu postura", role: "引言:主题和你的立场(A 行)" },
  { name: "Argumento 1", es: "una razón, con evidencia de una fuente", role: "论点 1,附上来自某份材料的证据并加以说明" },
  { name: "Argumento 2", es: "otra razón, con otra fuente", role: "论点 2,附上另一份材料" },
  { name: "Argumento 3", es: "la objeción, y tu respuesta", role: "反方观点,并加以回应:常常就是第三份材料" },
  { name: "Conclusión", es: "resume y cierra", role: "结论:重述立场及其理由" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "El teletrabajo ahorra tiempo.", pairs: [
  { c: 'Además,', b: "reduce el tráfico.", en: "in addition", does: 'adds' },
  { c: "Sin embargo,", b: "puede aislar a los empleados.", en: 'however', does: 'contrasts' },
  { c: "Por lo tanto,", b: "muchas empresas lo ofrecen.", en: 'therefore', does: "引出结果" },
  { c: "Por ejemplo,", b: "nadie pierde horas en el autobús.", en: "例如", does: 'illustrates' },
] };
export const CONNECTORS = [["además, también", "in addition"], ["sin embargo, no obstante", 'however'], ["en cambio", "on the other hand"], ["por lo tanto, por eso", 'therefore'],
  ["ya que, puesto que", "因为"], ['aunque', 'although'], ["por ejemplo, es decir", "例如,也就是"], ["en conclusión, en resumen", "总之"]];
