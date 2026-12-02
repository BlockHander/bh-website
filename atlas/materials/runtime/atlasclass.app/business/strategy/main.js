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
      case 'org': { const d = M.ORG.depts[M.deptNow(c).k]; return `${d.k}: ${d.head}\nsupervises ${d.sup.join(', ')}`; }
      case 'talk': return `talking with: ${M.STAKE[M.stakeNow(c).k]}\nmessage out, feedback back`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : 'done in house'}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} units: hourly ${usd(M.payHourly())}   salary ${usd(M.paySalary())}\npiece rate ${usd(M.payPiece(q))}   commission ${usd(M.payComm(q))}`; }
      case 'benefits': return `total compensation ${usd(M.COMP_TOTAL)} (benefits ${usd(M.BENEFITS)})\nreplace ${usd(M.REPLACE_TOTAL)}   keep ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}\ntarget ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: gross margin ${pc(y.gpm)}   operating margin ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}\non time ${pc(M.ON_TIME)}   accuracy ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}\nlast year ${b.fmt(b.last)}   industry ${b.fmt(b.ind)}`; }
      case 'strat': return `goal: operating margin ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}\ntactic: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `step ${i + 1} of 5: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `weights ${w.map(x => x.toFixed(2)).join(' · ')}\nA ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: ${f.v} of 5\nall five: ${M.FORCE_SUM} of 25`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
