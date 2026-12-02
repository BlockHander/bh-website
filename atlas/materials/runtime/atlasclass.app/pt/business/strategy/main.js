// Chapter 5 of AP Business with Personal Finance: management and strategy (Unit 4), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { usd, pc } = M;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['read', 'act'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'cycle': { const f = M.FUNCS[M.funcNow(c).k]; return `${f.k}\n${f.eg}`; }
      case 'org': { const d = M.ORG.depts[M.deptNow(c).k]; return `${d.k}: ${d.head}
supervisiona ${d.sup.join(', ')}`; }
      case 'talk': return `conversando com: ${M.STAKE[M.stakeNow(c).k]}
mensagem enviada, feedback de volta`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "feito internamente"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} unidades: por hora ${usd(M.payHourly())}   salário ${usd(M.paySalary())}
por peça ${usd(M.payPiece(q))}   comissão ${usd(M.payComm(q))}`; }
      case 'benefits': return `remuneração total ${usd(M.COMP_TOTAL)} (benefícios ${usd(M.BENEFITS)})
substituir ${usd(M.REPLACE_TOTAL)}   manter ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}
meta ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: margem bruta ${pc(y.gpm)}   margem operacional ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
no prazo ${pc(M.ON_TIME)}   precisão ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}
ano passado ${b.fmt(b.last)}   setor ${b.fmt(b.ind)}`; }
      case 'strat': return `meta: margem operacional ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
tática: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `etapa ${i + 1} de 5: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `pesos ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: ${f.v} de 5
as cinco: ${M.FORCE_SUM} de 25`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
