// Chapter 4 of Art and Music 6–8: art across cultures and time (describe, analyze, interpret, judge), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'steps': { const [k, q] = M.STEPS[M.stepAt(s).k]; return `passo ${M.stepAt(s).k + 1}: ${k}
${q}`; }
      case 'wave': { const [a, b] = M.SEE[M.seeAt(s).k]; return `${a}\n${b}`; }
      case 'path': return "movimento: a curva\nconduz o olhar até o Fuji";
      case 'context': { const [, r] = M.CONTEXT[M.contextAt(s).k]; return `fato ${M.contextAt(s).k + 1} de ${M.CONTEXT.length}
${r ? 'relevant' : "não é relevante"}`; }
      case 'judge': return `${M.CRITERIA.length} critérios, cada um de ${M.MAXR}
o exemplo de um observador`;
      case 'time': { const [, n, , d] = M.TIMELINE[M.timeAt(s).k]; return `${n}\n${d}`; }
    }
    return '';
  },
});
