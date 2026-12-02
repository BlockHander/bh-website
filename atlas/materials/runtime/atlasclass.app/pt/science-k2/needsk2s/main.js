// Chapter 3 of Science K–2: what living things need, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.drink0(c) > 0.9 ? "coelho: bebendo" : "coelho: indo buscar água";
      case 'plants': return `dia ${M.day1(c)}
regada ${M.wet1(c)} cm   seca ${M.dry1(c)} cm`;
      case 'animals': return `rabbit: ${M.where2(c)}`;
      case 'change': return M.lift3(c) > 0.5 ? "calçada levantada\nburaco cavado" : "raízes crescendo\ncavando";
      case 'system': { const [a, b, w] = M.LINKS4[M.link4(c)]; return `${w}\n${a} → ${b}`; }
      case 'help': return `${M.inBin5(c)} na lixeira
${M.TREES5} árvores plantadas`;
    }
    return '';
  },
});
