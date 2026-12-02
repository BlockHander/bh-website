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
  { row: 'A', name: "위치", max: 1, top: "문제에 직접 답하는 입장을 제시한다" },
  { row: 'B', name: "자료 사용", max: 2, top: "세 자료를 모두 활용해 입장을 뒷받침하며, 오해가 있어도 사소하거나 없다" },
  { row: 'C', name: "논증", max: 2, top: "주장을 제시하고 증거로 그것이 입장을 어떻게 뒷받침하는지 설명한다" },
  { row: 'D', name: "조직", max: 2, top: "글의 흐름을 높이는 연결 표현이 있는 논리적 구조" },
  { row: 'E', name: "언어 통제", max: 3, top: "폭넓고 다양한 어휘와 구조, 이해를 방해하는 오류 없음" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Los", 'agricultores', 'riegan', 'menos', 'porque', "un sensor", 'mide', "la humedad", "del suelo."],
  unknown: 2, cues: [1, 7, 8], gloss: "물 (그들의 작물)", en: "센서가 흙의 습도를 재기 때문에 농부들은 물을 덜 줍니다." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'desconectar', bits: ['des', 'conect', 'ar'], en: "연결을 끊다", why: "des-는 되돌린다: conectar → desconectar" },
  { word: 'inalámbrico', bits: ['in', 'alámbr', 'ico'], en: 'wireless', why: "in- (부정) + alambre (철사) + -ico (형용사)" },
  { word: 'teletrabajo', bits: ['tele', 'trabaj', 'o'], en: "원격 근무", why: "tele- (멀리) + trabajo (일)" },
];
export const AFFIX = [['des-', "되돌리거나 반대로 함", "descargar (내려받다), desactivar"], ["in-, im-", 'not', "inseguro, imposible"], ['re-', 'again', "reiniciar (다시 시작하다), reciclar"],
  ['-ción', '-tion', "la conexión, la investigación"], ["-dor, -dora", "하는 사람이나 기계", "el investigador, la computadora"], ['-mente', '-ly', "rápidamente, fácilmente"], ["-able, -ible", '-able', "reciclable, accesible"]];

// ---------- 1.B.5 cognates and false cognates ----------
// true: the look-alike means the same
export const COGNATES = [
  { es: "la tecnología", looks: 'technology', means: 'technology', true: true },
  { es: "la aplicación", looks: 'application', means: "적용, 앱", true: true },
  { es: 'actual', looks: 'actual', means: "현재의, 오늘날의", true: false },
  { es: 'realizar', looks: 'realize', means: "수행하다", true: false },
];
export const FALSE = [['actual', "현재의 (actual = real, verdadero)"], ['realizar', "수행하다 (to realize = darse cuenta)"], ["la carpeta", "폴더 (carpet = la alfombra)"],
  ["la librería", "서점 (library = la biblioteca)"], ['éxito', "성공 (exit = la salida)"], ['embarazada', "임신한 (embarrassed = avergonzada)"], ["la red", "네트워크, 망"]];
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
export const CMD_ROWS = ["tú, 긍정", "tú, 부정", "usted, 긍정", "usted, 부정"];
export const CMD_VERBS = ['apagar', 'guardar', 'hacer'];
export const CMDS = [['apaga', 'guarda', 'haz'], ["no apagues", "no guardes", "no hagas"], ['apague', 'guarde', 'haga'], ["no apague", "no guarde", "no haga"]];
export const IRREG = [['hacer', 'haz'], ['poner', 'pon'], ['salir', 'sal'], ['tener', 'ten'], ['venir', 'ven'], ['decir', 'di'], ['ir', 've'], ['ser', 'sé']];

// ---------- 2.A.1 the subjunctive: a trigger flips the clause ----------
// subj: the trigger takes the subjunctive; the clause's verb is then apagues, else apagas
export const TRIG = [
  { es: "Recomiendo que", en: "~을 권한다", subj: true, why: "권고" },
  { es: "Es importante que", en: "~은 중요하다", subj: true, why: "판단을 나타내는 비인칭 표현" },
  { es: "Quiero que", en: "나는 ~을 원한다", subj: true, why: "새 주어가 있는 소망" },
  { es: "Es verdad que", en: "~은 사실이다", subj: false, why: "사실의 진술: 직설법" },
];
export const CLAUSE = { ind: 'apagas', subj: 'apagues', rest: "el celular en clase." };
export const SUBJ_FORMS = [['hablar', 'hablo', 'hable'], ['comer', 'como', 'coma'], ['vivir', 'vivo', 'viva'], ['tener', 'tengo', 'tenga'], ['escribir', 'escribo', 'escriba']];
export const SUBJ_IRREG = [['ser', 'sea'], ['ir', 'vaya'], ['saber', 'sepa'], ['estar', 'esté'], ['dar', 'dé'], ['haber', 'haya']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 se: impersonal and passive ----------
export const SE = [
  { words: ["Se", 'vende', 'un', 'teléfono', 'usado.'], n: 's', en: "중고 휴대폰이 판매 중입니다." },
  { words: ["Se", 'venden', 'unos', 'teléfonos', 'usados.'], n: 'p', en: "중고 휴대폰들이 판매 중입니다." },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Se habla español.", "스페인어가 쓰인다."], ["Se necesitan voluntarios.", "자원봉사자가 필요하다."], ["Se dice que la inteligencia artificial cambiará el trabajo.", "사람들은 인공지능이 일을 바꿀 것이라고 말합니다."], ["En este laboratorio se trabaja mucho.", "이 연구실에서는 열심히 일합니다."]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introducción", es: "presenta el tema y tu postura", role: "서론: 주제와 자신의 입장(A행)" },
  { name: "Argumento 1", es: "una razón, con evidencia de una fuente", role: "주장 1, 자료에서 가져온 근거와 그 설명" },
  { name: "Argumento 2", es: "otra razón, con otra fuente", role: "주장 2, 다른 자료와 함께" },
  { name: "Argumento 3", es: "la objeción, y tu respuesta", role: "반대편 입장에 대한 응답: 흔히 세 번째 자료" },
  { name: "Conclusión", es: "resume y cierra", role: "결론: 입장을 이유와 함께 다시 말하기" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "El teletrabajo ahorra tiempo.", pairs: [
  { c: 'Además,', b: "reduce el tráfico.", en: "in addition", does: 'adds' },
  { c: "Sin embargo,", b: "puede aislar a los empleados.", en: 'however', does: 'contrasts' },
  { c: "Por lo tanto,", b: "muchas empresas lo ofrecen.", en: 'therefore', does: "결과를 이끌어 냄" },
  { c: "Por ejemplo,", b: "nadie pierde horas en el autobús.", en: "예를 들면", does: 'illustrates' },
] };
export const CONNECTORS = [["además, también", "in addition"], ["sin embargo, no obstante", 'however'], ["en cambio", "on the other hand"], ["por lo tanto, por eso", 'therefore'],
  ["ya que, puesto que", "~이므로, ~때문에"], ['aunque', 'although'], ["por ejemplo, es decir", "예를 들어, 즉"], ["en conclusión, en resumen", "결론적으로"]];
