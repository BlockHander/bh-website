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
      case 'land': return "재생 가능: 물, 토양, 어류, 태양, 바람\n재생 불가능: 석탄, 석유, 천연가스, 금속 광석";
      case 'hazards': { const m = M.magAt(c); return `규모 ${m}: 규모 6의 ${k(M.AMP_STEP ** (m - 6))}배 흔들림
그리고 ${k(M.energyRatio(6, m))}배의 에너지`; }
      case 'energy': return `g CO₂e per kWh: ${M.LIFE.map(l => `${l.name.split(' ')[0].toLowerCase()} ${l.g}`).join('  ')}`.replace(/(hydropower)/, '\n$1');
      case 'sustain': { const y = M.fishY(c); return `${Math.floor(y)}년
어획량 ${M.FISH.low}: ${k(M.at(M.LOW, y))}   어획량 ${M.FISH.high}: ${k(M.at(M.HIGH, y))}천 t`; }
      case 'ozone': { const t = M.ozT(c); return `${Math.floor(t)}${t >= M.MONTREAL ? ": 프레온 가스(CFC) 단계적 폐지" : ''}
염소는 1980년 수준의 ${M.chlorine(t) > M.CHL_1980 ? 'above' : "이하"}`; }
    }
    return '';
  },
});
