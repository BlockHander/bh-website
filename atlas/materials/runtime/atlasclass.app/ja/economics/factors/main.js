// Chapter 5: factor markets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + (+Math.abs(x).toFixed(n)).toString();
const usd = v => `$${f(v, 2)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['mr', 'sweep'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `市場賃金 ${usd(e.W)}   雇用 ${f(e.L * 100, 0)}
農家は ${f(e.l)} 人を雇う: MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `賃金 ${usd(w)}
労働需要 ${f(M.qD(w) * 100, 0)}   供給 ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `労働者 ${f(x)} 人   1日あたり ${f(M.tpOf(x))} 箱
${k + 1}人目は ${M.MP[k]} 箱を加える`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR: ${v.map(x => `$${x}`).join(', ')}
$${M.WAGE} で雇用: ${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `賃金 = MRC ${usd(w)}
雇用者数 ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'} が ${f(a * 100, 0)} 人分シフト
賃金 ${usd(e.W)}   雇用 ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `1ドルあたり ${c ? 'MP' : 'MRP'} ${f(l, 2)}
労働者 ${M.useAt(c ? M.perL : M.revL, l)} 人、機械 ${M.useAt(c ? M.perK : M.revK, l)} 台`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `労働者 ${n}: 賃金 $${M.sW(n)} + 昇給 $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `買い手独占 ${M.MONO.L} 人、賃金 $${M.MONO.W}   (MRC $${M.MONO.mrc})
競争的 ${M.COMP.L} 人、賃金 $${M.COMP.W}`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `賃金 ${usd(o.W)}   雇用 ${f(o.L)}
働く意思のある人 ${f(o.willing)}`; }
    }
    return '';
  },
});
