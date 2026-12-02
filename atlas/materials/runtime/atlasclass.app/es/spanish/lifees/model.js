// Contemporary life (CED Unit 5, effective Fall 2026): everything the pages quote and the figure draws. The CED's
// skills and learning objectives are its own; the story, survey, radio report, race guide, sentences and the Q&A are
// written for Atlas, and every number in them is hypothetical (the pages say so). Meal times are typical ranges, not
// rules. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { day: 24, infer: 16, chart: 16, guide: 20, doubt: 20, emotion: 16, future: 16, porpara: 16, register: 18, fix: 16, cite: 18, compare: 18, qa: 24 };
export const STILL = { day: 19, infer: 10, chart: 12, guide: 15, doubt: 8, emotion: 5, future: 12, porpara: 10, register: 14, fix: 11, cite: 14, compare: 15, qa: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'es-ES';

// ---------- the opener: one day, two communities (typical times, hours from midnight) ----------
export const DAY = { from: 6, to: 24 };
// source: https://www.menorca.info/actualidad/dudas-respuestas/2024/07/27/2210965/comes-cenas-esto-dicen-expertos-sobre-horarios-comidas.html (comida ~14–15 h, cena ~21–22 h)
export const MEALS = {
  es: { name: "Madrid", es: "en Madrid", meals: [['desayuno', 7.5], ['comida', 14.5], ['merienda', 18], ['cena', 21.5]] },
  us: { name: "un pueblo de EE. UU.", es: "en un pueblo de EE. UU.", meals: [['breakfast', 7], ['lunch', 12], ['dinner', 18.5]] },
};
export const hourAt = u => DAY.from + (DAY.to - DAY.from) * smooth(0.04, 0.9, u);
export const clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
export const ESSENTIAL = [
  ["¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?", "¿Cómo ha cambiado la vida contemporánea en los últimos 20 años?"],
  ["¿Qué impacto tienen los valores culturales y las tradiciones en la vida contemporánea?", "¿Qué impacto tienen los valores y las tradiciones culturales en la vida contemporánea?"],
];
export const CONTEXTS = ["Educación y carrera", "Entretenimiento y medios", "Comida y salud", "Cultura popular", "Deportes y ocio", "Viajes y turismo"];

// ---------- 1.C.3 inference: a short narrative written for Atlas ----------
export const STORY = {
  lines: [
    "Lucía dejó la maleta junto a la puerta y miró la cocina por última vez.",
    "La taza de su padre seguía en el mismo sitio, con la cuchara dentro, como cada mañana desde hacía veinte años.",
    "En el móvil, el billete de avión brillaba: solo ida.",
    "Su madre le había preparado un táper con tortilla, «por si la comida del avión no vale nada».",
    "Nadie habló en el coche hasta el aeropuerto.",
    "En la puerta de embarque, su padre la abrazó largo rato y le dijo: «Llámanos cuando llegues, aunque sea tarde».",
  ],
  // what the text never says, and the lines that show it
  infer: [
    { line: 2, says: "solo ida (sin regreso)", means: "Lucía se va de casa por mucho tiempo, quizá para siempre" },
    { line: 4, says: "nadie habló (nadie dijo una palabra)", means: "la familia está triste o contiene la emoción" },
    { line: 3, says: "un recipiente con tortilla", means: "su madre muestra su cuidado con la comida" },
  ],
};
export const inferU = u => ({ clue: smooth(0.06, 0.2, u), more: smooth(0.28, 0.44, u), back: smooth(0.88, 0.98, u) });

// ---------- 1.C.2 conclusions: an audio report with a chart (both hypothetical, Córdoba, Argentina) ----------
export const SPORT = {
  title: "Jóvenes que hacen deporte al menos tres veces por semana", place: "una encuesta a 1.200 jóvenes de Córdoba, Argentina (hipotética)", n: 1200,
  rows: [["12 a 14 años", 71], ["15 a 17 años", 54], ["18 a 20 años", 38], ["21 a 24 años", 31]],
};
export const REPORT = [
  ['A', "Según una encuesta a mil doscientos jóvenes cordobeses, el deporte se abandona con la edad: siete de cada diez chicos de doce a catorce años entrenan tres veces por semana; a los veinte, menos de cuatro."],
  ['B', "Yo jugaba al vóley en el club del barrio. Cuando empecé la facultad y a trabajar los fines de semana en un bar, ya no me daban los tiempos."],
  ['A', "Los entrenadores proponen clubes con horarios nocturnos y equipos mixtos para adultos jóvenes. Algunos ya tienen lista de espera."],
];
export const REPORT_LANG = 'es-AR';   // a reporter and a young woman from Córdoba: Argentine Spanish (the Córdoba accent)
export const chartU = u => SPORT.rows.map((_, i) => smooth(0.04 + 0.1 * i, 0.16 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- instructional guidance: before your first fun run (written for Atlas) ----------
export const STEPS = [
  { es: "Inscríbete en la web antes del 10 de mayo.", en: "Inscríbete en el sitio web antes del 10 de mayo." },
  { es: "Recoge tu dorsal el sábado, en el polideportivo.", en: "Recoge tu dorsal el sábado en el polideportivo." },
  { es: "No estrenes zapatillas el día de la carrera.", en: "No te pongas zapatos recién estrenados el día de la carrera." },
  { es: "Bebe agua antes de tener sed.", en: "Bebe agua antes de tener sed." },
  { es: "Si te mareas, para y avisa a un voluntario.", en: "Si te sientes mareado, detente y avisa a un voluntario." },
];
export const STEP_INFER = 2;   // the step whose reason is left unsaid: break new shoes in first
export const guideU = u => STEPS.map((_, i) => smooth(0.04 + 0.15 * i, 0.14 + 0.15 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the subjunctive after doubt and denial ----------
// each trigger and the mood its clause takes; the clause is the same each time
export const DOUBT = [
  { t: "Creo que", mood: 'ind', en: "Creo que" }, { t: "No creo que", mood: 'subj', en: "No creo que" },
  { t: "Es verdad que", mood: 'ind', en: "Es verdad que" }, { t: "Dudo que", mood: 'subj', en: "Dudo que" },
];
export const CLAUSE = { subj: "el horario", ind: 'es', sub: "sea", rest: 'sano' };
export const MORE_DOUBT = { subj: ["dudar que", "no creer que", "no pensar que", "no es verdad que", "no es cierto que", "negar que", "es posible que", 'quizás'], ind: ["creer que", "pensar que", "es verdad que", "es cierto que", "estar seguro de que", "no dudar que"] };
export const doubtU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, flip: smooth(0.15, 0.35, v) }; };

// ---------- the subjunctive after emotion; one subject takes the infinitive ----------
export const EMOTION = {
  two: { words: ["Me alegra", 'que', 'vengas', "a la fiesta"], en: "Me alegra que vengas a la fiesta." },
  one: { words: ["Me alegra", 'venir', "a la fiesta"], en: "Me alegra ir a la fiesta." },
  triggers: [["me alegra que", "Me alegra que"], ["siento que", "Lamento que"], ["me sorprende que", "me sorprende que"], ["me molesta que", "me molesta que"], ["tengo miedo de que", "temo que"], ["es una pena que", "es una lástima que"]],
};
export const emoU = u => ({ a: smooth(0.06, 0.2, u) * (1 - smooth(0.46, 0.54, u)), b: smooth(0.54, 0.68, u) * (1 - smooth(0.92, 1, u)) });

// ---------- the future and the conditional ----------
export const FUT = ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'];
export const COND = ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'];
export const PERSONS = ['yo', 'tú', "él, ella, usted", 'nosotros', 'vosotros', "ellos, ustedes"];
export const STEMS = [['tener', 'tendr-'], ['salir', 'saldr-'], ['poder', 'podr-'], ['hacer', 'har-'], ['decir', 'dir-'], ['querer', 'querr-'], ['venir', 'vendr-'], ['saber', 'sabr-']];
export const PLANS = [
  { t: 2, es: "El año que viene estudiaré en Valencia.", en: "El próximo año estudiaré en Valencia.", kind: 'future' },
  { t: 4, es: "Después buscaré trabajo en un hotel.", en: "Luego buscaré trabajo en un hotel.", kind: 'future' },
  { t: 5.5, es: "Si tuviera dinero, viajaría por Sudamérica.", en: "Si tuviera dinero, viajaría por Sudamérica.", kind: 'conditional' },
];
export const futU = u => ({ a: smooth(0.05, 0.18, u), b: smooth(0.24, 0.38, u), c: smooth(0.46, 0.62, u), back: smooth(0.9, 0.98, u) });

// ---------- por and para ----------
export const PORPARA = [
  ['para', 'destination', "Salgo para Lima mañana.", "Salgo para Lima mañana."],
  ['para', "propósito (+ infinitivo)", "Estudio para ser médica.", "Estudio (para) ser médico."],
  ['para', 'deadline', "Lo necesito para el lunes.", "Lo necesito para el lunes."],
  ['para', 'recipient', "Este regalo es para ti.", "Este regalo es para ti."],
  ['por', "a través de, a lo largo de", "Paseamos por el centro.", "Caminamos por el centro."],
  ['por', 'cause', "Gracias por la invitación.", "Gracias por la invitación."],
  ['por', "intercambio, precio", "Pagué diez euros por la entrada.", "Pagué diez euros por la entrada."],
  ['por', 'means', "Hablamos por videollamada.", "Hablamos por videollamada."],
];
export const routeU = u => ({ go: smooth(0.06, 0.8, u), back: smooth(0.9, 0.98, u) });

// ---------- 2.A.4 register: how far apart, for whom ----------
export const SITUATIONS = [
  { who: "un amigo de tu edad", es: "¿Vienes al partido el sábado?", form: 'tú', gap: 2.6 },
  { who: "el interlocutor grabado del examen", es: "¿Podría repetir la pregunta, por favor?", form: "usted (o igual que la pregunta)", gap: 7 },
  { who: "un entrevistador de trabajo", es: "Le agradezco mucho su tiempo.", form: 'usted', gap: 8.4 },
];

// ---------- 2.B.2 self-correction: the slip stays (it was spoken), the repair follows ----------
export const FIX = { words: ["Ayer", 'fue', 'perdón,', 'fui', "al cine con mis primos"], slip: 1, cue: 2, repair: 3 };
export const fixU = u => ({ slip: smooth(0.06, 0.2, u), cue: smooth(0.34, 0.46, u), repair: smooth(0.46, 0.6, u), back: smooth(0.9, 0.98, u) });
export const FILLERS = ['pues…', 'bueno…', "a ver…", "o sea…", "es decir…", "déjame pensar…"];

// ---------- 2.C.5 citing sources aloud ----------
export const CITES = [
  ["Según la fuente 1, …", "Según la fuente 1, …"],
  ["Como dice el artículo de…, …", "Como dice el artículo de…, …"],
  ["En la entrevista que escuché, …", "En la entrevista que escuché, …"],
  ["Los datos del gráfico muestran que…", "Los datos del gráfico muestran que …"],
];
export const citeU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, on: smooth(0.1, 0.35, v) * (1 - smooth(0.85, 1, v)) }; };

// ---------- 3.A.2 the cultural comparison: two communities, row by row ----------
export const COMPARE = {
  left: "la comida de mediodía en España", right: "el almuerzo en muchas escuelas secundarias de EE. UU.",
  rows: [
    { kind: 'product', a: "el menú del día: primer plato, segundo plato, postre, pan y una bebida a precio fijo", b: "un almuerzo en bandeja o una fiambrera" },
    { kind: 'practice', a: "sentarse durante una hora o más, a menudo en la comida principal del día", b: "unos treinta minutos en una cafetería, entre clases" },
    { kind: 'perspective', a: "la comida es una pausa real, compartida con otros", b: "la jornada escolar valora el tiempo para las clases y las actividades" },
  ],
};
export const compareU = u => COMPARE.rows.map((_, i) => smooth(0.06 + 0.24 * i, 0.22 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- the Project Q&A (CED p. 91, scoring guidelines pp. 128–131) ----------
export const QA = {
  intro: [['A', "Gracias por tu presentación sobre la música y los jóvenes. Te voy a hacer cuatro preguntas."]],
  qs: [
    "¿Cómo encontraste la información para tu presentación?",
    "¿Qué aspecto de esa música te parece más importante para los jóvenes de esa comunidad?",
    "¿En qué se parece o se diferencia de la música que escuchan los jóvenes de tu comunidad?",
    "¿Crees que esa música seguirá siendo importante dentro de veinte años? ¿Por qué?",
  ],
  seconds: 40, plays: 2, points: 9,
  rubric: [["Ejecución de la tarea", 2, "responder cada pregunta de forma adecuada y completa"], ["Comprensión cultural", 2, "una comparación cultural, o una reflexión sobre las perspectivas y los productos o las prácticas, en al menos una respuesta"],
    ["Control de la lengua", 3, "una variedad de vocabulario y estructuras, errores que no impidan la comprensión"], ["Fluidez", 2, "pronunciación clara, ritmo y entonación naturales"]],
  shape: ["Respuesta", "Razón", "Ejemplo", "Conectar"],
};
export const qaU = u => { const k = Math.min(Math.floor(u * 4), 3), v = u * 4 - k; return { k, ask: smooth(0, 0.15, v) * (1 - smooth(0.85, 1, v)), sweep: smooth(0.2, 0.95, v) }; };
