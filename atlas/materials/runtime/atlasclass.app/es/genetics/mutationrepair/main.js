// Chapter 6: mutation and repair, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the sickle-cell missense mutation
  state: (clock, reduced) => ({ c: reduced ? 9 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'subst': { const m = M.MUTS[M.mutAt(c)]; return `${m.name}
codón 6: ${m.seq.slice(M.AT6, M.AT6 + 3)}`; }
      case 'fluct': return `cultivos separados: varianza ${Math.round(M.variance(M.CULTURES))}, media ${M.mean(M.CULTURES)}
un solo cultivo: varianza ${M.variance(M.SAMPLES).toFixed(1)}, media ${M.mean(M.SAMPLES)}`;
      case 'ames': return `control ${M.AMES.control}   prueba ${M.AMES.test}
${M.FOLD.toFixed(2)} veces el control`;
      case 'repair': return M.NER_STAGES[M.nerStage(c)][1];
      case 'rearr': { const m = M.MODES[M.rearrAt(c)]; return `${m.name}\n${m.order.replace('|', ' • ')}`; }
      case 'ploidy': { const k = M.karyoAt(c); return `${M.KARYO[k].name}: ${M.KARYO[k].label} = ${M.count(k)}`; }
    }
    return '';
  },
});
