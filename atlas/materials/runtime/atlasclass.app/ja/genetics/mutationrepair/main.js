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
6番目のコドン：${m.seq.slice(M.AT6, M.AT6 + 3)}`; }
      case 'fluct': return `独立した培養：分散 ${Math.round(M.variance(M.CULTURES))}、平均 ${M.mean(M.CULTURES)}
1つの培養：分散 ${M.variance(M.SAMPLES).toFixed(1)}、平均 ${M.mean(M.SAMPLES)}`;
      case 'ames': return `対照 ${M.AMES.control}   試験 ${M.AMES.test}
対照の ${M.FOLD.toFixed(2)} 倍`;
      case 'repair': return M.NER_STAGES[M.nerStage(c)][1];
      case 'rearr': { const m = M.MODES[M.rearrAt(c)]; return `${m.name}\n${m.order.replace('|', ' • ')}`; }
      case 'ploidy': { const k = M.karyoAt(c); return `${M.KARYO[k].name}: ${M.KARYO[k].label} = ${M.count(k)}`; }
    }
    return '';
  },
});
