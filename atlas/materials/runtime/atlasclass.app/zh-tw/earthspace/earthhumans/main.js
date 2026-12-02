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
      case 'land': return "可再生：水、土壤、魚、陽光、風\n不可再生：煤、石油、天然氣、金屬礦";
      case 'hazards': { const m = M.magAt(c); return `規模 ${m}：搖晃是規模 6 的 ${k(M.AMP_STEP ** (m - 6))}×
能量是 ${k(M.energyRatio(6, m))}×`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `第 ${Math.floor(y)} 年
捕撈量 ${M.FISH.low}：${k(M.at(M.LOW, y))}   捕撈量 ${M.FISH.high}：${k(M.at(M.HIGH, y))} 千噸`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? "：氟氯碳化物逐步淘汰" : ''}
氯為 1980 年水準的 ${M.chlorine(t) > M.CHL_1980 ? 'above' : "等於或低於"}`; }
    }
    return '';
  },
});
