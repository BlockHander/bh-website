// Chapter 2: conditional probability, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the clock starts some games in, so the opening tally already leans toward switching
  clock0: 30,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'kids': { const n = M.kidsN(M.clk(s, 'kids')), [a, b] = M.share(n, M.atLeastOne), [c, d] = M.share(n, M.elderGirl); return `gia đình ${n}
GG | ≥ 1 gái ${b ? f(a / b, 3) : '–'}   GG | con lớn là gái ${d ? f(c / d, 3) : '–'}`; }
      case 'mosaic': { const n = M.daysN(M.clk(s, 'mosaic')); return `buổi sáng ${n}   đi muộn ${M.lateSoFar(n)}
P(muộn) = ${f(M.P_LATE, 3)}   P(tuyết | muộn) = ${f(M.POST[2], 3)}`; }
      case 'screen': return `dương tính ${M.TP + M.FP}   bệnh và dương tính ${M.TP}
P(bệnh | +) = ${f(M.PPV, 3)}`;
      case 'indep': return "P(A) = P(B) = P(C) = 1/2\nP(A ∩ B ∩ C) = 1/4 ≠ 1/8";
      case 'monty': { const k = M.gameIdx(M.clk(s, 'monty')); return `số ván ${k + 1}
giữ ${f(M.winsSoFar(k, 'stayWins') / (k + 1), 3)}   đổi ${f(M.winsSoFar(k, 'switchWins') / (k + 1), 3)}`; }
      case 'ruin': return `vốn đầu $${M.RUIN.i}, mục tiêu $${M.RUIN.N}
P(đạt mục tiêu) ${f(M.P_RED, 3)} với 18/38, ${f(M.P_FAIR, 2)} nếu công bằng`;
    }
    return '';
  },
});
