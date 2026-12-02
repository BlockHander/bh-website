// The argument essay (AP English Language, free-response question 3): every number and every short text the pages
// quote and the figure draws. Exam facts are the CED's (effective Fall 2024, pp. 107–111) and the scoring rubric's
// (effective Fall 2019); prompts, theses and drafts are written for Atlas and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { building: 16, prompt: 18, terms: 14, roofs: 20, sources: 20, footing: 12, plan: 20, column: 12, trim: 14, bands: 20, context: 14, essay: 14, score: 14 };
export const STILL = { building: 6, prompt: 3, terms: 7, roofs: 18, sources: 13, footing: 7.5, plan: 6, column: 9.5, trim: 4.4, bands: 18, context: 10, essay: 10, score: 11.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a scene that shows n things in turn: which one (k) and how far through it (u)
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam ----------
// Section II: three essays in 2 h 15 min, a 15-minute reading period included; about 40 minutes each; 55% of the score
export const EXAM = { essays: 3, minutes: 135, reading: 15, per: 40, share: 55, points: 6 };
export const ROWS = [
  { key: 'A', name: "Tesis", max: 1, skills: '4.B' },
  { key: 'B', name: "Evidencia y comentario", max: 4, skills: "2.A 4.A 6.A 6.B 6.C" },
  { key: 'C', name: "Sofisticación", max: 1, skills: "2.A 4.C 6.B 8.A 8.B 8.C" },
];
export const MAX = ROWS.reduce((a, r) => a + r.max, 0);   // 6
// the CED's stable wording for question 3: the bracketed part changes, the sentence does not
export const STABLE = "Write an essay that argues your position on";

// ---------- the prompt scene: one fixed sentence, a subject that changes ----------
export const PROMPTS = [
  { kind: 'a quotation', subject: "the value of simplifying one’s life" },
  { kind: 'a concept', subject: "whether failure teaches more than success" },
  { kind: 'background on an issue', subject: "the obligations of a bystander" },
];

// ---------- reading the prompt: the subject's key terms, each opened into the questions it raises ----------
export const WORDS = ['the', 'value', 'of', 'simplifying', "one’s life"];
export const OPEN = { value: ["to whom?", "at what cost?"], simplifying: ["by choice?", "cutting what?"] };
export const termsU = u => ({ lift: smooth(0.06, 0.24, u), open: smooth(0.26, 0.46, u), shut: smooth(0.8, 0.94, u) });

// ---------- Row A: four candidate theses on the Thoreau prompt, dropped onto the columns one at a time ----------
export const THESES = [
  { key: 'restate', verdict: "repite el prompt: 0", text: "Thoreau writes about the value of simplifying one’s life." },
  { key: 'both', verdict: "ambos lados, sin postura: 0", text: "Simplifying has advantages and disadvantages." },
  { key: 'fact', verdict: "un hecho obvio: 0", text: "Phones give people more things to keep track of." },
  { key: 'pos', verdict: "una postura defendible: 1", text: "Simplifying is worth it only when it frees attention for something that matters more." },
];

// ---------- evidence: where it comes from (CLE-1.C), one example of each for the Thoreau prompt ----------
export const SOURCES = [
  { key: 'reading', name: 'reading', ex: "Autobiography de Franklin: una página por virtud, trece virtudes" },
  { key: 'history', name: 'history', ex: "Thoreau en Walden: dos años y dos meses, y luego de vuelta al pueblo" },
  { key: 'current', name: "actualidad", ex: "leyes estatales que mantienen los teléfonos fuera de las aulas" },
  { key: 'obs', name: "observación", ex: "el amigo que contesta cuarenta mensajes del chat grupal antes de empezar la tarea" },
  { key: 'exp', name: "experiencia personal", ex: "la temporada en que dejaste un equipo para entrar al equipo representativo de otro" },
];

// ---------- specific beats general: two footings under the same load ----------
export const SPEC = {
  specific: "Thoreau fue encarcelado por negarse a pagar un impuesto a un estado que, según escribió, “buys and sells men, women, and children”",
  general: "Many people in history have lived simply and been happier",
};
export const footU = u => ({ load: smooth(0.08, 0.26, u), crack: smooth(0.32, 0.5, u), back: smooth(0.86, 0.98, u) });

// ---------- planning: about 40 minutes for the essay ----------
export const PLAN = [{ key: 'plan', name: 'plan', min: 5 }, { key: 'write', name: 'write', min: 30 }, { key: 'reread', name: 'reread', min: 5 }];
export const PLAN_MIN = PLAN.reduce((a, p) => a + p.min, 0);   // 40
// planning gets most of the loop, so its steps can be read; then the minutes run at the writing pace
export const planMin = u => u < 0.5 ? PLAN[0].min * smooth(0.04, 0.5, u) : u < 0.84 ? PLAN[0].min + PLAN[1].min * (u - 0.5) / 0.34 : PLAN_MIN - PLAN[2].min * (1 - smooth(0.84, 0.94, u));
export const planStep = m => m < 1 ? "lee el prompt; marca sus términos" : m < 2 ? "toma una postura: la tesis" : m < 4 ? "tres afirmaciones, en un orden que va construyendo" : m < 5 ? "una evidencia específica para cada una" : m < PLAN_MIN - PLAN[2].min ? "escribe: introducción, tres párrafos de desarrollo, conclusión" : "relee: corrige lo que le estorba al lector";

// ---------- the body paragraph: evidence, claim, and the commentary that joins them ----------
export const colU = u => ({ foot: smooth(0.04, 0.18, u), cap: smooth(0.2, 0.32, u), shaft: smooth(0.38, 0.7, u), load: smooth(0.74, 0.84, u), out: smooth(0.92, 1, u) });
export const colStep = u => u < 0.2 ? "evidencia específica" : u < 0.36 ? "una afirmación, aún sin conectar" : u < 0.72 ? "comentario: cómo y por qué la evidencia prueba la afirmación" : "el párrafo ya lleva su parte de la tesis";

// ---------- a qualified thesis: the absolute roof sags past its columns, and is trimmed to fit ----------
export const QUAL = {
  absolute: "Simplifying always makes everyone’s life better.",
  qualified: "For most students, simplifying a schedule is worth it when what is cut was chosen out of habit, not need.",
};
export const trimU = u => ({ wide: smooth(0.05, 0.25, u) * (1 - smooth(0.55, 0.75, u)), sag: smooth(0.27, 0.45, u) * (1 - smooth(0.55, 0.7, u)) });

// ---------- Row B: the five bands, as five buildings ----------
// solid: is each claim's evidence specific; shaft: how much of each claim's commentary is there (1 = all)
export const BANDS = [
  { pts: 0, evidence: "ninguna, o solo la tesis repetida", commentary: 'none', solid: [0, 0, 0], shaft: [0, 0, 0], foot: false },
  { pts: 1, evidence: "sobre todo general", commentary: "resume la evidencia", solid: [0, 0, 0], shaft: [0.2, 0.2, 0.2], foot: true },
  { pts: 2, evidence: "alguna evidencia específica y relevante", commentary: "explica una parte; sin línea de razonamiento", solid: [1, 0, 0], shaft: [1, 0.2, 0.45], foot: true },
  { pts: 3, evidence: "evidencia específica para cada afirmación", commentary: "explica una parte", solid: [1, 1, 1], shaft: [1, 1, 0.65], foot: true },
  { pts: 4, evidence: "evidencia específica para cada afirmación", commentary: "la explica de manera constante", solid: [1, 1, 1], shaft: [1, 1, 1], foot: true },
];

// ---------- Row C: the argument set in a wider context, with other positions and a tension held ----------
export const ctxU = u => ({ grow: smooth(0.06, 0.32, u), others: smooth(0.28, 0.5, u), pull: smooth(0.54, 0.7, u), out: smooth(0.9, 1, u) });
export const ROUTES = [
  "un argumento con matices: complejidades o tensiones, exploradas de principio a fin",
  "implicaciones o límites, situados en un contexto más amplio",
  "decisiones retóricas que fortalecen el argumento de principio a fin",
  "un estilo constantemente vívido y persuasivo",
];

// ---------- the essay's shape: introduction, three body paragraphs, conclusion ----------
export const PARTS = [
  { key: 'intro', name: "introducción", h: 2.4 },
  { key: 'body', name: "desarrollo 1", h: 4.2 }, { key: 'body', name: "desarrollo 2", h: 4.2 }, { key: 'body', name: "desarrollo 3", h: 4.2 },
  { key: 'conclusion', name: 'conclusion', h: 2.4 },
];
export const essayU = u => ({ rise: smooth(0.04, 0.48, u), link: smooth(0.5, 0.64, u), out: smooth(0.66, 0.8, u), fade: smooth(0.92, 1, u) });

// ---------- the sample essay's score, row by row ----------
export const SAMPLE = { A: 1, B: 4, C: 1 };
export const SAMPLE_TOTAL = SAMPLE.A + SAMPLE.B + SAMPLE.C;
// how many points are showing at u: A first, then B's four, then C
export const scoreN = u => Math.floor(smooth(0.04, 0.78, u) * SAMPLE_TOTAL + 1e-9) * (u < 0.94 ? 1 : 0);
export const scoreRow = n => n < 1 ? 'A' : n <= SAMPLE.A + SAMPLE.B ? 'B' : 'C';

// ---------- the opener: wind against the building, and the buttress that answers it ----------
export const windU = u => ({ blow: smooth(0.06, 0.24, u) * (1 - smooth(0.74, 0.9, u)), lean: smooth(0.14, 0.32, u) * (1 - smooth(0.5, 0.64, u)), brace: smooth(0.38, 0.58, u) * (1 - smooth(0.9, 1, u)) });
export const windStep = u => u < 0.36 ? "un contraargumento empuja la tesis" : u < 0.66 ? "una refutación la sostiene" : "la tesis se mantiene en pie, más fuerte tras la prueba";
