// Chapter 4: the financial sector, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 1) => f(v * 100, n) + '%';

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13.5,
  lookKeys: ['md', 'ample'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'chain': { const n = M.chainN(M.U(s, 'chain')), d = M.depSoFar(n); return `银行 ${Math.min(M.CHAIN.n, Math.floor(n) + 1)}   目前存款 ${$(d)}   准备金 ${$(M.CHAIN.rr * d)}
货币乘数 1 ÷ ${M.CHAIN.rr} = ${M.MULT}   上限 ${$(M.MAXD)}`; }
      case 'assets': { const k = M.assetsAt(M.U(s, 'assets')).k; return k >= 0 ? `${M.ASSETS[k].name}
流动性排名第 ${k + 1},共 4 位` : "流动性更强 ← → 收益与风险更高"; }
      case 'bond': { const i = M.bondI(M.U(s, 'bond')), p = M.bondPrice(i); return `市场利率 ${pc(i)}   价格 ${$(p, 2)}
${$(M.BOND.face + M.BOND.coupon)} ÷ (1 + ${f(i, 3)})`; }
      case 'real': { const pi = M.realPi(M.U(s, 'real')); return `名义利率 ${pc(M.REAL.i)} − 通货膨胀率 ${pc(pi)} = 实际利率 ${pc(M.realRate(M.REAL.i, pi))}
预期实际利率 ${pc(M.REAL_EXP)}`; }
      case 'mstock': return `M1 ${$(M.MSTOCK.m1, 1)} 十亿   M2 ${$(M.MSTOCK.m2, 1)} 十亿
${M.MSTOCK.month},美联储 H.6`;
      case 'tacct': { const a = M.tacctAt(M.U(s, 'tacct')); return `存款 ${$(M.TACCT.dep)}   法定准备金 ${$(M.TACCT.req)}
${a.lend > 0.5 ? `loans ${$(M.TACCT.exc)}` : `超额准备金 ${$(M.TACCT.exc)}`}`; }
      case 'mm': { const sh = M.MM.sh * M.mmShift(M.U(s, 'mm')), md = page.look.md ? sh : 0, q = M.MM.q0 + (page.look.md ? 0 : sh); return `${page.look.md ? 'MD' : 'MS'} 移动了 ${f(sh)}
名义利率 ${f(M.md(q, md))}%`; }
      case 'policy': { const p = M.policyAt(M.U(s, 'policy')), i = M.md(M.MM.q0 + M.MM.sh * p.ms), y = M.eqY(M.AS.s0 * (1 - p.ad)); return `利率 ${f(i)}%   投资 $${M.inv(i).toFixed(1)} 十亿
实际 GDP ${y.toFixed(1)}   价格水平 ${M.srasP(y).toFixed(1)}`; }
      case 'reserves': { const r = M.reservesAt(M.U(s, 'reserves'), page.look.ample || 0); return `准备金 ${f(r.q, 1)}   IORB ${f(r.iorb)}%
联邦基金利率 ${f(r.r)}%`; }
      case 'lf': { const e = M.lfEq(M.LF.def * M.lfShift(M.U(s, 'lf'))); return `实际利率 ${f(e.r)}%
可贷资金 $${(e.q * 100).toFixed(1)} 十亿`; }
    }
    return '';
  },
});
