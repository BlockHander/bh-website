// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "7 de mayo de 2027, 11:59 p. m. ET";
export const OPENS = "agosto";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Sustained investigation mediante la práctica, la experimentación y la revisión", "Sustained investigation de materiales, procesos e ideas", "Síntesis de materiales, procesos e ideas", "Habilidades 2-D"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "relación figura-fondo", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Identifica la indagación que guió tu sustained investigation. Explica cómo usaste herramientas, investigación y experimentación (incluida la ideación digital o asistida por IA, si corresponde) para desarrollar y afinar esta indagación. Si usaste herramientas de IA, describe cómo ampliaron tus preguntas, tu reflexión o tu comprensión conceptual, no cómo generaron resultados.",
  "Describe de qué maneras se desarrolló tu sustained investigation mediante la práctica, la experimentación y la revisión. Incluye cómo pudiste usar herramientas digitales o IA para la ideación, la investigación, la experimentación o la revisión como apoyo a tu proceso creativo. Describe cómo tu reflexión y tus decisiones guiaron esas herramientas, destacando la autoría y el uso ético.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "Materiales usados", max: 150 },
  { key: 'proc', name: "Procesos usados", max: 350 },
  { key: 'dig', name: "Herramientas digitales", max: 200 },
  { key: 'size', name: "Tamaño (alto × ancho × profundidad, en pulgadas)", max: null },
  { key: 'cite', name: "Cita de la imagen", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "Me pregunté cómo superponer grabados translúcidos de una misma esquina, hechos a distintas horas, podría mostrar un lugar que cambia sin dejar de ser el mismo. Las primeras pruebas en papel de calco se enlodaban con más de tres capas, así que me pregunté cuántas capas bastan para que cada hora se lea con claridad. Investigué a grabadores que sobreimprimen y hablé con un amigo que estudia la luz; sus preguntas me llevaron a probar la transparencia, el valor y el orden de las capas. Usé un chat de IA solo para enumerar preguntas sobre la memoria y el lugar, y luego elegí y probé las mías.";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "Mi sustained investigation trata de mi abuela.", inquiry: false, why: "nombra un asunto: un tema" },
  { text: "¿Cómo puede la superposición de grabados translúcidos de una misma calle, hechos a distintas horas, mostrar un lugar que cambia mientras sigue siendo el mismo?", inquiry: true, why: "un proceso (la superposición) puesto a prueba sobre una idea (el cambio), abierto al descubrimiento" },
  { text: "¿Qué es la identidad?", inquiry: false, why: "una pregunta, pero solo nombra un tema" },
  { text: "Pruebo hasta dónde se puede ampliar, sobreimprimir y recortar un patrón repetido antes de que quien lo ve deje de leerlo como patrón.", inquiry: true, why: "una afirmación que expone lo que se va a probar y descubrir" },
  { text: "El cambio climático y sus efectos en el mundo.", inquiry: false, why: "un tópico" },
  { text: "¿Qué pasa con el mapa de una ciudad saturada cuando lo reduzco a línea, forma y capa, una ruta de transporte a la vez?", inquiry: true, why: "un «¿y si…?» de materiales, procesos e ideas" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "¿Cómo puede la superposición de imágenes transparentes mostrar la memoria?", when: "septiembre", found: "el papel de calco se enlodaba con más de tres capas" },
  { q: "¿Cuántas capas translúcidas mantienen legible cada hora de una misma calle?", when: "diciembre", found: "quien mira lee primero la capa superior, y la de abajo como fondo" },
  { q: "¿Cómo puede el orden de las capas decidir qué hora recuerda primero quien mira?", when: "marzo", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "muestras de materiales", 'models', "descripción verbal", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "papel de calco", inherent: ['translucent', 'thin', "se arruga al mojarse"], interpreted: ['fragile', 'ghostly', "una copia de algo"] };
