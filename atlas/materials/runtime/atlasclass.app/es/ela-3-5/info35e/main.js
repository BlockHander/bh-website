// Chapter 4: reading informational text, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'table': return `idea principal sobre ${M.KEY.length} detalles clave`;
      case 'features': return `${M.FEATURES[M.feat2(c)][0]}: ${M.FEATURES[M.feat2(c)][1]}`;
      case 'structure': return `${M.STRUCT[M.struct3(c)][0]}\n${M.STRUCT[M.struct3(c)][1]}`;
      case 'domino': { const k = M.CHAIN.filter((_, i) => M.fall4(c, i) > 0.5).length; return `paso ${Math.max(k, 1)} de ${M.CHAIN.length}: ${M.CHAIN[Math.max(k, 1) - 1]}`; }
      case 'support': return `${M.REASONS.filter(r => r.evidence).length} de ${M.REASONS.length} razones tienen evidencia`;
      case 'accounts': return "de primera mano: estuvo ahí\nde segunda mano: se enteró después";
    }
    return '';
  },
});
