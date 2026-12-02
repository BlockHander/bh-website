// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `쌓인 층: ${n}
가장 새로운 층: ${M.LAYERS[n - 1][0]}` : "기반암: 아직 층이 없어요"; }
      case 'weather': return M.freeze(c) > 0.5 ? `얼었어요: 얼음은 약 ${M.SWELL}% 더 많은 공간을 차지해요
틈이 더 넓게 벌어져요` : "녹았어요: 물이 틈을 채워요";
      case 'river': return `침식: 강이 모래를 실어 가요
퇴적: 바다에서 모래를 내려놓아요`;
      case 'map': return `불의 고리: 가장 큰 지진의
약 ${M.RING_PCT}%`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "흔들려요\n보강한 탑은 덜 흔들려요" : 'still';
    }
    return '';
  },
});
