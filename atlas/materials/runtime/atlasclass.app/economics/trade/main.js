// Chapter 6: the open economy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const eu = e => `€${e.toFixed(2)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['supply'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bop': { const a = M.bopAt(M.uOf(s, 'bop')), n = M.bopShown(M.uOf(s, 'bop')); return `entries ${n} of ${M.BOP.length}   running total ${sg(M.RUNNING[n])}\nCA ${sg(M.CA)}   CFA ${sg(M.CFA)}${a.sum > 0.5 ? '   CA + CFA = 0' : ''}`; }
      case 'rate': { const e = M.eAtMonth(M.monthAt(s)); return `${eu(e)} per dollar   $${(1 / e).toFixed(2)} per euro\njeans ${eu(M.inEuros(M.TAGS.usGood, e))}   cheese $${M.inDollars(M.TAGS.euGood, e).toFixed(2)}`; }
      case 'fx': { const e = M.fxRate(M.uOf(s, 'fx')), g = M.Qs(e) - M.Qd(e); return `${eu(e)} per dollar   Qd ${M.Qd(e).toFixed(0)}   Qs ${M.Qs(e).toFixed(0)}\n${Math.abs(g) < 1 ? 'equilibrium' : `${g > 0 ? 'surplus' : 'shortage'} ${Math.abs(g).toFixed(0)}`}   e* ${eu(M.E0.e)}`; }
      case 'shift': { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply, q = M.fxEq(u * (1 - w), u * w); return `${eu(q.e)} per dollar (was ${eu(M.E0.e)})\n$${(1 / q.e).toFixed(2)} per euro (was $${(1 / M.E0.e).toFixed(2)})`; }
      case 'nx': { const e = M.nxRate(s), n = M.nxAt(e); return `${eu(e)} per dollar   exports ${M.exportsAt(e).toFixed(0)}   imports ${M.importsAt(e).toFixed(0)}\nnet exports ${sg(n)}   AD shift ${sg(M.MULT * n)}`; }
      case 'chain': { const v = M.chainVals(M.chainAt(M.uOf(s, 'chain'))); return `r ${v.r.toFixed(2)}%   ${eu(v.e)} per dollar   net exports ${sg(v.nx)}\nAD shift ${sg(v.shift)}`; }
    }
    return '';
  },
});
