// Chapter 2: linkage and mapping, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the square filled; the fifth meiosis swapping; a double crossover
  state: (clock, reduced) => ({ c: reduced ? 8.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'xlink': return `offspring ${M.filled(M.phase(c, M.XL.run), M.XL, 4)} of 4\ndaughters X⁺Xʷ red · sons XʷY white`;
      case 'link': { const [p, r] = M.tally(c), [ev] = M.linkEvent(c); return `meiosis ${ev + 1}: crossover at ${f(M.XO[ev], 1)}\nparental ${p}   recombinant ${r}`; }
      case 'three': return `${M.KINDS[M.kindAt(c)]}\nA–C ${M.D_AC} cM   C–B ${M.D_CB} cM   I = ${f(M.INTERF, 3)}`;
      case 'hal': { const d = M.halD(c); return `d = ${(100 * d).toFixed(0)} cM\nr = ${(100 * M.rOfD(d)).toFixed(1)}%`; }
      case 'lod': { const th = M.lodTh(c); return `θ = ${th.toFixed(2)}\nLOD ${f(M.lod(th))} (one family), ${f(2 * M.lod(th))} (two)`; }
    }
    return '';
  },
});
