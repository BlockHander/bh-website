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
      case 'pillars': { const b = M.build2(c); return b < 1 / 3 ? "colocando los hechos" : b < 2 / 3 ? "levantando las razones sobre ellos" : "la opinión encima"; }
      case 'sort': { const n = M.SORT.filter((_, i) => M.drop1(c, i) > 0.98); return `hechos ${n.filter(s => s[1] === 'fact').length} · opiniones ${n.filter(s => s[1] === 'opinion').length}`; }
      case 'stack': { const n = M.PARTS.filter((_, i) => M.stack3(c, i) > 0.95).length; return `${n} de ${M.PARTS.length} partes en su lugar`; }
      case 'links': return M.link4(c) > 0.9 ? "because: una razón\nfor example: un ejemplo" : "tres ideas, todavía sin unir";
      case 'revise': { const n = [1, 2, 3].filter(i => M.swap5(c, i) > 0.98).length; return `${n} de 3 oraciones corregidas`; }
    }
    return '';
  },
});
