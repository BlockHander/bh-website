// Chapter 8: matter and its changes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the balloon full, the sugar spread, the bag puffed
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'air': return `공기: 1리터에 약 ${M.AIR_G_PER_L} g
풍선 ${Math.round(M.fillB(c) * 100)}% 찼어요`;
      case 'dissolve': return `물 ${M.WATER_G} g + 설탕 ${M.SUGAR_G} g
저울: ${M.SOLUTION_G} g`;
      case 'melt': return `${M.melt(c) > 0.5 ? 'liquid' : 'solid'}
저울: ${M.ICE_G} g`;
      case 'props': return `자석이 끌어당겨요: ${M.MAGNETIC.join(', ')}`;
      case 'react': return `${M.fizz(c) > 0.3 ? "보글보글: 새로운 기체" : "아직 섞이지 않았어요"}
저울: ${M.BAG_G} g`;
    }
    return '';
  },
});
