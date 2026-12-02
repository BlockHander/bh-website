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
      case 'bud': return `step ${M.budStage(c) + 1} of 5\n${M.budStep(c)}`;
      case 'snare': return `step ${M.fuseStage(c) + 1} of 5\n${M.fuseStep(c)}`;
      case 'golgi': return 'cisternae mature cis → trans\ncargo rides; enzymes go back in COPI vesicles';
      case 'secrete': return `cytosolic Ca²⁺ ${M.caAt(c)} µM\n${M.caAt(c) > 0.5 ? 'granules fuse' : 'granules wait'}`;
      case 'ldl': return `step ${M.ldlStage(c) + 1} of 5\n${M.ldlStep(c)}`;
    }
    return '';
  },
});
