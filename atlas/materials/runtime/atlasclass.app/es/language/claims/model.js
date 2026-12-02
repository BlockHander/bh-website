// Claims and evidence: everything the pages quote and the figure draws. The CED's terms are its own (CLE-1.A to
// CLE-1.AF, effective Fall 2024); the running argument about school start times, its numbers and its sources are
// written for Atlas and hypothetical, and the text says so. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { arch: 16, pillar: 14, kinds: 36, sag: 16, preview: 15, defend: 24, para: 15, sources: 18, choose: 18, qualify: 16, counter: 18, revise: 20 };
export const STILL = { arch: 11, pillar: 9, kinds: 10.5, sag: 7.5, preview: 11.5, defend: 21, para: 9.5, sources: 14, choose: 16, qualify: 11, counter: 11.5, revise: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the running argument (written for Atlas) ----------
export const TOPIC = "Our high school should start classes later in the morning.";
export const PROMPT = "Should high schools start later in the morning?";
// a hypothetical survey, for the page on specific evidence
export const SURVEY = { n: 1200, under7: 0.68 };
// the exam (CED, effective Fall 2024): the claims-and-evidence share of the multiple-choice section, and the essay rubric
export const WEIGHT = { read: '13–16%', write: '11–14%' };
export const RUBRIC = { rowB: 4, total: 6, general: 1, specific: 3 };

// ---------- CLE-1.C the kinds of evidence, in the CED's order; use: what each is most often chosen to do (CLE-1.F) ----------
// shape: how the figure draws it. eg: one piece of each kind for the running argument (hypothetical)
export const EVIDENCE = [
  { key: 'fact', name: "Hecho", shape: 'cube', def: "un enunciado que cualquiera puede comprobar y encontrar verdadero", use: 'clarify', eg: "The first bell at our school rings at 7:25 a.m." },
  { key: 'anecdote', name: "Anécdota", shape: 'scroll', def: "un relato breve sobre un suceso", use: "ilustrar, crear un ambiente", eg: "Last winter a senior fell asleep at the wheel on the way to a 7:25 class and hit a mailbox." },
  { key: 'analogy', name: "Analogía", shape: 'pair', def: "una comparación con algo más familiar", use: "aclarar, asociar", eg: "Asking a teenager to think hard at 7:25 is like asking an adult to do algebra at 4:30 in the morning." },
  { key: 'statistic', name: "Estadística", shape: 'bars', def: "números que miden cuánto o con qué frecuencia", use: "amplificar, mostrar la escala", eg: `In a survey of our ${SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * SURVEY.under7)}% said they sleep less than seven hours on school nights.` },
  { key: 'example', name: "Ejemplo", shape: 'step', def: "un caso del punto general", use: 'exemplify', eg: "A nearby district moved its first bell to 8:30 three years ago." },
  { key: 'detail', name: "Detalles", shape: 'cubes', def: "pequeñas particularidades que vuelven concreto un punto", use: "ilustrar, crear un ambiente", eg: "At 7:10 the parking lot is still dark, and the buses run with their headlights on." },
  { key: 'illustration', name: "Ilustración", shape: 'panel', def: "un ejemplo extendido o una imagen, gráfica o escena que muestra el punto", use: "ilustrar, aclarar", eg: "A chart of one student’s week: up at 5:50, asleep after 11:00, five days running." },
  { key: 'expert', name: "Opinión de expertos", shape: 'plinth', def: "el juicio de alguien con formación en el campo", use: "generar credibilidad", eg: "A sleep researcher explains that the body clock shifts later during the teenage years." },
  { key: 'observation', name: "Observación personal", shape: 'eye', def: "lo que el escritor ha visto", use: 'illustrate', eg: "In my first-period class, a third of the room has their heads down by 7:40." },
  { key: 'experience', name: "Experiencia personal", shape: 'pawn', def: "lo que le ha ocurrido al escritor", use: "asociar, conectar con la audiencia", eg: "The year my first class started at 9:00, my grade in it rose by a letter." },
  { key: 'testimony', name: "Testimonio", shape: 'witness', def: "el relato de un testigo sobre lo que vio o sabe", use: "generar credibilidad", eg: "The school nurse told the board that morning visits for headaches peak in first period." },
  { key: 'experiment', name: "Experimento", shape: 'beaker', def: "una prueba controlada y sus resultados", use: "amplificar, probar la causa", eg: "Two homerooms started an hour later for a semester; their attendance rose while the others’ did not." },
];
export const EV = Object.fromEntries(EVIDENCE.map(e => [e.key, e]));
// CLE-1.F: the purposes the CED lists
export const PURPOSES = ['illustrate', 'clarify', "crear un ambiente", 'exemplify', 'associate', 'amplify'];

// ---------- the opener: an argument built from the ground up ----------
// three claim pillars, each on two kinds of evidence, under one thesis
export const ARCH = [['fact', 'statistic'], ['anecdote', 'expert'], ['example', 'testimony']];
export const archU = u => ({ drop: smooth(0.03, 0.3, u), rise: smooth(0.3, 0.48, u), top: smooth(0.5, 0.62, u), back: smooth(0.9, 1, u) });
export const archStep = u => u < 0.3 ? "la evidencia va primero" : u < 0.5 ? "cada afirmación se apoya en su evidencia" : u < 0.9 ? "la tesis descansa sobre las afirmaciones" : '';

// ---------- 3.A a claim, alone and then supported ----------
export const pillarU = u => ({ in: smooth(0.28, 0.5, u), down: smooth(0.5, 0.62, u), out: smooth(0.88, 0.98, u) });
export const pillarStep = u => u < 0.28 || u > 0.92 ? "una afirmación sola: una opinión sin nada debajo" : u < 0.62 ? "la evidencia se desliza debajo" : "una afirmación defendida: se sostiene";

// ---------- 4.A sufficient and relevant: one block of three is off the claim ----------
export const SAG = { blocks: 3, drop: 0.45, weak: "The district would save money on electricity.", claim: "Later start times would make the roads safer for teen drivers." };
export const sagU = u => ({ out: smooth(0.14, 0.32, u), sag: smooth(0.3, 0.44, u), in: smooth(0.58, 0.74, u), swap: smooth(0.9, 1, u) });
export const sagStep = u => { const p = sagU(u); return p.out < 0.5 ? "tres bloques: dos pertinentes, uno no" : p.in < 0.5 ? "un lector descarta el irrelevante: la afirmación se hunde" : "un bloque pertinente y específico: la afirmación se sostiene"; };

// ---------- 3.B the thesis previews the order of the claims ----------
export const previewU = u => [0, 1, 2].map(i => smooth(0.12 + 0.2 * i, 0.3 + 0.2 * i, u) * (1 - smooth(0.9, 0.99, u)));
export const PREVIEW = ['first', 'then', 'finally'];

// ---------- 4.B four would-be theses for one prompt ----------
// kind: what Row A of the rubric says about it; up: whether it is held up by claims
export const THESES = [
  { key: 'fact', text: "Many American high schools start before 8:00 a.m.", kind: 'a fact: true, so there is nothing to defend', pose: 'ground' },
  { key: 'restate', text: "This essay will discuss whether high schools should start later.", kind: 'restates the prompt: no position', pose: 'prompt' },
  { key: 'both', text: "Later start times have both advantages and disadvantages.", kind: 'pros and cons: no position taken', pose: 'split' },
  { key: 'defensible', text: "Our district should move its high school start time to 8:30, because rested students learn more and drive more safely.", kind: 'defensible: a position that requires proof', pose: 'up' },
];

// ---------- 4.A a body paragraph: claim, evidence, commentary ----------
export const paraU = u => ({ ties: smooth(0.2, 0.44, u), set: smooth(0.44, 0.56, u), back: smooth(0.88, 0.99, u) });
export const PARA = {
  claim: "Later start times would make the roads safer for teen drivers.",
  evidence: "After one district moved its first bell from 7:35 to 8:30, crashes involving drivers aged 16 to 18 fell over the next two years.",
  commentary: "Drowsy driving is a reaction-time problem, and the hour of sleep students gained is the hour when most of them drive to school; the drop happened on exactly the trips the change affected.",
};
export const paraStep = u => { const p = paraU(u); return p.ties < 0.1 || p.back > 0.5 ? "evidencia bajo una afirmación, sin nada que las una" : p.set < 0.9 ? "comentario: por qué esta evidencia prueba esta afirmación" : "el párrafo se sostiene"; };

// ---------- 4.A sources: embedded, attributed (a hypothetical set) ----------
export const SOURCES = [
  { key: 'A', name: "Fuente A", what: "un estudio de registros de choques en un estado", mode: 'quoted', perspective: "un investigador de seguridad vial" },
  { key: 'B', name: "Fuente B", what: "un editorial de periódico", mode: 'paraphrased', perspective: "un padre que conduce un autobús escolar" },
  { key: 'C', name: "Fuente C", what: "un memorando de presupuesto de un distrito", mode: 'summarized', perspective: "la oficina de finanzas del distrito" },
];
export const srcU = u => ({ n: smooth(0.04, 0.24, u) + smooth(0.3, 0.5, u) + smooth(0.56, 0.76, u), back: smooth(0.9, 1, u) });

// ---------- writing questions: which evidence best fits the gap under a claim ----------
export const CHOICES = [
  { key: 'general', name: "Demasiado general", text: "Many students say they feel tired in the morning.", rise: 0.45, reach: 1 },
  { key: 'offtopic', name: "Fuera de la afirmación", text: "The district would also save money on electricity.", rise: 0, reach: 0.55 },
  { key: 'fit', name: "Específica y pertinente", text: "Crashes involving drivers aged 16 to 18 fell after one district moved its first bell to 8:30.", rise: 1, reach: 1 },
];
export const chooseU = u => ({ go: smooth(0.04, 0.3, u), lift: smooth(0.3, 0.45, u), ret: smooth(0.8, 0.97, u) });

// ---------- 3.C qualifying: modifiers trim the claim to what the evidence can bear ----------
export const QUALIFY = { absolute: "All teenagers are harmed by early start times.", qualified: "For most teenagers, an early start time likely costs sleep they need." };
export const MODIFIERS = {
  words: ['most', 'many', 'some', 'often', 'usually', 'likely', 'may', 'can', "tiende a"],
  phrases: ["in most cases", "for many students", "at least in part", "on school nights"],
  clauses: ["although some families rely on early schedules", "unless the buses cannot be rescheduled", "if the district can afford it"],
};
export const qualU = u => ({ droop: smooth(0.08, 0.26, u), trim: smooth(0.4, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 3.C counterargument, concession, rebuttal ----------
export const counterU = u => ({ push: smooth(0.06, 0.2, u), tilt: smooth(0.12, 0.28, u), concede: smooth(0.34, 0.48, u), brace: smooth(0.52, 0.68, u), right: smooth(0.66, 0.78, u), off: smooth(0.78, 0.88, u), back: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.06 || u > 0.92 ? "el argumento se sostiene" : u < 0.32 ? "un contraargumento lo empuja" : u < 0.5 ? "concede lo que tiene de verdadero" : u < 0.8 ? "rebate el resto: se apuntala contra él" : "el argumento se sostiene, más fuerte gracias a ello";

// ---------- 3.C new evidence: supports, complements, or contradicts (CLE-1.Z), and the thesis is revised (CLE-1.U) ----------
export const NEWEV = [
  { key: 'support', name: "Apoya", text: "los registros de choques de un segundo distrito muestran la misma caída" },
  { key: 'complement', name: "Complementa", text: "los estudiantes de las escuelas con horario más tardío también reportan menos desayunos omitidos" },
  { key: 'contradict', name: "Contradice", text: "en un distrito rural con rutas de autobús largas, los timbres más tardíos llevaron los entrenamientos hasta después de anochecer" },
];
export const reviseU = u => ({ a: smooth(0.04, 0.2, u), b: smooth(0.24, 0.4, u), c: smooth(0.44, 0.58, u), tilt: smooth(0.54, 0.62, u), fix: smooth(0.66, 0.8, u), back: smooth(0.9, 1, u) });
export const REVISED = { before: "Every high school should start at 8:30.", after: "Most high schools should start at 8:30, where bus routes allow it." };
