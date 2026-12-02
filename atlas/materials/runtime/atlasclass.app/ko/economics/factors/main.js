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
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `시장 임금 ${usd(e.W)}   고용 ${f(e.L * 100, 0)}
농장은 ${f(e.l)}명 고용: MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `임금 ${usd(w)}
노동 수요량 ${f(M.qD(w) * 100, 0)}   공급량 ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `노동자 ${f(x)}명   하루 ${f(M.tpOf(x))}상자
노동자 ${k + 1}은 ${M.MP[k]}상자를 더함`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR: ${v.map(x => `$${x}`).join(', ')}
$${M.WAGE}에 고용: ${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `임금 = MRC ${usd(w)}
고용 노동자 ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'}가 ${f(a * 100, 0)}명 이동
임금 ${usd(e.W)}   고용 ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `달러당 ${c ? 'MP' : 'MRP'} ${f(l, 2)}
노동자 ${M.useAt(c ? M.perL : M.revL, l)}명, 기계 ${M.useAt(c ? M.perK : M.revK, l)}대`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `노동자 ${n}: 임금 $${M.sW(n)} + 인상분 $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `수요독점 노동자 ${M.MONO.L}명, 임금 $${M.MONO.W}   (MRC $${M.MONO.mrc})
경쟁 노동자 ${M.COMP.L}명, 임금 $${M.COMP.W}`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `임금 ${usd(o.W)}   고용 ${f(o.L)}
일할 의향 ${f(o.willing)}`; }
    }
    return '';
  },
});
