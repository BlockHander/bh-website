// Chapter 4: Earth's history, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: about one half-life gone, the clock's hand in the afternoon, oxygen just rising
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `반감기 ${F(n, 2)}회   모원자 ${p}   딸원자 ${M.DECAY.n - p}
모원자 기댓값: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `지구: ${M.EARTH_AGE} ± ${M.EARTH_ERR}십억 년
가장 오래된 해저: 약 ${M.OLDEST_FLOOR}백만 년`;
      case 'seafloor': { const km = M.probeKm(c); return `해령에서 ${k(km)} km 떨어진 시추 코어
나이 = 거리 ÷ ${M.FLOOR.halfRate} cm/년 = ${F(M.ageAt(km))}백만 년`; }
      case 'clock': { const h = M.clockNow(c); return `시계에서 ${M.hm(h)}
${F(M.EARTH_AGE * (1 - h / 24), 3)}십억 년 전`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)}십억 년 전
산소는 현재 수준의 ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% (개략도)`; }
    }
    return '';
  },
});
