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
      case 'kids': { const n = M.kidsN(M.clk(s, 'kids')), [a, b] = M.share(n, M.atLeastOne), [c, d] = M.share(n, M.elderGirl); return `famílias ${n}
GG | ≥ 1 menina ${b ? f(a / b, 3) : '–'}   GG | mais velha menina ${d ? f(c / d, 3) : '–'}`; }
      case 'mosaic': { const n = M.daysN(M.clk(s, 'mosaic')); return `manhãs ${n}   atrasada ${M.lateSoFar(n)}
P(atraso) = ${f(M.P_LATE, 3)}   P(neve | atraso) = ${f(M.POST[2], 3)}`; }
      case 'screen': return `positivo ${M.TP + M.FP}   doente e positivo ${M.TP}
P(doente | +) = ${f(M.PPV, 3)}`;
      case 'indep': return "P(A) = P(B) = P(C) = 1/2\nP(A ∩ B ∩ C) = 1/4 ≠ 1/8";
      case 'monty': { const k = M.gameIdx(M.clk(s, 'monty')); return `partidas ${k + 1}
ficar ${f(M.winsSoFar(k, 'stayWins') / (k + 1), 3)}   trocar ${f(M.winsSoFar(k, 'switchWins') / (k + 1), 3)}`; }
      case 'ruin': return `início $${M.RUIN.i}, meta $${M.RUIN.N}
P(meta) ${f(M.P_RED, 3)} com 18/38, ${f(M.P_FAIR, 2)} justo`;
    }
    return '';
  },
});
