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
${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length} / ${M.PLACES.length} 個地方`;
      case 'sky': return M.helio(c) > 0.5 ? `太陽在中心
哥白尼,${M.COPERNICUS}` : "地球在中心\n舊的看法";
      case 'cannon': return `第 ${M.shotOf(c) + 1} 發,共 ${M.CANNON.shots.length} 發:軌道速度的 ${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}%
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "一條軌道" : "落回地球"}`;
      case 'method': return `第 ${M.cycStep(c) + 1} 步,共 ${M.METHOD.length} 步
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]} 制衡 ${M.BRANCHES[b][0]}
第 ${M.chkI(c) + 1} 次制衡,共 ${M.CHECKS.length} 次`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
