// Chapter 9: food webs and the cycle of matter, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the willow grown, the energy reaching the fox
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'willow': return `${M.year(c)}년째
나무 ${M.WILLOW.start} lb → 약 ${M.WILLOW.end} lb, 흙은 ${M.WILLOW.lostOz} oz 줄어듦`;
      case 'chain': { const i = Math.min(2, Math.floor(M.along(c))); return `${M.CHAIN[i]} → ${M.CHAIN[i + 1]}
단계마다 약 1/${M.TENTH}이(가) 전해짐`; }
      case 'web': { const i = Math.min(M.PATH3.length - 2, Math.floor(M.step3(c))); return `${M.PATH3[i]} → ${M.PATH3[i + 1]}
그물에 이어진 고리 ${M.EATS.length}개`; }
      case 'cycle': return `지금 물질이 있는 곳: ${M.stage4(c)}`;
    }
    return '';
  },
});
