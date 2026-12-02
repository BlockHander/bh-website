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
export const PROMPT1 = "Identifique a indagação que guiou sua investigação sustentada. Explique como você usou ferramentas, pesquisa e experimentação (inclusive ideação digital ou assistida por IA, se for o caso) para desenvolver e refinar essa indagação. Se usou ferramentas de IA, descreva como elas ampliaram seu questionamento, sua reflexão ou sua compreensão conceitual, e não como geraram resultados.";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "o processo intencional de questionar para guiar a exploração e a descoberta ao longo do tempo",
  theme: "o assunto de um conjunto de obras",
  guides: "a indagação conduz o processo de fazer obras de arte e design por meio de experimentação dirigida, escolhas de composição, decisões sobre materiais ou aprofundamento conceitual, resultando em mudança visível",
  exploration: "uma jornada de experimentação e descoberta dirigida pela indagação",
};
export const NOT_INQUIRY = "Uma pergunta ou afirmação que apenas identifica um tema ou assunto não é uma indagação.";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "E se um bloco maciço fosse aberto?" },
  { v: 0.3, q: "Até onde a abertura pode crescer antes que o bloco passe a ser lido como uma moldura?" },
  { v: 0.45, q: "E se a abertura atravessasse o bloco de lado a lado?" },
  { v: 0.6, q: "Por que o centro vazio parece mais pesado do que as paredes em volta?" },
  { v: 0.72, q: "E se o vazio fosse o assunto e o bloco só a sua moldura?" },
  { v: 0.84, q: "Quão fina a moldura pode ficar e ainda sustentar o vazio?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "uma pedra desgastada pela água, achada numa caminhada (uma experiência hipotética)";
export const FORMATS = ['drawing', 'photo', "amostra de material", 'model', "descrição escrita", "gravação de som"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "equilíbrio", works: ["uma esfera", "um cone", "um anel", "um bloco"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "Em quão pouco da sua base uma forma consegue se apoiar?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "e se", q: "E se um abrigo pudesse dobrar até ficar plano e ainda assim ficar em pé?", short: "dobrar até ficar plano e ainda ficar em pé?", r: [4, 5, 4] },
  { stem: "e se", q: "E se um telhado fosse tecido em vez de construído?", short: "um telhado tecido?", r: [3, 3, 3] },
  { stem: 'how', q: "Com quão pouco material dá para envolver um espaço onde uma pessoa possa sentar?", short: "quão pouco material?", r: [5, 5, 4] },
  { stem: 'how', q: "Como faço o papelão parecer pedra?", short: "papelão como pedra?", r: [2, 2, 2] },
  { stem: 'why', q: "Por que espaços fechados parecem seguros?", short: "por que fechado parece seguro", r: [4, 3, 4] },
  { stem: 'why', q: "Por que a maioria das casas é retangular?", short: "por que retângulos?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["e se", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "seis perguntas, na ordem em que surgiram" : u < 0.42 ? "agrupadas pela forma como começam" : u < 0.7 ? "ordenadas pelo potencial de descoberta" : u < 0.9 ? "a de cima orienta a investigação" : "e a lista é guardada";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "num pedestal numa galeria da escola", scale: 1, reads: ["um estudo de uma curva", "uma alça"] },
  { key: 'park', where: "ao ar livre num parque, na altura de uma porta", scale: 3, reads: ["um portal", "algo para atravessar"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "por quem"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "pedra empilhada", how: "construída fiada por fiada", rel: 'aligns', why: "ela também é construída aos poucos, uma fiada de cada vez" },
  { key: 'coil', name: "vaso acordelado", how: "cordões de argila unidos anel sobre anel", rel: 'aligns', why: "seus anéis são cordões, unidos do mesmo jeito" },
  { key: 'carve', name: "entalhe", how: "material retirado de um bloco", rel: 'challenges', why: "nada é retirado: cada parte é acrescentada" },
  { key: 'open', name: "construção aberta", how: "hastes e chapas unidas em torno do espaço", rel: 'aligns', why: "seus vãos fazem o espaço interno contar" },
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
  { m: 0, p: 0, i: 0, inherent: "fino; dobra; mantém uma linha", interpreted: "cercas, nervos, desenho no ar" },
  { m: 1, p: 1, i: 1, inherent: "leve; dobra; rasga", interpreted: "cartas, registros, fragilidade" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["identificar cada componente", "olhar suas conexões", "retorno do grupo", "revisar a conexão fraca", "olhar de novo"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
