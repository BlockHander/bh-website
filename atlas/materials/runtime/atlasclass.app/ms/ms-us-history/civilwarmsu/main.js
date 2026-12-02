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
      case 'sides': return `penduduk: Kesatuan ${M.SIDES.unionPop} juta · Konfederasi ${M.SIDES.csaPop} juta
barangan kilang: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `Proklamasi Pembebasan, ${M.EP.date}` : page.look.end ? `Lee menyerah diri, ${M.END.appomattox}` : page.look.anaconda ? "Pelan Anaconda: sekatan dan sungai" : `${M.SIDES.unionStates} negeri Kesatuan · ${M.SIDES.csaStates} negeri Konfederasi`;
      default: return '';
    }
  },
});
