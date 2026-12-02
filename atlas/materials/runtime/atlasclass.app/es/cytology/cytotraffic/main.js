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
      case 'bud': return `paso ${M.budStage(c) + 1} de 5
${M.budStep(c)}`;
      case 'snare': return `paso ${M.fuseStage(c) + 1} de 5
${M.fuseStep(c)}`;
      case 'golgi': return "las cisternas maduran de cis → trans\nla carga viaja; las enzimas regresan en vesículas COPI";
      case 'secrete': return `Ca²⁺ citosólico ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "los gránulos se fusionan" : "los gránulos esperan"}`;
      case 'ldl': return `paso ${M.ldlStage(c) + 1} de 5
${M.ldlStep(c)}`;
    }
    return '';
  },
});
