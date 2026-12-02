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
  { key: 'chem', name: "Químico", ex: "átomos y moléculas: agua, proteínas" },
  { key: 'cell', name: "Celular", ex: "una célula del músculo cardiaco" },
  { key: 'tissue', name: "Tejido", ex: "tejido muscular cardiaco: células semejantes que trabajan juntas" },
  { key: 'organ', name: "Órgano", ex: "el corazón: varios tejidos, una sola función" },
  { key: 'system', name: "Sistema de órganos", ex: "el sistema cardiovascular: corazón y vasos" },
  { key: 'organism', name: "Organismo", ex: "la persona completa" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "Superior", b: "Inferior", say: "hacia la cabeza / hacia los pies", ex: "la cabeza es superior al cuello" },
  { a: "Anterior (ventral)", b: "Posterior (dorsal)", say: "hacia el frente / hacia la espalda", ex: "el esternón es anterior al corazón" },
  { a: "Medial", b: "Lateral", say: "hacia la línea media / alejándose de ella", ex: "la nariz es medial a los ojos" },
  { a: "Proximal", b: "Distal", say: "más cerca / más lejos del punto donde se une una extremidad", ex: "el codo es proximal a la muñeca" },
  { a: "Superficial", b: "Profundo", say: "hacia la superficie / alejándose de ella", ex: "la piel es superficial a los músculos" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "Plano sagital", cuts: "partes derecha e izquierda (mediosagital: mitades iguales)" },
  { key: 'frontal', name: "Plano frontal (coronal)", cuts: "partes anterior (frontal) y posterior (dorsal)" },
  { key: 'transverse', name: "Plano transversal", cuts: "partes superior y inferior: un corte transversal" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "Cavidad craneal", side: 'dorsal', holds: "el cerebro" },
  { key: 'vertebral', name: "Conducto vertebral", side: 'dorsal', holds: "la médula espinal" },
  { key: 'thoracic', name: "Cavidad torácica", side: 'ventral', holds: "los pulmones (cavidades pleurales) y el corazón (cavidad pericárdica)" },
  { key: 'abdominal', name: "Cavidad abdominal", side: 'ventral', holds: "estómago, intestinos, hígado, bazo, riñones" },
  { key: 'pelvic', name: "Cavidad pélvica", side: 'ventral', holds: "vejiga, recto, órganos reproductores" },
];
export const QUADRANTS = ["superior derecho", "superior izquierdo", "inferior derecho", "inferior izquierdo"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "Epitelial", does: "cubre superficies y reviste cavidades; forma glándulas", ex: "la epidermis, el revestimiento del intestino" },
  { key: 'conn', name: "Conectivo", does: "sostiene y une; células dispersas en una matriz de fibras y sustancia fundamental", ex: "hueso, cartílago, grasa, sangre" },
  { key: 'mus', name: "Músculo", does: "se contrae para mover", ex: "músculo esquelético, cardiaco y liso" },
  { key: 'nerv', name: "Nervioso", does: "conduce señales eléctricas", ex: "neuronas y las células gliales que las apoyan" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "sudoración; los vasos de la piel se dilatan" : t < SET - 0.1 ? "escalofríos; los vasos de la piel se contraen" : "en el punto de ajuste"; };
export const LOOP = ["Estímulo", "Receptor", "Centro de control", "Efector", "Respuesta"];
export const LOOP_SAY = ["la temperatura corporal sube", "termorreceptores en la piel y el encéfalo", "el hipotálamo compara con 37 °C", "glándulas sudoríparas; vasos sanguíneos de la piel", "se pierde calor: la temperatura baja de nuevo"];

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
export const laborStep = u => u > 0.86 ? "nace el bebé: cesa el estiramiento y el circuito termina" : `contracción ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: sube la oxitocina, contracciones más fuertes`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "Tegumentario", organs: "piel, cabello, uñas", does: "protege; regula la temperatura" },
  { key: 'skel', name: "Esquelético", organs: "huesos, cartílagos, ligamentos", does: "sostiene; protege; almacena calcio; produce células sanguíneas" },
  { key: 'musc', name: "Muscular", organs: "músculos esqueléticos, tendones", does: "mueve el cuerpo; produce calor" },
  { key: 'nerv', name: "Nervioso", organs: "encéfalo, médula espinal, nervios", does: "control rápido mediante señales eléctricas" },
  { key: 'endo', name: "Endocrino", organs: "hipófisis, tiroides, suprarrenales, páncreas", does: "control lento mediante hormonas" },
  { key: 'cardio', name: "Cardiovascular", organs: "corazón, vasos sanguíneos, sangre", does: "transporta oxígeno, nutrimentos y desechos" },
  { key: 'lymph', name: "Linfático e inmunitario", organs: "ganglios y vasos linfáticos, bazo, timo", does: "devuelve líquido; defiende" },
  { key: 'resp', name: "Respiratorio", organs: "vías respiratorias, pulmones", does: "introduce oxígeno; elimina dióxido de carbono" },
  { key: 'dig', name: "Digestivo", organs: "de la boca al ano; hígado, páncreas", does: "descompone los alimentos y los absorbe" },
  { key: 'urin', name: "Urinario", organs: "riñones, uréteres, vejiga, uretra", does: "filtra la sangre; equilibra agua, sales y pH" },
  { key: 'repro', name: "Reproductor", organs: "ovarios o testículos, y sus conductos", does: "produce descendencia" },
];
