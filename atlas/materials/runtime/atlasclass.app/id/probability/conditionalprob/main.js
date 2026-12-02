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
      case 'kids': { const n = M.kidsN(M.clk(s, 'kids')), [a, b] = M.share(n, M.atLeastOne), [c, d] = M.share(n, M.elderGirl); return `keluarga ${n}
GG | ≥ 1 perempuan ${b ? f(a / b, 3) : '–'}   GG | kakak perempuan ${d ? f(c / d, 3) : '–'}`; }
      case 'mosaic': { const n = M.daysN(M.clk(s, 'mosaic')); return `pagi ${n}   terlambat ${M.lateSoFar(n)}
P(terlambat) = ${f(M.P_LATE, 3)}   P(salju | terlambat) = ${f(M.POST[2], 3)}`; }
      case 'screen': return `positif ${M.TP + M.FP}   sakit dan positif ${M.TP}
P(sakit | +) = ${f(M.PPV, 3)}`;
      case 'indep': return "P(A) = P(B) = P(C) = 1/2\nP(A ∩ B ∩ C) = 1/4 ≠ 1/8";
      case 'monty': { const k = M.gameIdx(M.clk(s, 'monty')); return `permainan ${k + 1}
bertahan ${f(M.winsSoFar(k, 'stayWins') / (k + 1), 3)}   berganti ${f(M.winsSoFar(k, 'switchWins') / (k + 1), 3)}`; }
      case 'ruin': return `awal $${M.RUIN.i}, target $${M.RUIN.N}
P(target) ${f(M.P_RED, 3)} pada 18/38, ${f(M.P_FAIR, 2)} adil`;
    }
    return '';
  },
});
