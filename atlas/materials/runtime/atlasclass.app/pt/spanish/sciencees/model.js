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
  { row: 'A', name: "Posição", max: 1, top: "apresenta uma posição que responde diretamente ao tema" },
  { row: 'B', name: "Uso de fontes", max: 2, top: "usa as três fontes para sustentar a posição, com pouca ou nenhuma interpretação equivocada" },
  { row: 'C', name: "Argumentação", max: 2, top: "apresenta teses e explica com evidências como elas sustentam a posição" },
  { row: 'D', name: "Organização", max: 2, top: "uma estrutura lógica, com conectivos coesivos que melhoram o fluxo" },
  { row: 'E', name: "Controle da língua", max: 3, top: "uma ampla variedade de vocabulário e de estruturas, sem erros que prejudiquem a compreensão" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Los", 'agricultores', 'riegan', 'menos', 'porque', "un sensor", 'mide', "la humedad", "del suelo."],
  unknown: 2, cues: [1, 7, 8], gloss: "água (as lavouras deles)", en: "Os agricultores regam menos porque um sensor mede a umidade do solo." };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'desconectar', bits: ['des', 'conect', 'ar'], en: "desconectar", why: "des- desfaz: conectar → desconectar" },
  { word: 'inalámbrico', bits: ['in', 'alámbr', 'ico'], en: 'wireless', why: "in- (não) + alambre (fio) + -ico (adjetivo)" },
  { word: 'teletrabajo', bits: ['tele', 'trabaj', 'o'], en: "trabalho remoto", why: "tele- (à distância) + trabajo (trabalho)" },
];
export const AFFIX = [['des-', "desfaz ou inverte", "descargar (baixar), desactivar"], ["in-, im-", 'not', "inseguro, imposible"], ['re-', 'again', "reiniciar (recomeçar), reciclar"],
  ['-ción', '-tion', "la conexión, la investigación"], ["-dor, -dora", "uma pessoa ou máquina que faz", "el investigador, la computadora"], ['-mente', '-ly', "rápidamente, fácilmente"], ["-able, -ible", '-able', "reciclable, accesible"]];

// ---------- 1.B.5 cognates and false cognates ----------
// true: the look-alike means the same
export const COGNATES = [
  { es: "la tecnología", looks: 'technology', means: 'technology', true: true },
  { es: "la aplicación", looks: 'application', means: "aplicação, um app", true: true },
  { es: 'actual', looks: 'actual', means: "atual, de hoje", true: false },
  { es: 'realizar', looks: 'realize', means: "realizar, levar a cabo", true: false },
];
export const FALSE = [['actual', "atual (actual = real, verdadero)"], ['realizar', "realizar, levar a cabo (to realize = darse cuenta)"], ["la carpeta", "pasta (carpet = la alfombra)"],
  ["la librería", "livraria (library = la biblioteca)"], ['éxito', "sucesso (exit = la salida)"], ['embarazada', "grávida (embarrassed = avergonzada)"], ["la red", "rede"]];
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
export const CMD_ROWS = ["tú, sim", "tú, não", "usted, sim", "usted, não"];
export const CMD_VERBS = ['apagar', 'guardar', 'hacer'];
export const CMDS = [['apaga', 'guarda', 'haz'], ["no apagues", "no guardes", "no hagas"], ['apague', 'guarde', 'haga'], ["no apague", "no guarde", "no haga"]];
export const IRREG = [['hacer', 'haz'], ['poner', 'pon'], ['salir', 'sal'], ['tener', 'ten'], ['venir', 'ven'], ['decir', 'di'], ['ir', 've'], ['ser', 'sé']];

// ---------- 2.A.1 the subjunctive: a trigger flips the clause ----------
// subj: the trigger takes the subjunctive; the clause's verb is then apagues, else apagas
export const TRIG = [
  { es: "Recomiendo que", en: "Eu recomendo que", subj: true, why: "uma recomendação" },
  { es: "Es importante que", en: "É importante que", subj: true, why: "uma expressão impessoal de julgamento" },
  { es: "Quiero que", en: "Eu quero que", subj: true, why: "um desejo, com um novo sujeito" },
  { es: "Es verdad que", en: "É verdade que", subj: false, why: "uma afirmação de fato: indicativo" },
];
export const CLAUSE = { ind: 'apagas', subj: 'apagues', rest: "el celular en clase." };
export const SUBJ_FORMS = [['hablar', 'hablo', 'hable'], ['comer', 'como', 'coma'], ['vivir', 'vivo', 'viva'], ['tener', 'tengo', 'tenga'], ['escribir', 'escribo', 'escriba']];
export const SUBJ_IRREG = [['ser', 'sea'], ['ir', 'vaya'], ['saber', 'sepa'], ['estar', 'esté'], ['dar', 'dé'], ['haber', 'haya']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 se: impersonal and passive ----------
export const SE = [
  { words: ["Se", 'vende', 'un', 'teléfono', 'usado.'], n: 's', en: "Vende-se um celular usado." },
  { words: ["Se", 'venden', 'unos', 'teléfonos', 'usados.'], n: 'p', en: "Vendem-se celulares usados." },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Se habla español.", "Fala-se espanhol."], ["Se necesitan voluntarios.", "Precisa-se de voluntários."], ["Se dice que la inteligencia artificial cambiará el trabajo.", "Diz-se que a inteligência artificial vai mudar o trabalho."], ["En este laboratorio se trabaja mucho.", "Neste laboratório se trabalha muito."]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introducción", es: "presenta el tema y tu postura", role: "introdução: o tema e a sua posição (Linha A)" },
  { name: "Argumento 1", es: "una razón, con evidencia de una fuente", role: "afirmação 1, com evidência de uma fonte, explicada" },
  { name: "Argumento 2", es: "otra razón, con otra fuente", role: "afirmação 2, com outra fonte" },
  { name: "Argumento 3", es: "la objeción, y tu respuesta", role: "o outro lado, respondido: muitas vezes a terceira fonte" },
  { name: "Conclusión", es: "resume y cierra", role: "conclusão: a posição, retomada com seus motivos" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "El teletrabajo ahorra tiempo.", pairs: [
  { c: 'Además,', b: "reduce el tráfico.", en: "in addition", does: 'adds' },
  { c: "Sin embargo,", b: "puede aislar a los empleados.", en: 'however', does: 'contrasts' },
  { c: "Por lo tanto,", b: "muchas empresas lo ofrecen.", en: 'therefore', does: "tira uma consequência" },
  { c: "Por ejemplo,", b: "nadie pierde horas en el autobús.", en: "por exemplo", does: 'illustrates' },
] };
export const CONNECTORS = [["además, también", "in addition"], ["sin embargo, no obstante", 'however'], ["en cambio", "on the other hand"], ["por lo tanto, por eso", 'therefore'],
  ["ya que, puesto que", "já que, porque"], ['aunque', 'although'], ["por ejemplo, es decir", "por exemplo, isto é"], ["en conclusión, en resumen", "em conclusão"]];
