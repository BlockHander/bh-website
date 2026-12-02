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
      case 'chain': { const n = M.chainN(M.U(s, 'chain')), d = M.depSoFar(n); return `bank ${Math.min(M.CHAIN.n, Math.floor(n) + 1)}   deposits so far ${$(d)}   reserves ${$(M.CHAIN.rr * d)}\nmultiplier 1 ÷ ${M.CHAIN.rr} = ${M.MULT}   limit ${$(M.MAXD)}`; }
      case 'assets': { const k = M.assetsAt(M.U(s, 'assets')).k; return k >= 0 ? `${M.ASSETS[k].name}\nliquidity rank ${k + 1} of 4` : 'more liquid ← → more return and risk'; }
      case 'bond': { const i = M.bondI(M.U(s, 'bond')), p = M.bondPrice(i); return `market rate ${pc(i)}   price ${$(p, 2)}\n${$(M.BOND.face + M.BOND.coupon)} ÷ (1 + ${f(i, 3)})`; }
      case 'real': { const pi = M.realPi(M.U(s, 'real')); return `nominal ${pc(M.REAL.i)} − inflation ${pc(pi)} = real ${pc(M.realRate(M.REAL.i, pi))}\nexpected real ${pc(M.REAL_EXP)}`; }
      case 'mstock': return `M1 ${$(M.MSTOCK.m1, 1)} bn   M2 ${$(M.MSTOCK.m2, 1)} bn\n${M.MSTOCK.month}, Federal Reserve H.6`;
      case 'tacct': { const a = M.tacctAt(M.U(s, 'tacct')); return `deposit ${$(M.TACCT.dep)}   required ${$(M.TACCT.req)}\n${a.lend > 0.5 ? `loans ${$(M.TACCT.exc)}` : `excess reserves ${$(M.TACCT.exc)}`}`; }
      case 'mm': { const sh = M.MM.sh * M.mmShift(M.U(s, 'mm')), md = page.look.md ? sh : 0, q = M.MM.q0 + (page.look.md ? 0 : sh); return `${page.look.md ? 'MD' : 'MS'} shifted ${f(sh)}\nnominal interest rate ${f(M.md(q, md))}%`; }
      case 'policy': { const p = M.policyAt(M.U(s, 'policy')), i = M.md(M.MM.q0 + M.MM.sh * p.ms), y = M.eqY(M.AS.s0 * (1 - p.ad)); return `interest rate ${f(i)}%   investment $${M.inv(i).toFixed(1)} bn\nreal GDP ${y.toFixed(1)}   price level ${M.srasP(y).toFixed(1)}`; }
      case 'reserves': { const r = M.reservesAt(M.U(s, 'reserves'), page.look.ample || 0); return `reserves ${f(r.q, 1)}   IORB ${f(r.iorb)}%\nfederal funds rate ${f(r.r)}%`; }
      case 'lf': { const e = M.lfEq(M.LF.def * M.lfShift(M.U(s, 'lf'))); return `real interest rate ${f(e.r)}%\nloanable funds $${(e.q * 100).toFixed(1)} bn`; }
    }
    return '';
  },
});
