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
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `salário de mercado ${usd(e.W)}   empregados ${f(e.L * 100, 0)}
a fazenda contrata ${f(e.l)}: MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `salário ${usd(w)}
trabalho demandado ${f(M.qD(w) * 100, 0)}   ofertado ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `${f(x)} trabalhadores   ${f(M.tpOf(x))} caixas por dia
o trabalhador ${k + 1} acrescenta ${M.MP[k]} caixas`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR: ${v.map(x => `$${x}`).join(', ')}
contratado a $${M.WAGE}: ${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `salário = MRC ${usd(w)}
trabalhadores contratados ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'} deslocou ${f(a * 100, 0)} trabalhadores
salário ${usd(e.W)}   empregados ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `${c ? 'MP' : 'MRP'} por dólar ${f(l, 2)}
${M.useAt(c ? M.perL : M.revL, l)} trabalhadores, ${M.useAt(c ? M.perK : M.revK, l)} máquinas`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `trabalhador ${n}: salário $${M.sW(n)} + aumentos $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `monopsônio ${M.MONO.L} trabalhadores a $${M.MONO.W}   (MRC $${M.MONO.mrc})
competitivo ${M.COMP.L} trabalhadores a $${M.COMP.W}`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `salário ${usd(o.W)}   contratados ${f(o.L)}
dispostos a trabalhar ${f(o.willing)}`; }
    }
    return '';
  },
});
