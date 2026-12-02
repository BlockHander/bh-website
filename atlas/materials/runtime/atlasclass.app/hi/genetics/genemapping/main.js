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
      case 'xlink': return `संतान ${M.filled(M.phase(c, M.XL.run), M.XL, 4)} में से 4
पुत्रियाँ X⁺Xʷ लाल · पुत्र XʷY सफ़ेद`;
      case 'link': { const [p, r] = M.tally(c), [ev] = M.linkEvent(c); return `अर्धसूत्री विभाजन ${ev + 1}: विनिमय ${f(M.XO[ev], 1)} पर
जनकीय ${p}   पुनर्संयोजी ${r}`; }
      case 'three': return `${M.KINDS[M.kindAt(c)]}
A–C ${M.D_AC} cM   C–B ${M.D_CB} cM   I = ${f(M.INTERF, 3)}`;
      case 'hal': { const d = M.halD(c); return `d = ${(100 * d).toFixed(0)} cM
r = ${(100 * M.rOfD(d)).toFixed(1)}%`; }
      case 'lod': { const th = M.lodTh(c); return `θ = ${th.toFixed(2)}
LOD ${f(M.lod(th))} (एक परिवार), ${f(2 * M.lod(th))} (दो)`; }
    }
    return '';
  },
});
