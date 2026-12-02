// Art across cultures and time: every fact, date and number the pages quote and the figure draws. The standards are
// the National Core Arts Standards (2014), visual arts: VA:Re7 (perceive and analyze), VA:Re8 (interpret intent and
// meaning, sorting relevant from non-relevant context), VA:Re9 (apply criteria to evaluate) and VA:Cn11 (relate art to
// its society, culture and history). The four steps are Edmund Burke Feldman's method of art criticism (Art as Image
// and Idea, 1967). The worked example is Katsushika Hokusai, Under the Wave off Kanagawa (The Great Wave), from the
// series Thirty-six Views of Mount Fuji, about 1830–32, a woodblock print in ink and color on paper, 25.7 × 37.9 cm (the
// Metropolitan Museum of Art's impression, JP1847). Hokusai was born in 1760. Timeline dates are the usual textbook
// ones (Lascaux about 17,000 years old; the Great Pyramid finished about 2560 BCE; the Parthenon built 447–432 BCE; the
// Taj Mahal 1632–1653; The Starry Night painted in June 1889). The figure's model of the print is a simplified paper
// version of its composition, not a copy. The ratings on page 4.4 are one viewer's example, and the page says so.
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { steps: 16, wave: 20, path: 12, context: 24, judge: 16, time: 24 };
export const STILL = { steps: 9, wave: 6, path: 9, context: 23, judge: 13, time: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the four steps ----------
export const STEPS = [
  ['describe', "¿Qué veo?", "anota solo hechos: tema, objetos, colores, materiales, tamaño"],
  ['analyze', "¿Cómo está organizada?", "nombra los elementos y principios que intervienen"],
  ['interpret', "¿Qué significa?", "el ambiente, el mensaje y el contexto que lo explica"],
  ['judge', "¿Logra su propósito?", "da un juicio, con criterios y evidencia"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "Katsushika Hokusai", title: "Bajo la ola frente a Kanagawa", nick: "La gran ola", series: "Treinta y seis vistas del monte Fuji",
  date: "hacia 1830–32", medium: "grabado en madera, tinta y color sobre papel", cm: [25.7, 37.9], born: 1760, place: "Edo (hoy Tokio), Japón" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["una ola enorme", "que se riza, con la cresta rompiéndose en espuma como garras"], [`${BOATS} botes largos`, "con remeros muy agachados dentro"],
  ["Monte Fuji", "pequeño, con la cima nevada, muy lejos en el horizonte"], ["los colores", "sobre todo azules, con espuma blanca y un cielo pálido"],
  ["el objeto", `un ${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["el Fuji es la montaña más alta de Japón, y una montaña sagrada", true],
  ["pertenece a una serie llamada Treinta y seis vistas del monte Fuji", true],
  ["el azul de Prusia, un pigmento nuevo e importado, dio los azules profundos", true],
  ["hoy se venden copias en fundas de celular", false],
  ["el museo que la posee tiene una tienda de regalos", false],
  ["a mi primo no le gustan los barcos", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "Pinturas rupestres de Lascaux", "Francia", "hace unos 17,000 años"],
  [-2560, "Gran Pirámide de Guiza", "Egipto", "hacia el 2560 a. C."],
  [-440, "El Partenón", "Grecia", "447–432 a. C."],
  [1643, "El Taj Mahal", "India", '1632–1653'],
  [1831, "La gran ola", "Japón", "hacia 1830–32"],
  [1889, "La noche estrellada", "un artista holandés, en Francia", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
