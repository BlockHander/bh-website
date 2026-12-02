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
  { row: 'A', name: "स्थिति", max: 1, top: "ऐसी राय रखता है जो सीधे प्रश्न का उत्तर देती है" },
  { row: 'B', name: "स्रोत का प्रयोग", max: 2, top: "राय के समर्थन में तीनों स्रोतों का उपयोग करता है, मामूली या बिना किसी ग़लत व्याख्या के" },
  { row: 'C', name: "तर्क", max: 2, top: "दावे प्रस्तुत करता है और प्रमाण से समझाता है कि वे पक्ष का समर्थन कैसे करते हैं" },
  { row: 'D', name: "संगठन", max: 2, top: "तार्किक संरचना, जोड़ने वाले साधनों के साथ जो प्रवाह बढ़ाते हैं" },
  { row: 'E', name: "भाषा-नियंत्रण", max: 3, top: "शब्दावली और संरचनाओं की विस्तृत विविधता, कोई ऐसी त्रुटि नहीं जो समझ में बाधा डाले" },
];
// a sample essay's scores, filled in row by row on the rubric board (written for Atlas)
export const SCORED = [1, 2, 2, 1, 2];
export const rubricU = u => ROWS.map((_, i) => smooth(0.06 + 0.15 * i, 0.18 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from context ----------
export const CONTEXT = { words: ["Los", 'agricultores', 'riegan', 'menos', 'porque', "un sensor", 'mide', "la humedad", "del suelo."],
  unknown: 2, cues: [1, 7, 8], gloss: "पानी (उनकी फसलों को)", en: "किसान कम पानी देते हैं क्योंकि एक सेंसर मिट्टी की नमी मापता है।" };
export const contextU = u => ({ cue: [0, 1, 2].map(i => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.88, 0.98, u))), guess: smooth(0.66, 0.78, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 1.B.5 word formation: prefix, root, ending ----------
export const PARTS = [
  { word: 'desconectar', bits: ['des', 'conect', 'ar'], en: "डिस्कनेक्ट करना", why: "des- उलटता है: conectar → desconectar" },
  { word: 'inalámbrico', bits: ['in', 'alámbr', 'ico'], en: 'wireless', why: "in- (नहीं) + alambre (तार) + -ico (विशेषण)" },
  { word: 'teletrabajo', bits: ['tele', 'trabaj', 'o'], en: "दूर से काम", why: "tele- (दूर से) + trabajo (काम)" },
];
export const AFFIX = [['des-', "उलट देता है या पूर्ववत् करता है", "descargar (डाउनलोड करना), desactivar"], ["in-, im-", 'not', "inseguro, imposible"], ['re-', 'again', "reiniciar (दोबारा चालू करना), reciclar"],
  ['-ción', '-tion', "la conexión, la investigación"], ["-dor, -dora", "वह व्यक्ति या मशीन जो करती है", "el investigador, la computadora"], ['-mente', '-ly', "rápidamente, fácilmente"], ["-able, -ible", '-able', "reciclable, accesible"]];

// ---------- 1.B.5 cognates and false cognates ----------
// true: the look-alike means the same
export const COGNATES = [
  { es: "la tecnología", looks: 'technology', means: 'technology', true: true },
  { es: "la aplicación", looks: 'application', means: "आवेदन, ऐप", true: true },
  { es: 'actual', looks: 'actual', means: "वर्तमान, आज का", true: false },
  { es: 'realizar', looks: 'realize', means: "अंजाम देना", true: false },
];
export const FALSE = [['actual', "वर्तमान (actual = असली, verdadero)"], ['realizar', "अंजाम देना (to realize = darse cuenta)"], ["la carpeta", "फ़ोल्डर (carpet = la alfombra)"],
  ["la librería", "किताबों की दुकान (library = la biblioteca)"], ['éxito', "सफलता (exit = la salida)"], ['embarazada', "गर्भवती (embarrassed = avergonzada)"], ["la red", "नेटवर्क, जाल"]];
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
  { es: "Recomiendo que", en: "मैं सुझाव देता हूँ कि", subj: true, why: "एक सिफ़ारिश" },
  { es: "Es importante que", en: "यह ज़रूरी है कि", subj: true, why: "निर्णय बताने वाली एक अव्यक्तिक अभिव्यक्ति" },
  { es: "Quiero que", en: "मैं चाहता हूँ", subj: true, why: "एक इच्छा, नए कर्ता के साथ" },
  { es: "Es verdad que", en: "यह सच है कि", subj: false, why: "तथ्य का कथन: इंडिकेटिव" },
];
export const CLAUSE = { ind: 'apagas', subj: 'apagues', rest: "el celular en clase." };
export const SUBJ_FORMS = [['hablar', 'hablo', 'hable'], ['comer', 'como', 'coma'], ['vivir', 'vivo', 'viva'], ['tener', 'tengo', 'tenga'], ['escribir', 'escribo', 'escriba']];
export const SUBJ_IRREG = [['ser', 'sea'], ['ir', 'vaya'], ['saber', 'sepa'], ['estar', 'esté'], ['dar', 'dé'], ['haber', 'haya']];
export const subjU = u => ({ throw: smooth(0.15, 0.4, u) * (1 - smooth(0.85, 1, u)) });

// ---------- 2.A.1 se: impersonal and passive ----------
export const SE = [
  { words: ["Se", 'vende', 'un', 'teléfono', 'usado.'], n: 's', en: "एक पुराना फ़ोन बिकाऊ है।" },
  { words: ["Se", 'venden', 'unos', 'teléfonos', 'usados.'], n: 'p', en: "पुराने फ़ोन बिकाऊ हैं।" },
];
export const SE_VERB = 1, SE_NOUN = 3;
export const seU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const SE_MORE = [["Se habla español.", "स्पैनिश बोली जाती है।"], ["Se necesitan voluntarios.", "स्वयंसेवकों की ज़रूरत है।"], ["Se dice que la inteligencia artificial cambiará el trabajo.", "कहा जाता है कि कृत्रिम बुद्धिमत्ता काम को बदल देगी।"], ["En este laboratorio se trabaja mucho.", "इस प्रयोगशाला में लोग बहुत मेहनत करते हैं।"]];

// ---------- 2.D.1 the essay's paragraphs ----------
export const PARAS = [
  { name: "Introducción", es: "presenta el tema y tu postura", role: "भूमिका: विषय और आपकी राय (Row A)" },
  { name: "Argumento 1", es: "una razón, con evidencia de una fuente", role: "दावा 1, किसी स्रोत के प्रमाण के साथ, समझाया हुआ" },
  { name: "Argumento 2", es: "otra razón, con otra fuente", role: "दावा 2, किसी और स्रोत के साथ" },
  { name: "Argumento 3", es: "la objeción, y tu respuesta", role: "दूसरा पक्ष, जिसका उत्तर दिया गया: अक्सर तीसरा स्रोत" },
  { name: "Conclusión", es: "resume y cierra", role: "निष्कर्ष: राय, अपने कारणों के साथ दोबारा कही गई" },
];
export const essayU = u => PARAS.map((_, i) => smooth(0.05 + 0.16 * i, 0.17 + 0.16 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 2.D.2 cohesive devices ----------
export const LINK = { a: "El teletrabajo ahorra tiempo.", pairs: [
  { c: 'Además,', b: "reduce el tráfico.", en: "in addition", does: 'adds' },
  { c: "Sin embargo,", b: "puede aislar a los empleados.", en: 'however', does: 'contrasts' },
  { c: "Por lo tanto,", b: "muchas empresas lo ofrecen.", en: 'therefore', does: "परिणाम निकालता है" },
  { c: "Por ejemplo,", b: "nadie pierde horas en el autobús.", en: "उदाहरण के लिए", does: 'illustrates' },
] };
export const CONNECTORS = [["además, también", "in addition"], ["sin embargo, no obstante", 'however'], ["en cambio", "on the other hand"], ["por lo tanto, por eso", 'therefore'],
  ["ya que, puesto que", "क्योंकि"], ['aunque', 'although'], ["por ejemplo, es decir", "उदाहरण के लिए, यानी"], ["en conclusión, en resumen", "निष्कर्ष में"]];
