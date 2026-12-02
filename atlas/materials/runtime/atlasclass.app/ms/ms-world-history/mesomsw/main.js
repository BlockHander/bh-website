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
      case 'map': { if (!(page.look.emp > 0.5)) return "Sungai Tigris dan Eufrat\nBulan Sabit Subur"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
kira-kira ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `tahun di sungai: ${M.yearStep(c)}`;
      case 'city': return `sebuah negara kota Sumer
ziggurat ${M.ZIG.tiers} tingkat di tengahnya`;
      case 'tablet': return page.lit === 'law' ? `undang-undang ${M.lawNow(c).n} daripada kira-kira ${M.HAMMURABI.laws}` : `baji ditekan: ${Math.max(0, M.pressed(c))} daripada ${M.WEDGES}`;
      default: return '';
    }
  },
});
