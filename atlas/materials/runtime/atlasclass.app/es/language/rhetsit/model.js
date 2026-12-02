// Rhetorical situation: every number and step the pages quote and the figure draws. The situation is a paper diorama:
// a writer at a desk, an audience of pawns, the message as a sheet travelling between them, the exigence as a red
// spark, the context as the floor they stand on. Nothing here is data about real texts; the counts (pawns, blocks,
// candidates) are the figure's own. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { stage: 16, spark: 12, aim: 12, crowd: 16, context: 15, writer: 12, bridge: 12, two: 14, frame: 16, objection: 15, fit: 16 };
export const STILL = { stage: 9.6, spark: 2.9, aim: 2.6, crowd: 9.0, context: 2.5, writer: 6.4, bridge: 10.2, two: 9.5, frame: 12.6, objection: 8.4, fit: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };

// ---------- the six components (RHS-1.A), in the order the loop shows them ----------
export const COMPONENTS = [
  { key: 'exigence', name: "Exigencia", q: "¿Qué llevó al autor a escribir?", text: "la parte de la situación que inspira, estimula, provoca o lleva al autor a escribir" },
  { key: 'writer', name: "Autor", q: "¿Quién escribe y desde qué posición?", text: "la persona (o grupo) que crea el texto, con un papel, una historia y un interés" },
  { key: 'message', name: "Mensaje", q: "¿Qué dice el texto?", text: "la idea principal que transmite el texto" },
  { key: 'purpose', name: "Propósito", q: "¿Qué espera lograr el autor?", text: "lo que el autor espera lograr con el texto; puede haber más de uno" },
  { key: 'audience', name: "Público", q: "¿Para quién es y qué cree, valora y necesita?", text: "los lectores u oyentes, con creencias, valores, necesidades y antecedentes compartidos e individuales" },
  { key: 'context', name: "Contexto", q: "¿Cuándo, dónde y en qué ocasión?", text: "el tiempo, el lugar y la ocasión en que se crea el texto" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "exigencia: sucede algo" : u < 0.26 ? "el autor, motivado, escribe" : u < 0.6 ? "el mensaje viaja hacia su audiencia" : u < 0.88 ? "la audiencia lo recibe, en su contexto" : "y empieza la siguiente situación";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "informar", verb: "explicar qué pasó y por qué" },
  { key: 'persuade', name: "persuadir", verb: "cambiar lo que cree la audiencia" },
  { key: 'act', name: "mover a la acción", verb: "lograr que la audiencia haga algo" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "un grupo", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "un segundo grupo", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "un tercer grupo", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "4 de marzo de 1933", place: "el Capitolio, Washington", occasion: "una toma de posesión", who: "Franklin Roosevelt", form: "un discurso formal", w: 1.3, h: 1.9 },
  { key: 'radio', time: "12 de marzo de 1933", place: "salas de estar, por radio", occasion: "una charla sobre la crisis bancaria", who: "Franklin Roosevelt", form: "una explicación sencilla", w: 1.5, h: 1.1 },
  { key: 'letter', time: "22 de agosto de 1862", place: "en los periódicos", occasion: "una respuesta pública a un crítico", who: "Abraham Lincoln", form: "una carta breve", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "cargo o función", "un interés compartido con la audiencia"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "posición construida con experiencia, cargo e interés compartido" : u < 0.6 ? "una palabra cargada revela un sesgo" : u < 0.9 ? "baja la credibilidad ante esta audiencia" : "y hay que ganarla de nuevo";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "una comparación que la audiencia no comparte", holds: false },
  { key: 'shared', name: "una comparación que la audiencia conoce", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "la junta escolar", wants: "costo, horarios, evidencia", register: 'formal' },
  { key: 'students', name: 'students', wants: "qué cambia para ellos, y por qué", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "la introducción: orientar, atraer, enfocar" : w < 0.8 ? "el desarrollo: la línea de razonamiento" : u < 0.92 ? "la conclusión: un final unificado, ligado al comienzo" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["un costo respondido con cifras", "una concesión y luego una diferencia", "evidencia de los propios estudiantes"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
