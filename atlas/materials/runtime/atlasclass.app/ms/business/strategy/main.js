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
menyelia ${d.sup.join(', ')}`; }
      case 'talk': return `berbincang dengan: ${M.STAKE[M.stakeNow(c).k]}
mesej keluar, maklum balas kembali`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "dilakukan sendiri"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} unit: setiap jam ${usd(M.payHourly())}   gaji ${usd(M.paySalary())}
kadar sekeping ${usd(M.payPiece(q))}   komisen ${usd(M.payComm(q))}`; }
      case 'benefits': return `jumlah saguhati ${usd(M.COMP_TOTAL)} (faedah ${usd(M.BENEFITS)})
gantikan ${usd(M.REPLACE_TOTAL)}   kekalkan ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}
sasaran ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: margin kasar ${pc(y.gpm)}   margin operasi ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
tepat pada masanya ${pc(M.ON_TIME)}   ketepatan ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}
tahun lepas ${b.fmt(b.last)}   industri ${b.fmt(b.ind)}`; }
      case 'strat': return `matlamat: margin operasi ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
taktik: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `langkah ${i + 1} daripada 5: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `pemberat ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: ${f.v} daripada 5
kesemua lima: ${M.FORCE_SUM} daripada 25`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
