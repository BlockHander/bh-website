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
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} 個半衰期   母 ${p}   子 ${M.DECAY.n - p}
預期的母原子數：${F(100 * M.left(n), 1)}`; }
      case 'age': return `地球：${M.EARTH_AGE} ± ${M.EARTH_ERR} 十億年
最古老的海底：約 ${M.OLDEST_FLOOR} 百萬年`;
      case 'seafloor': { const km = M.probeKm(c); return `距洋脊 ${k(km)} km 的鑽探岩芯
年齡 = 距離 ÷ ${M.FLOOR.halfRate} cm/yr = ${F(M.ageAt(km))} 百萬年`; }
      case 'clock': { const h = M.clockNow(c); return `時鐘上的 ${M.hm(h)}
${F(M.EARTH_AGE * (1 - h / 24), 3)} 十億年前`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} 十億年前
氧氣為今日水準的 ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}%（示意）`; }
    }
    return '';
  },
});
