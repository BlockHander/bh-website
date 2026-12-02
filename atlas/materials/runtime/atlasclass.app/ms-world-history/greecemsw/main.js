// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `${M.POLEIS.length} city-states and ${M.COLONIES.length} colonies shown\nGreek settlers sail out to new cities`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? 'Darius’s fleet sails for Athens' : 'Xerxes’ army marches south'}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `vote: ${v.yes} for, ${v.no} against\n${v.yes > v.no ? 'the motion passes' : 'the motion fails'}` : 'the Assembly debates\nonly citizens may vote'; }
      case 'sparta': return `${M.SPARTA.kings} kings · ${M.SPARTA.elders} elders · ${M.SPARTA.ephors} ephors\nhelots far outnumber Spartans`;
      case 'golden': return `columns up: ${M.colsUp(c)} of ${M.COLS}\nbuilt ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}\nAlexander at ${s[0]}`; }
      default: return '';
    }
  },
});
