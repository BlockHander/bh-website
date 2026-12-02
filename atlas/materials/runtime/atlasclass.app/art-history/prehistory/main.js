// Unit 1 of AP Art History: global prehistory, 30,000–500 BCE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}\nlog scale: years before present`;
      case 'strata': return `${M.SLABS} painted slabs\nlayer dated ${M.STRATA[2].bp}`;
      case 'ambum': return `greywacke, about ${M.AMBUM.cm} cm\nc. 1500 BCE`;
      case 'tlatilco': return 'ceramic, made by hand\n1200–900 BCE';
      case 'sacrum': return 'bone of an extinct camelid\n14,000–7000 BCE';
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? 'green Sahara' : 'desert'}`; }
      case 'beaker': return `${M.BEAKER.h} cm tall, ${M.BEAKER.d} cm across\n4200–3500 BCE`;
      case 'stele': return 'sandstone\nfourth millennium BCE';
      case 'cong': return `jade: Mohs ${M.CONG.mohsJade}\niron: Mohs ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}\n${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} of ${M.LAPITA.length} places reached`;
      case 'lascaux': return `largest aurochs about ${M.LASCAUX.bull} m\n15,000–13,000 BCE`;
      case 'henge': return `${M.monthOf(u)}: sunrise at ${Math.round(M.sunBearing(u))}°\naxis ${M.HENGE.axis}°`;
    }
    return '';
  },
});
