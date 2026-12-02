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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `2023 年農業就業人口:世界 ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `依界線:${k.ns} ${k.deg}° ${k.ew},${k.rods} 竿,至 ${k.to}
第 ${M.surveyOrder(c)} 區塊,共 ${M.PLSS.sections} 個,每個 ${M.PLSS.acres} 英畝`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `${M.COLUMBUS} 之後:哥倫布大交換` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} 年前
農業發源地:${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} / ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   農民佔美國就業人口 ${M.at(M.FARMERS, y).toFixed(1)}%
100 蒲式耳小麥:${y < 1830 ? '—' : `約 ${Math.round(M.at(M.WHEAT_H, y))} 工時`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `印度小麥,${y}–${String(y + 1).slice(2)}:${M.at(M.WHEAT_IN, y)} 百萬噸
1960–61 年為 ${M.val(M.WHEAT_IN, 1960)} 百萬噸`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}:${String(p.t).replace('-', '−')} °C,年雨量 ${n(p.p)} 公釐
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `美國農場 ${(a.n + (b.n - a.n) * u).toFixed(1)} 百萬個,平均 ${Math.round(a.acres + (b.acres - a.acres) * u)} 英畝
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `距離 ${Math.round(d)} 公里:${b ? `${b.name.toLowerCase()},每公頃 $${Math.round(M.rent(b, d, k))}` : 'wilderness'}
運費為起點的 ${Math.round(100 * k)}%:放牧區延伸到 ${Math.round(M.edges(k)[3])} 公里`; }
      case 'global': return `咖啡生豆,${M.COFFEE_YEAR}:${(M.COFFEE_WORLD / 1e6).toFixed(1)} 百萬噸
巴西 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%,越南 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} 年灌溉而未排水
水分蒸發後,鹽分留在地表`;
      case 'challenges': return `超級市場 C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
魚類 ${M.FISH.year}:養殖 ${M.FISH.farmed},捕撈 ${M.FISH.caught} 百萬噸`;
      case 'women': return `女性:佔農場工人的 ${M.WOMEN.labor}%(開發中國家)
女性的產量比男性低 ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}%`;
      default: return '';
    }
  },
});
