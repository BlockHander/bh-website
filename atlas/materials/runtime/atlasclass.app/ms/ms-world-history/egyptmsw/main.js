// World History 6–7, chapter 3: ancient Egypt and Kush, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unite', 'kush'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),   // 14 s: the crops up, the pyramid half built, Egypt united, Kush's army in Egypt
  readout({ c }, page) {
    switch (page.scene) {
      case 'map':
        if (page.look.kush > 0.5) return `Kush menakluki Mesir: kira-kira ${M.bce(M.KUSH.piye)}
Dinasti ke-25`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `kira-kira ${M.bce(M.UNITE)}
Mesir Hulu dan Mesir Hilir bersatu` : "Mesir Hulu dan Mesir Hilir\ndua kerajaan";
        return `Sungai Nil: kira-kira ${M.k(M.NILE_KM)} km
mengalir ke utara`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "penimbangan hati\nhati dengan bulu" : `lapisan ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} daripada ${M.BUILD.courses} (dilukis)
yang sebenar: kira-kira ${M.KHUFU.h} m tinggi`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "antara kerajaan"}`; }
      default: return '';
    }
  },
});
