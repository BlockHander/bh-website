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
      case 'org': { const d = M.ORG.depts[M.deptNow(c).k]; return `${d.k}:${d.head}
管理 ${d.sup.join(', ')}`; }
      case 'talk': return `溝通對象:${M.STAKE[M.stakeNow(c).k]}
訊息送出,回饋回來`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "內部完成"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} 件:時薪 ${usd(M.payHourly())}   月薪 ${usd(M.paySalary())}
計件工資 ${usd(M.payPiece(q))}   佣金 ${usd(M.payComm(q))}`; }
      case 'benefits': return `總薪酬 ${usd(M.COMP_TOTAL)}(福利 ${usd(M.BENEFITS)})
替換 ${usd(M.REPLACE_TOTAL)}   留用 ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}:${d.kpi} ${d.fmt(d.v)}
目標 ${d.fmt(d.target)}:${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}:毛利率 ${pc(y.gpm)}   營業利益率 ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
準時 ${pc(M.ON_TIME)}   準確度 ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}:${b.fmt(b.v)}
去年 ${b.fmt(b.last)}   產業 ${b.fmt(b.ind)}`; }
      case 'strat': return `目標:營業利益率 ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
策略:${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `第 ${i + 1} 步(共 5 步):${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}:${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `權重 ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}:${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}:${f.v}(滿分 5)
五項合計:${M.FORCE_SUM}(滿分 25)`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
