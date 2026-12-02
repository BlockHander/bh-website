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
      case 'niche': { const d = M.dieOff(c); return `大量死 ${pct(d)}
食物が見つかった割合   スペシャリスト ${pct(M.food('spec', d))}   ジェネラリスト ${pct(M.food('gen', d))}`; }
      case 'rk': return `生き残っている r 選択型の子 ${M.RK.r.young} のうち ${M.rAlive(c)}
生き残っている K 選択型の子 ${M.RK.K.young} のうち ${M.RK.K.live}`;
      case 'surv': { const a = M.survAge(c); return `年齢 寿命の ${Math.round(a)}%
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `${F(t, 1)} 年   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
食物ストック 手つかずの ${pct(M.overF(t))}`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `${F(t, 1)} 年   N ${r(N)}   K ${M.GROW.K}
1個体あたりの成長 年 ${F(M.perCap(N), 3)}`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} 15 歳未満 ${pct(M.YOUNG[i])}   65 歳以上 ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `世代ごとの女性、${M.TFR.start} から開始
` + M.TFR.cases.map(cs => `合計特殊出生率 ${cs.tfr}：${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `自然増加率 (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   倍加 ≈ ${Math.round(M.NIGER_DBL)} 年
${F(t, 1)} 年   人口 開始時の ${F(M.dblN(t))} 倍`; }
      case 'dtm': { const x = M.dtmX(c); return `段階 ${M.stageOf(x) + 1}   出生 ${F(M.cbr(x), 1)}   死亡 ${F(M.cdr(x), 1)}（1,000 人あたり）
自然増加 ${F(M.rni(M.cbr(x), M.cdr(x)))}%   人口 開始時の ${F(M.dtmPop(x), 1)} 倍`; }
    }
    return '';
  },
});
