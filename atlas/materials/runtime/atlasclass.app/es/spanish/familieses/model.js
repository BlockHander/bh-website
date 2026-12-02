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
export const UNITS = ["Familias y comunidades", "Lengua y cultura", "Arte y creatividad", "Ciencia y tecnología", "Vida contemporánea", "Contextos globales"];
export const MODES = [
  { key: 'interpretive', name: "Interpretativo", does: "entender lo que lees y oyes: artículos, gráficos, textos literarios, reportajes de audio, entrevistas" },
  { key: 'interpersonal', name: "Interpersonal", does: "intercambiar con alguien: en el examen, el Proyecto de preguntas y respuestas" },
  { key: 'presentational', name: "Presentacional", does: "hablar o escribir para un público: la Presentación del proyecto y el Ensayo argumentativo" },
];
// Spanish is an official language in these 20 countries and in Puerto Rico (a US territory); names as world/geo.js has them
export const HISPANIC = ["España", 'Mexico', "Guatemala", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panamá", "Cuba", 'Dominican Rep.',
  "Puerto Rico", "Colombia", "Venezuela", "Ecuador", "Perú", "Bolivia", "Chile", "Argentina", "Paraguay", "Uruguay", 'Eq. Guinea'];
export const COUNTRIES = HISPANIC.length - 1;
// the opener lights the Spanish-speaking world a region at a time
export const REGIONS = [
  { name: "España", es: "España", has: ["España"] },
  { name: 'Mexico', es: "México", has: ['Mexico'] },
  { name: "Centroamérica", es: "Centroamérica", has: ["Guatemala", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panamá"] },
  { name: "El Caribe", es: "el Caribe", has: ["Cuba", 'Dominican Rep.', "Puerto Rico"] },
  { name: "Los Andes", es: "los Andes", has: ["Colombia", "Venezuela", "Ecuador", "Perú", "Bolivia", "Chile"] },
  { name: "El Cono Sur", es: "el Cono Sur", has: ["Argentina", "Paraguay", "Uruguay"] },
  { name: 'Equatorial Guinea', es: "Guinea Ecuatorial", has: ['Eq. Guinea'] },
];
export const mapU = u => REGIONS.map((_, i) => smooth(0.04 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.9, 0.98, u)));
export const regionNow = u => { const r = mapU(u); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

// ---------- 3.A.1 products, practices, perspectives (CED p. 6), with one example ----------
export const PPP = [
  { key: 'product', name: "Producto", es: 'producto', def: "un artefacto tangible o intangible: ropa, herramientas, comida, monumentos, obras de arte, relatos", eg: "la larga comida del domingo y sus platos" },
  { key: 'practice', name: "Práctica", es: 'práctica', def: "un patrón de conducta social: cómo se saluda, se relaciona y celebra la gente", eg: "la sobremesa: quedarse en la mesa conversando después de comer" },
  { key: 'perspective', name: "Perspectiva", es: 'perspectiva', def: "los valores, creencias y actitudes que hay debajo de los productos y las prácticas", eg: "el tiempo con la familia vale más que apurarse hacia lo siguiente" },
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
  { verb: 'ser', use: 'origin', es: "Mi abuela es de Oaxaca.", en: "Mi abuela es de Oaxaca." },
  { verb: 'estar', use: 'location', es: "Mi abuela está en Oaxaca.", en: "Mi abuela está en Oaxaca (ahora mismo)." },
  { verb: 'ser', use: "un rasgo", es: "Mi primo es alegre.", en: "Mi primo es una persona alegre." },
  { verb: 'estar', use: "una condición", es: "Mi primo está cansado.", en: "Mi primo está cansado (hoy)." },
  { verb: 'ser', use: "dónde tiene lugar un evento", es: "La fiesta es en casa de mis tíos.", en: "La fiesta es en casa de mis tíos." },
  { verb: 'estar', use: "un resultado o un estado", es: "La mesa está puesta.", en: "La mesa está puesta." },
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
export const MORE = [["el nieto, la nieta", "nieto, nieta"], ["el sobrino, la sobrina", "sobrino, sobrina"], ["el suegro, la suegra", "suegro, suegra"],
  ["el cuñado, la cuñada", "cuñado, cuñada"], ["el padrino, la madrina", "padrino, madrina"], ["los compadres", "los padres y los padrinos de un niño, entre sí"]];

// ---------- 2.C.1 opinions with gustar: the verb agrees with what is liked ----------
export const GUSTAR = [
  { words: ["Me", 'gusta', 'la', 'fiesta', "del barrio"], n: 's', en: "Me gusta la fiesta del barrio." },
  { words: ["Me", 'gustan', 'las', 'fiestas', "del barrio"], n: 'p', en: "Me gustan las fiestas del barrio." },
];
export const LIKED = 3, GVERB = 1;
export const gustarU = u => ({ swap: smooth(0.4, 0.5, u), follow: smooth(0.52, 0.64, u), back: smooth(0.9, 1, u) });
export const OPINION = ["Me gusta…", "Me encanta…", "Me molesta…", 'Prefiero…', "Creo que…", "Pienso que…", "En mi opinión,…", "Para mí,…"];

// ---------- 2.B.1 circumlocution: describe the word you don't have ----------
export const GAP = { before: ["Vamos a hacer", "el sábado."], missing: 'potluck', fill: ["una comida", 'donde', "cada uno", 'trae', "un plato"] };
export const FRAMES = [
  ["Es una cosa que se usa para…", "Es una cosa que usas para…"], ["Es una persona que…", "Es una persona que…"], ["Es un lugar donde…", "Es un lugar donde…"],
  ["Es como…, pero…", "Es como…, pero…"], ["Es lo contrario de…", "Es lo contrario de…"], ["O sea,…", "I mean,…"],
];
export const gapU = u => ({ ask: smooth(0.06, 0.18, u), fill: smooth(0.3, 0.6, u), back: smooth(0.88, 0.98, u) });

// ---------- 2.B.3 pronunciation: syllables and stress ----------
// syl: the syllables; at: the stressed one; why: the rule
export const STRESS = [
  { word: 'familia', syl: ['fa', 'mi', 'lia'], at: 1, why: "termina en vocal: acento en la penúltima sílaba, sin tilde" },
  { word: 'ciudad', syl: ['ciu', 'dad'], at: 1, why: "termina en consonante que no sea n ni s: acento en la última sílaba, sin tilde" },
  { word: 'corazón', syl: ['co', 'ra', 'zón'], at: 2, why: "termina en n pero el acento está en la última sílaba: la tilde lo indica" },
  { word: 'sábado', syl: ['sá', 'ba', 'do'], at: 0, why: "el acento está dos sílabas antes del final: siempre se escribe con tilde" },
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
  listenTypes: ["Audio y gráfico", "Informe de audio", "Indicaciones", "Entrevista", "Presentación"], readTypes: ["Artículo", "Artículo y gráfico", "Texto literario", "Material promocional"] };
export const setsU = u => [0, 1, 2, 3, 4].map(i => smooth(0.08 + 0.14 * i, 0.2 + 0.14 * i, u) * (1 - smooth(0.88, 0.98, u)));
