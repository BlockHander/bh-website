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
      case 'sides': return `people: Union ${M.SIDES.unionPop} million · Confederacy ${M.SIDES.csaPop} million\nfactory goods: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Emancipation Proclamation, ${M.EP.date}` : page.look.end ? `Lee surrenders, ${M.END.appomattox}` : page.look.anaconda ? 'the Anaconda Plan: blockade and river' : `${M.SIDES.unionStates} Union states · ${M.SIDES.csaStates} Confederate`;
      default: return '';
    }
  },
});
