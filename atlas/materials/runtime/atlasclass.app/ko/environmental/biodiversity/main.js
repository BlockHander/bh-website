// Chapter 2: biodiversity (AP Environmental Science, Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['sec'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 9.3 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)}종 (평형 ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `구획마다 20개 중 ${n}개를 셈
${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `개체군 ${M.botAlive(c)}
대립 유전자 ${M.ALLELES_BEFORE}개 중 ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE}개`; }
      case 'services': return `유출   숲 ${pct(M.RAIN.runoff.forest)}   벌채지 ${pct(M.RAIN.runoff.cleared)}
스며듦   숲 ${pct(1 - M.RAIN.runoff.forest)}   벌채지 ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `물 ${F(t, 1)} °C   상대 풍부도 ${pct(M.perf(t))}
${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `해수면 ${F(L, 0)} m   빙하 ${pct(M.iceShare(c))}
베링 육교 ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `${g}세대
평균 부리 깊이 ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `${sec ? 'secondary' : 'primary'} 천이, 약 ${Math.round(M.years(c, sec) / 10) * 10}년
${M.stageName(t, sec).toLowerCase()}   생물량 ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
