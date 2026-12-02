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
      case 'bop': { const a = M.bopAt(M.uOf(s, 'bop')), n = M.bopShown(M.uOf(s, 'bop')); return `khoản ghi ${n} trên ${M.BOP.length}   tổng lũy kế ${sg(M.RUNNING[n])}
CA ${sg(M.CA)}   CFA ${sg(M.CFA)}${a.sum > 0.5 ? "   CA + CFA = 0" : ''}`; }
      case 'rate': { const e = M.eAtMonth(M.monthAt(s)); return `${eu(e)} một đô la   $${(1 / e).toFixed(2)} một euro
quần jeans ${eu(M.inEuros(M.TAGS.usGood, e))}   pho mát $${M.inDollars(M.TAGS.euGood, e).toFixed(2)}`; }
      case 'fx': { const e = M.fxRate(M.uOf(s, 'fx')), g = M.Qs(e) - M.Qd(e); return `${eu(e)} một đô la   Qd ${M.Qd(e).toFixed(0)}   Qs ${M.Qs(e).toFixed(0)}
${Math.abs(g) < 1 ? 'equilibrium' : `${g > 0 ? 'surplus' : 'shortage'} ${Math.abs(g).toFixed(0)}`}   e* ${eu(M.E0.e)}`; }
      case 'shift': { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply, q = M.fxEq(u * (1 - w), u * w); return `${eu(q.e)} một đô la (trước đó ${eu(M.E0.e)})
$${(1 / q.e).toFixed(2)} một euro (trước đó $${(1 / M.E0.e).toFixed(2)})`; }
      case 'nx': { const e = M.nxRate(s), n = M.nxAt(e); return `${eu(e)} một đô la   xuất khẩu ${M.exportsAt(e).toFixed(0)}   nhập khẩu ${M.importsAt(e).toFixed(0)}
xuất khẩu ròng ${sg(n)}   AD dịch ${sg(M.MULT * n)}`; }
      case 'chain': { const v = M.chainVals(M.chainAt(M.uOf(s, 'chain'))); return `r ${v.r.toFixed(2)}%   ${eu(v.e)} một đô la   xuất khẩu ròng ${sg(v.nx)}
AD dịch ${sg(v.shift)}`; }
    }
    return '';
  },
});
