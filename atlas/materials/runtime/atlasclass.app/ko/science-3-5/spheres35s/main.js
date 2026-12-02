// Chapter 10: Earth's spheres and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: raining, the rock half split, the columns full
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spheres': return `${M.SPHERES.length}개의 권
땅, 물, 공기, 생물`;
      case 'interact': return M.raining(c) > 0.3 ? "비가 와요: 모래가 언덕 아래로 씻겨 내려가요" : "비가 안 와요: 뿌리가 계속 자라요";
      case 'water': return `민물: 전체 물의 ${M.ALL[2][1]}%
1리터 병에서: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long}분: ${M.LONG_L} L, ${M.SHOWER.short}분: ${M.SHORT_L} L
샤워 한 번에 ${M.SAVED_L} L 절약`;
    }
    return '';
  },
});
