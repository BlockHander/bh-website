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
  ['describe', "O que eu vejo?", "liste só fatos: tema, objetos, cores, materiais, tamanho"],
  ['analyze', "Como está organizada?", "nomeie os elementos e princípios em ação"],
  ['interpret', "O que significa?", "o clima, a mensagem, o contexto que a explica"],
  ['judge', "É bem-sucedida?", "dê um julgamento, usando critérios e evidências"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "Katsushika Hokusai", title: "Sob a Onda ao Largo de Kanagawa", nick: "A Grande Onda", series: "Trinta e Seis Vistas do Monte Fuji",
  date: "cerca de 1830–32", medium: "xilogravura, tinta e cor sobre papel", cm: [25.7, 37.9], born: 1760, place: "Edo (hoje Tóquio), Japão" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["uma onda enorme", "se curvando, com a ponta se quebrando em espuma que parece garras"], [`${BOATS} barcos compridos`, "remadores curvados dentro deles"],
  ["Monte Fuji", "pequeno, com neve no topo, bem ao longe"], ["as cores", "principalmente azuis, com espuma branca e um céu pálido"],
  ["o objeto", `${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["O Fuji é a montanha mais alta do Japão, e uma montanha sagrada", true],
  ["faz parte de uma série chamada Trinta e Seis Vistas do Monte Fuji", true],
  ["o azul-da-prússia, um pigmento novo e importado, deu os azuis profundos", true],
  ["cópias dela são vendidas hoje em capinhas de celular", false],
  ["o museu que é dono dela tem uma loja de presentes", false],
  ["meu primo não gosta de barcos", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "Pinturas rupestres de Lascaux", "França", "há cerca de 17,000 anos"],
  [-2560, "Grande Pirâmide de Gizé", "Egito", "cerca de 2560 a.C."],
  [-440, "O Partenon", "Grécia", "447–432 a.C."],
  [1643, "O Taj Mahal", "Índia", '1632–1653'],
  [1831, "A Grande Onda", "Japão", "cerca de 1830–32"],
  [1889, "A Noite Estrelada", "um artista holandês, na França", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
