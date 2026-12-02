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
        if (page.look.kush > 0.5) return `Kush conquers Egypt: about ${M.bce(M.KUSH.piye)}\nthe 25th Dynasty`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `about ${M.bce(M.UNITE)}\nUpper and Lower Egypt united` : 'Upper Egypt and Lower Egypt\ntwo kingdoms';
        return `the Nile: about ${M.k(M.NILE_KM)} km\nflowing north`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? 'the weighing of the heart\nheart against feather' : `course ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} of ${M.BUILD.courses} (drawn)\nthe real one: about ${M.KHUFU.h} m tall`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : 'between kingdoms'}`; }
      default: return '';
    }
  },
});
