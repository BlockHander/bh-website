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
      case 'bud': return `bước ${M.budStage(c) + 1} trên 5
${M.budStep(c)}`;
      case 'snare': return `bước ${M.fuseStage(c) + 1} trên 5
${M.fuseStep(c)}`;
      case 'golgi': return "các túi dẹt trưởng thành cis → trans\nhàng hóa đi theo; enzyme quay lại trong túi COPI";
      case 'secrete': return `Ca²⁺ bào tương ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "các hạt hợp nhất" : "các hạt chờ"}`;
      case 'ldl': return `bước ${M.ldlStage(c) + 1} trên 5
${M.ldlStep(c)}`;
    }
    return '';
  },
});
