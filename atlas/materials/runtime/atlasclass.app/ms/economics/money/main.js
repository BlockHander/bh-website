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
      case 'chain': { const n = M.chainN(M.U(s, 'chain')), d = M.depSoFar(n); return `bank ${Math.min(M.CHAIN.n, Math.floor(n) + 1)}   deposit setakat ini ${$(d)}   rizab ${$(M.CHAIN.rr * d)}
pengganda 1 ÷ ${M.CHAIN.rr} = ${M.MULT}   had ${$(M.MAXD)}`; }
      case 'assets': { const k = M.assetsAt(M.U(s, 'assets')).k; return k >= 0 ? `${M.ASSETS[k].name}
kedudukan kecairan ${k + 1} daripada 4` : "lebih cair ← → lebih pulangan dan risiko"; }
      case 'bond': { const i = M.bondI(M.U(s, 'bond')), p = M.bondPrice(i); return `kadar pasaran ${pc(i)}   harga ${$(p, 2)}
${$(M.BOND.face + M.BOND.coupon)} ÷ (1 + ${f(i, 3)})`; }
      case 'real': { const pi = M.realPi(M.U(s, 'real')); return `nominal ${pc(M.REAL.i)} − inflasi ${pc(pi)} = benar ${pc(M.realRate(M.REAL.i, pi))}
benar dijangka ${pc(M.REAL_EXP)}`; }
      case 'mstock': return `M1 ${$(M.MSTOCK.m1, 1)} bn   M2 ${$(M.MSTOCK.m2, 1)} bn
${M.MSTOCK.month}, Federal Reserve H.6`;
      case 'tacct': { const a = M.tacctAt(M.U(s, 'tacct')); return `deposit ${$(M.TACCT.dep)}   diperlukan ${$(M.TACCT.req)}
${a.lend > 0.5 ? `loans ${$(M.TACCT.exc)}` : `rizab lebihan ${$(M.TACCT.exc)}`}`; }
      case 'mm': { const sh = M.MM.sh * M.mmShift(M.U(s, 'mm')), md = page.look.md ? sh : 0, q = M.MM.q0 + (page.look.md ? 0 : sh); return `${page.look.md ? 'MD' : 'MS'} beralih ${f(sh)}
kadar faedah nominal ${f(M.md(q, md))}%`; }
      case 'policy': { const p = M.policyAt(M.U(s, 'policy')), i = M.md(M.MM.q0 + M.MM.sh * p.ms), y = M.eqY(M.AS.s0 * (1 - p.ad)); return `kadar faedah ${f(i)}%   pelaburan $${M.inv(i).toFixed(1)} bn
KDNK benar ${y.toFixed(1)}   paras harga ${M.srasP(y).toFixed(1)}`; }
      case 'reserves': { const r = M.reservesAt(M.U(s, 'reserves'), page.look.ample || 0); return `rizab ${f(r.q, 1)}   IORB ${f(r.iorb)}%
kadar dana persekutuan ${f(r.r)}%`; }
      case 'lf': { const e = M.lfEq(M.LF.def * M.lfShift(M.U(s, 'lf'))); return `kadar faedah benar ${f(e.r)}%
dana boleh pinjam $${(e.q * 100).toFixed(1)} bn`; }
    }
    return '';
  },
});
