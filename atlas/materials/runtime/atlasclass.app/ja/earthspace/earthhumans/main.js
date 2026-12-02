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
      case 'land': return "再生可能：水、土壌、魚、太陽、風\n再生不可能：石炭、石油、ガス、金属鉱石";
      case 'hazards': { const m = M.magAt(c); return `マグニチュード${m}：マグニチュード6の${k(M.AMP_STEP ** (m - 6))}×の揺れ
そして${k(M.energyRatio(6, m))}×のエネルギー`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `${Math.floor(y)}年
漁獲量 ${M.FISH.low}：${k(M.at(M.LOW, y))}   漁獲量 ${M.FISH.high}：${k(M.at(M.HIGH, y))}千t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? "：フロンを段階的に廃止中" : ''}
塩素は1980年の水準の${M.chlorine(t) > M.CHL_1980 ? 'above' : "以下"}`; }
    }
    return '';
  },
});
