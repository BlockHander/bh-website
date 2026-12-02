// World History 6–7, chapter 2: Mesopotamia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 11 : clock }),   // 11 s: the canals running, Babylon on the map, a full tablet row
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { if (!(page.look.emp > 0.5)) return "sông Tigris và sông Euphrates\nVùng Trăng Lưỡi Liềm Màu Mỡ"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
khoảng ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `một năm bên dòng sông: ${M.yearStep(c)}`;
      case 'city': return `một thành bang của người Sumer
ziggurat ${M.ZIG.tiers} tầng ở trung tâm`;
      case 'tablet': return page.lit === 'law' ? `điều luật ${M.lawNow(c).n} từ khoảng ${M.HAMMURABI.laws}` : `nét hình nêm đã ấn: ${Math.max(0, M.pressed(c))} trên ${M.WEDGES}`;
      default: return '';
    }
  },
});
