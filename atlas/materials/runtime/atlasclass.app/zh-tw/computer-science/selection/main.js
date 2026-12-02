// Chapter 2: selection and iteration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const tf = b => b ? 'true' : 'false';
const at = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
// as the figure shows it: while the token is still travelling to a step, the step before it
const lag = (T, key, s) => { const st = M.stepAt(T.length, M.U(s, key)); return T[st.k > 0 && st.p < 0.3 ? st.k - 1 : st.k]; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['words'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'flow': { const t = lag(M.FLOW_T, 'flow', s); return `n = ${t.n ?? '—'}   steps = ${t.steps ?? '—'}
${t.node === 'print' ? `prints ${t.out}` : `第 ${t.ln + 1} 行，共 ${M.FLOW_CODE.length} 行`}`; }
      case 'rel': { const r = M.relAt(M.U(s, 'rel')); return `a = ${M.REL.a}   b = ${r.b}
${M.REL_OPS.length} 個比較中有 ${M.REL_OPS.filter(([, f]) => f(M.REL.a, r.b)).length} 個為 true`; }
      case 'ife': { const c = M.casesAt(M.IFE_T, M.U(s, 'ife'), 0.25), t = M.IFE.temps[c.j]; return `temp = ${t}
temp >= ${M.IFE.cut} 為 ${tf(t >= M.IFE.cut)}：執行 ${t >= M.IFE.cut ? 'if' : 'else'} 主體`; }
      case 'ladder': { const c = M.casesAt(M.LADDER_T, M.U(s, 'ladder'), 0.25), sc = M.LADDER.scores[c.j], T = M.LADDER_T[c.j].slice(0, c.k + 1); return `score = ${sc}   grade "${T.at(-1).set ?? ''}"
目前已檢查的條件：${T.filter(t => t.cond !== undefined && t.gate < 3).length}`; }
      case 'nest': { const c = M.casesAt(M.NEST_T, M.U(s, 'nest'), 0.25), [a, p] = M.NEST.cases[c.j]; return `age = ${a}   hasPermit = ${p}
${a >= M.NEST.age ? "內層條件已檢查" : "內層條件從未檢查"}`; }
      case 'logic': { const r = Math.min(3, Math.floor(M.U(s, 'logic') * 4)), [a, b] = M.ROWS[r]; return `a = ${a}   b = ${b}
a && b = ${a && b}   a || b = ${a || b}   !a = ${!a}`; }
      case 'short': { const j = Math.floor(M.U(s, 'short') * 2), x = M.SHORT.xs[j], R = M.SHORT_T[j]; return `x = ${x}
右側是否被求值：&& ${R[0].ran ? 'yes' : 'no'}   || ${R[1].ran ? 'yes' : 'no'}`; }
      case 'dem': return `${M.DEM[0].l} ≡ ${M.DEM[0].r}\n${M.DEM[1].l} ≡ ${M.DEM[1].r}`;
      case 'refs': { const c = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return `${c.e}\nis ${tf(c.v)}`; }
      case 'while': { const t = at(M.WHILE_T, 'while', s); return `k = ${t.k ?? '—'}   sum = ${t.sum}
k <= ${M.WHILE.last} 的檢查：${t.rows.length} / ${M.WHILE_TESTS}`; }
      case 'err': { const n = Math.floor(M.errAt(M.U(s, 'err'))); return `主體執行：0   ${Math.min(n, M.ERR_R[1].ks.length)}…   ${Math.min(n, M.ERR_R[2].ks.length)}
想要 1 到 ${M.ERR[2].want}；印出 ${M.ERR_PRINT}`; }
      case 'for': { const t = lag(M.FOR_T, 'for', s); return `i = ${t.i}   ${t.st === 'exit' ? "迴圈結束" : t.st}
檢查了 ${M.FOR_COUNT('test')} 次，主體執行了 ${M.FOR_COUNT('body')} 次`; }
      case 'dig': { const t = at(M.DIG_T, 'dig', s); return `n = ${t.n}   d = ${t.d ?? '—'}
sum ${t.sum}   max ${t.max}   odd ${t.odd}`; }
      case 'str': { const a = M.strAt(M.U(s, 'str')); return a.cnt ? `i = ${M.CNT_T[a.cnt.k].i}   "${M.CNT_T[a.cnt.k].w}"
count ${M.CNT_T[a.cnt.k].count}` : `i = ${M.REV_T[a.rev.k].i}
rev "${M.REV_T[a.rev.k].rev}"`; }
      case 'grid': { const t = at(M.GRID_T, 'grid', s); return `r = ${t.r}   c = ${t.c}
內層主體 ${t.inner} / ${M.GRID_INNER}`; }
      case 'rt': { const n = M.rtAt(M.U(s, 'rt')); return `n = ${n}
單層迴圈 ${M.countOne(n)}   巢狀 ${M.countTwo(n)}`; }
    }
    return '';
  },
});
