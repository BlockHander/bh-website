// AP Environmental Science, chapter 3: populations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'niche': { const d = M.dieOff(c); return `급감 ${pct(d)}
먹이 발견   특수종 ${pct(M.food('spec', d))}   범용종 ${pct(M.food('gen', d))}`; }
      case 'rk': return `생존한 r-선택 새끼 ${M.RK.r.young}마리 중 ${M.rAlive(c)}마리
생존한 K-선택 새끼 ${M.RK.K.young}마리 중 ${M.RK.K.live}마리`;
      case 'surv': { const a = M.survAge(c); return `수명의 ${Math.round(a)}% 연령
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `${F(t, 1)}년   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
손대지 않은 것의 ${pct(M.overF(t))}만큼 먹이 남음`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `${F(t, 1)}년   N ${r(N)}   K ${M.GROW.K}
개체당 성장 연간 ${F(M.perCap(N), 3)}`; }
      case 'ages': return M.AGES.pops.map((p, i) => `15세 미만 ${p.name.toLowerCase().padEnd(15)} ${pct(M.YOUNG[i])}   65세 이상 ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `${M.TFR.start}명에서 시작한 세대당 여성 수
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `자연 증가율 (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   두 배 시간 ≈ ${Math.round(M.NIGER_DBL)} yr
${F(t, 1)}년   인구 ${F(M.dblN(t))} × 처음`; }
      case 'dtm': { const x = M.dtmX(c); return `${M.stageOf(x) + 1}단계   출생 ${F(M.cbr(x), 1)}   사망 ${F(M.cdr(x), 1)} (1,000명당)
자연 증가율 ${F(M.rni(M.cbr(x), M.cdr(x)))}%   인구 ${F(M.dtmPop(x), 1)} × 처음`; }
    }
    return '';
  },
});
