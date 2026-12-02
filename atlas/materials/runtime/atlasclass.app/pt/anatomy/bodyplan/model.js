// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: "Químico", ex: "átomos e moléculas: água, proteínas" },
  { key: 'cell', name: "Celular", ex: "uma célula muscular cardíaca" },
  { key: 'tissue', name: "Tecidual", ex: "tecido muscular cardíaco: células semelhantes trabalhando juntas" },
  { key: 'organ', name: "Órgão", ex: "o coração: vários tecidos, uma só função" },
  { key: 'system', name: "Sistema", ex: "o sistema cardiovascular: coração e vasos" },
  { key: 'organism', name: "Organismo", ex: "a pessoa inteira" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "Superior", b: "Inferior", say: "em direção à cabeça / em direção aos pés", ex: "a cabeça é superior ao pescoço" },
  { a: "Anterior (ventral)", b: "Posterior (dorsal)", say: "em direção à frente / em direção às costas", ex: "o esterno é anterior ao coração" },
  { a: "Medial", b: "Lateral", say: "em direção à linha mediana / afastando-se dela", ex: "o nariz é medial aos olhos" },
  { a: "Proximal", b: "Distal", say: "mais perto / mais longe do ponto onde o membro se liga ao tronco", ex: "o cotovelo é proximal ao punho" },
  { a: "Superficial", b: "Profundo", say: "em direção à superfície / afastando-se dela", ex: "a pele é superficial aos músculos" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "Plano sagital", cuts: "partes direita e esquerda (mediano: metades iguais)" },
  { key: 'frontal', name: "Plano frontal (coronal)", cuts: "partes da frente (anterior) e de trás (posterior)" },
  { key: 'transverse', name: "Plano transversal", cuts: "partes de cima (superior) e de baixo (inferior): um corte transversal" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "Cavidade craniana", side: 'dorsal', holds: "o cérebro" },
  { key: 'vertebral', name: "Canal vertebral", side: 'dorsal', holds: "a medula espinal" },
  { key: 'thoracic', name: "Cavidade torácica", side: 'ventral', holds: "os pulmões (cavidades pleurais) e o coração (cavidade pericárdica)" },
  { key: 'abdominal', name: "Cavidade abdominal", side: 'ventral', holds: "estômago, intestinos, fígado, baço, rins" },
  { key: 'pelvic', name: "Cavidade pélvica", side: 'ventral', holds: "bexiga, reto, órgãos reprodutivos" },
];
export const QUADRANTS = ["superior direito", "superior esquerdo", "inferior direito", "inferior esquerdo"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "Epitelial", does: "reveste superfícies e cavidades; forma glândulas", ex: "a epiderme, o revestimento do intestino" },
  { key: 'conn', name: "Conjuntivo", does: "sustenta e une; células espalhadas numa matriz de fibras e substância fundamental", ex: "osso, cartilagem, gordura, sangue" },
  { key: 'mus', name: "Músculo", does: "contrai-se para produzir movimento", ex: "músculo esquelético, cardíaco e liso" },
  { key: 'nerv', name: "Nervoso", does: "conduz sinais elétricos", ex: "neurônios e as células da glia que os sustentam" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "suor; os vasos da pele se dilatam" : t < SET - 0.1 ? "tremores; os vasos da pele se contraem" : "no ponto de ajuste"; };
export const LOOP = ["Estímulo", "Receptor", "Centro de controle", "Efetor", "Resposta"];
export const LOOP_SAY = ["a temperatura corporal sobe", "termorreceptores na pele e no encéfalo", "o hipotálamo compara com 37 °C", "glândulas sudoríparas; vasos sanguíneos da pele", "calor perdido: a temperatura volta a cair"];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? "nascimento: o estiramento cessa, a alça termina" : `contração ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: a ocitocina aumenta, as contrações ficam mais fortes`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "Tegumentar", organs: "pele, pelos, unhas", does: "protege; regula a temperatura" },
  { key: 'skel', name: "Esquelético", organs: "ossos, cartilagens, ligamentos", does: "sustenta; protege; armazena cálcio; produz células sanguíneas" },
  { key: 'musc', name: "Muscular", organs: "músculos esqueléticos, tendões", does: "move o corpo; produz calor" },
  { key: 'nerv', name: "Nervoso", organs: "encéfalo, medula espinal, nervos", does: "controle rápido por sinais elétricos" },
  { key: 'endo', name: "Endócrino", organs: "hipófise, tireoide, suprarrenais, pâncreas", does: "controle lento por hormônios" },
  { key: 'cardio', name: "Cardiovascular", organs: "coração, vasos sanguíneos, sangue", does: "transporta oxigênio, nutrientes e excretas" },
  { key: 'lymph', name: "Linfático e imune", organs: "linfonodos e vasos linfáticos, baço, timo", does: "devolve líquido; defende" },
  { key: 'resp', name: "Respiratório", organs: "vias aéreas, pulmões", does: "traz oxigênio; elimina gás carbônico" },
  { key: 'dig', name: "Digestório", organs: "da boca ao ânus; fígado, pâncreas", does: "decompõe os alimentos e absorve os nutrientes" },
  { key: 'urin', name: "Urinário", organs: "rins, ureteres, bexiga, uretra", does: "filtra o sangue; equilibra água, sais e pH" },
  { key: 'repro', name: "Reprodutor", organs: "ovários ou testículos e seus ductos", does: "gera descendentes" },
];
