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
quản lý ${d.sup.join(', ')}`; }
      case 'talk': return `đang trao đổi với: ${M.STAKE[M.stakeNow(c).k]}
thông điệp đi, phản hồi quay lại`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "làm nội bộ"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} đơn vị: theo giờ ${usd(M.payHourly())}   lương tháng ${usd(M.paySalary())}
theo sản phẩm ${usd(M.payPiece(q))}   hoa hồng ${usd(M.payComm(q))}`; }
      case 'benefits': return `tổng thù lao ${usd(M.COMP_TOTAL)} (phúc lợi ${usd(M.BENEFITS)})
thay thế ${usd(M.REPLACE_TOTAL)}   giữ lại ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}
mục tiêu ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: biên lợi nhuận gộp ${pc(y.gpm)}   biên lợi nhuận hoạt động ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
đúng giờ ${pc(M.ON_TIME)}   độ chính xác ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}
năm ngoái ${b.fmt(b.last)}   ngành ${b.fmt(b.ind)}`; }
      case 'strat': return `mục tiêu: biên lợi nhuận hoạt động ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
biện pháp: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `bước ${i + 1} trên 5: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `trọng số ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: ${f.v} trên 5
cả năm lực lượng: ${M.FORCE_SUM} trên 25`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
