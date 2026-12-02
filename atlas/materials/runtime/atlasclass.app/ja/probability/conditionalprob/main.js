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
      case 'kids': { const n = M.kidsN(M.clk(s, 'kids')), [a, b] = M.share(n, M.atLeastOne), [c, d] = M.share(n, M.elderGirl); return `家族 ${n}
GG | 女の子 ≥ 1人 ${b ? f(a / b, 3) : '–'}   GG | 上が女の子 ${d ? f(c / d, 3) : '–'}`; }
      case 'mosaic': { const n = M.daysN(M.clk(s, 'mosaic')); return `朝 ${n}   遅刻 ${M.lateSoFar(n)}
P(late) = ${f(M.P_LATE, 3)}   P(snow | late) = ${f(M.POST[2], 3)}`; }
      case 'screen': return `陽性 ${M.TP + M.FP}   病気で陽性 ${M.TP}
P(sick | +) = ${f(M.PPV, 3)}`;
      case 'indep': return "P(A) = P(B) = P(C) = 1/2\nP(A ∩ B ∩ C) = 1/4 ≠ 1/8";
      case 'monty': { const k = M.gameIdx(M.clk(s, 'monty')); return `ゲーム ${k + 1}
変えない ${f(M.winsSoFar(k, 'stayWins') / (k + 1), 3)}   変える ${f(M.winsSoFar(k, 'switchWins') / (k + 1), 3)}`; }
      case 'ruin': return `元手 $${M.RUIN.i}、目標 $${M.RUIN.N}
P(goal) ${f(M.P_RED, 3)}（18/38 の場合）、${f(M.P_FAIR, 2)}（公平な場合）`;
    }
    return '';
  },
});
