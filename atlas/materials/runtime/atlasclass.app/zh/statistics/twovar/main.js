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
      case 'fit': { const b = M.fitSlope(M.clk(s, 'fit')); return `斜率 ${f(b, 3)}   总面积 ${M.sse(b).toFixed(1)} cm²
最小二乘:b = ${L.b.toFixed(3)},${M.SSE.toFixed(1)} cm²`; }
      case 'shuffle': { const a = M.shufAt(M.clk(s, 'shuffle')); return `重排 ${a.k + 1} / ${M.SHUF.k}   r ${f(M.SHUF_R[a.k])}
实际 r ${L.r.toFixed(3)}   偶然出现的最大 |r| ${M.SHUF_MAX.toFixed(2)}`; }
      case 'table': return `按乘车方式:城市 ${(100 * M.COND[0][2]).toFixed(0)}%   郊区 ${(100 * M.COND[1][2]).toFixed(0)}%   农村 ${(100 * M.COND[2][2]).toFixed(0)}%
全部 ${M.TOT} 名学生:${(100 * M.MARG[2]).toFixed(0)}%`;
      case 'kinds': return `股骨与身高:r ${L.r.toFixed(3)}
${Object.values(M.KINDS).map(k => f(k.r)).join(' · ')}`;
      case 'corr': { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return `已相加的乘积 ${n} / ${M.FEMUR.n}   和 ${f(M.partSum(n), 3)}
和 ÷ ${M.FEMUR.n - 1} = ${f(M.partSum(n) / (M.FEMUR.n - 1), 3)}`; }
      case 'line': { const x = M.predX(M.clk(s, 'line')); return `x ${x.toFixed(1)} cm   ŷ ${M.yhat(x).toFixed(1)} cm${M.inRange(x) ? '' : '   extrapolation'}
ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x   s ${L.s.toFixed(2)} cm   r² ${L.r2.toFixed(3)}`; }
      case 'resid': { const k = M.resAt(M.clk(s, 'resid')).k; return k < M.FEMUR.n ? `x ${M.FEMUR.x[k].toFixed(1)}   y ${M.FEMUR.y[k].toFixed(1)}   ŷ ${M.yhat(M.FEMUR.x[k]).toFixed(1)}
残差 ${f(L.res[k], 1)} cm` : `全部 ${M.FEMUR.n} 个残差
它们的和为 0`; }
      case 'infl': { const p = M.xpAt(M.clk(s, 'infl')), w = M.withPoint(p.x, p.y); return `新点 (${p.x.toFixed(1)}, ${p.y.toFixed(1)})
b ${w.b.toFixed(2)}(原为 ${L.b.toFixed(2)})   r ${w.r.toFixed(3)}(原为 ${L.r.toFixed(3)})`; }
      case 'logt': { const u = M.logU(M.clk(s, 'logt')); return `${u < 0.5 ? 'count' : 'log₁₀(count)'} 对 t
r ${M.bFit(u).r.toFixed(3)}`; }
    }
    return '';
  },
});
