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
      case 'chain': { const n = M.chainN(M.U(s, 'chain')), d = M.depSoFar(n); return `銀行 ${Math.min(M.CHAIN.n, Math.floor(n) + 1)}   これまでの預金 ${$(d)}   準備 ${$(M.CHAIN.rr * d)}
貨幣乗数 1 ÷ ${M.CHAIN.rr} = ${M.MULT}   上限 ${$(M.MAXD)}`; }
      case 'assets': { const k = M.assetsAt(M.U(s, 'assets')).k; return k >= 0 ? `${M.ASSETS[k].name}
流動性の順位 ${k + 1}/4` : "流動性が高い ← → 収益とリスクが高い"; }
      case 'bond': { const i = M.bondI(M.U(s, 'bond')), p = M.bondPrice(i); return `市場金利 ${pc(i)}   価格 ${$(p, 2)}
${$(M.BOND.face + M.BOND.coupon)} ÷ (1 + ${f(i, 3)})`; }
      case 'real': { const pi = M.realPi(M.U(s, 'real')); return `名目 ${pc(M.REAL.i)} − インフレ ${pc(pi)} = 実質 ${pc(M.realRate(M.REAL.i, pi))}
期待実質 ${pc(M.REAL_EXP)}`; }
      case 'mstock': return `M1 ${$(M.MSTOCK.m1, 1)} bn   M2 ${$(M.MSTOCK.m2, 1)} bn
${M.MSTOCK.month}、連邦準備制度 H.6`;
      case 'tacct': { const a = M.tacctAt(M.U(s, 'tacct')); return `預金 ${$(M.TACCT.dep)}   必要準備 ${$(M.TACCT.req)}
${a.lend > 0.5 ? `loans ${$(M.TACCT.exc)}` : `超過準備 ${$(M.TACCT.exc)}`}`; }
      case 'mm': { const sh = M.MM.sh * M.mmShift(M.U(s, 'mm')), md = page.look.md ? sh : 0, q = M.MM.q0 + (page.look.md ? 0 : sh); return `${page.look.md ? 'MD' : 'MS'}がシフト ${f(sh)}
名目金利 ${f(M.md(q, md))}%`; }
      case 'policy': { const p = M.policyAt(M.U(s, 'policy')), i = M.md(M.MM.q0 + M.MM.sh * p.ms), y = M.eqY(M.AS.s0 * (1 - p.ad)); return `金利 ${f(i)}%   投資 $${M.inv(i).toFixed(1)} bn
実質GDP ${y.toFixed(1)}   物価水準 ${M.srasP(y).toFixed(1)}`; }
      case 'reserves': { const r = M.reservesAt(M.U(s, 'reserves'), page.look.ample || 0); return `準備 ${f(r.q, 1)}   IORB ${f(r.iorb)}%
フェデラルファンド金利 ${f(r.r)}%`; }
      case 'lf': { const e = M.lfEq(M.LF.def * M.lfShift(M.U(s, 'lf'))); return `実質金利 ${f(e.r)}%
貸付資金 $${(e.q * 100).toFixed(1)} bn`; }
    }
    return '';
  },
});
