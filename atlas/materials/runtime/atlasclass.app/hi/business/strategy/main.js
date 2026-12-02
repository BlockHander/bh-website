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
${d.sup.join(', ')} की निगरानी करता है`; }
      case 'talk': return `बात कर रहे हैं: ${M.STAKE[M.stakeNow(c).k]}
संदेश बाहर, प्रतिक्रिया वापस`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "इन-हाउस किया गया"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)} इकाइयाँ: प्रति घंटा ${usd(M.payHourly())}   वेतन ${usd(M.paySalary())}
प्रति नग दर ${usd(M.payPiece(q))}   कमीशन ${usd(M.payComm(q))}`; }
      case 'benefits': return `कुल पारिश्रमिक ${usd(M.COMP_TOTAL)} (लाभ ${usd(M.BENEFITS)})
बदलें ${usd(M.REPLACE_TOTAL)}   रखें ${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}: ${d.kpi} ${d.fmt(d.v)}
लक्ष्य ${d.fmt(d.target)}: ${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}: सकल मार्जिन ${pc(y.gpm)}   परिचालन मार्जिन ${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
समय पर ${pc(M.ON_TIME)}   सटीकता ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}: ${b.fmt(b.v)}
पिछले साल ${b.fmt(b.last)}   उद्योग ${b.fmt(b.ind)}`; }
      case 'strat': return `लक्ष्य: परिचालन मार्जिन ${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
तरीक़ा: ${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `5 में से चरण ${i + 1}: ${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}: ${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `भार ${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}: ${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}: 5 में से ${f.v}
पाँचों: 25 में से ${M.FORCE_SUM}`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
