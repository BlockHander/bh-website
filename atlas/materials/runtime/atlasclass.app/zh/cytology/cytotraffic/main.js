// Chapter 4: vesicle traffic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: a deep coated bud with dynamin on its neck
  state: (clock, reduced) => ({ c: reduced ? 7.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'bud': return `第 ${M.budStage(c) + 1} 步,共 5 步
${M.budStep(c)}`;
      case 'snare': return `第 ${M.fuseStage(c) + 1} 步,共 5 步
${M.fuseStep(c)}`;
      case 'golgi': return "扁囊从顺面到反面逐步成熟\n货物随扁囊前进;酶经 COPI 囊泡送回";
      case 'secrete': return `细胞质基质 Ca²⁺ ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "颗粒融合" : "颗粒等待"}`;
      case 'ldl': return `第 ${M.ldlStage(c) + 1} 步,共 5 步
${M.ldlStep(c)}`;
    }
    return '';
  },
});
