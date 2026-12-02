// IB Chemistry Structure 2.4: from models to materials, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'tri': { const S = M.triNow(t); return `${M.plain(S.f)}   평균 χ ${f(S.avg)}   Δχ ${f(S.d, 1)}
${S.zone}`; }
      case 'props': { const T = M.heatT(t); return `${T.toFixed(0)} °C   용융: ${M.SOLIDS.filter(S => M.molten(S, T) > 0.5).map(S => M.plain(S.f)).join(', ') || 'none'}
전기 전도: ${M.SOLIDS.filter(S => M.conducts(S, T)).map(S => M.plain(S.f)).join(', ')}`; }
      case 'alloy': return `순수 금속은 ${M.slideAt(t).toFixed(2)}원자 미끄러짐
합금은 ${M.slideAt(t, M.ALLOY.jam).toFixed(2)}원자 미끄러짐`;
      case 'chain': { const n = M.chainN(t); return `에텐 단위체 ${n}개
Mr ≈ ${(n * M.M_ETHENE).toFixed(0)}`; }
      case 'add': return `남은 π 결합 ${(100 * M.piLeft(t)).toFixed(0)}%
${M.addU(t) > 0.97 ? "고분자: C–C 단일 결합만 있음" : "단위체: C=C"}`;
      case 'cond': return `${M.condU(t) > 0.95 ? 'linked' : M.waterOut(t) > 0.05 ? "물이 빠져나감" : 'monomers'}
PET 단위 Mr ${f(M.PET_UNIT)}   나일론-6,6 단위 Mr ${f(M.NYLON_UNIT)}`;
    }
    return '';
  },
});
