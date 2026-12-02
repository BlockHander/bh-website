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
      case 'niche': { const d = M.dieOff(c); return `chết hàng loạt ${pct(d)}
thức ăn tìm được   loài chuyên biệt ${pct(M.food('spec', d))}   loài đa dụng ${pct(M.food('gen', d))}`; }
      case 'rk': return `con non chọn lọc r còn sống ${M.rAlive(c)} trên ${M.RK.r.young}
con non chọn lọc K còn sống ${M.RK.K.live} trên ${M.RK.K.young}`;
      case 'surv': { const a = M.survAge(c); return `tuổi ${Math.round(a)}% tuổi thọ
` + M.SURV.types.map(T => `${T.name} ${r(M.survivors(T.k, a))}`).join('   '); }
      case 'over': { const t = M.overT(c); return `năm ${F(t, 1)}   N ${r(M.overN(t))}   K ${r(M.OVER.K)}
nguồn thức ăn ${pct(M.overF(t))} so với nguyên vẹn`; }
      case 'grow': { const t = M.growT(c), N = M.sN(t); return `năm ${F(t, 1)}   N ${r(N)}   K ${M.GROW.K}
tăng trưởng trên mỗi cá thể ${F(M.perCap(N), 3)} mỗi năm`; }
      case 'ages': return M.AGES.pops.map((p, i) => `${p.name.toLowerCase().padEnd(15)} dưới 15 ${pct(M.YOUNG[i])}   65+ ${pct(M.OLD[i])}`).join('\n');
      case 'tfr': return `phụ nữ mỗi thế hệ, bắt đầu từ ${M.TFR.start}
` + M.TFR.cases.map(cs => `TFR ${cs.tfr}: ${Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(cs.tfr, n))).join(' → ')}`).join('   ');
      case 'rni': { const t = M.dblT(c); return `RNI (${M.NIGER.cbr} − ${M.NIGER.cdr}) / 10 = ${M.NIGER_RNI}%   nhân đôi ≈ ${Math.round(M.NIGER_DBL)} năm
năm ${F(t, 1)}   dân số ${F(M.dblN(t))} × ban đầu`; }
      case 'dtm': { const x = M.dtmX(c); return `giai đoạn ${M.stageOf(x) + 1}   sinh ${F(M.cbr(x), 1)}   tử ${F(M.cdr(x), 1)} trên 1,000
gia tăng tự nhiên ${F(M.rni(M.cbr(x), M.cdr(x)))}%   dân số ${F(M.dtmPop(x), 1)} × ban đầu`; }
    }
    return '';
  },
});
