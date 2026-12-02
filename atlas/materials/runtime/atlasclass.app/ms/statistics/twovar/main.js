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
      case 'fit': { const b = M.fitSlope(M.clk(s, 'fit')); return `kecerunan ${f(b, 3)}   jumlah luas ${M.sse(b).toFixed(1)} cm²
kuasa dua terkecil: b = ${L.b.toFixed(3)}, ${M.SSE.toFixed(1)} cm²`; }
      case 'shuffle': { const a = M.shufAt(M.clk(s, 'shuffle')); return `kocok ${a.k + 1} daripada ${M.SHUF.k}   r ${f(M.SHUF_R[a.k])}
r sebenar ${L.r.toFixed(3)}   |r| terbesar secara kebetulan ${M.SHUF_MAX.toFixed(2)}`; }
      case 'table': return `dengan kereta: bandar ${(100 * M.COND[0][2]).toFixed(0)}%   pinggir bandar ${(100 * M.COND[1][2]).toFixed(0)}%   luar bandar ${(100 * M.COND[2][2]).toFixed(0)}%
semua ${M.TOT} pelajar: ${(100 * M.MARG[2]).toFixed(0)}%`;
      case 'kinds': return `femur dan ketinggian: r ${L.r.toFixed(3)}
${Object.values(M.KINDS).map(k => f(k.r)).join(' · ')}`;
      case 'corr': { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return `hasil darab ditambah ${n} daripada ${M.FEMUR.n}   jumlah ${f(M.partSum(n), 3)}
jumlah ÷ ${M.FEMUR.n - 1} = ${f(M.partSum(n) / (M.FEMUR.n - 1), 3)}`; }
      case 'line': { const x = M.predX(M.clk(s, 'line')); return `x ${x.toFixed(1)} cm   ŷ ${M.yhat(x).toFixed(1)} cm${M.inRange(x) ? '' : '   extrapolation'}
ŷ = ${L.a.toFixed(1)} + ${L.b.toFixed(2)}x   s ${L.s.toFixed(2)} cm   r² ${L.r2.toFixed(3)}`; }
      case 'resid': { const k = M.resAt(M.clk(s, 'resid')).k; return k < M.FEMUR.n ? `x ${M.FEMUR.x[k].toFixed(1)}   y ${M.FEMUR.y[k].toFixed(1)}   ŷ ${M.yhat(M.FEMUR.x[k]).toFixed(1)}
baki ${f(L.res[k], 1)} cm` : `semua ${M.FEMUR.n} baki
hasil tambahnya 0`; }
      case 'infl': { const p = M.xpAt(M.clk(s, 'infl')), w = M.withPoint(p.x, p.y); return `titik baharu (${p.x.toFixed(1)}, ${p.y.toFixed(1)})
b ${w.b.toFixed(2)} (dahulu ${L.b.toFixed(2)})   r ${w.r.toFixed(3)} (dahulu ${L.r.toFixed(3)})`; }
      case 'logt': { const u = M.logU(M.clk(s, 'logt')); return `${u < 0.5 ? 'count' : 'log₁₀(count)'} melawan t
r ${M.bFit(u).r.toFixed(3)}`; }
    }
    return '';
  },
});
