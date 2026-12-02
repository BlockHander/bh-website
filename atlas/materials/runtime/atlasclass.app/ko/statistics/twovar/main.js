// Chapter 2: exploring two-variable data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const L = M.LS;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'fit': { const b = M.fitSlope(M.clk(s, 'fit')); return `기울기 ${f(b, 3)}   전체 넓이 ${M.sse(b).toFixed(1)} cm²
최소제곱: b = ${L.b.toFixed(3)}, ${M.SSE.toFixed(1)} cm²`; }
      case 'shuffle': { const a = M.shufAt(M.clk(s, 'shuffle')); return `셔플 ${a.k + 1} / ${M.SHUF.k}   r ${f(M.SHUF_R[a.k])}
실제 r ${L.r.toFixed(3)}   우연에 의한 최대 |r| ${M.SHUF_MAX.toFixed(2)}`; }
      case 'table': return `자동차: 도시 ${(100 * M.COND[0][2]).toFixed(0)}%   교외 ${(100 * M.COND[1][2]).toFixed(0)}%   농촌 ${(100 * M.COND[2][2]).toFixed(0)}%
전체 학생 ${M.TOT}명: ${(100 * M.MARG[2]).toFixed(0)}%`;
      case 'kinds': return `대퇴골과 키: r ${L.r.toFixed(3)}
${Object.values(M.KINDS).map(k => f(k.r)).join(' · ')}`;
      case 'corr': { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return `더한 곱 ${n} / ${M.FEMUR.n}   합 ${f(M.partSum(n), 3)}
합 ÷ ${M.FEMUR.n - 1} = ${f(M.partSum(n) / (M.FEMUR.n - 1), 3)}`; }
      case 'line': { const x = M.predX(M.clk(s, 'line')); return `x ${x.toFixed(1)} cm   ŷ ${M.yhat(x).toFixed(1)} cm${M.inRange(x) ? '' : '   extrapolation'}
ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x   s ${L.s.toFixed(2)} cm   r² ${L.r2.toFixed(3)}`; }
      case 'resid': { const k = M.resAt(M.clk(s, 'resid')).k; return k < M.FEMUR.n ? `x ${M.FEMUR.x[k].toFixed(1)}   y ${M.FEMUR.y[k].toFixed(1)}   ŷ ${M.yhat(M.FEMUR.x[k]).toFixed(1)}
잔차 ${f(L.res[k], 1)} cm` : `잔차 ${M.FEMUR.n}개 전부
합은 0입니다`; }
      case 'infl': { const p = M.xpAt(M.clk(s, 'infl')), w = M.withPoint(p.x, p.y); return `새 점 (${p.x.toFixed(1)}, ${p.y.toFixed(1)})
b ${w.b.toFixed(2)} (이전 ${L.b.toFixed(2)})   r ${w.r.toFixed(3)} (이전 ${L.r.toFixed(3)})`; }
      case 'logt': { const u = M.logU(M.clk(s, 'logt')); return `t에 대한 ${u < 0.5 ? 'count' : 'log₁₀(count)'}
r ${M.bFit(u).r.toFixed(3)}`; }
    }
    return '';
  },
});
