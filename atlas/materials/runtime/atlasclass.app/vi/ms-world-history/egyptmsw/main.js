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
        if (page.look.kush > 0.5) return `Kush chinh phục Ai Cập: khoảng ${M.bce(M.KUSH.piye)}
Vương triều thứ 25`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `khoảng ${M.bce(M.UNITE)}
Thượng và Hạ Ai Cập hợp nhất` : "Thượng Ai Cập và Hạ Ai Cập\nhai vương quốc";
        return `sông Nile: khoảng ${M.k(M.NILE_KM)} km
chảy về phía bắc`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "cân trái tim\ntrái tim đối với chiếc lông vũ" : `lớp ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} trên ${M.BUILD.courses} (vẽ)
công trình thật: cao khoảng ${M.KHUFU.h} m`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "giữa các vương quốc"}`; }
      default: return '';
    }
  },
});
