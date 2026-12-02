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
      case 'fit': { const b = M.fitSlope(M.clk(s, 'fit')); return `pendiente ${f(b, 3)}   área total ${M.sse(b).toFixed(1)} cm²
mínimos cuadrados: b = ${L.b.toFixed(3)}, ${M.SSE.toFixed(1)} cm²`; }
      case 'shuffle': { const a = M.shufAt(M.clk(s, 'shuffle')); return `permutación ${a.k + 1} de ${M.SHUF.k}   r ${f(M.SHUF_R[a.k])}
r real ${L.r.toFixed(3)}   mayor |r| por azar ${M.SHUF_MAX.toFixed(2)}`; }
      case 'table': return `en auto: ciudad ${(100 * M.COND[0][2]).toFixed(0)}%   suburbio ${(100 * M.COND[1][2]).toFixed(0)}%   zona rural ${(100 * M.COND[2][2]).toFixed(0)}%
todos los ${M.TOT} estudiantes: ${(100 * M.MARG[2]).toFixed(0)}%`;
      case 'kinds': return `fémur y estatura: r ${L.r.toFixed(3)}
${Object.values(M.KINDS).map(k => f(k.r)).join(' · ')}`;
      case 'corr': { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return `productos sumados ${n} de ${M.FEMUR.n}   suma ${f(M.partSum(n), 3)}
suma ÷ ${M.FEMUR.n - 1} = ${f(M.partSum(n) / (M.FEMUR.n - 1), 3)}`; }
      case 'line': { const x = M.predX(M.clk(s, 'line')); return `x ${x.toFixed(1)} cm   ŷ ${M.yhat(x).toFixed(1)} cm${M.inRange(x) ? '' : '   extrapolation'}
ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x   s ${L.s.toFixed(2)} cm   r² ${L.r2.toFixed(3)}`; }
      case 'resid': { const k = M.resAt(M.clk(s, 'resid')).k; return k < M.FEMUR.n ? `x ${M.FEMUR.x[k].toFixed(1)}   y ${M.FEMUR.y[k].toFixed(1)}   ŷ ${M.yhat(M.FEMUR.x[k]).toFixed(1)}
residuo ${f(L.res[k], 1)} cm` : `los ${M.FEMUR.n} residuos
suman 0`; }
      case 'infl': { const p = M.xpAt(M.clk(s, 'infl')), w = M.withPoint(p.x, p.y); return `nuevo punto (${p.x.toFixed(1)}, ${p.y.toFixed(1)})
b ${w.b.toFixed(2)} (antes ${L.b.toFixed(2)})   r ${w.r.toFixed(3)} (antes ${L.r.toFixed(3)})`; }
      case 'logt': { const u = M.logU(M.clk(s, 'logt')); return `${u < 0.5 ? 'count' : 'log₁₀(count)'} contra t
r ${M.bFit(u).r.toFixed(3)}`; }
    }
    return '';
  },
});
