// World History 6–7, chapter 13: the Scientific Revolution and the Enlightenment, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 17 : clock }),   // 17 s: every city on the map, the Sun at the center, the orbiting shot, the timeline near 1790
  readout({ c }, page) {
    switch (page.scene) {
      case 'eu': return `${Math.round(M.euYear(c))}
${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length} daripada ${M.PLACES.length} tempat`;
      case 'sky': return M.helio(c) > 0.5 ? `Matahari di tengah
Copernicus, ${M.COPERNICUS}` : "Bumi di tengah\npandangan lama";
      case 'cannon': return `tembakan ${M.shotOf(c) + 1} daripada ${M.CANNON.shots.length}: ${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}% daripada kelajuan orbit
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "sebuah orbit" : "jatuh semula ke Bumi"}`;
      case 'method': return `langkah ${M.cycStep(c) + 1} daripada ${M.METHOD.length}
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]} menyemak ${M.BRANCHES[b][0]}
semakan ${M.chkI(c) + 1} daripada ${M.CHECKS.length}`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
