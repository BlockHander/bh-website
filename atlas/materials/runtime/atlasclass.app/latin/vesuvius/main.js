// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `the nephew: out of Misenum\non foot, with his mother` : `the Elder: Misenum to Stabiae\nabout ${M.CROSS_KM} km across the bay`; }
      case 'letter': return `letter 6.16: ${M.nSec(M.L16)} sections\n${M.total(M.WORDS16)} words`;
      case 'cloud': return `${M.DATE} August, hora fere septima\none Roman hour ≈ ${Math.round(M.HOUR_MIN)} minutes`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? 'on the shore, on a sheet\n“frigidam aquam poposcit”' : `courtyard filling: ${Math.round(100 * p.fill)}%\n“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? 'night, “lumine exstincto”\nash shaken off again and again' : `Pliny, ${M.AGE}, and his mother\n“addere gradum cogo”`; }
      case 'grammar': return 'participle · indirect question\nindirect command · imperative';
    }
    return '';
  },
});
