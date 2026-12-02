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
      case 'map': { if (!(page.look.emp > 0.5)) return "el Tigris y el Éufrates\nla Media Luna Fértil"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
alrededor de ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `el año en el río: ${M.yearStep(c)}`;
      case 'city': return `una ciudad-estado sumeria
zigurat de ${M.ZIG.tiers} niveles en el centro`;
      case 'tablet': return page.lit === 'law' ? `ley ${M.lawNow(c).n} de alrededor de ${M.HAMMURABI.laws}` : `cuñas presionadas: ${Math.max(0, M.pressed(c))} de ${M.WEDGES}`;
      default: return '';
    }
  },
});
