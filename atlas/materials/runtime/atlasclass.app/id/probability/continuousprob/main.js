// Chapter 4: continuous random variables, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pdf': { const x = M.pdfX(M.clk(s, 'pdf')); return `x = ${f(x)}
P(X ≤ x) = F(x) = ${f(M.cdf1(x), 3)}`; }
      case 'universal': return `undian ${M.landedU(M.uniT(M.clk(s, 'universal')))}
x = −ln(1 − u) ~ Expo(1)`;
      case 'expo': return `P(X > 15 | X > 10) = ${f(M.P_GT15_GIVEN_10, 4)}
P(X > 5) = ${f(M.P_GT5, 4)}`;
      case 'normal': { const k = M.bandK(M.clk(s, 'normal')); return `P(|Z| < ${k}) = ${f(M.WITHIN[k - 1], 4)}
IQ ${M.IQ.mu - k * M.IQ.sd} sampai ${M.IQ.mu + k * M.IQ.sd}`; }
      case 'transform': return `undian ${M.landedT(M.trT(M.clk(s, 'transform')))}
f_Y(y) = 1/(2√y)   E(Y) = 1/3`;
      case 'process': { const T = M.ppT(M.clk(s, 'process')); return `menit ${Math.floor(T)}   kedatangan ${M.ARRIVALS.filter(t => t < T).length}
λ = ${M.PP.rate} per menit`; }
    }
    return '';
  },
});
