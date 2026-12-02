// World History 6–7, chapter 4: ancient Israel and Judaism, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['abe', 'king', 'exile'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 9 : clock }),   // 9 s: the journeys half drawn, the kingdom split, the exiles in Babylon
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': return page.look.abe ? "Ur → Harán → Canaán\ncomo lo cuenta el Génesis" : "Canaán\nentre Egipto y Mesopotamia";
      case 'tab': return `mandamiento ${M.tabStep(c) + 1} de ${M.TEN.length}
${M.TEN[M.tabStep(c)]}`;
      case 'scroll': return `la Torá: libro ${M.bookAt(c) + 1} de ${M.BOOKS.length}
${M.BOOKS[M.bookAt(c)]}`;
      case 'king': { const y = M.kingYear(c); return `about ${M.yr(Math.round(y / 10) * 10)}\n${M.kingStage(y)}`; }
      case 'exile': { const y = M.exYear(c); return `about ${M.yr(Math.round(y))}\n${M.exStage(y)}`; }
      case 'dias': return `después de ${M.TEMPLE_FALL} d. C.
comunidades judías por todo el mundo romano`;
      case 'roots': return `${M.yr(Math.round(M.rootsYear(c) / 10) * 10)}\n${M.FAITHS.filter(f => M.rootsYear(c) >= f.from).map(f => f.name).join(', ') || "antes del judaísmo"}`;
      default: return '';
    }
  },
});
