// US History and Civics, chapter 9: the Civil War, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: ['anaconda', 'emancip', 'end'],
  buildWorld,
  // reduced motion: the bars up, the blockade and the march drawn
  state: (clock, reduced) => ({ c: reduced ? 10 : clock }),
  readout(_, page) {
    switch (page.scene) {
      case 'sides': return `pessoas: União ${M.SIDES.unionPop} milhões · Confederação ${M.SIDES.csaPop} milhões
produtos industrializados: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Proclamação de Emancipação, ${M.EP.date}` : page.look.end ? `Lee se rende, ${M.END.appomattox}` : page.look.anaconda ? "o Plano Anaconda: bloqueio e rio" : `${M.SIDES.unionStates} estados da União · ${M.SIDES.csaStates} da Confederação`;
      default: return '';
    }
  },
});
