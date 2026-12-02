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
      case 'map': { if (!(page.look.emp > 0.5)) return "Sungai Tigris dan Efrat\nBulan Sabit Subur"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
sekitar ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `tahun di sungai: ${M.yearStep(c)}`;
      case 'city': return `sebuah negara-kota Sumeria
ziggurat ${M.ZIG.tiers} tingkat di tengahnya`;
      case 'tablet': return page.lit === 'law' ? `hukum ${M.lawNow(c).n} dari sekitar ${M.HAMMURABI.laws}` : `baji yang ditekan: ${Math.max(0, M.pressed(c))} dari ${M.WEDGES}`;
      default: return '';
    }
  },
});
