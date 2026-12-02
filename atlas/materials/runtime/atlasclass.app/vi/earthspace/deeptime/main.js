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
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} chu kỳ bán rã   mẹ ${p}   con ${M.DECAY.n - p}
mẹ kỳ vọng: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Trái Đất: ${M.EARTH_AGE} ± ${M.EARTH_ERR} tỉ năm
đáy đại dương cổ nhất: khoảng ${M.OLDEST_FLOOR} triệu năm`;
      case 'seafloor': { const km = M.probeKm(c); return `lõi khoan cách sống núi ${k(km)} km
tuổi = khoảng cách ÷ ${M.FLOOR.halfRate} cm/năm = ${F(M.ageAt(km))} triệu năm`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} trên đồng hồ
${F(M.EARTH_AGE * (1 - h / 24), 3)} tỉ năm trước`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} tỉ năm trước
oxy ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% mức hiện nay (sơ đồ)`; }
    }
    return '';
  },
});
