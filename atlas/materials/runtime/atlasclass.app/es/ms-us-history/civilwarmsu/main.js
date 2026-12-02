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
      case 'sides': return `población: Unión ${M.SIDES.unionPop} millones · Confederación ${M.SIDES.csaPop} millones
productos manufacturados: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Proclamación de Emancipación, ${M.EP.date}` : page.look.end ? `Lee se rinde, ${M.END.appomattox}` : page.look.anaconda ? "el Plan Anaconda: bloqueo y río" : `${M.SIDES.unionStates} estados de la Unión · ${M.SIDES.csaStates} confederados`;
      default: return '';
    }
  },
});