export const SOURCES = [
  { name: "Investigación indirecta", text: "cómo sobreimprimen capas los grabadores" },
  { name: "Investigación directa", text: "preguntas para alguien que estudia la luz" },
  { name: "Una tradición", text: "comparada con las tradiciones del papel en capas" },
];
export const ASKS = [{ to: "Proceso", q: "¿cómo se puede usar el material?" }, { to: "Idea", q: "¿qué conceptos y connotaciones lo acompañan?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "el uso repetido de materiales, procesos o ideas",
  experimentation: "probar materiales, procesos o ideas",
  revision: "modificar, aclarar o reimaginar obras e ideas",
  inquiry: "el proceso intencional de plantear preguntas para guiar la exploración y el descubrimiento a lo largo del tiempo",
  theme: "el asunto de un conjunto de obras",
  synthesis: "la integración de materiales, procesos e ideas, demostrada mediante decisiones y manipulaciones intencionales del estudiante, en un resultado unificado",
  development: "el avance o profundización de una indagación en una sustained investigation (mediante la exploración a fondo de materiales, procesos e ideas)",
  guides: "la indagación dirige el proceso de hacer obras de arte y diseño mediante experimentación dirigida, decisiones de composición, decisiones sobre materiales o profundización conceptual, con un cambio visible como resultado",
  processDoc: "evidencia de desarrollo usada para demostrar la autoría. Puede incluir evidencia citada de referencias o del desarrollo de ideas, pero no representa la obra final.",
  automated: "Contenido visual producido principalmente por funciones de software o de herramientas con una manipulación mínima dirigida por el usuario, como filtros, IA generativa o efectos de un solo paso.",
  preponderance: "más de la mitad",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "tal como se hizo" }, { v: "opacidad a la mitad" }, { v: "escala duplicada" }, { v: "valor oscurecido" }, { v: "orden de capas intercambiado" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["boceto en miniatura", "estudio de valor", "prueba de impresión", "obra terminada"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "Materiales", def: "sustancias, herramientas o medios físicos o digitales que el estudiante usa directamente" },
  { key: 'processes', name: "Procesos", def: "las acciones y decisiones usadas para desarrollar y crear obras" },
  { key: 'ideas', name: "Ideas", def: "conceptos usados para hacer obras (evidentes en lo visual o en lo escrito)" },
];
export const MPI_STATES = ["poca o ninguna relación visual", "relaciones visuales evidentes", "evidentes, y demuestran síntesis"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "Indagación", weight: 20, steps: [
    { q: "¿La evidencia escrita identifica una indagación al describir el descubrimiento y la exploración?", short: "¿la evidencia escrita identifica una indagación?", no: 1 },
    { q: "¿La evidencia visual demuestra la exploración de la indagación?", short: "¿la evidencia visual muestra su exploración?", no: 1 },
    { q: "¿La indagación guía el desarrollo de la sustained investigation?", short: "¿la indagación guía el desarrollo?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "¿Hay evidencia visual de práctica, experimentación y revisión? Y ¿la evidencia visual de práctica, experimentación y revisión se relaciona con una sustained investigation?", short: "¿hay evidencia visual y está relacionada?", no: 1 },
    { q: "¿La evidencia escrita de práctica, experimentación y revisión se relaciona con una sustained investigation?", short: "¿la evidencia escrita está relacionada?", no: 1 },
    { q: "¿La evidencia visual de práctica, experimentación y revisión demuestra el desarrollo de la sustained investigation? Y ¿la evidencia escrita describe de qué maneras se desarrolló la sustained investigation mediante la práctica, la experimentación y la revisión?", short: "¿lo visual muestra desarrollo y lo escrito lo describe?", no: 2 }], yes: 3 },
  C: { name: "Materiales, procesos e ideas", weight: 30, steps: [
    { q: "¿Hay evidencia de relaciones visuales entre materiales, procesos e ideas?", short: "¿relaciones visuales?", no: 1 },
    { q: "¿Las relaciones visuales entre materiales, procesos e ideas demuestran síntesis?", short: "¿demuestran síntesis?", no: 2 }], yes: 3 },
  D: { name: "Habilidades 2-D", weight: 20, steps: [
    { q: "¿La evidencia visual incluye algunas obras con habilidades buenas (competentes)?", short: "¿algunas obras buenas?", no: 1 },
    { q: "¿La evidencia visual incluye algunas obras con habilidades avanzadas (muy desarrolladas)?", short: "¿algunas obras avanzadas?", no: 2 },
    { q: "¿La evidencia visual de todas las obras incluye una gama de habilidades de buenas a avanzadas?", short: "¿de buenas a avanzadas en todas las obras?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["La evidencia escrita no identifica una indagación.", "La evidencia escrita identifica una indagación Y la evidencia visual demuestra la exploración de la indagación.", "La evidencia escrita identifica una indagación, Y la evidencia visual demuestra la indagación, Y la indagación guía el desarrollo de la sustained investigation."],
  B: ["La evidencia visual de práctica, experimentación y revisión no se relaciona con una sustained investigation.", "La evidencia visual y escrita de práctica, experimentación y revisión se relaciona con una sustained investigation.", "La evidencia visual de práctica, experimentación y revisión demuestra el desarrollo de la sustained investigation. Y la evidencia escrita describe de qué maneras se desarrolló la sustained investigation mediante la práctica, la experimentación y la revisión."],
  C: ["Poca o ninguna evidencia de relaciones visuales entre materiales, procesos e ideas.", "Las relaciones visuales entre materiales, procesos e ideas son evidentes.", "Las relaciones visuales entre materiales, procesos e ideas son evidentes y demuestran síntesis."],
  D: ["Evidencia visual de habilidades 2-D rudimentarias y moderadas.", "Evidencia visual de habilidades 2-D moderadas y buenas.", "Evidencia visual de habilidades 2-D buenas y avanzadas."],
};
export const LEVELS = { rudimentary: "incipiente o poco desarrollada", moderate: 'adequate', good: 'proficient', advanced: "muy desarrollada" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "Escribe «mi investigación trata del océano»", ans: [false, false, false] }, { who: "Plantea una indagación; las obras la exploran pero dejan de cambiar en la imagen 5", ans: [true, true, false] }, { who: "Plantea una indagación; cada cambio en la obra la responde", ans: [true, true, true] }],
  B: [{ who: "Las obras saltan entre temas sin relación; nada las une en una sola investigación", ans: [false, false, false] }, { who: "Las pruebas se relacionan con la indagación; el texto enumera pasos, no cambios", ans: [true, true, false] }, { who: "Las pruebas mueven visiblemente la obra; el texto explica cómo", ans: [true, true, true] }],
  C: [{ who: "Materiales elegidos al azar; nada los une con la idea", ans: [false, false] }, { who: "Las capas van con la idea, pero algunas obras se sienten armadas", ans: [true, false] }, { who: "Las capas son la idea: cada grabado es la hora", ans: [true, true] }],
  D: [{ who: "Formas tímidas, valor plano en toda la obra", ans: [false, false, false] }, { who: "La mayoría de las obras buenas, una avanzada, varias débiles", ans: [true, true, false] }, { who: "De buenas a avanzadas en las quince", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "Portafolio 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "Portafolio 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "Portafolio 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "Por la presente afirmo que todas las obras de este portafolio fueron hechas por mí y que estas imágenes representan con exactitud mi trabajo real.";
export const PREEXISTING = ["Da todo el crédito a cualquier obra preexistente.", "Ve más allá de la mera duplicación y demuestra tu transformación observable de materiales, procesos e ideas mediante la práctica, la experimentación y la revisión. La pieza final debe ofrecer una perspectiva e interpretación nuevas y demostrables de la obra preexistente, de maneras nuevas o inesperadas."];
export const AI_ALLOWED = ["La IA generativa puede usarse en las primeras etapas del proceso artístico (por ejemplo, investigación, ideación, práctica, experimentación y revisión).", "La IA no generativa puede usarse para editar imágenes creadas por el estudiante en todas las etapas del proceso artístico."];
export const AI_NOT = ["Está prohibido usar herramientas de IA generativa para crear la obra final presentada.", "Está prohibido usar funciones de IA generativa integradas en herramientas de edición digital en la obra final presentada. Cualquier función de IA que genere o inserte contenido nuevo, incluso si se accede a ella mediante software que de otro modo está permitido, se considera generativa."];
export const AI_SCORING = "Si hay imágenes de IA generativa en la obra final presentada (es decir, no en la documentación del proceso), no se acreditan como evidencia y solo se puntúan las partes de las imágenes creadas por el estudiante.";
export const AI_NOT_MATERIAL = "Las herramientas de IA pueden apoyar la ideación o la investigación, pero no se consideran materiales ni procesos para fines de puntuación.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "obra final presentada"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["ago", "sep", "oct", "nov", "dic", "ene", "feb", "mar", "abr", "mayo"];
export const PLAN = [
  { m: "ago", add: 0, task: "generar posibilidades; documentar experiencias" },
  { m: "sep", add: 1, task: "redactar la indagación; primeras pruebas" },
  { m: "oct", add: 2, task: "practicar y experimentar" },
  { m: "nov", add: 2, task: "experimentar; primera crítica" },
  { m: "dic", add: 2, task: "revisar la indagación a partir de lo encontrado" },
  { m: "ene", add: 2, task: "hacer, documentar, evaluar" },
  { m: "feb", add: 2, task: "revisar obras; segunda crítica" },
  { m: "mar", add: 2, task: "hacer; fotografiar cada etapa" },
  { m: "abr", add: 2, task: "elegir y ordenar 15 imágenes; redactar los textos" },
  { m: "mayo", add: 0, task: `entregar antes del ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
