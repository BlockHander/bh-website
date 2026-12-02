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
supervisa a ${d.sup.join(', ')}`; }
      case 'talk': return `conversa con: ${M.STAKE[M.stakeNow(c).k]}
mensaje de ida, retroalimentación de vuelta`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "se hace internamente"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} unidades: por hora ${usd(M.payHourly())}   salario ${usd(M.paySalary())}
por pieza ${usd(M.payPiece(q))}   comisión ${usd(M.payComm(q))}`; }
      case 'benefits': return `compensación total ${usd(M.COMP_TOTAL)} (prestaciones ${usd(M.BENEFITS)})
reemplazar ${usd(M.REPLACE_TOTAL)}   conservar ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}
meta ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: margen bruto ${pc(y.gpm)}   margen operativo ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
puntual ${pc(M.ON_TIME)}   precisión ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}
el año pasado ${b.fmt(b.last)}   industria ${b.fmt(b.ind)}`; }
      case 'strat': return `meta: margen operativo ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
táctica: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `paso ${i + 1} de 5: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `pesos ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: ${f.v} de 5
las cinco: ${M.FORCE_SUM} de 25`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
