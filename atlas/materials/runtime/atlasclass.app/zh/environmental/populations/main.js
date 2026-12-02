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
      case 'niche': { const d = M.dieOff(c); return `死亡骤增 ${pct(d)}
找到的食物   特化种 ${pct(M.food('spec', d))}   广适种 ${pct(M.food('gen', d))}`; }
      case 'rk': return `r 选择的后代存活 ${M.RK.r.young} 中的 ${M.rAlive(c)}
K 选择的后代存活 ${M.RK.K.young} 中的 ${M.RK.K.live}`;
      case 'surv': { const a = M.survAge(c); return `年龄 占寿命的 ${Math.round(a)}%
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `第 ${F(t, 1)} 年   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
食物存量 占未受干扰时的 ${pct(M.overF(t))}`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `第 ${F(t, 1)} 年   N ${r(N)}   K ${M.GROW.K}
每个个体的增长 ${F(M.perCap(N), 3)} 每年`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} 15 岁以下 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `每代女性数,从 ${M.TFR.start} 开始
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}:${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   倍增时间 ≈ ${Math.round(M.NIGER_DBL)} 年
第 ${F(t, 1)} 年   人口为初始的 ${F(M.dblN(t))} 倍`; }
      case 'dtm': { const x = M.dtmX(c); return `阶段 ${M.stageOf(x) + 1}   出生率 ${F(M.cbr(x), 1)}   死亡率 ${F(M.cdr(x), 1)}(每 1,000 人)
自然增长率 ${F(M.rni(M.cbr(x), M.cdr(x)))}%   人口为初始的 ${F(M.dtmPop(x), 1)} 倍`; }
    }
    return '';
  },
});
