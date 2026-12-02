// Chapter 8: chi-square tests, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f2 = x => x.toFixed(2);

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gof': {
        const g = M.gofAt(M.clk(s, 'gof')), done = Math.floor(g.cells), part = M.CON.slice(0, done).reduce((a, b) => a + b, 0);
        return `已計數 ${g.m} / ${M.GOF.n}
${done ? `目前的 χ² ${f2(part)}(${done} / ${M.K} 種顏色)` : "χ² 要看整袋"}
df ${M.DF}   α = ${M.GOF.alpha} 時的 χ²*:${f2(M.CRIT)}`;
      }
      case 'sim': {
        const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length;
        return `在 H₀ 下模擬的袋數:${k}
χ² ≥ ${f2(M.CHI)}:${b}${k ? ` (${(b / k).toFixed(3)})` : ''}`;
      }
      case 'curve': return `χ² ${f2(M.CHI)}   df ${M.DF}
p = P(χ² ≥ ${f2(M.CHI)}) = ${M.P.toFixed(3)}
χ²* (α = ${M.GOF.alpha}) = ${f2(M.CRIT)}`;
      case 'family': { const df = M.famDf(M.clk(s, 'family')); return `df ${df}   平均數 ${df}   峰值在 ${M.mode(df)}
χ²* (α = 0.05) = ${f2(M.chiStar(0.05, df))}`; }
      case 'table': {
        if (page.lit === 'tContrib') return `χ² = Σ (O − E)²/E = ${f2(M.CHI_T)}
最大:${M.TAB.rows[M.BIG_T[0]]}, ${M.TAB.cols[M.BIG_T[1]]}  ${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}`;
        const [i, j] = M.cellAt(M.clk(s, 'table'));
        return `${M.TAB.rows[i]}, ${M.TAB.cols[j]}
E = ${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}   O = ${M.TO[i][j]}`;
      }
      case 'tcurve': return `χ² ${f2(M.CHI_T)}   df (${M.R} − 1)(${M.C} − 1) = ${M.DF_T}
p = ${M.P_T.toFixed(4)}   χ²* (α = ${M.TAB.alpha}) = ${f2(M.CRIT_T)}`;
      case 'designs': { const c = M.clk(s, 'designs'), n = M.HOMO.filter((_, i) => M.flight(c, i) >= 1).length; return `已分類的人數:兩種設計各 ${n} / ${M.DES.balls}
左:列總和由設計決定 · 右:只有總數固定`; }
      case 'choose': { const c = M.clk(s, 'choose'), sc = M.SCEN[M.scenAt(c)], on = (c % M.SCEN_EACH) > M.SCEN_EACH * 0.4; return on ? `→ ${M.PROCS.find(p => p.key === sc.key).short}` : "該用哪種檢定?"; }
    }
    return '';
  },
});
