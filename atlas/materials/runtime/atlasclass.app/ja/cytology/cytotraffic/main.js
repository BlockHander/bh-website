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
      case 'bud': return `${M.budStage(c) + 1}／5段階目
${M.budStep(c)}`;
      case 'snare': return `${M.fuseStage(c) + 1}／5段階目
${M.fuseStep(c)}`;
      case 'golgi': return "槽がシスからトランスへ成熟する\n積み荷は槽に乗り、酵素はCOPI小胞で戻る";
      case 'secrete': return `細胞質基質のCa²⁺ ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "顆粒が融合する" : "顆粒が待機する"}`;
      case 'ldl': return `${M.ldlStage(c) + 1}／5段階目
${M.ldlStep(c)}`;
    }
    return '';
  },
});
