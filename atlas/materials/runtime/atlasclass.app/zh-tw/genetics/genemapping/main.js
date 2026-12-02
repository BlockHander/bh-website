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
      case 'xlink': return `子代 ${M.filled(M.phase(c, M.XL.run), M.XL, 4)} / 4
女兒 X⁺Xʷ 紅眼 · 兒子 XʷY 白眼`;
      case 'link': { const [p, r] = M.tally(c), [ev] = M.linkEvent(c); return `減數分裂 ${ev + 1}:在 ${f(M.XO[ev], 1)} 發生互換
親型 ${p}   重組型 ${r}`; }
      case 'three': return `${M.KINDS[M.kindAt(c)]}
A–C ${M.D_AC} cM   C–B ${M.D_CB} cM   I = ${f(M.INTERF, 3)}`;
      case 'hal': { const d = M.halD(c); return `d = ${(100 * d).toFixed(0)} cM
r = ${(100 * M.rOfD(d)).toFixed(1)}%`; }
      case 'lod': { const th = M.lodTh(c); return `θ = ${th.toFixed(2)}
LOD ${f(M.lod(th))}(一個家系)、${f(2 * M.lod(th))}(兩個)`; }
    }
    return '';
  },
});
