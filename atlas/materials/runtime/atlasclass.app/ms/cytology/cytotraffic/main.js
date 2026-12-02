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
      case 'bud': return `langkah ${M.budStage(c) + 1} daripada 5
${M.budStep(c)}`;
      case 'snare': return `langkah ${M.fuseStage(c) + 1} daripada 5
${M.fuseStep(c)}`;
      case 'golgi': return "sisterna matang cis → trans\nkargo menumpang; enzim kembali dalam vesikel COPI";
      case 'secrete': return `Ca²⁺ sitosol ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "granul bercantum" : "granul menunggu"}`;
      case 'ldl': return `langkah ${M.ldlStage(c) + 1} daripada 5
${M.ldlStep(c)}`;
    }
    return '';
  },
});
