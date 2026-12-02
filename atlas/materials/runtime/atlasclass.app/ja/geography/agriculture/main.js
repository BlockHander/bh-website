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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `農業就業者の割合、2023年：世界 ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `測線：${k.ns} ${k.deg}° ${k.ew}、${k.rods} ロッド、${k.to} まで
セクション ${M.surveyOrder(c)} / ${M.PLSS.sections}、各 ${M.PLSS.acres} エーカー`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `${M.COLUMBUS} 以後：コロンブス交換` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} 年前
農耕の発祥地：${M.HEARTHS.length} か所中 ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   農民は米国の就業者の ${M.at(M.FARMERS, y).toFixed(1)}%
小麦100ブッシェル：${y < 1830 ? '—' : `約 ${Math.round(M.at(M.WHEAT_H, y))} 労働時間`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `インドの小麦、${y}–${String(y + 1).slice(2)}：${M.at(M.WHEAT_IN, y)} 百万 t
1960–61 年は ${M.val(M.WHEAT_IN, 1960)} 百万 t`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}：${String(p.t).replace('-', '−')} °C、年 ${n(p.p)} mm
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `米国の農場 ${(a.n + (b.n - a.n) * u).toFixed(1)} 百万、平均 ${Math.round(a.acres + (b.acres - a.acres) * u)} エーカー
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km 先：${b ? `${b.name.toLowerCase()}、ha あたり $${Math.round(M.rent(b, d, k))}` : 'wilderness'}
運賃は出発点の ${Math.round(100 * k)}%：牧畜は ${Math.round(M.edges(k)[3])} km まで`; }
      case 'global': return `コーヒー生豆、${M.COFFEE_YEAR}：${(M.COFFEE_WORLD / 1e6).toFixed(1)} 百万 t
ブラジル ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%、ベトナム ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `排水なしの灌漑 ${Math.round(M.SALT.years * M.saltU(c))} 年
水が蒸発して塩が地表に残る`;
      case 'challenges': return `スーパーマーケット C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
魚 ${M.FISH.year}：養殖 ${M.FISH.farmed}、漁獲 ${M.FISH.caught} 百万 t`;
      case 'women': return `女性：農業労働者の ${M.WOMEN.labor}%（発展途上国）
女性の収量は男性より ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% 低い`;
      default: return '';
    }
  },
});
