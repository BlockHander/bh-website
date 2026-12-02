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
      case 'org': { const d = M.ORG.depts[M.deptNow(c).k]; return `${d.k}：${d.head}
${d.sup.join(', ')}を監督`; }
      case 'talk': return `${M.STAKE[M.stakeNow(c).k]}と話している
メッセージが出て、フィードバックが返る`;
      case 'skills': { const t = M.TASKS[M.taskNow(c).k]; return `${t.k}: ${t.who}\n${t.out ? 'outsourced' : "社内で行う"}`; }
      case 'pay': { const q = M.payQ(c); return `${Math.round(q)}単位：時給${usd(M.payHourly())}   月給${usd(M.paySalary())}
出来高${usd(M.payPiece(q))}   歩合${usd(M.payComm(q))}`; }
      case 'benefits': return `報酬総額${usd(M.COMP_TOTAL)}（福利厚生${usd(M.BENEFITS)}）
入れ替え${usd(M.REPLACE_TOTAL)}   引き留め${usd(M.KEEP_TOTAL)}`;
      case 'dash': { const d = M.DASH[M.dashNow(c).k]; return `${d.k}：${d.kpi} ${d.fmt(d.v)}
目標${d.fmt(d.target)}：${M.met(d) ? 'met' : 'missed'}`; }
      case 'fin': return M.FIN.map(y => `${y.yr}：粗利益率${pc(y.gpm)}   営業利益率${pc(y.opm)}`).join('\n');
      case 'cust': return `CAC ${usd(M.CAC)}   CLV ${usd(M.CLV)}
納期どおり${pc(M.ON_TIME)}   正確さ${pc(M.ACCURACY)}`;
      case 'bench': { const b = M.BENCH[M.benchNow(c).k]; return `${b.k}：${b.fmt(b.v)}
昨年${b.fmt(b.last)}   業界${b.fmt(b.ind)}`; }
      case 'strat': return `目標：営業利益率${pc(M.GOAL.from)} → ${pc(M.GOAL.to)}
戦術：${M.TACTICS[M.tacNow(c).k]}`;
      case 'paced': { const i = Math.min(Math.floor(M.pacedAt(c)), 4); return `5つのうちの手順${i + 1}：${M.PACED[i].k}`; }
      case 'roi': return M.ALT.map(a => `${a.k}：${usd(a.profit)} ÷ ${usd(a.cost)} = ROI ${pc(a.roi)}`).join('\n');
      case 'matrix': { const w = M.wAt(M.weighT(c)), A = M.total('A', w), B = M.total('B', w); return `重み${w.map(x => x.toFixed(2)).join(' · ')}
A ${A.toFixed(2)}   B ${B.toFixed(2)}：${A > B + 1e-9 ? 'A' : B > A + 1e-9 ? 'B' : 'tie'}`; }
      case 'forces': { const f = M.FORCES[M.forceNow(c).k]; return `${f.k}：5点中${f.v}点
5つの合計：25点中${M.FORCE_SUM}点`; }
      case 'swot': { const f = M.SWOT[M.swotNow(c).k]; return `${M.QUAD[f.q].k}: ${M.QUAD[f.q].side}, ${M.QUAD[f.q].help ? 'helpful' : 'harmful'}\n${f.k}`; }
    }
    return '';
  },
});
