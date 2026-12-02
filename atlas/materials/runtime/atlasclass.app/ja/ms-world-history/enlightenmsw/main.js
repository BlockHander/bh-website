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
${M.PLACES.length} か所中 ${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length}`;
      case 'sky': return M.helio(c) > 0.5 ? `太陽が中心
コペルニクス、${M.COPERNICUS}` : "地球が中心\n昔の見方";
      case 'cannon': return `${M.CANNON.shots.length}発中${M.shotOf(c) + 1}発目：軌道速度の${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}%
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "軌道に入る" : "地球に落ちる"}`;
      case 'method': return `手順 ${M.METHOD.length} 中 ${M.cycStep(c) + 1}
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]}が${M.BRANCHES[b][0]}を抑制
抑制 ${M.chkI(c) + 1}/${M.CHECKS.length}`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
