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
export const DEADLINE = "7 de maio de 2027, 11:59 p.m. ET";
export const OPENS = "agosto";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Investigação sustentada por meio de prática, experimentação e revisão", "Investigação sustentada de materiais, processos e ideias", "Síntese de materiais, processos e ideias", "Habilidades 2-D"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "relação figura/fundo", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Identifique a indagação que guiou sua investigação sustentada. Explique como você usou ferramentas, pesquisa e experimentação (inclusive ideação digital ou assistida por IA, se for o caso) para desenvolver e refinar essa indagação. Se usou ferramentas de IA, descreva como elas ampliaram seu questionamento, sua reflexão ou sua compreensão conceitual, e não como geraram resultados.",
  "Descreva as maneiras como sua investigação sustentada se desenvolveu por meio de prática, experimentação e revisão. Inclua como você pode ter usado ferramentas digitais ou IA para ideação, pesquisa, experimentação ou revisão a fim de apoiar seu processo criativo. Descreva como sua reflexão e suas decisões guiaram essas ferramentas, enfatizando a autoria e o uso ético.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "Materiais usados", max: 150 },
  { key: 'proc', name: "Processos usados", max: 350 },
  { key: 'dig', name: "Ferramentas digitais", max: 200 },
  { key: 'size', name: "Tamanho (altura × largura × profundidade, em polegadas)", max: null },
  { key: 'cite', name: "Citação da imagem", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "Perguntei como camadas translúcidas de gravuras de uma mesma esquina, feitas em horas diferentes, poderiam mostrar um lugar mudando e continuando o mesmo. Os primeiros testes em papel vegetal ficaram turvos depois de três camadas, então perguntei quantas camadas mantêm cada hora legível. Pesquisei gravadores que fazem sobreimpressão e conversei com um amigo que estuda a luz; as perguntas deles me levaram a testar transparência, valor e a ordem das camadas. Usei um chat de IA apenas para listar perguntas sobre memória e lugar, e depois escolhi e testei as minhas.";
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
  { text: "Minha investigação sustentada é sobre a minha avó.", inquiry: false, why: "nomeia um assunto: um tema" },
  { text: "Como camadas translúcidas de gravuras de uma mesma rua, feitas em horas diferentes, podem mostrar um lugar mudando enquanto continua o mesmo?", inquiry: true, why: "um processo (camadas) testado sobre uma ideia (mudança), aberto à descoberta" },
  { text: "O que é identidade?", inquiry: false, why: "é uma pergunta, mas só nomeia um tema" },
  { text: "Testo até onde um padrão repetido pode ser ampliado, sobreimpresso e recortado antes que quem olha deixe de lê-lo como padrão.", inquiry: true, why: "uma afirmação que expõe o que será testado e descoberto" },
  { text: "A mudança climática e seus efeitos no mundo.", inquiry: false, why: "um assunto" },
  { text: "O que acontece com o mapa de uma cidade lotada quando eu o reduzo a linha, forma e camada, uma rota de transporte de cada vez?", inquiry: true, why: "um e se de materiais, processos e ideias" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "Como camadas de imagens transparentes podem mostrar a memória?", when: "setembro", found: "o papel vegetal ficou turvo depois de três camadas" },
  { q: "Quantas camadas translúcidas mantêm cada hora de uma rua legível?", when: "dezembro", found: "quem olha lê primeiro a camada de cima e a de baixo como fundo" },
  { q: "Como a ordem das camadas pode decidir de que hora a pessoa se lembra primeiro?", when: "março", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "amostras de materiais", 'models', "descrição verbal", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "papel vegetal", inherent: ['translucent', 'thin', "enruga quando molhado"], interpreted: ['fragile', 'ghostly', "uma cópia de algo"] };
export const SOURCES = [
  { name: "Pesquisa indireta", text: "como gravadores sobrepõem camadas" },
  { name: "Pesquisa direta", text: "perguntas para alguém que estuda a luz" },
  { name: "Uma tradição", text: "comparada com tradições de papel em camadas" },
];
export const ASKS = [{ to: "Processo", q: "como o material pode ser usado?" }, { to: "Ideia", q: "que conceitos e conotações o acompanham?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "o uso repetido de materiais, processos e/ou ideias",
  experimentation: "testar materiais, processos e/ou ideias",
  revision: "modificar, esclarecer ou reimaginar obras e ideias",
  inquiry: "o processo intencional de questionar para guiar a exploração e a descoberta ao longo do tempo",
  theme: "o assunto de um conjunto de obras",
  synthesis: "a integração de materiais, processos e ideias, demonstrada por decisões e manipulações intencionais do estudante, em um resultado unificado",
  development: "o aprofundamento ou avanço de uma indagação em uma investigação sustentada (por meio da exploração em profundidade de materiais, processos e ideias)",
  guides: "a indagação conduz o processo de fazer obras de arte e design por meio de experimentação dirigida, escolhas de composição, decisões sobre materiais ou aprofundamento conceitual, resultando em mudança visível",
  processDoc: "evidência de desenvolvimento usada para demonstrar autoria. Pode incluir evidência citada de referência ou de desenvolvimento de ideias, mas não representa a obra final.",
  automated: "Conteúdo visual produzido principalmente por recursos de software ou de ferramentas, com o mínimo de manipulação dirigida pelo usuário, como filtros, IA generativa ou efeitos de um só passo.",
  preponderance: "mais da metade",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "como feita" }, { v: "opacidade pela metade" }, { v: "escala dobrada" }, { v: "valor escurecido" }, { v: "ordem das camadas trocada" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["esboço em miniatura", "estudo de valor", "prova de gravura", "obra finalizada"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "Materiais", def: "substâncias, ferramentas ou meios físicos ou digitais que o estudante usa diretamente" },
  { key: 'processes', name: "Processos", def: "as ações e decisões usadas para desenvolver e criar obras" },
  { key: 'ideas', name: "Ideias", def: "conceitos usados para fazer as obras (evidentes visualmente ou por escrito)" },
];
export const MPI_STATES = ["pouca ou nenhuma relação visual", "relações visuais evidentes", "evidentes, e demonstram síntese"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "Indagação", weight: 20, steps: [
    { q: "A evidência escrita identifica uma indagação ao descrever descoberta e exploração?", short: "a evidência escrita identifica uma indagação?", no: 1 },
    { q: "A evidência visual demonstra a exploração da indagação?", short: "a evidência visual mostra a exploração?", no: 1 },
    { q: "A indagação guia o desenvolvimento da investigação sustentada?", short: "a indagação guia o desenvolvimento?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "Há evidência visual de prática, experimentação e revisão? E a evidência visual de prática, experimentação e revisão se relaciona com uma investigação sustentada?", short: "evidência visual presente e relacionada?", no: 1 },
    { q: "A evidência escrita de prática, experimentação e revisão se relaciona com uma investigação sustentada?", short: "evidência escrita relacionada?", no: 1 },
    { q: "A evidência visual de prática, experimentação e revisão demonstra o desenvolvimento da investigação sustentada? E a evidência escrita descreve as maneiras como a investigação sustentada se desenvolveu por meio de prática, experimentação e revisão?", short: "o visual mostra desenvolvimento e o escrito o descreve?", no: 2 }], yes: 3 },
  C: { name: "Materiais, processos e ideias", weight: 30, steps: [
    { q: "Há evidência de relações visuais entre materiais, processos e ideias?", short: "relações visuais?", no: 1 },
    { q: "As relações visuais entre materiais, processos e ideias demonstram síntese?", short: "demonstram síntese?", no: 2 }], yes: 3 },
  D: { name: "Habilidades 2-D", weight: 20, steps: [
    { q: "A evidência visual inclui algumas obras com habilidades boas (proficientes)?", short: "algumas obras boas?", no: 1 },
    { q: "A evidência visual inclui algumas obras com habilidades avançadas (muito desenvolvidas)?", short: "algumas obras avançadas?", no: 2 },
    { q: "A evidência visual em todas as obras inclui uma gama de habilidades de boas a avançadas?", short: "de boas a avançadas em todas as obras?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["A evidência escrita não identifica uma indagação.", "A evidência escrita identifica uma indagação E a evidência visual demonstra a exploração da indagação.", "A evidência escrita identifica uma indagação, E a evidência visual demonstra a indagação, E a indagação guia o desenvolvimento da investigação sustentada."],
  B: ["A evidência visual de prática, experimentação e revisão não se relaciona com uma investigação sustentada.", "A evidência visual e a escrita de prática, experimentação e revisão se relacionam com uma investigação sustentada.", "A evidência visual de prática, experimentação e revisão demonstra o desenvolvimento da investigação sustentada. E a evidência escrita descreve as maneiras como a investigação sustentada se desenvolveu por meio de prática, experimentação e revisão."],
  C: ["Pouca ou nenhuma evidência de relações visuais entre materiais, processos e ideias.", "As relações visuais entre materiais, processos e ideias são evidentes.", "As relações visuais entre materiais, processos e ideias são evidentes e demonstram síntese."],
  D: ["Evidência visual de habilidades 2-D rudimentares e moderadas.", "Evidência visual de habilidades 2-D moderadas e boas.", "Evidência visual de habilidades 2-D boas e avançadas."],
};
export const LEVELS = { rudimentary: "emergente ou pouco desenvolvido", moderate: 'adequate', good: 'proficient', advanced: "altamente desenvolvido" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "Escreve “minha investigação é sobre o oceano”", ans: [false, false, false] }, { who: "Declara uma indagação; as obras a exploram, mas param de mudar na imagem 5", ans: [true, true, false] }, { who: "Declara uma indagação; cada mudança na obra responde a ela", ans: [true, true, true] }],
  B: [{ who: "As obras saltam entre assuntos sem relação; nada as liga a uma só investigação", ans: [false, false, false] }, { who: "Os testes se relacionam com a indagação; o texto lista etapas, não mudança", ans: [true, true, false] }, { who: "Os testes movem a obra de modo visível; o texto explica como", ans: [true, true, true] }],
  C: [{ who: "Materiais escolhidos ao acaso; nada os liga à ideia", ans: [false, false] }, { who: "As camadas combinam com a ideia, mas algumas obras parecem montadas", ans: [true, false] }, { who: "As camadas são a ideia: cada gravura é uma hora", ans: [true, true] }],
  D: [{ who: "Formas hesitantes, valor chapado do início ao fim", ans: [false, false, false] }, { who: "A maioria das obras é boa, uma é avançada, várias são fracas", ans: [true, true, false] }, { who: "De boas a avançadas em todas as quinze", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "Portfólio 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "Portfólio 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "Portfólio 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "Afirmo que todas as obras deste portfólio foram feitas por mim e que estas imagens representam com fidelidade o meu trabalho real.";
export const PREEXISTING = ["Dê crédito total a qualquer obra preexistente.", "Vá além da mera duplicação e demonstre sua transformação observável de materiais, processos e ideias por meio de prática, experimentação e revisão. A peça final deve oferecer uma perspectiva e uma interpretação novas e demonstráveis da obra preexistente, de maneiras novas ou inesperadas."];
export const AI_ALLOWED = ["A IA generativa pode ser usada nas fases iniciais do processo artístico (por exemplo, pesquisa, ideação, prática, experimentação e revisão).", "A IA não generativa pode ser usada para editar imagens criadas pelo estudante em todas as fases do processo artístico."];
export const AI_NOT = ["É proibido usar ferramentas de IA generativa para criar a obra final enviada.", "É proibido usar recursos de IA generativa embutidos em ferramentas de edição digital na obra final enviada. Qualquer recurso de IA que gere ou insira conteúdo novo, mesmo acessado por um software que seria permitido, é tratado como generativo."];
export const AI_SCORING = "Se houver imagens de IA generativa na obra final enviada (ou seja, que não seja documentação de processo), não as credite como evidência e pontue apenas as partes das imagens criadas pelo estudante.";
export const AI_NOT_MATERIAL = "Ferramentas de IA podem apoiar a ideação ou a pesquisa, mas não são consideradas materiais nem processos para fins de pontuação.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "obra final enviada"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["ago.", "set.", "out.", "nov.", "dez.", "jan.", "fev.", "mar.", "abr.", "maio"];
export const PLAN = [
  { m: "ago.", add: 0, task: "gerar possibilidades; documentar experiências" },
  { m: "set.", add: 1, task: "redigir a indagação; primeiros testes" },
  { m: "out.", add: 2, task: "praticar e experimentar" },
  { m: "nov.", add: 2, task: "experimentar; primeira crítica" },
  { m: "dez.", add: 2, task: "revisar a indagação a partir do que foi descoberto" },
  { m: "jan.", add: 2, task: "fazer, documentar, avaliar" },
  { m: "fev.", add: 2, task: "revisar as obras; segunda crítica" },
  { m: "mar.", add: 2, task: "fazer; fotografar cada etapa" },
  { m: "abr.", add: 2, task: "selecionar e sequenciar 15 imagens; redigir os textos" },
  { m: "maio", add: 0, task: `enviar até ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
