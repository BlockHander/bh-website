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
      case 'map': { if (!(page.look.emp > 0.5)) return "o Tigre e o Eufrates\no Crescente Fértil"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
cerca de ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `o ano no rio: ${M.yearStep(c)}`;
      case 'city': return `uma cidade-estado suméria
zigurate de ${M.ZIG.tiers} níveis no centro`;
      case 'tablet': return page.lit === 'law' ? `lei ${M.lawNow(c).n} de cerca de ${M.HAMMURABI.laws}` : `cunhas pressionadas: ${Math.max(0, M.pressed(c))} de ${M.WEDGES}`;
      default: return '';
    }
  },
});
