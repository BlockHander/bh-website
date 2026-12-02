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
${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length} de ${M.PLACES.length} lugares`;
      case 'sky': return M.helio(c) > 0.5 ? `el Sol en el centro
Copérnico, ${M.COPERNICUS}` : "la Tierra en el centro\nla visión antigua";
      case 'cannon': return `tiro ${M.shotOf(c) + 1} de ${M.CANNON.shots.length}: ${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}% de la rapidez orbital
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "una órbita" : "vuelve a caer a la Tierra"}`;
      case 'method': return `paso ${M.cycStep(c) + 1} de ${M.METHOD.length}
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]} controla a ${M.BRANCHES[b][0]}
control ${M.chkI(c) + 1} de ${M.CHECKS.length}`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
