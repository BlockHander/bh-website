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
      case 'sides': return `penduduk: Uni ${M.SIDES.unionPop} juta · Konfederasi ${M.SIDES.csaPop} juta
barang pabrik: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Proklamasi Emansipasi, ${M.EP.date}` : page.look.end ? `Lee menyerah, ${M.END.appomattox}` : page.look.anaconda ? "Rencana Anaconda: blokade dan sungai" : `${M.SIDES.unionStates} negara bagian Uni · ${M.SIDES.csaStates} negara bagian Konfederasi`;
      default: return '';
    }
  },
});
