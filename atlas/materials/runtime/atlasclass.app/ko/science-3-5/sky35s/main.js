// Chapter 11: Sun, stars, gravity and shadows, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: mid-morning, the balls falling, Earth part way round
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: 태양 높이 ${Math.round(M.sunAlt(h))}°
그림자 ${M.shadowText(h)}, ${M.way(M.sunAz(h) + 180)}쪽을 가리켜요`; }
      case 'gravity': return "모든 공이 지구의\n중심 쪽으로 떨어져요";
      case 'stars': return `태양: ${M.SUN_MKM}백만 km, 빛은 ${M.SUN_LIGHT[0]}분 ${M.SUN_LIGHT[1]}초
프록시마 센타우리: ${M.PROXIMA_SHOW}광년`;
      case 'spin': return `한 바퀴: ${M.DAY_H}시간, 한 시간에 ${M.DEG_PER_H}°
그 사람의 시각: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `공전 한 번: ${M.YEAR_D}일
밤하늘이 ${M.facing(c) < 0 ? "다른 별들" : M.SKY[M.facing(c)][0]}을 향해요`;
    }
    return '';
  },
});
