// Chapter 5: Earth's interior and plate tectonics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: waves partway round, plates partway apart
  state: (clock, reduced) => ({ c: reduced ? 4.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': return `평균 밀도 ${F(M.RHO_AVG, 2)} g/cm³   지각 ${M.RHO_CRUST} g/cm³
핵 반지름 ${k(M.CMB_R)} km (전체 ${k(M.R_E)} km 중)`;
      case 'seismic': return `S파: ${M.SHADOW.s}° 너머에는 없음
P파: ${M.SHADOW.p0}°에서 ${M.SHADOW.p1}°까지 그림자`;
      case 'convect': return `지구의 열류량: 약 ${M.HEAT_TW} TW
판은 해마다 ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm 움직임`;
      case 'bounds': return "발산형: 멀어짐   수렴형: 가까워짐\n보존형: 서로 스치며 미끄러짐";
      case 'hotspot': return `판의 속도 ${F(M.RATE)} cm/년 (가상의 열도)
${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])}백만 년 동안 ${M.CHAIN.at(-1)[0]} km`;
    }
    return '';
  },
});
