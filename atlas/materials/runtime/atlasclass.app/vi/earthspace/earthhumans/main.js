// Chapter 8: Earth and human activity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the magnitude 8 swinging off the chart, the bars grown, the fishery years in
  state: (clock, reduced) => ({ c: reduced ? 11.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'land': return "có thể tái tạo: nước, đất, cá, Mặt Trời, gió\nkhông thể tái tạo: than, dầu, khí, quặng kim loại";
      case 'hazards': { const m = M.magAt(c); return `độ lớn ${m}: rung chuyển gấp ${k(M.AMP_STEP ** (m - 6))}× độ lớn 6
và năng lượng gấp ${k(M.energyRatio(6, m))}×`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `năm ${Math.floor(y)}
sản lượng đánh bắt ${M.FISH.low}: ${k(M.at(M.LOW, y))}   sản lượng đánh bắt ${M.FISH.high}: ${k(M.at(M.HIGH, y))} nghìn tấn`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": CFC đang bị loại bỏ dần" : ''}
clo ${M.chlorine(t) > M.CHL_1980 ? 'above' : "bằng hoặc dưới"} mức năm 1980`; }
    }
    return '';
  },
});
