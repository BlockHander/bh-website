// Chapter 7: population and quantitative genetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: alleles sorted, curves part-drawn
  state: (clock, reduced) => ({ c: reduced ? 8 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'freq': return `p (M) = ${M.P_M}   q (N) = ${M.Q_N.toFixed(4)}`;
      case 'hw': { const p = M.hwP(c), f = M.hw(p); return `p = ${p.toFixed(2)}
AA ${f.AA.toFixed(2)}   Aa ${f.Aa.toFixed(2)}   aa ${f.aa.toFixed(2)}`; }
      case 'chi': return `χ² = ${M.CHI2.toFixed(2)}, df ${M.DF}
valor crítico ${M.CRIT}: se ajusta`;
      case 'inb': return `F = 2 × (½)⁵ = 1/16
P(aa) = q² + Fpq`;
      case 'sel': { const t = M.selT(c); return `generación ${Math.round(t)}
letal q ${M.at(M.LETHAL_PATH, t).toFixed(3)}   sobredominante q ${M.at(M.HETADV_PATH, t).toFixed(3)}`; }
      case 'drift': return `${M.DRIFT.pops} poblaciones, N = ${M.DRIFT.N}
tras ${M.DRIFT.gens}: ${M.FIXED} fijadas, ${M.LOST} perdidas`;
      case 'quant': return `S = ${M.S_DIFF}   h² = ${M.QT.h2}
R = ${M.RESP}`;
    }
    return '';
  },
});
