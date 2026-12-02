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
      case 'map': { if (!(page.look.emp > 0.5)) return 'the Tigris and Euphrates\nthe Fertile Crescent'; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}\nabout ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `the year on the river: ${M.yearStep(c)}`;
      case 'city': return `a Sumerian city-state\n${M.ZIG.tiers}-level ziggurat at its center`;
      case 'tablet': return page.lit === 'law' ? `law ${M.lawNow(c).n} of about ${M.HAMMURABI.laws}` : `wedges pressed: ${Math.max(0, M.pressed(c))} of ${M.WEDGES}`;
      default: return '';
    }
  },
});
