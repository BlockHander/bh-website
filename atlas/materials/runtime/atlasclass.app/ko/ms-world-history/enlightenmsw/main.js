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
${M.PLACES.filter(p => M.placeOn(p, c) > 0.5).length} / ${M.PLACES.length} 곳`;
      case 'sky': return M.helio(c) > 0.5 ? `태양이 중심
코페르니쿠스, ${M.COPERNICUS}` : "지구가 중심\n옛 견해";
      case 'cannon': return `${M.CANNON.shots.length}번 중 ${M.shotOf(c) + 1}번째 발사: 궤도 속력의 ${Math.round(100 * M.CANNON.shots[M.shotOf(c)])}%
${M.shotOf(c) === M.CANNON.shots.length - 1 ? "궤도를 돕니다" : "지구로 떨어집니다"}`;
      case 'method': return `${M.METHOD.length}단계 중 ${M.cycStep(c) + 1}단계
${M.METHOD[M.cycStep(c)]}`;
      case 'branches': { const [a, b] = M.CHECKS[M.chkI(c)]; return `${M.BRANCHES[a][0]}이(가) ${M.BRANCHES[b][0]}을(를) 견제
견제 ${M.CHECKS.length}개 중 ${M.chkI(c) + 1}번째`; }
      case 'time': { const y = M.tlYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
