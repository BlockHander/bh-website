// Chapter 5: opinion writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "colocando os fatos" : b < 2 / 3 ? "apoiando os motivos neles" : "a opinião no topo"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `fatos ${n.filter(s => s[1] === 'fact').length} · opiniões ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${n} de ${M.PARTS.length} peças no lugar`; }
      case 'links': return M.link4(c) > 0.9 ? "because: um motivo\nfor example: um exemplo" : "três ideias, ainda não ligadas";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `${n} de 3 frases reescritas`; }
    }
    return '';
  },
});
