// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "Identifica la indagación que guió tu sustained investigation. Explica cómo usaste herramientas, investigación y experimentación (incluida la ideación digital o asistida por IA, si corresponde) para desarrollar y afinar esta indagación. Si usaste herramientas de IA, describe cómo ampliaron tus preguntas, tu reflexión o tu comprensión conceptual, no cómo generaron resultados.";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "el proceso intencional de plantear preguntas para guiar la exploración y el descubrimiento a lo largo del tiempo",
  theme: "el asunto de un conjunto de obras",
  guides: "la indagación dirige el proceso de hacer obras de arte y diseño mediante experimentación dirigida, decisiones de composición, decisiones sobre materiales o profundización conceptual, con un cambio visible como resultado",
  exploration: "un recorrido de experimentación y descubrimiento dirigido por la indagación",
};
export const NOT_INQUIRY = "Una pregunta o una afirmación que solo identifica un tema o un tópico no es una indagación.";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "¿Y si se abriera un bloque sólido?" },
  { v: 0.3, q: "¿Qué tan ancha puede ser la abertura antes de que el bloque se lea como un marco?" },
  { v: 0.45, q: "¿Y si la abertura lo atravesara por completo?" },
  { v: 0.6, q: "¿Por qué el centro vacío parece más pesado que las paredes que lo rodean?" },
  { v: 0.72, q: "¿Y si el vacío fuera el tema y el bloque solo su marco?" },
  { v: 0.84, q: "¿Qué tan delgado puede volverse el marco y aun así contener el vacío?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "una piedra desgastada por el agua, encontrada en una caminata (una experiencia hipotética)";
export const FORMATS = ['drawing', 'photo', "muestra de material", 'model', "descripción escrita", "grabación de sonido"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "equilibrio", works: ["una esfera", "un cono", "un anillo", "un bloque"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "¿Con qué poca base puede sostenerse una forma?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "qué pasaría si", q: "¿Y si un refugio pudiera plegarse plano y aun así sostenerse?", short: "¿plegarse plano y sostenerse?", r: [4, 5, 4] },
  { stem: "qué pasaría si", q: "¿Y si un techo se tejiera en lugar de construirse?", short: "¿un techo tejido?", r: [3, 3, 3] },
  { stem: 'how', q: "¿Con cuánto material mínimo se puede encerrar un espacio donde quepa una persona sentada?", short: "¿cuánto material mínimo?", r: [5, 5, 4] },
  { stem: 'how', q: "¿Cómo hago que el cartón parezca piedra?", short: "¿cartón como piedra?", r: [2, 2, 2] },
  { stem: 'why', q: "¿Por qué los espacios cerrados dan seguridad?", short: "por qué lo cerrado da seguridad", r: [4, 3, 4] },
  { stem: 'why', q: "¿Por qué la mayoría de las casas son rectángulos?", short: "¿por qué rectángulos?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["qué pasaría si", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "seis preguntas, tal como surgieron" : u < 0.42 ? "agrupadas según cómo empiezan" : u < 0.7 ? "ordenadas por su potencial de descubrimiento" : u < 0.9 ? "la primera guía la investigación" : "y la lista se conserva";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "sobre un pedestal en una galería escolar", scale: 1, reads: ["un estudio de una curva", "un asa"] },
  { key: 'park', where: "al aire libre en un parque, a la altura de una puerta", scale: 3, reads: ["un portal", "algo para atravesar"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "por quién"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "piedra apilada", how: "construida hilada por hilada", rel: 'aligns', why: "también se construye hacia arriba, una hilada a la vez" },
  { key: 'coil', name: "vasija hecha con rollos", how: "cuerdas de barro unidas anillo sobre anillo", rel: 'aligns', why: "sus anillos son rollos, unidos de la misma manera" },
  { key: 'carve', name: "tallado", how: "material quitado de un bloque", rel: 'challenges', why: "no se quita nada: cada parte se agrega" },
  { key: 'open', name: "construcción abierta", how: "varillas y láminas unidas alrededor del espacio", rel: 'aligns', why: "sus huecos dejan que cuente el espacio interior" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "delgado; se dobla; sostiene una línea", interpreted: "cercas, nervios, dibujo en el aire" },
  { m: 1, p: 1, i: 1, inherent: "ligero; se pliega; se rasga", interpreted: "cartas, discos, fragilidad" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["identificar cada componente", "observar sus conexiones", "retroalimentación del grupo", "revisar la conexión débil", "volver a mirar"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
