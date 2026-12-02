// Chapter 5 of AP Human Geography: agriculture and rural land use (Unit 5), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y), n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21 : clock }),   // every run is 30 s; at 21 most scenes hold their fullest moment
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `2023 年农业劳动力占比:全球 ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `界线:${k.ns} ${k.deg}° ${k.ew},${k.rods} 杆,至 ${k.to}
第 ${M.surveyOrder(c)} 个地段,共 ${M.PLSS.sections} 个,每个 ${M.PLSS.acres} 英亩`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `${M.COLUMBUS} 年之后:哥伦布大交换` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} 年前
农业起源地:${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} / ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   农民占美国劳动力的 ${M.at(M.FARMERS, y).toFixed(1)}%
种植 100 蒲式耳小麦:${y < 1830 ? '—' : `约 ${Math.round(M.at(M.WHEAT_H, y))} 个工时`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `印度小麦,${y}–${String(y + 1).slice(2)}:${M.at(M.WHEAT_IN, y)} 百万吨
1960–61 年为 ${M.val(M.WHEAT_IN, 1960)} 百万吨`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}:${String(p.t).replace('-', '−')} °C,年降水 ${n(p.p)} mm
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `美国农场 ${(a.n + (b.n - a.n) * u).toFixed(1)} 百万个,平均 ${Math.round(a.acres + (b.acres - a.acres) * u)} 英亩
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `距市场 ${Math.round(d)} km:${b ? `${b.name.toLowerCase()},每公顷 $${Math.round(M.rent(b, d, k))}` : 'wilderness'}
运费为起点的 ${Math.round(100 * k)}%:放牧业延伸到 ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `生咖啡豆,${M.COFFEE_YEAR}:${(M.COFFEE_WORLD / 1e6).toFixed(1)} 百万吨
巴西 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%,越南 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `无排水灌溉 ${Math.round(M.SALT.years * M.saltU(c))} 年
水分蒸发后盐分留在地表`;
      case 'challenges': return `超市 C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
鱼类 ${M.FISH.year}:养殖 ${M.FISH.farmed},捕捞 ${M.FISH.caught} 百万吨`;
      case 'women': return `女性:占发展中国家农业劳动力的 ${M.WOMEN.labor}%
女性的单产比男性低 ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}%`;
      default: return '';
    }
  },
});
