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
      case 'bud': return `第 ${M.budStage(c) + 1} 步，共 5 步
${M.budStep(c)}`;
      case 'snare': return `第 ${M.fuseStage(c) + 1} 步，共 5 步
${M.fuseStep(c)}`;
      case 'golgi': return "扁囊由順面向反面成熟\n貨物隨之前進；酵素則由 COPI 囊泡送回";
      case 'secrete': return `細胞質基質 Ca²⁺ ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "顆粒融合" : "顆粒等待中"}`;
      case 'ldl': return `第 ${M.ldlStage(c) + 1} 步，共 5 步
${M.ldlStep(c)}`;
    }
    return '';
  },
});
