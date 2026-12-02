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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `농업 종사자 비율, 2023년: 세계 ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `측량 구간: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods}로드, ${k.to}까지
구획 ${M.surveyOrder(c)} / ${M.PLSS.sections}, 구획당 ${M.PLSS.acres}에이커`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `${M.COLUMBUS}년 이후: 콜럼버스 교환` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)}년 전
농업의 발상지: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} / ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   농민은 미국 노동자의 ${M.at(M.FARMERS, y).toFixed(1)}%
밀 100부셸: ${y < 1830 ? '—' : `약 ${Math.round(M.at(M.WHEAT_H, y))}노동 시간`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `인도의 밀, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)}백만 t
1960–61년 ${M.val(M.WHEAT_IN, 1960)}백만 t`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, 연 ${n(p.p)} mm
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `미국 농장 ${(a.n + (b.n - a.n) * u).toFixed(1)}백만 개, 평균 ${Math.round(a.acres + (b.acres - a.acres) * u)}에이커
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km 지점: ${b ? `${b.name.toLowerCase()}, 헥타르당 $${Math.round(M.rent(b, d, k))}` : 'wilderness'}
운송비는 출발지의 ${Math.round(100 * k)}%: 목축은 ${Math.round(M.edges(k)[3])} km까지`; }
      case 'global': return `생두, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)}백만 t
브라질 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, 베트남 ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `배수 없이 관개한 지 ${Math.round(M.SALT.years * M.saltU(c))}년
물이 증발하면서 소금이 지표에 남는다`;
      case 'challenges': return `슈퍼마켓 C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
어류 ${M.FISH.year}: 양식 ${M.FISH.farmed}, 어획 ${M.FISH.caught}백만 t`;
      case 'women': return `여성: 농업 노동자의 ${M.WOMEN.labor}% (개발도상국)
여성의 수확량은 남성보다 ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% 낮다`;
      default: return '';
    }
  },
});
