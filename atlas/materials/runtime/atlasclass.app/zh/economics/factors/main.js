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
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `市场工资 ${usd(e.W)}   就业 ${f(e.L * 100, 0)}
农场雇用 ${f(e.l)}：MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `工资 ${usd(w)}
劳动需求量 ${f(M.qD(w) * 100, 0)}   供给量 ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `${f(x)} 名工人   每天 ${f(M.tpOf(x))} 箱
第 ${k + 1} 名工人增加 ${M.MP[k]} 箱`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR：${v.map(x => `$${x}`).join(', ')}
以 $${M.WAGE} 雇用：${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `工资 = MRC ${usd(w)}
雇用工人 ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'}移动了 ${f(a * 100, 0)} 名工人
工资 ${usd(e.W)}   就业 ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `每美元${c ? 'MP' : 'MRP'} ${f(l, 2)}
${M.useAt(c ? M.perL : M.revL, l)} 名工人，${M.useAt(c ? M.perK : M.revK, l)} 台机器`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `第 ${n} 名工人：工资 $${M.sW(n)} + 加薪 $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `买方垄断 ${M.MONO.L} 名工人，工资 $${M.MONO.W}   （MRC $${M.MONO.mrc}）
竞争 ${M.COMP.L} 名工人，工资 $${M.COMP.W}`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `工资 ${usd(o.W)}   雇用 ${f(o.L)}
愿意工作 ${f(o.willing)}`; }
    }
    return '';
  },
});
