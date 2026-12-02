// World History 6–7, chapter 6: ancient China, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['silk'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),   // 19 s: the Qin and Han on the map, the wall half built
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `${M.yr(y)}\nruling: ${M.dynName(y)}`; }
      case 'cycle': return `${M.CYCLE.length}단계 중 ${M.cycStep(c) + 1}단계
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `관계 ${M.FIVE.length}가지
친구는 유일한 평등 관계`;
      case 'qin': return `쌓은 장성 구간: ${M.WALL_N}개 중 ${M.secsUp(c)}개
화폐: ${M.coinMix(c) > 0.5 ? "진나라 동전 하나" : `${M.COINS.length} kinds`}`;
      case 'silk': return `한나라, 약 100 BCE
비단은 서쪽으로 · 말, 유리, 금은 동쪽으로`;
      default: return '';
    }
  },
});
